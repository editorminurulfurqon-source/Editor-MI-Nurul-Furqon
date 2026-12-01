import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  CORE_PROGRAMS,
  DAILY_RHYTHM,
  EXTRACURRICULARS,
  type ExtracurricularItem,
} from '../data/madrasahData';
import { SafeImage } from './SafeImage';

type ExtraFilter = 'Semua' | ExtracurricularItem['category'];

const EXTRA_FILTERS: ExtraFilter[] = [
  'Semua',
  'Keagamaan',
  'Akademik',
  'Seni & Budaya',
  'Kepanduan & Olahraga',
];

export function ProgramsSection() {
  const [selectedFilter, setSelectedFilter] = useState<ExtraFilter>('Semua');

  const filteredExtras =
    selectedFilter === 'Semua'
      ? EXTRACURRICULARS
      : EXTRACURRICULARS.filter((item) => item.category === selectedFilter);

  const [leadProgram, ...otherPrograms] = CORE_PROGRAMS;

  return (
    <section id="program" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
              02. Program Unggulan &amp; Kurikulum
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight">
              Keseimbangan Ilmu, Adab, dan Kasih Sayang
            </h2>
          </div>
          <p className="text-sm sm:text-base text-stone-600 max-w-md leading-relaxed">
            Setiap program dirancang untuk menumbuhkan kecintaan belajar melalui Kurikulum Berbasis Cinta (KBC) serta kesiapan akademik yang terukur.
          </p>
        </div>

        {/* Lead Program — Asymmetric 2-Column Showcase */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-white border border-stone-200 rounded-lg overflow-hidden mb-8">
          <div className="lg:col-span-6 min-h-[260px] lg:min-h-[360px] bg-stone-100">
            <SafeImage
              src={leadProgram.image || ''}
              alt={leadProgram.imageAlt || leadProgram.title}
              className="w-full h-full object-cover"
              fallbackTitle={leadProgram.title}
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-3 tabular-nums">
                {leadProgram.number} · {leadProgram.kicker}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight mb-4">
                {leadProgram.title}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
                {leadProgram.summary}
              </p>
              <ul className="space-y-3 border-t border-stone-100 pt-5">
                {leadProgram.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 text-sm text-stone-700">
                    <Check className="w-4 h-4 text-emerald-800 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-emerald-900">
              Capaian Fokus: {leadProgram.highlightMetric}
            </div>
          </div>
        </article>

        {/* Secondary 2 Programs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {otherPrograms.map((program) => (
            <article
              key={program.id}
              className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-stone-100 border-b border-stone-200">
                <SafeImage
                  src={program.image || ''}
                  alt={program.imageAlt || program.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={program.title}
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-2 tabular-nums">
                    {program.number} · {program.kicker}
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-900 tracking-tight mb-3">
                    {program.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-5">
                    {program.summary}
                  </p>
                  <ul className="space-y-2.5 border-t border-stone-100 pt-4">
                    {program.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-stone-700">
                        <Check className="w-4 h-4 text-emerald-800 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-medium text-emerald-900">
                  Capaian Fokus: {program.highlightMetric}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Daily Rhythm & Extracurricular Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-stone-200">
          {/* Left: Daily Rhythm */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-2">
              Ritme Harian Siswa
            </p>
            <h3 className="font-serif text-2xl font-medium text-stone-900 mb-6">
              Rutinitas Teratur dari Pagi Hingga Pulang
            </h3>

            <ol className="divide-y divide-stone-200 border-y border-stone-200">
              {DAILY_RHYTHM.map((slot) => (
                <li key={slot.time} className="py-4">
                  <div className="font-mono text-xs font-medium text-emerald-900 tabular-nums">
                    {slot.time} WIB
                  </div>
                  <div className="text-sm font-semibold text-stone-900 mt-1">
                    {slot.activity}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                    {slot.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Interactive Extracurricular Filter */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-2">
                  Pengembangan Bakat &amp; Minat
                </p>
                <h3 className="font-serif text-2xl font-medium text-stone-900">
                  Ekstrakurikuler Madrasah
                </h3>
              </div>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter ekstrakurikuler"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-lg border border-stone-200 mb-6"
            >
              {EXTRA_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedFilter === filter
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredExtras.map((extra) => (
                <div
                  key={extra.id}
                  className="bg-white border border-stone-200 rounded-lg p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-stone-500 mb-1.5">
                      {extra.category} · {extra.mentor}
                    </div>
                    <h4 className="font-serif text-lg font-medium text-stone-900">
                      {extra.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                      {extra.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 text-xs font-medium text-emerald-900 tabular-nums">
                    {extra.schedule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
