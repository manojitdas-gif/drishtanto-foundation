import { useState } from 'react';
import {
  CalendarDays,
  Cctv,
  Check,
  ChevronDown,
  Clock,
  Droplets,
  HeartHandshake,
  Leaf,
  Moon,
  Phone,
  ShowerHead,
  Sparkles,
  Stethoscope,
  Sun,
  Sunset,
  Utensils,
} from 'lucide-react';
import {
  ABOUT_ACCORDIONS,
  ASSETS,
  CARE_PILLARS,
  DAILY_RHYTHM,
  FACILITIES_GRID,
  MEAL_HIGHLIGHTS,
  WHY_CHOOSE_ITEMS,
} from '../data/foundationData';
import { ResilientImage } from './ResilientImage';
import { BilingualText } from './BilingualBlock';
import { WhatsAppIcon } from './BrandIcons';

const FACILITY_ICONS = {
  cctv: Cctv,
  doctor: Stethoscope,
  hotwater: ShowerHead,
  aquaguard: Droplets,
  clean: Sparkles,
  care: HeartHandshake,
};

const RHYTHM_ICONS = {
  morning: Sun,
  midday: Utensils,
  afternoon: Sunset,
  evening: Moon,
};

export function CareAndFacilities() {
  const oldAgePillar = CARE_PILLARS[0];
  const rehabPillar = CARE_PILLARS[1];
  const [activeSlotId, setActiveSlotId] = useState<'morning' | 'midday' | 'afternoon' | 'evening'>('morning');

  const activeSlot =
    DAILY_RHYTHM.find((slot) => slot.id === activeSlotId) ?? DAILY_RHYTHM[0];
  const ActiveSlotIcon = RHYTHM_ICONS[activeSlot.id];

  return (
    <>
      {/* 1. About Us — Crisp White (.split) matching reference site */}
      <section id="about" className="py-16 lg:py-22 bg-[var(--brand-white)]">
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="frame-photo overflow-hidden bg-[var(--brand-warm-white)]">
                <ResilientImage
                  src={ASSETS.aboutCampusSide}
                  alt="Drishtanto Foundation campus building and green lawn in Mirzapur, Tarakeswar"
                  className="w-full aspect-[4/3] sm:aspect-auto sm:h-[420px] lg:h-[490px] object-cover hover:scale-[1.02] transition-transform duration-500"
                  fallbackTitle="Mirzapur Campus"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <p className="section-kicker-rule text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
                  About Us · আমাদের পরিচিতি
                </p>
                <h2
                  className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
                  style={{ textWrap: 'balance' }}
                >
                  More Than an Old Age Home — A Place to Belong
                </h2>
                <p className="font-bn text-lg sm:text-xl font-semibold text-[var(--brand-emerald)]">
                  সম্মান, স্নেহ ও মানসিক শান্তির এক নির্ভরযোগ্য ঠিকানা
                </p>
              </div>

              <BilingualText
                text={{
                  en: 'Registered under the Indian Trusts Act, 1882, Drishtanto Foundation is committed to serving humanity by providing senior citizens and individuals in recovery with a caring, respectful, and family-like residential environment.',
                  bn: 'ইন্ডিয়ান ট্রাস্টস অ্যাক্ট, ১৮৮২-এর অধীনে নিবন্ধিত দৃষ্টান্ত ফাউন্ডেশন প্রবীণদের স্নেহময় আবাসন এবং পুনর্বাসনপ্রার্থীদের সুস্থ জীবনের দিশা দেয়। এখানে প্রতিদিনের পরিচর্যায় থাকে আন্তরিকতা, ধৈর্য ও পারিবারিক উষ্ণতা।',
                }}
                enClassName="text-sm sm:text-base text-[var(--brand-charcoal)] leading-[1.68]"
                bnClassName="font-bn text-[14px] text-[var(--brand-muted)] leading-[1.68]"
                stackClassName="space-y-2.5"
              />

              <div className="pt-2 divide-y divide-[#829494]/35 border-y border-[#829494]/35">
                {ABOUT_ACCORDIONS.map((item, idx) => (
                  <details key={item.title} className="py-4 group" open={idx === 0}>
                    <summary className="cursor-pointer font-semibold text-[var(--brand-navy)] flex items-center justify-between gap-4 list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] rounded-sm">
                      <span>{item.title}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className="w-4 h-4 text-[var(--brand-emerald)] shrink-0 group-open:rotate-180 transition-transform duration-200"
                      />
                    </summary>
                    <div className="pt-2.5 text-sm text-[var(--brand-charcoal)] leading-relaxed space-y-1">
                      <p>{item.bodyEn}</p>
                      <p className="font-bn text-[var(--brand-emerald)]">{item.bodyBn}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Facilities — Cream Centered Grid matching reference #facilities */}
      <section
        id="facilities"
        className="py-16 lg:py-22 bg-[var(--brand-warm-white)] border-y border-[var(--brand-border)]"
      >
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="section-kicker-rule inline-block text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
              Facilities · সুযোগ-সুবিধা
            </p>
            <h2
              className="font-display font-medium text-[clamp(1.9rem,3vw,3rem)] leading-[1.17] tracking-[-0.03em] text-[var(--brand-navy)]"
              style={{ textWrap: 'balance' }}
            >
              Everything Your Loved Ones Deserve
            </h2>
            <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
              আপনার প্রিয়জনের সুস্থ ও নিরাপদ দৈনন্দিন জীবনের সম্পূর্ণ ব্যবস্থা
            </p>
            <p className="text-sm sm:text-base text-[var(--brand-muted)]">
              Thoughtfully provided facilities to support safe, comfortable, and hygienic everyday living.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FACILITIES_GRID.map((item) => {
              const Icon = FACILITY_ICONS[item.icon];
              return (
                <article
                  key={item.title}
                  className="frame-card frame-card-lift bg-[var(--brand-white)] p-7 space-y-3"
                >
                  <Icon
                    className="w-9 h-9 text-[var(--brand-emerald)]"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--brand-navy)] tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="font-bn text-sm font-semibold text-[var(--brand-emerald)] mt-0.5">
                      {item.bn}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--brand-charcoal)] leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Homely Nutrition & Dining Spotlight */}
          <article className="frame-card bg-[var(--brand-white)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[var(--brand-sage)] overflow-hidden">
              <ResilientImage
                src={ASSETS.facilitiesNutritiousDining}
                alt="Freshly prepared wholesome Bengali meal served neatly with clean drinking water"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                fallbackTitle="Wholesome Bengali Meals"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5">
              <div className="space-y-1.5">
                <p className="section-kicker-rule text-xs font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
                  Homely Nutrition · পুষ্টিকর ঘরোয়া আহার
                </p>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[var(--brand-navy)] tracking-[-0.02em]">
                  Fresh, Balanced Bengali Meals Prepared Daily
                </h3>
                <p className="font-bn text-base font-semibold text-[var(--brand-emerald)]">
                  সময়মতো তাজা, সুস্বাদু ও স্বাস্থ্যসম্মত ঘরোয়া খাবার পরিবেশন
                </p>
              </div>

              <p className="text-sm sm:text-base text-[var(--brand-charcoal)] leading-relaxed">
                From morning tea and wholesome breakfast to comforting rice, dal, seasonal vegetables, and light evening snacks, meals are cooked hygienically keeping elder digestion and recovery nutrition in mind.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MEAL_HIGHLIGHTS.map((meal) => (
                  <div
                    key={meal.label}
                    className="px-3.5 py-2.5 rounded-xl bg-[var(--brand-warm-white)] border border-[var(--brand-border)]"
                  >
                    <p className="text-xs font-bold text-[var(--brand-navy)]">{meal.label}</p>
                    <p className="font-bn text-xs text-[var(--brand-emerald)] mt-0.5">{meal.bn}</p>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="tel:+919123924975"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-5 py-2.5 rounded-[9px] bg-[var(--brand-emerald)] hover:bg-[var(--brand-forest)] text-white text-sm font-semibold text-center transition-colors sm:whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[var(--brand-gold-soft)] shrink-0" aria-hidden="true" />
                  <span>Ask About Facilities · +91 91239 24975</span>
                </a>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-[var(--brand-navy)] hover:text-[var(--brand-emerald)] hover:underline underline-offset-4 sm:whitespace-nowrap"
                >
                  Contact &amp; Map · ঠিকানা ও ম্যাপ
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Elder Care & Rehabilitation Programs — Crisp White Background */}
      <section id="care" className="py-16 lg:py-22 bg-[var(--brand-white)]">
        <div className="max-w-[1230px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="section-kicker-rule text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[var(--brand-emerald)]">
                Why Choose Us · আমাদের বৈশিষ্ট্য
              </p>
              <h2
                className="font-display font-medium text-[clamp(1.85rem,2.9vw,2.8rem)] leading-[1.18] tracking-[-0.03em] text-[var(--brand-navy)]"
                style={{ textWrap: 'balance' }}
              >
                Your Loved Ones Deserve a Place Where They Matter
              </h2>
              <p className="font-bn text-lg font-semibold text-[var(--brand-emerald)]">
                প্রবীণ নিবাস ও পুনর্বাসন কেন্দ্র — সম্মান, যত্ন ও নতুন আশার আশ্রয়
              </p>
              <div className="space-y-3 pt-2">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.en} className="flex items-start gap-3">
                    <Leaf
                      className="w-5 h-5 text-[var(--brand-emerald)] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[var(--brand-navy)] leading-snug">
                        {item.en}
                      </p>
                      <p className="font-bn text-xs sm:text-sm text-[var(--brand-muted)] mt-0.5">
                        {item.bn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#location-map"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-emerald)] hover:underline underline-offset-4"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule a Visit · আশ্রম পরিদর্শন ও গুগল ম্যাপ</span>
                </a>
              </div>
            </div>

            {/* Interactive Daily Rhythm Card */}
            <div className="lg:col-span-6 frame-card bg-[var(--brand-warm-white)] p-6 sm:p-8 space-y-5">
              <div className="space-y-1 border-b border-[var(--brand-border)] pb-4">
                <p className="section-kicker-rule text-xs font-bold tracking-[0.14em] uppercase text-[var(--brand-emerald)]">
                  Daily Routine · দৈনন্দিন জীবনধারা
                </p>
                <h3 className="font-display text-2xl font-semibold text-[var(--brand-navy)]">
                  A Peaceful Day at Drishtanto Foundation
                </h3>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                role="tablist"
                aria-label="Daily care schedule periods"
              >
                {DAILY_RHYTHM.map((slot) => {
                  const TabIcon = RHYTHM_ICONS[slot.id];
                  const isSelected = slot.id === activeSlot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveSlotId(slot.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-emerald)] ${
                        isSelected
                          ? 'bg-[var(--brand-navy)] text-white border-[var(--brand-navy)]'
                          : 'bg-white text-[var(--brand-navy)] border-[var(--brand-border)] hover:border-[var(--brand-emerald)]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-xs sm:text-sm leading-snug">
                          {slot.tabEn}
                        </span>
                        <TabIcon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[var(--brand-gold-soft)]' : 'text-[var(--brand-emerald)]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p
                        className={`font-bn text-[11px] mt-0.5 ${
                          isSelected ? 'text-[#dbe6ea]' : 'text-[var(--brand-muted)]'
                        }`}
                      >
                        {slot.tabBn} · {slot.timeWindow}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                aria-live="polite"
                className="bg-white rounded-xl p-5 border border-[var(--brand-border)] space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-emerald)] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>{activeSlot.timeWindow}</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--brand-sage)] flex items-center justify-center shrink-0">
                    <ActiveSlotIcon className="w-4 h-4 text-[var(--brand-emerald)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[var(--brand-navy)]">
                      {activeSlot.headlineEn}
                    </h4>
                    <p className="font-bn text-xs sm:text-sm font-semibold text-[var(--brand-emerald)]">
                      {activeSlot.headlineBn}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[var(--brand-charcoal)] leading-relaxed">
                  {activeSlot.summaryEn}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {activeSlot.activities.map((act) => (
                    <li key={act.en} className="flex items-start gap-2 text-xs text-[var(--brand-navy)]">
                      <Check className="w-3.5 h-3.5 text-[var(--brand-emerald)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>{act.en}</strong>{' '}
                        <span className="font-bn text-[var(--brand-muted)]">· {act.bn}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Two Dedicated Wings: Old Age Home & Rehabilitation Center */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            {/* Elder Home Wing */}
            <article className="frame-card frame-card-lift bg-[var(--brand-warm-white)] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[var(--brand-sage)] overflow-hidden">
                <ResilientImage
                  src={oldAgePillar.image}
                  alt={oldAgePillar.imageAlt}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  fallbackTitle={oldAgePillar.title}
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--brand-emerald)]">
                    {oldAgePillar.kicker}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[var(--brand-navy)]">
                    {oldAgePillar.title}
                  </h3>
                  <p className="text-sm text-[var(--brand-charcoal)] leading-relaxed">
                    {oldAgePillar.descriptionEn}
                  </p>
                  <p className="font-bn text-xs sm:text-sm text-[var(--brand-muted)] leading-relaxed">
                    {oldAgePillar.descriptionBn}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-[var(--brand-border)]">
                  <ul className="space-y-2">
                    {oldAgePillar.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--brand-navy)]">
                        <Check className="w-4 h-4 text-[var(--brand-emerald)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="tel:+919123924975"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[9px] bg-[var(--brand-emerald)] hover:bg-[var(--brand-forest)] text-white text-sm font-semibold text-center transition-colors sm:whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[var(--brand-gold-soft)] shrink-0" aria-hidden="true" />
                    <span>Enquire Elder Rooms · +91 91239 24975</span>
                  </a>
                </div>
              </div>
            </article>

            {/* Rehabilitation Wing */}
            <article id="rehabilitation" className="frame-card frame-card-lift bg-[var(--brand-warm-white)] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[var(--brand-sage)] overflow-hidden">
                <ResilientImage
                  src={rehabPillar.image}
                  alt={rehabPillar.imageAlt}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  fallbackTitle={rehabPillar.title}
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--brand-emerald)]">
                    {rehabPillar.kicker}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[var(--brand-navy)]">
                    {rehabPillar.title}
                  </h3>
                  <p className="text-sm text-[var(--brand-charcoal)] leading-relaxed">
                    {rehabPillar.descriptionEn}
                  </p>
                  <p className="font-bn text-xs sm:text-sm text-[var(--brand-muted)] leading-relaxed">
                    {rehabPillar.descriptionBn}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-[var(--brand-border)]">
                  <ul className="space-y-2">
                    {rehabPillar.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--brand-navy)]">
                        <Check className="w-4 h-4 text-[var(--brand-emerald)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://wa.me/919123924975"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[9px] bg-[var(--brand-navy)] hover:bg-[var(--brand-navy-deep)] text-white text-sm font-semibold text-center transition-colors sm:whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Confidential Helpline</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
