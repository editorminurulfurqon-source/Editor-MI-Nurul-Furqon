import { ArrowRight } from 'lucide-react';
import { SCHOOL_INFO } from '../data/madrasahData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  return (
    <section id="beranda" className="pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              {/* Quiet unboxed metadata kicker — zero pill */}
              <p className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-5 tabular-nums">
                {SCHOOL_INFO.accreditation} · NPSN {SCHOOL_INFO.npsn} · Berdiri {SCHOOL_INFO.established} · Jatisampurna, Bekasi
              </p>

              <h1
                className="font-serif font-medium text-stone-900 tracking-tight leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Madrasah Mutu, Madrasah Dunia.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl mb-8">
                Pusat pendidikan dasar Islam di bawah naungan Yayasan Pendidikan Islam Silaturrahim yang memadukan{' '}
                <span className="text-stone-900 font-medium">Kurikulum Berbasis Cinta (KBC)</span>, pembiasaan akhlakul karimah, dan penguasaan sains serta literasi modern.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigateSection('ppdb')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-emerald-900 rounded-md hover:bg-emerald-950 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Daftar PPDB 2026/2027</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('program')}
                  className="inline-flex items-center py-2 text-sm font-medium text-stone-800 border-b border-stone-300 hover:border-emerald-900 hover:text-emerald-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pelajari Program &amp; KBC
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-200 grid grid-cols-3 gap-4">
              <div>
                <div className="font-serif text-2xl font-semibold text-stone-900 tabular-nums">57+ Tahun</div>
                <div className="text-xs text-stone-500 mt-0.5">Mengabdi sejak 1969</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-semibold text-stone-900 tabular-nums">Peringkat A</div>
                <div className="text-xs text-stone-500 mt-0.5">Akreditasi BAN-SM</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-semibold text-stone-900 tabular-nums">8 Klub</div>
                <div className="text-xs text-stone-500 mt-0.5">Ekstrakurikuler aktif</div>
              </div>
            </div>
          </div>

          {/* Right Media Column — matched height with items-stretch */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 min-h-[300px] lg:min-h-[430px] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
              <SafeImage
                src={SCHOOL_INFO.images.heroCampus}
                alt="Siswa-siswi Madrasah Ibtidaiyah Nurul Furqon berjalan ceria di halaman sekolah pada pagi hari"
                className="w-full h-full object-cover object-bottom lg:h-full"
                fallbackTitle="Kampus MI Nurul Furqon"
              />
            </figure>
            <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
              Suasana pagi lingkungan belajar ramah anak di Jl. Masjid Silaturrahim No. 06, Jatikarya.
            </figcaption>
          </div>
        </div>

        {/* Full-Width Operational Utility Strip below Hero Split */}
        <div className="mt-10 pt-5 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="block text-xs uppercase tracking-wider text-stone-400">Jam Belajar</span>
            <span className="text-stone-800 font-medium tabular-nums">{SCHOOL_INFO.hours}</span>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-stone-400">Pendekatan Kurikulum</span>
            <span className="text-stone-800 font-medium">Kemenag RI &amp; Kurikulum Berbasis Cinta</span>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-stone-400">Layanan PPDB</span>
            <span className="text-stone-800 font-medium">Gelombang I Dibuka · Jalur Reguler &amp; Prestasi</span>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-wider text-stone-400">Lokasi Madrasah</span>
            <span className="text-stone-800 font-medium">{SCHOOL_INFO.shortAddress}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
