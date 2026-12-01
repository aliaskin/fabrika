import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { Container } from '@/components/shared/container';
import { MotionReveal } from '@/components/shared/motion-reveal';
import { contactInfo, services } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Hizmetler | Fabrika Eğitim Akademi',
  description:
    'Kütüphane, deneme kulübü, özel ders, koçluk, LGS ve YKS hazırlık hizmetlerini detaylı inceleyin.'
};

const serviceDetails: Record<string, { intro: string; details: string[]; fit: string }> = {
  Kütüphane: {
    intro: 'Dikkat dağıtıcı unsurlardan uzak, düzenli çalışmayı günlük rutine dönüştüren takipli bir çalışma alanı.',
    details: ['Sessiz ve planlı çalışma ortamı', 'Günlük çalışma hedefleri ve devam takibi', 'İhtiyaç halinde öğretmen ve koç desteği'],
    fit: 'Evde çalışırken odağını korumakta zorlanan ve düzenli çalışma alışkanlığı kazanmak isteyen öğrenciler.'
  },
  'Deneme Kulübü': {
    intro: 'Düzenli deneme uygulamalarıyla öğrencinin seviyesini görünür kılan, sonuçları aksiyona dönüştüren takip süreci.',
    details: ['Haftalık deneme ve sınav pratiği', 'Sonuçların ders ve konu bazında analizi', 'Eksik konulara yönelik çalışma önerileri'],
    fit: 'Sınav pratiğini artırmak, süre yönetimini geliştirmek ve ilerlemesini ölçmek isteyen LGS ve YKS öğrencileri.'
  },
  'Özel Ders': {
    intro: 'Dersin temposu ve içeriği öğrencinin seviyesine, hedeflerine ve ihtiyaç duyduğu desteğe göre şekillenir.',
    details: ['Öğrencinin ihtiyacını belirlemeye yönelik ön görüşme', 'Konu anlatımı ve soru çözümünün dengeli ilerlemesi', 'Ders sonrasında eksiklerin ve sonraki adımın takibi'],
    fit: 'Belirli konularda desteğe ihtiyaç duyan veya sınava kişiye özel bir planla hazırlanmak isteyen öğrenciler.'
  },
  Koçluk: {
    intro: 'Haftalık plan, hedef belirleme ve düzenli görüşmelerle öğrencinin çalışma sürecini sürdürülebilir hale getirir.',
    details: ['Ulaşılabilir haftalık hedefler belirleme', 'Programı ve gerçekleşen çalışmaları birlikte değerlendirme', 'Motivasyon, zaman yönetimi ve sınav süreci takibi'],
    fit: 'Ne çalışacağını planlamakta, programı sürdürmekte veya hedeflerine göre ilerlemesini takip etmekte zorlanan öğrenciler.'
  },
  'LGS Hazırlık': {
    intro: '7. ve 8. sınıflar için okul başarısını destekleyen ve LGS kazanımlarına sistemli şekilde hazırlayan çalışma modeli.',
    details: ['Kazanım ve konu eksiklerinin düzenli takibi', 'Yeni nesil soru ve deneme pratiği', 'Öğrenci gelişiminin veliyle paylaşılması'],
    fit: '7. sınıfta sağlam temel kurmak veya 8. sınıfta LGS hazırlığını planlı biçimde sürdürmek isteyen öğrenciler.'
  },
  'YKS Hazırlık': {
    intro: '11, 12 ve mezun öğrenciler için TYT-AYT çalışmalarını hedefe ve sınav takvimine göre planlayan hazırlık süreci.',
    details: ['TYT ve AYT konularını dengeli planlama', 'Branş denemeleri ve sonuç analizi', 'Eksik konulara, soru pratiğine ve sınav stratejisine odaklanma'],
    fit: 'Üniversite hedefi doğrultusunda düzenli konu takibi, deneme pratiği ve çalışma planı isteyen öğrenciler.'
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-white via-[#fff8f4] to-white pb-14 pt-28 md:pb-20 md:pt-36">
        <Container>
          <MotionReveal>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Fabrika Eğitim Akademi</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#0b0b0b] md:text-6xl">Hizmetlerimiz</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-700">
                LGS ve YKS sürecini destekleyen temel hizmetler. Her başlık öğrencinin seviyesine, hedeflerine ve ihtiyaç duyduğu takip yoğunluğuna göre birlikte planlanır.
              </p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-white pb-16 md:pb-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <MotionReveal key={service.title} delay={index * 0.04}>
                <Link href={`#${service.title.toLowerCase().replaceAll(' ', '-')}`} className="group block h-full rounded-lg border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-[#ff611a]/60 hover:shadow-[0_18px_36px_rgba(255,97,26,0.1)]">
                  <span className="inline-flex rounded-full bg-[#fff3ec] px-3 py-1 text-xs font-semibold text-[#ff611a]">{service.badge}</span>
                  <h2 className="mt-4 text-xl font-semibold text-[#0b0b0b]">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{service.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#ff611a]">Hizmeti incele <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-gray-100 bg-[#fafafa] py-16 md:py-24">
        <Container>
          <div className="space-y-6">
            {services.map((service, index) => {
              const detail = serviceDetails[service.title];
              const id = service.title.toLowerCase().replaceAll(' ', '-');
              return (
                <MotionReveal key={service.title} delay={index * 0.03}>
                  <article id={id} className="scroll-mt-28 rounded-lg border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-8">
                    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">{service.badge} hizmeti</p>
                        <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#0b0b0b]">{service.title}</h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-600">{detail.intro}</p>
                        <p className="mt-5 rounded-lg border border-[#ff611a]/20 bg-[#fff8f4] p-4 text-sm leading-relaxed text-gray-700"><strong className="text-[#0b0b0b]">Kimler için?</strong> {detail.fit}</p>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#0b0b0b]">Hizmet kapsamında</h3>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                          {detail.details.map((item) => <li key={item} className="flex gap-2 rounded-lg border border-gray-200 p-3 text-sm text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff611a]" /><span>{item}</span></li>)}
                        </ul>
                        <p className="mt-5 text-sm leading-relaxed text-gray-600">{service.description} Süreç, öğrencinin mevcut durumu ve hedefleri görüşülerek kişiye uygun şekilde planlanır.</p>
                        <a href={`${contactInfo.whatsappHref}?text=${encodeURIComponent(`Merhaba, ${service.title} hizmeti hakkında bilgi almak istiyorum.`)}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#ff611a] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#e95112] sm:w-auto">WhatsApp’tan Bilgi Al</a>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
