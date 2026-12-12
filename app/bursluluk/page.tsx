import type { Metadata } from 'next';

import { ScholarshipForm } from './scholarship-form';

export const metadata: Metadata = {
  title: 'Bursluluk Sınavı Kayıt',
  description: '16-17 Ocak Tanışma ve Bursluluk Sınavı, Beşiktaş. 6-7 ve 9-10-11. sınıflar için kayıt formu.'
};

const awards = [
  ['1.', '%75 burs + 50 özel ders'],
  ['2.', '%60 burs + 40 özel ders'],
  ['3.', '%50 burs + 30 özel ders']
];

export default function ScholarshipPage() {
  return (
    <section className="bg-gradient-to-b from-white via-[#fff8f4] to-white px-4 pb-16 pt-28 md:pt-36">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff611a]">16-17 Ocak (Cumartesi-Pazar) · Beşiktaş</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-[#0b0b0b] md:text-4xl">Tanışma ve Bursluluk Sınavı</h1>
        <p className="mt-3 text-base leading-relaxed text-gray-700">
          6-7. ve 9-10-11. sınıflar için. Sınava katılım ücretsiz, sınava giren herkese <strong>%25 eğitim bursu</strong>.*
        </p>
        <ul className="mt-5 grid gap-2">
          {awards.map(([rank, text]) => (
            <li key={rank} className="flex gap-3 rounded-lg bg-[#0b0b0b] px-4 py-3 text-sm font-semibold text-white">
              <span className="text-[#ff611a]">{rank}</span>
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-gray-500">*Burs oranları sınav sonucuna göre belirlenir.</p>
        <ScholarshipForm />
      </div>
    </section>
  );
}
