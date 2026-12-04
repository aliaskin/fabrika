import type { Metadata } from 'next';
import { ArrowUpRight, BookOpenCheck, Brain, CheckCircle2, HeartHandshake, MessageCircle, Sparkles } from 'lucide-react';

import { Container } from '@/components/shared/container';
import { MotionReveal } from '@/components/shared/motion-reveal';
import { contactInfo } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Maarif Modeli Nedir? | Fabrika Eğitim Akademi',
  description:
    'Türkiye Yüzyılı Maarif Modeli’nin öğrenci, beceri, değer ve öğrenme yaklaşımını inceleyin.'
};

const components = [
  {
    title: 'Yetkin ve erdemli öğrenci',
    text: 'Model, akademik bilgi ve becerilerin yanında öğrencinin karakter gelişimini, sosyal sorumluluğunu ve iyi oluşunu birlikte ele alır.',
    icon: HeartHandshake
  },
  {
    title: 'Beceri odaklı öğrenme',
    text: 'Bilgiyi ezberlemek yerine kullanma, yorumlama, problem çözme ve farklı durumlara aktarabilme becerileri desteklenir.',
    icon: Brain
  },
  {
    title: 'Erdem, değer ve eylem',
    text: 'Değerler, öğrencinin günlük yaşamdaki tutumları ve davranışlarıyla ilişkilendirilir; öğrenme sürecinin doğal bir parçası hâline gelir.',
    icon: Sparkles
  },
  {
    title: 'Süreç odaklı değerlendirme',
    text: 'Öğrencinin yalnızca ulaştığı sonuç değil; gelişim süreci, çabası, katılımı ve öğrenme yolculuğu da dikkate alınır.',
    icon: BookOpenCheck
  }
];

const classroomSteps = [
  'Konuya öğrencinin ön bilgilerini ve merakını harekete geçiren sorularla başlamak',
  'Kavramları gerçek hayatla ilişkilendiren etkinlikler ve örneklerle derinleştirmek',
  'Öğrencinin düşünmesini, üretmesini ve öğrendiklerini kullanmasını desteklemek',
  'Farklı öğrenme ihtiyaçlarına göre çalışma yöntemini ve geri bildirimi uyarlamak'
];

export default function MaarifModeliPage() {
  const whatsappMessage = encodeURIComponent('Merhaba, Maarif Modeli’ne uygun eğitim yaklaşımınız hakkında bilgi almak istiyorum.');

  return (
    <>
      <section className="bg-gradient-to-b from-white via-[#fff8f4] to-white pb-14 pt-28 md:pb-20 md:pt-36">
        <Container>
          <MotionReveal>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Eğitim yaklaşımımız</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#0b0b0b] md:text-6xl">Maarif Modeli nedir?</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-700">
                Türkiye Yüzyılı Maarif Modeli; öğrencinin bilgiyi öğrenmesinin yanı sıra, becerilerini geliştirmesini, değerlerini davranışlarına yansıtmasını ve bütüncül biçimde gelişmesini hedefleyen eğitim yaklaşımıdır.
              </p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <MotionReveal>
              <div className="rounded-lg border border-[#ff611a]/20 bg-[#fff8f4] p-7 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Kısaca</p>
                <p className="mt-4 text-2xl font-semibold leading-relaxed text-[#0b0b0b]">
                  Amaç; bilgi sahibi olmanın yanında, öğrendiğini hayata taşıyabilen, sorumluluk alan ve gelişimini sürdüren öğrenciler yetiştirmektir.
                </p>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.08}>
              <div>
                <h2 className="text-3xl font-semibold leading-tight text-[#0b0b0b] md:text-4xl">Bütüncül bir öğrenme anlayışı</h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600">
                  <p>Maarif Modeli, akademik gelişimi öğrencinin zihinsel, duygusal, sosyal ve ahlaki gelişiminden bağımsız görmez. Öğrencinin ilgi alanları, öğrenme hızı ve ihtiyaçları öğretim sürecinde dikkate alınır.</p>
                  <p>Bu yaklaşımda dersler; bilgi, beceri, eğilim, değer ve gerçek yaşam bağlantılarıyla birlikte planlanır. Böylece öğrenci konuyu yalnızca sınav için değil, anlamlandırmak ve kullanmak için öğrenir.</p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-gray-100 bg-[#fafafa] py-16 md:py-24">
        <Container>
          <MotionReveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Modelin öne çıkanları</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#0b0b0b] md:text-4xl">Öğrenmenin dört tamamlayıcı yönü</h2>
            </div>
          </MotionReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {components.map(({ title, text, icon: Icon }, index) => (
              <MotionReveal key={title} delay={index * 0.05}>
                <article className="h-full rounded-lg border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#fff3ec] text-[#ff611a]"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-xl font-semibold text-[#0b0b0b]">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <MotionReveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Fabrika’da nasıl ele alıyoruz?</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#0b0b0b] md:text-4xl">Öğrencinin ihtiyacına göre planlanan takip</h2>
                <p className="mt-5 text-base leading-relaxed text-gray-600">Ders, deneme, özel ders ve koçluk çalışmalarında öğrencinin konu eksiğini, çalışma alışkanlığını ve hedefini birlikte değerlendiririz. Planı düzenli gözden geçirir, gelişimini görünür hâle getiririz.</p>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.08}>
              <ul className="space-y-3 rounded-lg border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                {classroomSteps.map((step) => <li key={step} className="flex gap-3 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ff611a]" /><span>{step}</span></li>)}
              </ul>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-[#ff611a]/20 bg-[#fff8f4] py-16 md:py-20">
        <Container>
          <MotionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">Bilgi ve kayıt görüşmesi</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#0b0b0b] md:text-4xl">Maarif Modeli’ne uygun eğitim için ulaşın</h2>
              <p className="mt-5 text-base leading-relaxed text-gray-600">Öğrencinizin sınıfı, hedefi ve ihtiyaç duyduğu destek için WhatsApp üzerinden bizimle iletişime geçin. Size uygun çalışma modelini birlikte değerlendirelim.</p>
              <a href={`${contactInfo.whatsappHref}?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ff611a] px-7 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,97,26,0.3)] transition hover:-translate-y-0.5 hover:bg-[#e95112]">
                <MessageCircle className="h-4 w-4" /> WhatsApp’tan Ulaşın <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}
