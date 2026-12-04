'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, X } from 'lucide-react';

import type { NavItem } from '@/data/site-content';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
};

export function MobileMenu({ open, onClose, navItems }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[65] bg-[#0b1016]/60 backdrop-blur-md md:hidden"
        >
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-5 max-h-[calc(100dvh-2.5rem)] overflow-y-auto rounded-[1.75rem] border border-white/15 bg-[#121922] p-5 text-white shadow-[0_24px_70px_rgba(15,23,42,0.35)]"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#ff9a70]">Fabrika Eğitim Akademi</p>
                <p className="mt-1 text-sm font-semibold text-white">Keşfet</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/30 p-2 text-white/80 transition hover:text-white"
                aria-label="Menüyü kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="grid gap-2 sm:grid-cols-2">
                    {navItems.map((item) =>
                      item.children?.length ? (
                        <Accordion key={item.href} type="single" collapsible className="rounded-xl border border-white/10 bg-white/[0.03]">
                          <AccordionItem value={`${item.href}-sub`} className="border-none bg-transparent">
                            <AccordionTrigger className="px-3 py-2 text-sm text-white">{item.label}</AccordionTrigger>
                            <AccordionContent className="px-3 pb-3">
                              <div className="space-y-2">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={onClose}
                                    className="block rounded-lg border border-white/10 px-3 py-2 text-xs text-white/80 transition hover:border-white/30 hover:bg-white/10"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onClose}
                          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium transition hover:border-[#ff9a70]/60 hover:bg-white/10"
                        >
                          {item.label}
                          <ArrowRight className="h-4 w-4 text-white/45 transition group-hover:translate-x-0.5 group-hover:text-[#ff9a70]" />
                        </Link>
                      )
                    )}
            </nav>
            <div className="mt-6">
              <Button href="/iletisim" size="lg" className="w-full gap-2" onClick={onClose}>
                <Sparkles className="h-4 w-4" /> Ücretsiz Seviye Analizi
              </Button>
              <Button href="/admin" variant="secondary" size="lg" className="mt-3 w-full" onClick={onClose}>
                Giriş / Panel
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
