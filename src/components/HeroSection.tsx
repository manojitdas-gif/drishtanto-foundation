import { useEffect, useState } from 'react';
import {
  CalendarDays,
  Cctv,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import {
  ASSETS,
  FOUNDATION_INFO,
  HERO_SLIDES,
  TRUST_STRIP,
} from '../data/foundationData';
import { ResilientImage } from './ResilientImage';
import { BilingualText } from './BilingualBlock';
import { WhatsAppIcon } from './BrandIcons';

const TRUST_ICONS = {
  trust: ShieldCheck,
  darpan: Landmark,
  cctv: Cctv,
  doctor: Stethoscope,
  hygiene: Sparkles,
};

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (hoverPaused || userPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [hoverPaused, userPaused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const isPlaying = !hoverPaused && !userPaused;

  return (
    <div id="top">
      {/* Reference-Matched Deep Navy Hero (#0b3046) with Right-Bleed Photo Scrim & Gold Highlight */}
      <section
        className="relative bg-[#0b3046] text-white overflow-hidden"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        {/* Right-Bleed Genuine Foundation Photo Slider */}
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] aspect-[4/3] sm:aspect-auto sm:h-[380px] lg:h-full">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              aria-hidden={idx !== slideIdx}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === slideIdx ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
            >
              <ResilientImage
                src={slide.src}
                alt={slide.caption}
                priority={idx === 0 || idx === slideIdx}
                className="w-full h-full object-cover object-center lg:object-[50%_38%]"
                fallbackTitle="Drishtanto Foundation"
              />
            </div>
          ))}

          {/* Directional Blend Scrim matching reference hero gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 z-10 lg:hidden bg-gradient-to-t from-[#0b3046] via-[#0b3046]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(90deg, #0a3047 10%, #0a3047f5 28%, #0a3047b5 48%, #0a304708 78%), linear-gradient(0deg, rgba(6, 39, 31, 0.38), transparent 50%)',
            }}
          />

          {/* Slide Navigation Controls */}
          <div className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 z-20 flex items-center gap-2.5">
            <div className="hidden sm:flex flex-col gap-1.5 bg-[#0b3046]/85 px-3.5 py-2 rounded-xl border border-white/25 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-white/95">
                  {currentSlide.caption}
                </span>
                <span className="text-xs font-semibold tracking-wider text-[var(--brand-gold-soft)] tabular-nums">
                  0{slideIdx + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === slideIdx;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show hero slide ${idx + 1}: ${slide.caption}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative h-1 rounded-full overflow-hidden transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)] ${
                        isActive ? 'w-8 bg-white/30' : 'w-2.5 bg-white/35 hover:bg-white/65'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`${slideIdx}-${isPlaying ? 'play' : 'pause'}`}
                          className={`block h-full w-full bg-[var(--brand-gold-cta)] rounded-full ${
                            isPlaying ? 'hero-slide-progress' : ''
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
            >
              {userPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              aria-label="Previous photo"
              className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
              }
              aria-label="Next photo"
              className="w-11 h-11 rounded-full border border-white/65 bg-[#0b3046]/75 hover:bg-[var(--brand-emerald)] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Left Editorial Hero Content */}
        <div className="relative z-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-xl lg:max-w-[600px] space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-[var(--brand-gold-soft)]/70 bg-white shrink-0 p-0.5 shadow-md">
                <ResilientImage
                  src={ASSETS.logo}
                  alt="Drishtanto Foundation Emblem"
                  priority
                  className="w-full h-full object-contain rounded-full"
                  fallbackTitle="DF"
                />
              </div>
              <div>
                <p className="hero-kicker-rule text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-gold-soft)]">
                  Welcome to Drishtanto Foundation · স্বাগতম
                </p>
                <p className="text-xs text-[#E4ECE6] mt-0.5 tabular-nums">
                  Old Age Home &amp; Rehabilitation Center · Reg. {FOUNDATION_INFO.registration.trustRegNo}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h1
                className="font-display font-medium text-[clamp(2.25rem,4.2vw,4.35rem)] leading-[1.13] tracking-[-0.035em] text-white"
                style={{ textWrap: 'balance' }}
              >
                A Home Away from Home for{' '}
                <i className="italic font-serif text-[var(--brand-gold-soft)]">
                  Your Loved Ones
                </i>
              </h1>

              <p className="font-semibold text-base sm:text-xl text-white/95 leading-snug">
                Where Every Golden Year Is Filled with Love, Care and Dignity.
                <span className="font-bn block text-[var(--brand-gold-soft)] font-medium mt-1">
                  দৃষ্টান্ত ফাউন্ডেশন — বয়স্ক জীবনে সম্মান, সেবা ও ভালোবাসা আমাদের অঙ্গীকার।
                </span>
              </p>
            </div>

            <BilingualText
              text={{
                en: 'Located in peaceful Mirzapur, Tarakeswar, Hooghly, our foundation provides compassionate elder living and structured rehabilitation care in a welcoming, family-like home.',
                bn: 'হুগলির তারকেশ্বরের মির্জাপুর শিবতলায় শান্ত ও সবুজ পরিবেশে প্রবীণ আবাসিক ও পুনর্বাসনপ্রার্থীদের জন্য একটি নিরাপদ, পরিচ্ছন্ন ও পারিবারিক আশ্রয়।',
              }}
              enClassName="text-[15px] sm:text-base leading-[1.74] text-[#ecf2f4]"
              bnClassName="font-bn text-[14px] leading-[1.68] text-[#dbe6ea]"
              stackClassName="space-y-2"
            />

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={`tel:+${FOUNDATION_INFO.phones[0].raw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-6 py-3 rounded-[9px] bg-[var(--brand-gold-cta)] hover:brightness-105 text-[#112f40] font-bold text-sm sm:text-[15px] text-center shadow-md transition-all sm:whitespace-nowrap sm:shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3046]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Admission Helpline · +91 91239 24975</span>
              </a>

              <a
                href="#facilities"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-[9px] border border-white/70 bg-[#103348]/55 hover:bg-[#103348]/85 text-white font-semibold text-sm sm:text-[15px] text-center transition-colors sm:whitespace-nowrap sm:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold-soft)]"
              >
                Explore Our Facilities
              </a>

              <a
                href={`https://wa.me/${FOUNDATION_INFO.phones[0].raw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm font-semibold text-white hover:text-[var(--brand-gold-soft)] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href="#location-map"
                className="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm font-semibold text-white hover:text-[var(--brand-gold-soft)] transition-colors whitespace-nowrap"
              >
                <CalendarDays className="w-4 h-4 text-[var(--brand-gold-soft)]" aria-hidden="true" />
                <span>Schedule a Visit &amp; Map</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cream Trust Ribbon (#faf7ef) matching reference .trust strip */}
      <div className="bg-[var(--brand-warm-white)] border-b border-[#e9e5da]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-[#d9d6cb]">
            {TRUST_STRIP.map((item) => {
              const Icon = TRUST_ICONS[item.id as keyof typeof TRUST_ICONS];
              return (
                <div
                  key={item.id}
                  className="flex items-start sm:items-center gap-3.5 lg:px-5 first:lg:pl-0 last:lg:pr-0 min-w-0"
                >
                  <Icon
                    className="w-8 h-8 sm:w-9 sm:h-9 text-[var(--brand-emerald)] shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[var(--brand-navy)] leading-snug break-words">
                      {item.title}
                    </p>
                    <p className="text-xs font-medium text-[var(--brand-muted)] tabular-nums mt-0.5 break-words">
                      {item.subtitle}
                    </p>
                    <p className="font-bn text-xs text-[var(--brand-emerald)] mt-0.5 break-words">
                      {item.bn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
