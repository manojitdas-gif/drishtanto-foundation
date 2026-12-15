import { MapPin, Phone } from 'lucide-react';
import { ASSETS, FOUNDATION_INFO } from '../data/foundationData';
import { FacebookIcon, GmailEnvelopeIcon, WhatsAppIcon } from './BrandIcons';
import { ResilientImage } from './ResilientImage';

export function FooterAndMobileBar() {
  return (
    <footer className="bg-[var(--brand-navy)] text-white py-14">
      <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          {/* Column 1: Foundation Identity & Inline Contact Links */}
          <div className="lg:col-span-5 space-y-4 flex flex-col items-center lg:items-start">
            <a href="#top" className="inline-flex flex-col sm:flex-row items-center gap-3">
              <span className="w-14 h-14 rounded-full overflow-hidden bg-white p-0.5 shrink-0">
                <ResilientImage
                  src={ASSETS.logo}
                  alt="Drishtanto Foundation"
                  className="w-full h-full object-contain rounded-full"
                  fallbackTitle="DF"
                />
              </span>
              <div>
                <span className="block font-display text-lg font-bold uppercase tracking-tight text-white">
                  {FOUNDATION_INFO.name.en}
                </span>
                <span className="block text-xs text-white/85">
                  Old Age Home &amp; Rehabilitation Center
                </span>
                <em className="block text-xs text-[var(--brand-gold-soft)] not-italic font-medium">
                  Service to Humanity · {FOUNDATION_INFO.name.bn}
                </em>
              </div>
            </a>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm">
              <a
                href={`tel:+${FOUNDATION_INFO.phones[0].raw}`}
                className="inline-flex items-center gap-1.5 text-[var(--brand-gold-soft)] font-semibold hover:underline underline-offset-4 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>+91 91239 24975</span>
              </a>
              <a
                href={`tel:+${FOUNDATION_INFO.phones[1].raw}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[var(--brand-gold-soft)]" aria-hidden="true" />
                <span>+91 70038 28019</span>
              </a>
              <a
                href={`https://wa.me/${FOUNDATION_INFO.phones[0].raw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={FOUNDATION_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[var(--brand-gold-soft)]"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>

            <p className="text-xs text-white/80 tabular-nums">
              Reg. No. {FOUNDATION_INFO.registration.trustRegNo} · DARPAN{' '}
              {FOUNDATION_INFO.registration.darpanId} · e-Anudaan{' '}
              {FOUNDATION_INFO.registration.eAnudaanId}
            </p>
          </div>

          {/* Column 2: Care Centre Address & Directions Link */}
          <div className="lg:col-span-4 space-y-2 text-sm text-white/90 leading-relaxed flex flex-col items-center lg:items-start">
            <p className="font-semibold text-[var(--brand-gold-soft)]">
              Care Centre · ঠিকানা
            </p>
            <p>
              Drishtanto Foundation
              <br />
              Old Age Home &amp; Rehabilitation Center
              <br />
              C/O Ashoke Ghosh, Loknath Parambua Road,
              <br />
              Jol Tank, Shibtala, Vill. Mirzapur,
              <br />
              P.O. &amp; P.S. Tarakeswar, Dist. Hooghly,
              <br />
              West Bengal, India — 712410.
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href={FOUNDATION_INFO.maps.primary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--brand-gold-soft)] font-semibold hover:underline underline-offset-4"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Directions</span>
              </a>
              <a
                href={`mailto:${FOUNDATION_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-[var(--brand-gold-soft)] break-all"
              >
                <GmailEnvelopeIcon className="w-4 h-4" />
                <span>{FOUNDATION_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Section Navigation Links */}
          <div className="lg:col-span-3 space-y-2 text-sm flex flex-col items-center lg:items-start">
            <p className="font-semibold text-[var(--brand-gold-soft)]">
              Navigation · বিভাগসমূহ
            </p>
            <ul className="space-y-1.5 text-white/90">
              <li>
                <a href="#top" className="hover:text-[var(--brand-gold-soft)]">
                  Home · মূল পাতা
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--brand-gold-soft)]">
                  About Us · পরিচিতি
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[var(--brand-gold-soft)]">
                  Facilities · সুবিধাসমূহ
                </a>
              </li>
              <li>
                <a href="#care" className="hover:text-[var(--brand-gold-soft)]">
                  Care &amp; Rehab · সেবা ও পুনর্বাসন
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[var(--brand-gold-soft)]">
                  Photo Gallery · ছবির গ্যালারি
                </a>
              </li>
              <li>
                <a href="#registration" className="hover:text-[var(--brand-gold-soft)]">
                  Registration &amp; Documents · নিবন্ধন
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[var(--brand-gold-soft)]">
                  Our Team · পরিচালন পর্ষদ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--brand-gold-soft)]">
                  Contact &amp; Map · ঠিকানা ও ম্যাপ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divide-y divide-white/20 text-xs sm:text-sm text-white/85">
          <details id="privacy" className="py-3">
            <summary className="cursor-pointer font-semibold text-white list-none flex items-center justify-center lg:justify-start">
              Privacy Policy
            </summary>
            <p className="pt-2 leading-relaxed text-white/80">
              Drishtanto Foundation does not collect personal form submissions on this website. When you call, message us via WhatsApp, send an email, or open Google Maps directions, those external services operate under their own privacy policies. Confirm any personal admission documents only in person or directly with foundation management.
            </p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer font-semibold text-white list-none flex items-center justify-center lg:justify-start">
              Terms of Use
            </summary>
            <p className="pt-2 leading-relaxed text-white/80">
              Confirm current monthly fees, room availability, and scheduled campus visits directly with Drishtanto Foundation management on +91 91239 24975. This website provides general public information and does not provide emergency medical advice.
            </p>
          </details>
        </div>

        <p className="text-xs text-white/80">
          © {new Date().getFullYear()} Drishtanto Foundation. All Rights Reserved. Serving Humanity with Love, Care and Dignity.{' '}
          <span className="font-bn text-[var(--brand-gold-soft)]">
            বয়স্ক জীবনে সম্মান, সেবা ও ভালোবাসা আমাদের অঙ্গীকার।
          </span>
        </p>
      </div>
    </footer>
  );
}
