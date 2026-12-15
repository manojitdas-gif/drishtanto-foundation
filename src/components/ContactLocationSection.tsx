import { useState } from 'react';
import {
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Route,
  UserCheck,
} from 'lucide-react';
import { FAQS, FOUNDATION_INFO } from '../data/foundationData';
import {
  FacebookIcon,
  GmailEnvelopeIcon,
  GoogleMapsPinIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { CampusLocationMap } from './CampusLocationMap';

export function ContactLocationSection() {
  const [copiedAddress, setCopiedAddress] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${FOUNDATION_INFO.name.en} (${FOUNDATION_INFO.name.bn}), ${FOUNDATION_INFO.careCentreAddress.en}`
      );
      setCopiedAddress('copied');
      setTimeout(() => setCopiedAddress('idle'), 2500);
    } catch {
      setCopiedAddress('error');
      setTimeout(() => setCopiedAddress('idle'), 3000);
    }
  };

  return (
    <>
      {/* FAQ — Crisp White matching reference #faq clean bottom-bordered <details> */}
      <section id="faq" className="py-16 lg:py-22 bg-[var(--brand-white)]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="section-kicker-rule text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
              FAQ · সাধারণ জিজ্ঞাস্য
            </p>
            <h2
              className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#829494]/35 border-y border-[#829494]/35">
            {FAQS.map((item) => (
              <details key={item.q} className="py-4 group">
                <summary className="cursor-pointer font-semibold text-base text-[var(--brand-navy)] flex items-center justify-between gap-4 list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] rounded-sm">
                  <span>{item.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="w-4 h-4 text-[var(--brand-emerald)] shrink-0 group-open:rotate-180 transition-transform duration-200"
                  />
                </summary>
                <p className="pt-2.5 text-sm sm:text-base text-[var(--brand-charcoal)] leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us & Interactive Google Map — Cream Background (#faf7ef) */}
      <section
        id="contact"
        className="py-16 lg:py-22 bg-[var(--brand-warm-white)] border-t border-[var(--brand-border)]"
      >
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Card: Contact Details, Two Helplines & Registered Office */}
            <div className="lg:col-span-5 frame-card bg-[var(--brand-white)] p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="section-kicker-rule text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
                    Contact Us · ঠিকানা ও যোগাযোগ
                  </p>
                  <h2
                    className="font-display font-medium text-[clamp(1.85rem,2.8vw,2.7rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
                    style={{ textWrap: 'balance' }}
                  >
                    Visit Drishtanto Foundation
                  </h2>
                  <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
                    দৃষ্টান্ত ফাউন্ডেশনে আসুন — মির্জাপুর, তারকেশ্বর
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[var(--brand-emerald)] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5 text-sm text-[var(--brand-charcoal)] leading-relaxed">
                    <p className="font-semibold text-[var(--brand-navy)]">
                      Drishtanto Foundation — Old Age Home &amp; Rehabilitation Center
                    </p>
                    <p>{FOUNDATION_INFO.careCentreAddress.en}</p>
                    <p className="font-bn text-[var(--brand-emerald)]">
                      {FOUNDATION_INFO.careCentreAddress.bn}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--brand-navy)] bg-[var(--brand-warm-white)] px-3 py-2.5 rounded-lg border border-[var(--brand-border)]">
                    <UserCheck className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                    <span>C/O Ashoke Ghosh (অশোক ঘোষ)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[var(--brand-navy)] bg-[var(--brand-warm-white)] px-3 py-2.5 rounded-lg border border-[var(--brand-border)]">
                    <Clock className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                    <span>24×7 Helpline &amp; Care Support</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-[9px] border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:bg-[var(--brand-sage)] text-xs font-semibold text-[var(--brand-navy)] transition-colors whitespace-nowrap"
                  >
                    {copiedAddress === 'copied' ? (
                      <>
                        <Check className="w-4 h-4 text-[var(--brand-emerald)]" aria-hidden="true" />
                        <span className="text-[var(--brand-emerald)]">Copied · কপি হয়েছে</span>
                      </>
                    ) : copiedAddress === 'error' ? (
                      <span className="text-[#a33428]">Select &amp; copy address above</span>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[var(--brand-emerald)]" aria-hidden="true" />
                        <span>Copy Address · ঠিকানা কপি</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.phones[0].raw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-[9px] border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:bg-[var(--brand-sage)] text-xs font-semibold text-[var(--brand-navy)] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={FOUNDATION_INFO.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-[9px] border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:bg-[var(--brand-sage)] text-xs font-semibold text-[var(--brand-navy)] transition-colors whitespace-nowrap"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-[var(--brand-border)]">
                {FOUNDATION_INFO.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+${p.raw}`}
                    className="group rounded-xl border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:border-[var(--brand-emerald)] hover:bg-[var(--brand-sage)]/55 px-4 py-3 transition-colors flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-2 text-xs font-medium text-[var(--brand-muted)] group-hover:text-[var(--brand-navy)]">
                      <Phone className="w-3.5 h-3.5 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                      <span>{p.label}</span>
                    </span>
                    <span className="text-sm font-bold text-[var(--brand-navy)] tabular-nums shrink-0">
                      {p.display}
                    </span>
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[var(--brand-border)] space-y-3 text-xs sm:text-sm text-[var(--brand-charcoal)]">
                <a
                  href={`mailto:${FOUNDATION_INFO.email}`}
                  className="inline-flex items-center gap-2 font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-emerald)] transition-colors break-all"
                >
                  <GmailEnvelopeIcon className="w-4 h-4" />
                  <span>{FOUNDATION_INFO.email}</span>
                </a>

                <div className="pt-1 space-y-1">
                  <h3 className="font-display text-base font-semibold text-[var(--brand-navy)] flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                    <span>Registered office (separate from the home)</span>
                  </h3>
                  <p className="text-xs text-[var(--brand-muted)] leading-relaxed">
                    {FOUNDATION_INFO.registeredOfficeAddress.en}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card: Embedded Interactive Google Map + Route Pins */}
            <div
              id="location-map"
              className="lg:col-span-7 frame-card bg-[var(--brand-white)] p-7 sm:p-8 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] flex items-center justify-center shrink-0">
                    <Navigation className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--brand-navy)]">
                      Campus Location Map · ক্যাম্পাসের গুগল ম্যাপ
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--brand-muted)]">
                      Select Directions in Google Maps or use the interactive map below to plan your visit to Mirzapur.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[var(--brand-warm-white)] border border-[var(--brand-border)] text-xs text-[var(--brand-navy)]">
                  <Route className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Landmark:</strong> Tarakeswar Town → Loknath Parambua Road → Jol Tank, Mirzapur Shibtala ·{' '}
                    <span className="font-bn text-[var(--brand-emerald)]">
                      তারকেশ্বর · জল ট্যাংক, মির্জাপুর শিবতলা
                    </span>
                  </span>
                </div>
              </div>

              <CampusLocationMap />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={FOUNDATION_INFO.maps.primary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2.5 min-h-[48px] px-4 py-3 rounded-[9px] bg-[var(--brand-emerald)] hover:bg-[var(--brand-forest)] text-white transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                      <GoogleMapsPinIcon className="w-4 h-4" />
                    </span>
                    <span className="text-left">
                      <span className="block text-xs sm:text-sm font-semibold">
                        Open in Google Maps
                      </span>
                      <span className="block text-[11px] text-white/85">
                        Primary Mirzapur Campus Pin
                      </span>
                    </span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-[var(--brand-gold-soft)] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={FOUNDATION_INFO.maps.secondary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2.5 min-h-[48px] px-4 py-3 rounded-[9px] border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:bg-[var(--brand-sage)] text-[var(--brand-navy)] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-white border border-[var(--brand-border)] flex items-center justify-center shrink-0">
                      <GoogleMapsPinIcon className="w-4 h-4" />
                    </span>
                    <span className="text-left">
                      <span className="block text-xs sm:text-sm font-semibold">
                        Loknath Parambua Rd Pin
                      </span>
                      <span className="block text-[11px] text-[var(--brand-muted)]">
                        Tarakeswar Route Pin · 712410
                      </span>
                    </span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-3 border-t border-[var(--brand-border)] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-[var(--brand-muted)]">
                  <CalendarDays className="w-4 h-4 text-[var(--brand-emerald)]" aria-hidden="true" />
                  <span>Open for family visits &amp; admission enquiries daily</span>
                </span>
                <a
                  href={`tel:+${FOUNDATION_INFO.phones[0].raw}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-emerald)] hover:underline underline-offset-4 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Before Visiting · +91 91239 24975</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
