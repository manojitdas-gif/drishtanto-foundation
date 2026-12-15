import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Minus, Pause, Play, Plus, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';
import { BilingualText } from './BilingualBlock';

type FilterCategory = 'all' | 'exterior' | 'rooms' | 'dining';

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Photos · সব ছবি' },
  { id: 'exterior', label: 'Building & Safety · ভবন ও নিরাপত্তা' },
  { id: 'rooms', label: 'Residential Rooms · আবাসিক কক্ষ' },
  { id: 'dining', label: 'Dining & Common Areas · ডাইনিং ও কমন হল' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [showcaseIdx, setShowcaseIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const visiblePhotos: GalleryPhoto[] =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (hoverPaused || userPaused || lightboxIdx !== null) return;
    const timer = setInterval(() => {
      setShowcaseIdx((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [hoverPaused, userPaused, lightboxIdx]);

  const closeLightbox = () => {
    setLightboxIdx(null);
    setZoomed(false);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, visiblePhotos.length]);

  const activeLightboxPhoto =
    lightboxIdx !== null && visiblePhotos[lightboxIdx]
      ? visiblePhotos[lightboxIdx]
      : null;

  const featuredSlide = GALLERY_PHOTOS[showcaseIdx];

  return (
    <section
      id="gallery"
      className="py-16 lg:py-22 bg-[var(--brand-warm-white)] border-y border-[var(--brand-border)]"
    >
      <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <p className="section-kicker-rule inline-block text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
            Photo Gallery · ক্যাম্পাস গ্যালারি
          </p>
          <h2
            className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
            style={{ textWrap: 'balance' }}
          >
            Take a Look Inside Drishtanto Foundation
          </h2>
          <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
            আমাদের আশ্রমের প্রকৃত পরিবেশ, শয়নকক্ষ ও ডাইনিং হলের ছবি
          </p>
          <p className="text-sm sm:text-base text-[var(--brand-muted)]">
            Explore our rooms, shared spaces and surroundings through genuine photographs taken at our home in Mirzapur.
          </p>
        </div>

        {/* Auto-Advancing Campus Tour Carousel + 7-Thumbnail Strip */}
        <div
          className="mb-10 space-y-3"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        >
          <div className="frame-photo bg-[#0b3046] overflow-hidden relative">
            <div className="relative aspect-[16/10] sm:aspect-auto sm:h-[400px] lg:h-[440px] w-full overflow-hidden">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.id}
                  aria-hidden={idx !== showcaseIdx}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === showcaseIdx ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.title.en}
                    priority={idx === showcaseIdx}
                    className="w-full h-full object-cover"
                    fallbackTitle={photo.title.en}
                  />
                </div>
              ))}

              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 z-10 bg-gradient-to-t from-[#0b3046]/92 via-[#0b3046]/30 to-transparent"
              />
            </div>

            <div className="sm:absolute sm:inset-x-0 sm:bottom-0 z-20 p-4 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white bg-[#0b3046] sm:bg-transparent">
              <div className="space-y-1 max-w-xl" aria-live="polite">
                <p className="text-xs font-semibold tracking-wider uppercase text-[var(--brand-gold-soft)] tabular-nums">
                  Campus Tour · 0{showcaseIdx + 1} / 0{GALLERY_PHOTOS.length}
                </p>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-white">
                  {featuredSlide.title.en}{' '}
                  <span className="font-bn text-sm sm:text-base font-normal text-[var(--brand-gold-soft)] ml-1">
                    · {featuredSlide.title.bn}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-white/90">
                  {featuredSlide.caption.en}{' '}
                  <span className="font-bn text-[#dbe6ea]">({featuredSlide.caption.bn})</span>
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? 'Resume campus tour slideshow' : 'Pause campus tour slideshow'}
                  className="w-11 h-11 rounded-full border border-white/60 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
                >
                  {userPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setShowcaseIdx(
                      (prev) =>
                        (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous campus slide"
                  className="w-11 h-11 rounded-full border border-white/60 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setShowcaseIdx((prev) => (prev + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next campus slide"
                  className="w-11 h-11 rounded-full border border-white/60 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
            {GALLERY_PHOTOS.map((photo, idx) => {
              const isActive = idx === showcaseIdx;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setShowcaseIdx(idx)}
                  aria-label={`Preview ${photo.title.en}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] ${
                    isActive
                      ? 'border-[var(--brand-emerald)] ring-2 ring-[var(--brand-gold)]/55 shadow-md'
                      : 'border-[var(--brand-border)] opacity-80 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt=""
                    className="w-full h-full object-cover"
                    fallbackTitle={photo.title.en}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Buttons styled after reference #filters */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
          role="tablist"
          aria-label="Filter campus photos"
        >
          {FILTERS.map((f) => {
            const isSelected = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
                className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-[30px] transition-all text-center max-w-full sm:whitespace-nowrap sm:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] ${
                  isSelected
                    ? 'bg-[var(--brand-emerald)] text-white shadow-xs'
                    : 'bg-white text-[var(--brand-navy)] border border-[var(--brand-border)] hover:border-[var(--brand-emerald)]/50 hover:text-[var(--brand-emerald)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Framed Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="group frame-card frame-card-lift bg-[var(--brand-white)] overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setZoomed(false);
                  setLightboxIdx(index);
                }}
                aria-label={`Open photo in lightbox: ${photo.title.en}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--brand-sage)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--brand-emerald)]"
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.title.en}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  fallbackTitle={photo.title.en}
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0b3046]/85 group-hover:bg-[var(--brand-emerald)] text-white transition-colors shadow-md">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="p-5 space-y-1.5 flex-1">
                <h3 className="font-display text-lg font-semibold text-[var(--brand-navy)]">
                  <BilingualText
                    text={photo.title}
                    bnClassName="font-bn text-sm font-semibold text-[var(--brand-emerald)] mt-0.5"
                  />
                </h3>
                <p className="text-xs sm:text-sm text-[var(--brand-muted)] leading-relaxed">
                  {photo.caption.en}{' '}
                  <span className="font-bn block mt-0.5 text-[var(--brand-charcoal)]">{photo.caption.bn}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Reference-Matched Dark Lightbox Dialog (#061e2c/95) with + / - Zoom & Touch Swipe */}
      {activeLightboxPhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#061e2c]/95 backdrop-blur-xs flex flex-col justify-between p-3 sm:p-5 text-white"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title.en}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (zoomed || touchStartXRef.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
            if (Math.abs(dx) > 60 && visiblePhotos.length > 1) {
              setZoomed(false);
              setLightboxIdx((prev) =>
                prev === null
                  ? null
                  : dx < 0
                    ? (prev + 1) % visiblePhotos.length
                    : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
              );
            }
          }}
        >
          <div
            className="flex items-center justify-center gap-3 sm:gap-5 py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
            >
              <X className="w-5 h-5" />
            </button>

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setLightboxIdx(
                    (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length
                  );
                }}
                aria-label="Previous"
                className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <span className="text-xs sm:text-sm font-medium text-white/95 max-w-[46vw] truncate tabular-nums">
              {activeLightboxPhoto.title.en} · {lightboxIdx + 1} / {visiblePhotos.length}
            </span>

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length);
                }}
                aria-label="Next"
                className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
            >
              {zoomed ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </button>
          </div>

          <figure
            className="flex-1 overflow-auto flex items-center justify-center my-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxPhoto.src}
              alt={activeLightboxPhoto.title.en}
              referrerPolicy="no-referrer"
              className={
                zoomed
                  ? 'w-[180%] h-auto max-w-none m-auto cursor-zoom-out'
                  : 'max-h-[76vh] w-auto max-w-full object-contain m-auto cursor-zoom-in'
              }
              onClick={() => setZoomed((z) => !z)}
            />
          </figure>

          <div
            className="text-center text-xs sm:text-sm text-[#dbe6ea] pb-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-bn text-[var(--brand-gold-soft)]">{activeLightboxPhoto.title.bn}</span>
            {' — '}
            {activeLightboxPhoto.caption.en}
          </div>
        </div>
      )}
    </section>
  );
}
