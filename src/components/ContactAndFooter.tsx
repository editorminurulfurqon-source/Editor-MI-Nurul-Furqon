import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/madrasahData';

interface ContactAndFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function ContactAndFooter({ onNavigateSection }: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Kunjungan & Observasi Kampus');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, nomor kontak, serta pesan Anda.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <>
      <section id="kontak" className="py-16 lg:py-24 bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Contact Information */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
                06. Lokasi &amp; Layanan Informasi
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight mb-5">
                Kunjungi Kampus Kami di Jatisampurna
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-8">
                Kami mengundang orang tua dan calon wali murid untuk melihat langsung ruang kelas, fasilitas ibadah, serta berdialog dengan tim pendidik MI Nurul Furqon.
              </p>

              <dl className="space-y-5 border-t border-stone-200 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-emerald-900 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-stone-400">Alamat Resmi</dt>
                    <dd className="text-stone-800 mt-0.5 leading-relaxed">{SCHOOL_INFO.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-emerald-900 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-stone-400">Telepon Kantor</dt>
                    <dd className="text-stone-800 font-medium mt-0.5 tabular-nums">
                      {SCHOOL_INFO.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-emerald-900 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-stone-400">Pos-el &amp; Kanal Resmi</dt>
                    <dd className="text-stone-800 mt-0.5 break-all">{SCHOOL_INFO.email}</dd>
                    <dd className="text-xs text-stone-500 mt-1">
                      Instagram: {SCHOOL_INFO.instagram} · Situs: {SCHOOL_INFO.website}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right: Parent Inquiry / Visit Booking Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-medium text-stone-900 mb-2">
                  Kirim Pertanyaan atau Jadwalkan Kunjungan
                </h3>
                <p className="text-sm text-stone-600 mb-6">
                  Sampaikan pertanyaan mengenai kurikulum, mutasi siswa, atau jadwal kunjungan langsung ke madrasah.
                </p>

                {submitted ? (
                  <div className="border border-emerald-900/30 bg-[#FAF9F5] rounded-lg p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-800 mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-medium text-stone-900">Pesan Anda Telah Diterima</div>
                        <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                          Terima kasih telah menghubungi tata usaha {SCHOOL_INFO.name}. Staf informasi kami akan merespons pada jam kerja ({SCHOOL_INFO.hours}).
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-4 text-xs font-medium text-emerald-900 border-b border-emerald-900/40 hover:border-emerald-900 cursor-pointer"
                        >
                          Kirim pesan lain
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-stone-700 mb-1.5">
                          Nama Orang Tua / Pengirim
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Nama lengkap Anda"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-medium text-stone-700 mb-1.5">
                          Nomor Telepon / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="08xx-xxxx-xxxx"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Keperluan
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-stone-300 rounded-md text-stone-900"
                      >
                        <option value="Kunjungan & Observasi Kampus">Kunjungan &amp; Observasi Kampus</option>
                        <option value="Informasi PPDB & Biaya Pendidikan">Informasi PPDB &amp; Biaya Pendidikan</option>
                        <option value="Mutasi / Pindahan Siswa">Mutasi / Pindahan Siswa</option>
                        <option value="Kerja Sama & Layanan Tata Usaha">Kerja Sama &amp; Layanan Tata Usaha</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Pesan Anda
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tuliskan pertanyaan atau rencana waktu kunjungan Anda..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F5] border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                    </div>

                    {error && <p className="text-xs text-red-700">{error}</p>}

                    <div className="pt-1 flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-900 rounded-md hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Kirim Pesan
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET INSTITUTIONAL FOOTER */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-serif text-lg font-semibold text-stone-900">
              {SCHOOL_INFO.name}
            </div>
            <p className="text-xs text-stone-500 mt-1 tabular-nums">
              {SCHOOL_INFO.formalName} · {SCHOOL_INFO.foundation} · NPSN {SCHOOL_INFO.npsn}
            </p>
          </div>

          <nav aria-label="Navigasi kaki halaman" className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-600">
            <button
              type="button"
              onClick={() => onNavigateSection('profil')}
              className="hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              Profil
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('program')}
              className="hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              Program
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('berita')}
              className="hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              Berita
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('galeri')}
              className="hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              Galeri
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ppdb')}
              className="hover:text-stone-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              PPDB Online
            </button>
          </nav>

          <div className="text-xs text-stone-400">
            © 2026 {SCHOOL_INFO.name}. Jatisampurna, Kota Bekasi.
          </div>
        </div>
      </footer>
    </>
  );
}
