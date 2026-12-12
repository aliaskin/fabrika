import { NextRequest, NextResponse } from 'next/server';

// Admin, öğretmen ve öğrenci panelleri geçici olarak kapalı.
// Panelleri yeniden açmak için bu dosyayı silmek (ve "Giriş" bağlantılarını geri eklemek) yeterli.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Herkese açık sayfaların kullandığı okumalar açık kalır.
  const isPublicRead = req.method === 'GET' && (pathname === '/api/cms' || pathname === '/api/winners');
  if (isPublicRead) return NextResponse.next();

  // Site her sayfada oturumu sorar; herkes için "oturum yok" döner.
  if (pathname === '/api/admin/session' || pathname === '/api/auth/session') {
    return NextResponse.json({ isAdmin: false, role: null, username: null });
  }

  return new NextResponse('Sayfa bulunamadı.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/teacher/:path*',
    '/student/:path*',
    '/api/admin/:path*',
    '/api/auth/:path*',
    '/api/teacher/:path*',
    '/api/student/:path*',
    '/api/cms/:path*',
    '/api/winners/:path*'
  ]
};
