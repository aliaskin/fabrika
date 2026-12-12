import { NextResponse } from 'next/server';

import { isRateLimited, writeAuditLog } from '@/lib/audit';
import { getAdminSession } from '@/lib/auth';

// Herkese açık uç nokta: yalnızca sayfa görüntüleme olayları, sınırlı boyut ve hızda kabul edilir.
const ALLOWED_EVENTS = ['page_view', 'page_leave'];
const VISITOR_ID = /^[0-9a-f-]{36}$/i;

export async function POST(req: Request) {
  const raw = await req.text().catch(() => '');
  let body: { event?: unknown; actor?: unknown; meta?: { pathname?: unknown } } = {};
  try {
    if (raw.length <= 2000) body = JSON.parse(raw) ?? {};
  } catch {
    body = {};
  }

  const { event, actor, meta } = body;
  if (typeof event !== 'string' || !ALLOWED_EVENTS.includes(event)) {
    return NextResponse.json({ message: 'Geçersiz olay.' }, { status: 400 });
  }

  if (await isRateLimited(event, 60, 1)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const session = await getAdminSession();
  await writeAuditLog({
    event,
    actor: session?.username ?? (typeof actor === 'string' && VISITOR_ID.test(actor) ? actor : null),
    meta: {
      pathname: typeof meta?.pathname === 'string' ? meta.pathname.slice(0, 200) : null,
      role: session?.role ?? null
    }
  });

  return NextResponse.json({ ok: true });
}
