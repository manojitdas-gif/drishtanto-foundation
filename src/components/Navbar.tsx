import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { ASSETS, FOUNDATION_INFO } from '../data/foundationData';
import { FacebookIcon, GmailEnvelopeIcon, WhatsAppIcon } from './BrandIcons';
import { ResilientImage } from './ResilientImage';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#registration', label: 'Registration' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#about');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = ['about', 'facilities', 'gallery', 'registration', 'contact'];
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }

      const probeY = window.scrollY + 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= probeY) {
          setActiveHref(`#${sectionIds[i]}`);
          return;
        }
      }
      setActiveHref('#about');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Non-sticky Top Contact Utility Strip — centered on mobile & tablet */}
      <div className="bg-[var(--brand-navy)] text-white text-xs sm:text-sm">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 min-h-[40px] py-1.5 flex flex-wrap items-center justify-center lg:justify-between gap-x-4 gap-y-1">
          <p className="hidden lg:block text-xs text-[var(--brand-gold-soft)] font-bn truncate">
            দৃষ্টান্ত ফাউন্ডেশন · মির্জাপুর শিবতলা, তারকেশ্বর, হুগলি — ৭১২৪১০
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-4 gap-y-1 sm:gap-6 lg:ml-auto">
            <a
              href={`tel:+${FOUNDATION_INFO.phones[0].raw}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--brand-gold-soft)]" aria-hidden="true" />
              <span>+91 91239 24975</span>
            </a>

            <a
              href={`tel:+${FOUNDATION_INFO.phones[1].raw}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-[var(--brand-gold-soft)] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--brand-gold-soft)]" aria-hidden="true" />
              <span>+91 70038 28019</span>
            </a>

            <a
              href={`https://wa.me/${FOUNDATION_INFO.phones[0].raw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${FOUNDATION_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)] transition-colors whitespace-nowrap"
            >
              <GmailEnvelopeIcon className="w-4 h-4" />
              <span>{FOUNDATION_INFO.email}</span>
            </a>

            <a
              href={FOUNDATION_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Drishtanto Foundation on Facebook"
              className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)] transition-colors whitespace-nowrap"
            >
              <FacebookIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp White Sticky Header — No Buttons, Middle-Aligned on Mobile & Tablet */}
      <header className="sticky top-0 z-40 bg-[var(--brand-white)]/98 backdrop-blur-md shadow-[0_2px_16px_rgba(18,47,67,0.08)] border-b border-[var(--brand-border)]">
        <div className="max-w-[1430px] mx-auto px-2.5 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-1.5 sm:gap-4 lg:gap-8">
          {/* Balanced Left Spacer on Mobile & Tablet so Brand Wordmark sits strictly in the Middle */}
          <div className="w-9 sm:w-11 lg:hidden shrink-0" aria-hidden="true" />

          {/* Brand Emblem + Wordmark (Centered on Mobile/Tablet, Left on Desktop) */}
          <a
            href="#top"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 font-display text-[clamp(0.74rem,3.6vw,1.125rem)] lg:text-lg font-bold tracking-tight uppercase text-[var(--brand-navy)] whitespace-nowrap shrink-0 mx-auto lg:mx-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)] rounded-sm"
          >
            <span className="w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[var(--brand-border)] bg-white shrink-0">
              <ResilientImage
                src={ASSETS.logo}
                alt="Drishtanto Foundation"
                priority
                className="w-full h-full object-contain"
                fallbackTitle="DF"
              />
            </span>
            <span>{FOUNDATION_INFO.name.en}</span>
          </a>

          {/* Desktop Navigation Links — Text Only, No Buttons */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[15px] font-semibold"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)] rounded-xs ${
                    isActive
                      ? 'text-[var(--brand-emerald)] border-b-2 border-[var(--brand-gold)]'
                      : 'text-[var(--brand-navy)] hover:text-[var(--brand-emerald)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile & Tablet Menu Toggle Icon */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 sm:w-11 h-11 rounded-lg text-[var(--brand-navy)] hover:text-[var(--brand-emerald)] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-gold)]"
          >
            {mobileOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Subtle Reading Progress Rail */}
        <div aria-hidden="true" className="h-[2px] w-full bg-[var(--brand-border)]/60 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--brand-emerald)] via-[var(--brand-gold)] to-[var(--brand-navy)] origin-left transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Mobile & Tablet Centered Navigation Drawer — Links Only, No Buttons */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-b border-[var(--brand-border)] px-5 py-4 shadow-xl"
          >
            <nav
              className="flex flex-col items-center text-center gap-1"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileOpen(false);
                    }}
                    className={`min-h-[44px] w-full max-w-xs flex items-center justify-center px-4 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--brand-sage)] text-[var(--brand-emerald)]'
                        : 'text-[var(--brand-navy)] hover:bg-[var(--brand-warm-white)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
