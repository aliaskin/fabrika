import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';

async function getRequestMeta() {
  const h = await headers();
  return {
    ip: h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null,
    userAgent: h.get('user-agent') ?? null
  };
}

export async function isRateLimited(event: string, limit: number, minutes: number) {
  const { ip } = await getRequestMeta();
  if (!ip) return false;
  try {
    const count = await prisma.auditLog.count({
      where: { event, ip, createdAt: { gte: new Date(Date.now() - minutes * 60_000) } }
    });
    return count >= limit;
  } catch {
    return false;
  }
}

export async function writeAuditLog({
  event,
  actor,
  meta
}: {
  event: string;
  actor?: string | null;
  meta?: Record<string, unknown> | null;
}) {
  const { ip, userAgent } = await getRequestMeta();
  try {
    await prisma.auditLog.create({
      data: {
        event,
        actor: actor ?? null,
        ip,
        userAgent,
        meta: meta ? JSON.stringify(meta) : null
      }
    });
  } catch (error) {
    console.error('AUDIT LOG ERROR:', error);
  }
}
