import type { Metadata } from 'next';

import { contactInfo } from '@/data/site-content';

export const metadata: Metadata = { title: 'KVKK Aydınlatma Metni' };

const sections: [string, string[]][] = [
  ['1. Veri sorumlusu', [`6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${contactInfo.institution} (${contactInfo.address}) tarafından aşağıda açıklanan kapsamda işlenmektedir.`]],
  ['2. İşlenen kişisel veriler', [
    'Öğrenciye ait: ad soyad, okul, sınıf, telefon numarası, seçilen sınav oturumu.',
    'Veliye ait: ad soyad, telefon numarası.',
    'Formdaki "Notlar" alanına yazdığınız bilgiler. Bu alana sağlık bilgisi gibi özel nitelikli veri yazmamanızı rica ederiz.',
    'Site kullanımına ait: IP adresi, tarayıcı bilgisi, ziyaret edilen sayfalar ve çerez benzeri tanımlayıcılar.'
  ]],
  ['3. İşleme amaçları', [
    'Tanışma ve bursluluk sınavı kaydının alınması ve oturum planlaması.',
    'Sınav, sonuç ve burs bilgilendirmesi için öğrenci veya veli ile iletişime geçilmesi.',
    'Site güvenliğinin sağlanması, ziyaret istatistiklerinin ve reklam performansının ölçülmesi.'
  ]],
  ['4. Toplama yöntemi ve hukuki sebep', ['Verileriniz internet sitemizdeki formlar ve çerez benzeri teknolojiler aracılığıyla elektronik ortamda toplanır. Kayıt verileri, talebiniz üzerine bir sözleşmenin kurulmasıyla doğrudan ilgili olması (KVKK m.5/2-c) ve ilgili kişinin temel haklarına zarar vermemek kaydıyla meşru menfaat (m.5/2-f) hukuki sebeplerine dayanılarak işlenir.']],
  ['5. Aktarım', ['Veriler, hizmetin yürütülmesi için teknik hizmet aldığımız sağlayıcılarla paylaşılır: kayıt formu ve tabloları için Google, site barındırma ve ölçümleme için Vercel, reklam ölçümü için Meta (Meta Pixel). Bu sağlayıcıların sunucuları yurt dışında bulunabilir; yurt dışına aktarım KVKK m.9 hükümlerine tabidir. Yasal zorunluluk hâlinde yetkili kamu kurumlarıyla da paylaşılabilir.']],
  ['6. Saklama süresi', ['Verileriniz işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen süreler boyunca saklanır; sürenin sonunda silinir, yok edilir veya anonim hâle getirilir.']],
  ['7. Haklarınız', [
    'KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı üçüncü kişileri öğrenme, otomatik analiz sonucuna itiraz etme ve zararınızın giderilmesini talep etme haklarına sahipsiniz.',
    `Başvurularınızı ${contactInfo.address} adresine yazılı olarak veya ${contactInfo.email} e-posta adresine iletebilirsiniz. Başvurular en geç 30 gün içinde sonuçlandırılır.`
  ]],
  ['8. 18 yaşından küçükler', ['18 yaşından küçük öğrencilere ait bilgilerin, velisi veya yasal temsilcisi tarafından ya da onun bilgisi ve onayı ile gönderilmesi gerekir.']]
];

export default function KvkkPage() {
  return (
    <section className="bg-white px-4 pb-16 pt-28 md:pt-36">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold leading-tight text-[#0b0b0b]">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
        {sections.map(([title, paragraphs]) => (
          <div key={title} className="mt-6">
            <h2 className="text-lg font-semibold text-[#0b0b0b]">{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-sm leading-relaxed text-gray-700">{paragraph}</p>
            ))}
          </div>
        ))}
      </article>
    </section>
  );
}
