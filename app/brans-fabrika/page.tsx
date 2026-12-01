import type { Metadata } from 'next';
import { ArrowUpRight, Atom, BookOpenText, Calculator, CheckCircle2, FlaskConical, Leaf, MessageCircle } from 'lucide-react';

import { Container } from '@/components/shared/container';
import { MotionReveal } from '@/components/shared/motion-reveal';
import { contactInfo } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Branş Fabrika | Fabrika Eğitim Akademi',
  description: 'Matematik, fizik, Türkçe, kimya ve biyoloji özel dersleri için bilgi alın.'
};

const subjects = [
  { name: 'Matematik', icon: Calculator, note: 'Temel kazanımlardan ileri düzey soru çözümüne, öğrencinin seviyesine uygun birebir ders planı.' },
  { name: 'Fizik', icon: Atom, note: 'Kavramları anlaşılır hale getiren konu anlatımı ve düzenli soru pratiğiyle fizik desteği.' },
  { name: 'Türkçe', icon: BookOpenText, note: 'Dil bilgisi, okuduğunu anlama ve paragraf çalışmalarını hedefe göre yapılandıran dersler.' },
  { name: 'Kimya', icon: FlaskConical, note: 'Konu eksiğini belirleyip öğrenmeyi soru çözümü ve tekrarlarla pekiştiren birebir çalışma.' },
  { name: 'Biyoloji', icon: Leaf, note: 'Kavramları ilişkilendirerek öğrenme, konu tekrarları ve sınav odaklı soru pratiği.' }
];

export default function BranşFabrikaPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-white via-[#fff8f4] to-white pb-14 pt-28 md:pb-20 md:pt-36">
        <Container>
          <MotionReveal>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Fabrika Eğitim Akademi</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#0b0b0b] md:text-6xl">Branş Fabrika</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-700">İhtiyacınıza uygun branşı seçin; özel ders içeriği, öğrencinin seviyesi ve hedefi doğrultusunda birlikte planlansın.</p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-white pb-16 md:pb-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;
              const message = encodeURIComponent(`Merhaba, ${subject.name} özel dersi hakkında bilgi almak istiyorum.`);
              return (
                <MotionReveal key={subject.name} delay={index * 0.04}>
                  <article className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-[#ff611a]/60 hover:shadow-[0_18px_36px_rgba(255,97,26,0.1)]">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#fff3ec] text-[#ff611a]"><Icon className="h-6 w-6" /></span>
                    <h2 className="mt-5 text-2xl font-semibold text-[#0b0b0b]">{subject.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{subject.note}</p>
                    <a href={`${contactInfo.whatsappHref}?text=${message}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#ff611a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e95112]">
                      <MessageCircle className="h-4 w-4" /> Bilgi Al <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
          <p className="mt-8 flex items-start gap-2 rounded-lg border border-[#ff611a]/20 bg-[#fff8f4] p-4 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff611a]" />Dersin sınıf seviyesi, uygun günleri ve hedefi WhatsApp görüşmesinde netleştirilir. Ücret ve program bilgisi için ilgili branştan mesaj gönderebilirsiniz.</p>
        </Container>
      </section>
    </>
  );
}
