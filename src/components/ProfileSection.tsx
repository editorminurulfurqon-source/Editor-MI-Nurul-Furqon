import { useState } from 'react';
import { SCHOOL_INFO, VISION_MISSION } from '../data/madrasahData';
import { SafeImage } from './SafeImage';

type ProfileTab = 'visi' | 'misi' | 'identitas';

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('visi');

  return (
    <section id="profil" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
            01. Profil &amp; Sambutan Madrasah
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight">
            Menjaga Amanah Pendidikan Sejak 1969
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Principal Portrait & Address */}
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-stone-200 bg-stone-100 aspect-[3/4] max-w-sm">
              <SafeImage
                src={SCHOOL_INFO.images.principalPortrait}
                alt={`Foto ${SCHOOL_INFO.principal}, Kepala MI Nurul Furqon`}
                className="w-full h-full object-cover object-top"
                fallbackTitle={SCHOOL_INFO.principal}
              />
            </div>

            <div className="mt-4">
              <div className="font-serif text-lg font-medium text-stone-900">
                {SCHOOL_INFO.principal}
              </div>
              <div className="text-sm text-stone-500">
                Kepala Madrasah · {SCHOOL_INFO.name}
              </div>
            </div>

            {/* Editorial Pull Quote — top/bottom hairline dividers, no thick left bar */}
            <blockquote className="mt-6 py-5 border-y border-stone-200">
              <p className="font-serif italic text-xl text-stone-800 leading-snug">
                “{SCHOOL_INFO.motto} — setiap anak hadir membawa fitrah kebaikan yang wajib kita jaga bersama.”
              </p>
            </blockquote>
          </div>

          {/* Right: History + Interactive Visi/Misi/Identitas Switcher */}
          <div className="lg:col-span-7">
            <div className="space-y-4 text-base text-stone-600 leading-relaxed max-w-prose">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-emerald-950">
                Berdiri sejak tahun 1969 di bawah naungan{' '}
                <strong className="font-semibold text-stone-900">{SCHOOL_INFO.foundation}</strong>,
                MI Nurul Furqon tumbuh bersama masyarakat Jatikarya dan Jatisampurna sebagai
                madrasah ibtidaiyah yang memadukan kedalaman nilai Islam dengan kecakapan abad ke-21.
              </p>
              <p>
                Dengan status terakreditasi peringkat A dan penerapan{' '}
                <strong className="font-semibold text-stone-900">Kurikulum Berbasis Cinta (KBC)</strong>,
                kami membangun lingkungan belajar yang aman, tertib, dan ramah anak agar setiap siswa
                berkembang optimal secara spiritual, intelektual, dan sosial.
              </p>
            </div>

            {/* Functional Segmented Tab Control */}
            <div className="mt-10">
              <div
                role="tablist"
                aria-label="Informasi visi, misi, dan identitas madrasah"
                className="inline-flex items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'visi'}
                  onClick={() => setActiveTab('visi')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'visi'
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Visi Madrasah
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'misi'}
                  onClick={() => setActiveTab('misi')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'misi'
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Misi Pendidikan
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'identitas'}
                  onClick={() => setActiveTab('identitas')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'identitas'
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Identitas Resmi
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-stone-200">
                {activeTab === 'visi' && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-stone-400 mb-2">
                      Rumusan Visi Lembaga
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-stone-900 leading-relaxed">
                      {VISION_MISSION.vision}
                    </p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-stone-100">
                      <div>
                        <div className="text-sm font-semibold text-stone-900">Berakhlakul Karimah</div>
                        <div className="text-xs text-stone-500 mt-1">
                          Adab kepada orang tua, guru, dan sesama dalam keseharian.
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-stone-900">Cerdas &amp; Kritis</div>
                        <div className="text-xs text-stone-500 mt-1">
                          Literasi membaca, numerasi, dan penguasaan sains dasar.
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-stone-900">Mandiri &amp; Peduli</div>
                        <div className="text-xs text-stone-500 mt-1">
                          Tanggung jawab pribadi dan kepekaan sosial di masyarakat.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'misi' && (
                  <ol className="space-y-4">
                    {VISION_MISSION.missions.map((mission, idx) => (
                      <li
                        key={mission}
                        className="flex items-start gap-4 pb-4 border-b border-stone-100 last:border-b-0 last:pb-0"
                      >
                        <span className="font-mono text-xs font-medium text-emerald-900 pt-1 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base text-stone-700 leading-relaxed">
                          {mission}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                {activeTab === 'identitas' && (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {VISION_MISSION.identityFacts.map((fact) => (
                      <div key={fact.label} className="pb-3 border-b border-stone-100">
                        <dt className="text-xs uppercase tracking-wider text-stone-400">
                          {fact.label}
                        </dt>
                        <dd className="text-sm font-medium text-stone-900 mt-1 tabular-nums">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
