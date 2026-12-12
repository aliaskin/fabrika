import { NextResponse } from 'next/server';

import { isRateLimited, writeAuditLog } from '@/lib/audit';

// Kayıtlar mevcut Google Form'a yazılır; entry numaraları formdaki sorulara aittir.
// Formda soru silinip yeniden eklenirse bu numaralar da güncellenmelidir.
const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd-tEmFSC9HhwiwznvGz7-Zvvco3hU2j_tpgurmLeVis8tSpA/formResponse';

const FIELDS = [
  'entry.2005620554',
  'entry.235719607',
  'entry.1045781291',
  'entry.1065046570',
  'entry.2054167580',
  'entry.1166974658',
  'entry.2046125978',
  'entry.839337160'
];

export async function POST(req: Request) {
  // Aynı ağdan (ör. okul) birkaç kayıt gelebileceği için sınır geniş tutuldu.
  if (await isRateLimited('scholarship_signup', 20, 10)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const input = await req.formData().catch(() => null);
  if (!input) return NextResponse.json({ ok: false }, { status: 400 });

  const body = new URLSearchParams();
  for (const field of FIELDS) {
    const value = input.get(field);
    if (typeof value === 'string') body.set(field, value.trim().slice(0, 500));
  }

  // Google eksik veya geçersiz kayıtta 200 dışında bir kod döner.
  const response = await fetch(FORM_URL, { method: 'POST', body, cache: 'no-store' }).catch(() => null);
  if (!response?.ok) {
    console.error('SCHOLARSHIP SIGNUP ERROR:', response?.status ?? 'network');
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  await writeAuditLog({ event: 'scholarship_signup' });
  return NextResponse.json({ ok: true });
}
