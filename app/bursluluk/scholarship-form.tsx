'use client';

import { FormEvent, useRef, useState } from 'react';

// Kayıtlar mevcut Google Form'a yazılır; entry numaraları formdaki sorulara aittir.
// Formda soru silinip yeniden eklenirse bu numaralar da güncellenmelidir.
const formUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSd-tEmFSC9HhwiwznvGz7-Zvvco3hU2j_tpgurmLeVis8tSpA/formResponse';

const sessions = ['Cumartesi I. Oturum 10.00', 'Cumartesi II. Oturum 14.30', 'Pazar I. Oturum 10.00', 'Pazar II. Oturum 14.30'];
const grades = ['6. Sınıf', '7. Sınıf', '9. Sınıf', '10. Sınıf', '11. Sınıf'];

const fields = {
  studentName: 'entry.2005620554',
  school: 'entry.235719607',
  studentPhone: 'entry.1045781291',
  grade: 'entry.1065046570',
  session: 'entry.2054167580',
  parentName: 'entry.1166974658',
  parentPhone: 'entry.2046125978',
  notes: 'entry.839337160'
};

// 05xx xxx xx xx, +90 5xx ... veya 5xx ... biçimleri
const phonePattern = /^(90|0)?5\d{9}$/;

const inputClass =
  'mt-1 h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-[#0b0b0b] outline-none focus:border-[#ff611a] focus:ring-2 focus:ring-[#ff611a]/30';

export function ScholarshipForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const locked = useRef(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (locked.current) return;

    const data = new FormData(event.currentTarget);
    for (const name of [fields.studentPhone, fields.parentPhone]) {
      if (!phonePattern.test(String(data.get(name)).replace(/\D/g, ''))) {
        setError('Lütfen geçerli bir cep telefonu numarası girin (05xx xxx xx xx).');
        return;
      }
    }

    locked.current = true;
    setError('');
    setStatus('sending');

    try {
      // no-cors: Google yanıtı okunamaz, yalnızca ağ hataları yakalanır.
      await fetch(formUrl, { method: 'POST', mode: 'no-cors', body: data });
    } catch {
      locked.current = false;
      setStatus('idle');
      setError('Kayıt gönderilemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.');
      return;
    }

    const eventID = `burs-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.('track', 'Lead', { content_name: 'Bursluluk Sinavi' }, { eventID });
    setStatus('done');
  };

  if (status === 'done') {
    return (
      <div role="status" className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
        <p className="text-lg font-semibold text-[#0b0b0b]">Kaydınız alındı, seans bilginizi teyit etmek için sizi arayacağız.</p>
        <a href="https://wa.me/905356899876" target="_blank" rel="noreferrer" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#25D366] px-7 text-sm font-semibold text-white">
          WhatsApp: 0535 689 98 76
        </a>
      </div>
    );
  }

  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm font-semibold text-[#0b0b0b]">
      {label}
      <input name={name} required className={inputClass} {...props} />
    </label>
  );
  const phone = { type: 'tel', inputMode: 'tel' as const, placeholder: '05xx xxx xx xx' };

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {text(fields.studentName, 'Öğrenci Adı Soyadı')}
      {text(fields.school, 'Öğrenci Okulu')}
      {text(fields.studentPhone, 'Öğrenci Telefon Numarası', phone)}
      <label className="block text-sm font-semibold text-[#0b0b0b]">
        Öğrenci Sınıfı
        <select name={fields.grade} required defaultValue="" className={inputClass}>
          <option value="" disabled>Seçiniz</option>
          {grades.map((grade) => <option key={grade}>{grade}</option>)}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-semibold text-[#0b0b0b]">Katılım sağlayacağınız oturum</legend>
        {sessions.map((session) => (
          <label key={session} className="mt-2 flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm">
            <input type="radio" name={fields.session} value={session} required className="h-4 w-4 accent-[#ff611a]" />
            {session}
          </label>
        ))}
      </fieldset>
      {text(fields.parentName, 'Veli Adı Soyadı', { autoComplete: 'name' })}
      {text(fields.parentPhone, 'Veli Telefon Numarası', { ...phone, autoComplete: 'tel' })}
      <label className="block text-sm font-semibold text-[#0b0b0b]">
        Notlar (isteğe bağlı)
        <textarea name={fields.notes} rows={3} className={`${inputClass} h-auto py-2`} />
      </label>
      <label className="flex items-start gap-3 text-sm text-gray-700">
        <input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#ff611a]" />
        <span>
          <a href="/kvkk" target="_blank" rel="noreferrer" className="font-semibold text-[#d94d12] underline">KVKK Aydınlatma Metni</a>
          ’ni okudum. Öğrencinin velisiyim veya velimin bilgisi ve onayı ile başvuruyorum.
        </span>
      </label>
      {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
      <button type="submit" disabled={status === 'sending'} className="h-12 w-full rounded-full bg-[#ff611a] text-sm font-semibold text-white disabled:opacity-60">
        {status === 'sending' ? 'Gönderiliyor…' : 'Kaydı Tamamla'}
      </button>
    </form>
  );
}
