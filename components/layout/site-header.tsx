'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronDown, LayoutDashboard, LogIn, Menu, PhoneCall, Sparkles, UserCircle } from 'lucide-react';

import { BrandMark } from '@/components/shared/brand-mark';
import { Container } from '@/components/shared/container';
import { Magnetic } from '@/components/shared/magnetic';
import { Button } from '@/components/ui/button';
import { contactInfo, navigation } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { MobileMenu } from '@/components/layout/mobile-menu';
import { useAdmin } from '@/components/admin/admin-provider';

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const { role } = useAdmin();
  const isPanelPath = pathname.startsWith('/admin') || pathname.startsWith('/teacher') || pathname.startsWith('/student');
  const panelHref = role === 'teacher' ? '/teacher' : role === 'student' ? '/student' : '/admin';
  const panelNavItems =
    role === 'teacher'
      ? [
          { label: 'Dashboard', href: '/teacher' },
          { label: 'Ödevler', href: '/teacher/assignments' },
          { label: 'Yeni Ödev', href: '/teacher/assignments/new' }
        ]
      : role === 'student'
        ? [
            { label: 'Dashboard', href: '/student' },
            { label: 'Ödevlerim', href: '/student/assignments' },
            { label: 'Denemelerim', href: '/student/exam-results' },
            { label: 'Ders Programım', href: '/student/study-plan' }
          ]
        : role === 'admin' && isPanelPath
          ? [
              { label: 'Panel', href: '/admin' },
              { label: 'Kullanıcılar', href: '/admin/users' },
              { label: 'Öğretmenler', href: '/admin/teachers' },
              { label: 'Öğrenciler', href: '/admin/students' },
              { label: 'Denemeler', href: '/admin/exam-results' },
              { label: 'Programlar', href: '/admin/study-plans' },
              { label: 'Audit', href: '/admin/loglar' }
            ]
          : navigation;
  const navItems = role === 'teacher' || role === 'student' || (role === 'admin' && isPanelPath) ? panelNavItems : navigation;
  const isPublicNavigation = !role || !isPanelPath;
  const primaryDesktopItems = isPublicNavigation
    ? navItems.filter((item) => ['/', '/programlar', '/hizmetler', '/brans-fabrika'].includes(item.href))
    : navItems;
  const moreDesktopItems = isPublicNavigation
    ? navItems.filter((item) => !['/', '/programlar', '/hizmetler', '/brans-fabrika'].includes(item.href))
    : [];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 pt-2 transition-all duration-300 md:pt-3'
        )}
      >
        <Container size="wide">
          <div
            className={cn(
              'flex items-center gap-2 rounded-[1.4rem] border px-3 py-2.5 transition-all duration-300 md:px-4 backdrop-blur-xl',
              isScrolled
                ? 'border-[#ff611a]/20 bg-white/95 shadow-[0_14px_40px_rgba(15,23,42,0.12)] ring-1 ring-black/5'
                : 'border-white/70 bg-white/75 shadow-[0_8px_30px_rgba(15,23,42,0.04)]'
            )}
          >
            <BrandMark className="w-[138px] shrink-0 lg:w-[150px] xl:w-[164px]" href={role === 'teacher' || role === 'student' ? panelHref : '/'} />

            <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
              <div className="flex items-center rounded-full border border-gray-200/80 bg-[#fafafa] p-1 shadow-inner shadow-black/[0.02]">
              {primaryDesktopItems.map((item) => {
                const active = pathname === item.href || item.children?.some((child) => child.href === pathname);
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={cn(
                        'relative inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-semibold transition xl:px-3',
                        active ? 'text-[#d94d12]' : 'text-gray-600 hover:bg-white hover:text-[#0b0b0b]'
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="active-pill"
                          className="absolute inset-0 -z-10 rounded-full border border-[#ff611a]/20 bg-white shadow-[0_2px_7px_rgba(15,23,42,0.08)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      ) : null}
                      {item.label}
                      {item.children?.length ? <ChevronDown className="h-3.5 w-3.5" /> : null}
                    </Link>

                    {item.children?.length ? (
                      <div className="pointer-events-none absolute left-0 top-full z-40 w-64 translate-y-1 pt-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                        <div className="rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_14px_36px_rgba(0,0,0,0.12)]">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                'block rounded-xl px-3 py-2 text-sm transition',
                                pathname === child.href
                                  ? 'bg-[#ff611a]/10 text-[#ff611a]'
                                  : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
              {moreDesktopItems.length ? (
                <div className="group relative">
                  <button type="button" className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-semibold transition xl:px-3', moreDesktopItems.some((item) => pathname === item.href) ? 'bg-white text-[#d94d12] shadow-[0_2px_7px_rgba(15,23,42,0.08)]' : 'text-gray-600 hover:bg-white hover:text-[#0b0b0b]')}>
                    Keşfet <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                  </button>
                  <div className="pointer-events-none absolute right-0 top-full z-40 w-56 translate-y-1 pt-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.16)]">
                      {moreDesktopItems.map((item) => (
                        <Link key={item.href} href={item.href} className={cn('block rounded-xl px-3 py-2.5 text-sm font-medium transition', pathname === item.href ? 'bg-[#fff3ec] text-[#d94d12]' : 'text-gray-600 hover:bg-gray-50 hover:text-[#0b0b0b]')}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
              </div>
            </nav>

            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              {role ? (
              <Link
                href={panelHref}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#ff611a]/25 bg-white px-3 text-xs font-semibold text-[#d94d12] transition hover:border-[#ff611a]/45 hover:bg-[#fff3ec]"
              >
                {role ? <UserCircle className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
                {role ? 'Panel' : 'Giriş'}
              </Link>
              ) : null}
              {!role ? (
                <>
                  <Magnetic>
                    <Button href="/iletisim" variant="primary" className="h-10 gap-1.5 px-3 text-xs shadow-[0_10px_30px_rgba(255,97,26,0.32)] xl:px-4">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span className="hidden xl:inline">Ücretsiz Seviye Analizi</span>
                      <span className="xl:hidden">Analiz</span>
                    </Button>
                  </Magnetic>
                  <a
                    href={contactInfo.phoneHref}
                    className="grid h-10 w-10 place-items-center rounded-full border border-gray-200 text-gray-700 transition hover:border-[#ff611a] hover:bg-[#fff3ec] hover:text-[#d94d12]"
                    aria-label="Fabrika Eğitim Akademi'yi ara"
                    title="Ara"
                  >
                    <PhoneCall className="h-4 w-4" />
                  </a>
                </>
              ) : (
                <Link
                  href={panelHref}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#ff611a] px-4 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,97,26,0.25)]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Hesabım
                </Link>
              )}
            </div>

            <button
              type="button"
              className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:border-[#ff611a]/40 hover:bg-[#fff3ec] hover:text-[#d94d12] lg:hidden"
              onClick={() => setOpenMenu(true)}
              aria-label="Menüyü aç"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={openMenu} onClose={() => setOpenMenu(false)} navItems={navItems} />
    </>
  );
}
