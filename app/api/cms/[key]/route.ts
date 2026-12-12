import { NextResponse } from 'next/server';

import { getAdminSession, requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { writeAuditLog } from '@/lib/audit';

type Params = {
  params: Promise<{ key: string }>;
};

export async function PATCH(req: Request, { params }: Params) {
  const route = await params;
  if (!(await requireAdmin())) {
    return NextResponse.json({ message: 'Yetkisiz işlem' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const { value } = body as { value?: string };
  if (typeof value !== 'string') {
    return NextResponse.json({ message: 'Geçersiz içerik.' }, { status: 400 });
  }

  const entry = await prisma.cmsEntry.upsert({
    where: { key: route.key },
    update: { value, deleted: false },
    create: { key: route.key, value, deleted: false }
  });

  const session = await getAdminSession();
  await writeAuditLog({
    event: 'cms_update',
    actor: session?.username,
    meta: { key: route.key }
  });

  return NextResponse.json({ ok: true, entry });
}

export async function DELETE(_: Request, { params }: Params) {
  const route = await params;
  if (!(await requireAdmin())) {
    return NextResponse.json({ message: 'Yetkisiz işlem' }, { status: 401 });
  }

  const entry = await prisma.cmsEntry.upsert({
    where: { key: route.key },
    update: { deleted: true },
    create: { key: route.key, value: '', deleted: true }
  });

  const session = await getAdminSession();
  await writeAuditLog({
    event: 'cms_delete',
    actor: session?.username,
    meta: { key: route.key }
  });

  return NextResponse.json({ ok: true, entry });
}
