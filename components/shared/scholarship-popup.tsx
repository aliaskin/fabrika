'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, CalendarDays, X } from 'lucide-react';

export function ScholarshipPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const isSignupPage = ['/bursluluk', '/kvkk'].includes(usePathname());

  useEffect(() => {
    if (isSignupPage) return;
    if (window.sessionStorage.getItem('scholarship-popup-closed') !== 'true') {
      setIsOpen(true);
    }
  }, [isSignupPage]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePopup();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const closePopup = () => {
    window.sessionStorage.setItem('scholarship-popup-closed', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1016]/70 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby="scholarship-popup-title">
      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-[1.5rem] bg-white shadow-[0_28px_90px_rgba(0,0,0,0.38)] sm:rounded-[2rem]">
        <button
          type="button"
          onClick={closePopup}
          className="sticky left-full top-3 z-10 mr-3 ml-auto grid h-10 w-10 place-items-center rounded-full bg-[#0b0b0b] text-white shadow-lg transition hover:scale-105 hover:bg-[#ff611a]"
          aria-label="Duyuruyu kapat"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="px-4 pb-4 sm:px-7 sm:pb-7">
          <div className="mx-auto -mt-6 max-w-3xl text-center sm:-mt-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fff3ec] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#d94d12]">
              <CalendarDays className="h-3.5 w-3.5" /> 16 - 17 Ocak
            </span>
            <h2 id="scholarship-popup-title" className="mt-3 text-2xl font-semibold leading-tight text-[#0b0b0b] sm:text-3xl">Tanışma ve Bursluluk Sınavı</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">6. ve 7. sınıflar ile 9, 10 ve 11. sınıflar için bursluluk sınavı başvuruları başladı.</p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5">
            <img src="/images/bursluluk-6-7-siniflar.webp" alt="6. ve 7. sınıflar tanışma ve bursluluk sınavı duyurusu" width={1086} height={1448} className="h-auto w-full rounded-xl border border-gray-200 shadow-sm" />
            <img src="/images/bursluluk-9-11-siniflar.webp" alt="9, 10 ve 11. sınıflar tanışma ve bursluluk sınavı duyurusu" width={1086} height={1448} className="h-auto w-full rounded-xl border border-gray-200 shadow-sm" />
          </div>

        </div>

        <div className="sticky bottom-0 z-10 flex flex-col items-center border-t border-gray-100 bg-white/95 px-4 pb-4 pt-3 backdrop-blur sm:px-7 sm:pb-5">
          <Link href="/bursluluk" onClick={closePopup} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ff611a] px-7 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,97,26,0.32)] transition hover:-translate-y-0.5 hover:bg-[#e95112] sm:w-auto sm:min-w-[260px]">
            Hemen Kayıt Ol <ArrowRight className="h-4 w-4" />
          </Link>
          <button type="button" onClick={closePopup} className="mt-2 text-xs font-medium text-gray-500 underline-offset-4 transition hover:text-[#d94d12] hover:underline">Daha sonra görüntüle</button>
        </div>
      </div>
    </div>
  );
}
