import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isRateLimited, writeAuditLog } from '@/lib/audit';

export async function POST(req: Request) {
  if (await isRateLimited('contact_form_submit', 5, 10)) {
    return NextResponse.json({ message: 'Çok fazla deneme. Lütfen biraz sonra tekrar deneyin.' }, { status: 429 });
  }

  const body = (await req.json().catch(() => null)) ?? {};
  const clean = (value: unknown, max: number) =>
    typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : null;

  const fullName = clean(body.fullName, 100);
  const phone = clean(body.phone, 30);
  const grade = clean(body.grade, 50);
  const role = clean(body.role, 50);
  const message = clean(body.message, 2000);
  const sourcePage = clean(body.sourcePage, 200);

  if (!fullName || !phone) {
    return NextResponse.json({ message: 'Ad soyad ve telefon zorunludur.' }, { status: 400 });
  }

  const record = await prisma.formSubmission.create({
    data: {
      fullName,
      phone,
      grade,
      role,
      message,
      sourcePage
    }
  });

  await writeAuditLog({
    event: 'contact_form_submit',
    actor: fullName,
    meta: { id: record.id, sourcePage: sourcePage ?? 'unknown' }
  });

  return NextResponse.json({ ok: true });
}
