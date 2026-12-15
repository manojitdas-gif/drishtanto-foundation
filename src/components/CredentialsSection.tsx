import { Download, ExternalLink, FileText, Landmark, ShieldCheck, UserCheck } from 'lucide-react';
import { ASSETS, FOUNDATION_INFO } from '../data/foundationData';

export function CredentialsSection() {
  return (
    <>
      {/* Registration & Documents — Crisp White matching reference #registration */}
      <section id="registration" className="py-16 lg:py-22 bg-[var(--brand-white)]">
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="section-kicker-rule inline-block text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
              Registration &amp; Documents · সরকারি নিবন্ধন
            </p>
            <h2
              className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
              style={{ textWrap: 'balance' }}
            >
              Registration, Transparency &amp; Trust
            </h2>
            <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
              সরকারিভাবে নিবন্ধিত ট্রাস্ট এবং যাচাইকৃত নথিপত্র
            </p>
            <p className="text-xs sm:text-sm text-[var(--brand-muted)] leading-relaxed max-w-2xl mx-auto">
              These records document organizational registration. They do not establish an operating licence, grant approval, medical accreditation or government endorsement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)]">
                  Trust Registration
                </h3>
              </div>
              <p className="text-sm sm:text-base font-semibold text-[var(--brand-navy)] tabular-nums">
                {FOUNDATION_INFO.registration.trustRegNo} · 18 February 2026
              </p>
              <p className="text-sm text-[var(--brand-charcoal)] leading-relaxed">
                Sub-Registrar · Trust · West Bengal
                <br />
                The Indian Trusts Act, 1882
              </p>
              <p className="font-bn text-xs text-[var(--brand-emerald)]">
                ইন্ডিয়ান ট্রাস্টস অ্যাক্ট, ১৮৮২-এর অধীনে নিবন্ধিত পাবলিক চ্যারিটেবল ট্রাস্ট।
              </p>
            </article>

            <article className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)]">
                  NITI Aayog NGO DARPAN &amp; e-Anudaan
                </h3>
              </div>
              <p className="text-sm sm:text-base font-semibold text-[var(--brand-navy)] tabular-nums">
                DARPAN: {FOUNDATION_INFO.registration.darpanId} · 16 March 2026
              </p>
              <p className="text-sm text-[var(--brand-charcoal)] tabular-nums">
                e-Anudaan Portal ID: <strong>{FOUNDATION_INFO.registration.eAnudaanId}</strong>
              </p>
              <p className="font-bn text-xs text-[var(--brand-emerald)]">
                প্রবীণ সেবা, পুনর্বাসন ও স্বাস্থ্যকল্যাণ ক্ষেত্রে সরকারি পোর্টালে তালিকাভুক্ত।
              </p>
            </article>

            <article className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)]">
                    NITI Aayog — NGO DARPAN Registration Profile
                  </h3>
                </div>
                <div className="rounded-xl bg-[#eff2f2] border border-[var(--brand-border)] p-4 text-xs sm:text-sm text-[var(--brand-charcoal)] space-y-1">
                  <p className="font-semibold text-[var(--brand-navy)] tabular-nums">
                    Unique ID: {FOUNDATION_INFO.registration.darpanId}
                  </p>
                  <p>Verified NGO DARPAN profile detailing trust registration, working sectors, and office bearers.</p>
                  <p className="font-bn text-[var(--brand-emerald)]">নীতি আয়োগ দর্পণ যাচাইকৃত সরকারি নথি।</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={ASSETS.darpanPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[9px] bg-[var(--brand-emerald)] hover:bg-[var(--brand-forest)] text-white text-sm font-semibold transition-colors sm:whitespace-nowrap"
                >
                  <span>View Full Document</span>
                  <ExternalLink className="w-4 h-4 text-[var(--brand-gold-soft)] shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={ASSETS.darpanPdf}
                  download="Drishtanto-NITI-Aayog-DARPAN.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-emerald)] hover:underline underline-offset-4 sm:whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </article>

            <article className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)]">
                    Ministry of Social Justice &amp; Empowerment — e-Anudaan NGO Portal Record
                  </h3>
                </div>
                <div className="rounded-xl bg-[#eff2f2] border border-[var(--brand-border)] p-4 text-xs sm:text-sm text-[var(--brand-charcoal)] space-y-1">
                  <p className="font-semibold text-[var(--brand-navy)] tabular-nums">
                    Portal ID: {FOUNDATION_INFO.registration.eAnudaanId}
                  </p>
                  <p>Official Government of India e-Anudaan NGO Portal record covering senior citizen care and rehabilitation.</p>
                  <p className="font-bn text-[var(--brand-emerald)]">সামাজিক ন্যায়বিচার ও ক্ষমতায়ন মন্ত্রকের পোর্টাল নথি।</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={ASSETS.eAnudaanPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[9px] bg-[var(--brand-emerald)] hover:bg-[var(--brand-forest)] text-white text-sm font-semibold transition-colors sm:whitespace-nowrap"
                >
                  <span>View Full Document</span>
                  <ExternalLink className="w-4 h-4 text-[var(--brand-gold-soft)] shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={ASSETS.eAnudaanPdf}
                  download="Drishtanto-eAnudaan-Record.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-emerald)] hover:underline underline-offset-4 sm:whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Our Team — Warm Cream (#faf7ef) matching reference .four grid with #ebf3ec circular Lora initials */}
      <section
        id="team"
        className="py-16 lg:py-22 bg-[var(--brand-warm-white)] border-y border-[var(--brand-border)]"
      >
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <p className="section-kicker-rule inline-block text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
              Our Team · পরিচালন পর্ষদ
            </p>
            <h2
              className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
              style={{ textWrap: 'balance' }}
            >
              The People Behind Our Mission
            </h2>
            <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
              আমাদের সেবার নেপথ্যে থাকা দায়িত্বশীল সদস্যবৃন্দ
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUNDATION_INFO.officeBearers.map((person) => (
              <article
                key={person.name}
                className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 text-center flex flex-col items-center space-y-3"
              >
                <div className="w-[72px] h-[72px] rounded-full bg-[var(--brand-sage)] text-[var(--brand-emerald)] font-display text-2xl font-normal flex items-center justify-center">
                  {person.initials}
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)]">
                    {person.name}
                  </h3>
                  <p className="text-sm font-medium text-[var(--brand-emerald)]">{person.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <p className="text-center text-xs sm:text-sm text-[var(--brand-navy)] bg-[var(--brand-white)] px-5 py-3 rounded-xl border border-[var(--brand-border)] inline-flex items-center justify-center gap-2 shadow-xs">
              <UserCheck className="w-4 h-4 text-[var(--brand-emerald)] shrink-0" aria-hidden="true" />
              <span>
                Tarakeswar Care Centre Supervision: <strong>C/O Ashoke Ghosh (অশোক ঘোষ)</strong> · Loknath Parambua Road, Mirzapur Shibtala
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
