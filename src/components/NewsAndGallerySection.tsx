import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  NEWS_ARTICLES,
  type GalleryItem,
  type NewsArticle,
} from '../data/madrasahData';
import { SafeImage } from './SafeImage';

type NewsFilter = 'Semua' | NewsArticle['category'];
type GalleryFilter = 'Semua' | GalleryItem['category'];

const NEWS_FILTERS: NewsFilter[] = ['Semua', 'Prestasi', 'Kegiatan', 'Pengumuman'];
const GALLERY_FILTERS: GalleryFilter[] = [
  'Semua',
  'Lingkungan',
  'Pembelajaran',
  'Keagamaan',
  'Sains & Prestasi',
];

export function NewsAndGallerySection() {
  const [newsFilter, setNewsFilter] = useState<NewsFilter>('Semua');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredNews =
    newsFilter === 'Semua'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((item) => item.category === newsFilter);

  const leadArticle = filteredNews[0];
  const secondaryArticles = filteredNews.slice(1);

  const filteredGallery =
    galleryFilter === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev !== null ? (prev + 1) % filteredGallery.length : null
          );
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev !== null
              ? (prev - 1 + filteredGallery.length) % filteredGallery.length
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <>
      {/* NEWS & ANNOUNCEMENTS SECTION */}
      <section id="berita" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
                03. Warta &amp; Pengumuman
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight">
                Kabar Terbaru dari Madrasah
              </h2>
            </div>

            {/* Functional News Filter */}
            <div
              role="group"
              aria-label="Filter berita madrasah"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200 self-start"
            >
              {NEWS_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewsFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    newsFilter === cat
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {leadArticle && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Tier 1: Lead Story */}
              <article className="lg:col-span-7 border border-stone-200 rounded-lg overflow-hidden bg-[#FAF9F5]">
                {leadArticle.image && (
                  <div className="aspect-[16/10] bg-stone-100 border-b border-stone-200">
                    <SafeImage
                      src={leadArticle.image}
                      alt={leadArticle.imageAlt || leadArticle.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={leadArticle.title}
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="text-xs text-stone-500 mb-2.5 tabular-nums">
                    {leadArticle.category} · {leadArticle.date} · {leadArticle.readTime}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 leading-snug mb-3">
                    {leadArticle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
                    {leadArticle.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(leadArticle)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-emerald-900 hover:text-emerald-950 border-b border-emerald-900/40 hover:border-emerald-900 pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Tier 2 & 3: Secondary Stories List */}
              <div className="lg:col-span-5 divide-y divide-stone-200 border-y border-stone-200">
                {secondaryArticles.length > 0 ? (
                  secondaryArticles.map((article) => (
                    <article key={article.id} className="py-6 first:pt-2">
                      <div className="text-xs text-stone-500 mb-2 tabular-nums">
                        {article.category} · {article.date} · {article.readTime}
                      </div>
                      <h3 className="font-serif text-xl font-medium text-stone-900 leading-snug mb-2">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(article)}
                          className="text-left hover:text-emerald-900 transition-colors cursor-pointer"
                        >
                          {article.title}
                        </button>
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed mb-3">
                        {article.excerpt}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-900 hover:text-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Baca artikel</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </article>
                  ))
                ) : (
                  <div className="py-8 text-sm text-stone-500">
                    Menampilkan berita utama pada kategori {newsFilter}.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="galeri" className="py-16 lg:py-24 border-b border-stone-200 bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
                04. Arsip &amp; Galeri Kegiatan
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight">
                Dokumentasi Keseharian Belajar
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter galeri kegiatan"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200 self-start"
            >
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setGalleryFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    galleryFilter === cat
                      ? 'bg-white text-stone-900 border border-stone-200/80'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Perbesar foto ${item.title}`}
                  className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-stone-200 bg-stone-100 text-left cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                    fallbackTitle={item.title}
                  />
                </button>
                <div className="mt-3">
                  <div className="text-xs text-stone-500 tabular-nums">
                    {item.category} · {item.year}
                  </div>
                  <div className="font-serif text-base font-medium text-stone-900 mt-0.5">
                    {item.title}
                  </div>
                  <figcaption className="text-xs font-serif italic text-stone-500 mt-1">
                    {item.caption}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white border border-stone-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-stone-200">
              <div>
                <div className="text-xs text-stone-500 mb-2 tabular-nums">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.author}
                </div>
                <h3
                  id="article-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 leading-snug"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup artikel"
                className="w-10 h-10 rounded-md border border-stone-200 flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-100 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="mt-6 rounded-lg overflow-hidden border border-stone-200 aspect-[16/9] bg-stone-100">
                <SafeImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt || activeArticle.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeArticle.title}
                />
              </div>
            )}

            <div className="mt-6 space-y-4 text-base text-stone-700 leading-relaxed max-w-prose">
              {activeArticle.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-white border border-stone-200 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200">
              <div className="text-xs text-stone-500 tabular-nums">
                {activeLightboxItem.category} · {lightboxIndex + 1} / {filteredGallery.length}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup pratinjau galeri"
                className="w-9 h-9 rounded-md border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-stone-100 max-h-[65vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full max-h-[65vh] object-contain"
                fallbackTitle={activeLightboxItem.title}
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200">
              <div>
                <div className="font-serif text-lg font-medium text-stone-900">
                  {activeLightboxItem.title}
                </div>
                <p className="text-xs font-serif italic text-stone-500 mt-0.5">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                    )
                  }
                  aria-label="Foto sebelumnya"
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                  }
                  aria-label="Foto berikutnya"
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 cursor-pointer whitespace-nowrap"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
