import heroElderCompanionshipImg from '../assets/images/elder_care_companionship_1797315899711.jpg';
import heroDoctorCheckupImg from '../assets/images/doctor_health_checkup_1797315899877.jpg';
import careRehabCounselingImg from '../assets/images/rehab_counseling_hope_1797315898875.jpg';
import facilitiesNutritiousDiningImg from '../assets/images/nutritious_dining_care_1797315900203.jpg';

export interface BilingualString {
  en: string;
  bn: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  category: 'exterior' | 'rooms' | 'dining';
  title: BilingualString;
  caption: BilingualString;
}

// 16 completely unique visual assets — zero image repetition across sections
export const ASSETS = {
  // 1. Official circular emblem (Hero identity)
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.07_PM_d9f1f996.jpeg',

  // 2–5. Hero auto-advancing slider (4 unique images)
  heroBanner: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.08_PM__1__7026ca70.jpeg',
  heroElderCompanionship: heroElderCompanionshipImg,
  heroBuildingFront: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.08_PM_4738e794.jpeg',
  heroDoctorCheckup: heroDoctorCheckupImg,

  // 6. About section campus exterior (1 unique image)
  aboutCampusSide: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.09_PM_db495693.jpeg',

  // 7–8. Two Care Programs cards (2 unique images)
  careOldAgeBedroom: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.11_PM_3b686389.jpeg',
  careRehabCounseling: careRehabCounselingImg,

  // 9. Nutrition & Homely Dining highlight (1 unique image)
  facilitiesNutritiousDining: facilitiesNutritiousDiningImg,

  // 10–16. Campus Gallery (7 unique real campus photos, zero overlap with above)
  galleryEntranceBanner: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.09_PM__1__15198c7d.jpeg',
  galleryTwinRoom: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.12_PM_ce0da99c.jpeg',
  galleryVeranda: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.13_PM_9316a0e1.jpeg',
  galleryAquaguardDining: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.10_PM_f82f77e3.jpeg',
  galleryCommonDoorway: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.07_PM__1__c78be147.jpeg',
  galleryStaircaseGate: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.12_PM__1__2f100389.jpeg',
  galleryWideHallway: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_11.10.12_PM__2__ba8051eb.jpeg',

  // Official Verification PDFs
  eAnudaanPdf: '/assets/aistudio/d0_5e95ae91.pdf',
  darpanPdf: '/assets/aistudio/d1__1__40b87ef9.pdf',
};

export const FOUNDATION_INFO = {
  name: {
    en: 'Drishtanto Foundation',
    bn: 'দৃষ্টান্ত ফাউন্ডেশন',
  },
  subtitle: {
    en: 'Old Age Home & Rehabilitation Center',
    bn: 'বৃদ্ধাশ্রম ও পুনর্বাসন কেন্দ্র',
  },
  motto: {
    en: 'Service to Humanity · Care · Trust · Dignity · Compassion',
    bn: 'বয়স্ক জীবনে সম্মান, সেবা ও ভালোবাসা আমাদের অঙ্গীকার',
  },
  phones: [
    { display: '+91 91239 24975', raw: '919123924975', label: 'Admission Helpline · ভর্তি ও তথ্য' },
    { display: '+91 70038 28019', raw: '917003828019', label: 'Care Desk · পরিচর্যা ডেস্ক' },
  ],
  email: 'drishtantofoundation07@gmail.com',
  facebook: 'https://www.facebook.com/share/1FzuNyADkz/',
  maps: {
    primary: 'https://maps.app.goo.gl/3Z156bdLWWKTAPu28?g_st=aw',
    secondary: 'https://share.google/bmhbHarBtMTQMXMYl',
  },
  careCentreAddress: {
    en: 'C/O Ashoke Ghosh, Loknath Parambua Road, Jol Tank, Shibtala, Vill. Mirzapur, P.O. & P.S. Tarakeswar, Dist. Hooghly, West Bengal — 712410',
    bn: 'C/O অশোক ঘোষ, লোকনাথ পারামবুয়া রোড, জল ট্যাংক, শিবতলা, গ্রাম- মির্জাপুর, পোঃ ও থানা- তারকেশ্বর, জেলা- হুগলি, পশ্চিমবঙ্গ — ৭১২৪১০',
  },
  registeredOfficeAddress: {
    en: 'Flat-A, Ground Floor, Rangoli Tower, Vivekananda Sarani, P.O. Barabahera, P.S. Uttarpara, Dist. Hooghly, West Bengal — 712246',
    bn: 'ফ্ল্যাট-এ, গ্রাউন্ড ফ্লোর, রঙ্গোলি টাওয়ার, বিবেকানন্দ সরণি, পোঃ বড়বাহেরা, থানা- উত্তরপাড়া, জেলা- হুগলি — ৭১২২৪৬',
  },
  registration: {
    trustRegNo: 'IV-1901-00439/2026',
    trustAct: 'The Indian Trusts Act, 1882 · Sub-Registrar, Hooghly',
    trustDate: '18 Feb 2026',
    darpanId: 'WB/2026/1031285',
    darpanDate: '16 Mar 2026',
    eAnudaanId: 'WB/00054220',
  },
  officeBearers: [
    { initials: 'AB', name: 'Aranyak Bhattacharya', role: 'President · সভাপতি' },
    { initials: 'BS', name: 'Bikash Sarkar', role: 'Vice President · সহ-সভাপতি' },
    { initials: 'BS', name: 'Biraj Sarkar', role: 'Secretary · সম্পাদক' },
    { initials: 'SG', name: 'Sima Ghosh', role: 'Treasurer · কোষাধ্যক্ষ' },
  ],
};

export const HERO_SLIDES = [
  {
    src: ASSETS.heroBanner,
    caption: 'Mirzapur Shibtala Campus · মির্জাপুর শিবতলা প্রাঙ্গণ',
  },
  {
    src: ASSETS.heroElderCompanionship,
    caption: 'Warm Elder Fellowship · স্নেহময় ও বন্ধুত্বপূর্ণ পরিবেশ',
  },
  {
    src: ASSETS.heroBuildingFront,
    caption: 'Safe Multi-Story Sanctuary · সুরক্ষিত আবাসিক ভবন',
  },
  {
    src: ASSETS.heroDoctorCheckup,
    caption: 'Anytime Medical Attention · নিয়মিত স্বাস্থ্য ও চিকিৎসা সেবা',
  },
];

export const TRUST_STRIP = [
  {
    id: 'trust',
    title: 'Registered Trust',
    subtitle: 'IV-1901-00439/2026',
    bn: 'নিবন্ধিত ট্রাস্ট',
  },
  {
    id: 'darpan',
    title: 'NITI Aayog DARPAN',
    subtitle: 'WB/2026/1031285',
    bn: 'নীতি আয়োগ দর্পণ',
  },
  {
    id: 'cctv',
    title: '24/7 CCTV',
    subtitle: 'Continuous Monitoring',
    bn: '২৪×৭ সিসিটিভি',
  },
  {
    id: 'doctor',
    title: 'Doctor Consultation',
    subtitle: 'Available Anytime',
    bn: 'চিকিৎসকের পরামর্শ',
  },
  {
    id: 'hygiene',
    title: 'Clean & Hygienic',
    subtitle: 'AquaGuard RO & Hot Water',
    bn: 'পরিষ্কার ও নিরাপদ',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    en: 'Personal attention that respects each resident’s dignity and daily preferences',
    bn: 'প্রত্যেক আবাসিকের ব্যক্তিগত পছন্দ ও সম্মানের প্রতি সর্বোচ্চ যত্ন',
  },
  {
    en: '24/7 CCTV in designated common areas and prompt access to doctor consultation',
    bn: '২৪ ঘণ্টা সিসিটিভি নজরদারি এবং প্রয়োজনে চিকিৎসকের পরামর্শের সুব্যবস্থা',
  },
  {
    en: 'Clean, naturally lit rooms, daily hot water and AquaGuard drinking water',
    bn: 'আলো-বাতাসযুক্ত পরিচ্ছন্ন ঘর, গরম জল এবং অ্যাকোয়াগার্ড বিশুদ্ধ পানীয় জল',
  },
  {
    en: 'Open registration records and wholehearted commitment to serving humanity',
    bn: 'স্বচ্ছ সরকারি নথিপত্র এবং মানবতার সেবায় আমাদের নিঃস্বার্থ অঙ্গীকার',
  },
];

export const ABOUT_ACCORDIONS = [
  {
    title: 'Our Mission · আমাদের লক্ষ্য',
    bodyEn: 'To serve humanity by offering senior citizens a respectful, secure home and supporting individuals in recovery toward a healthier, addiction-free life.',
    bodyBn: 'মানবতার সেবায় প্রবীণদের জন্য নিরাপদ ও সম্মানজনক আবাসন এবং পুনর্বাসনপ্রার্থীদের সুস্থ ও স্বাভাবিক জীবনে ফিরিয়ে আনাই আমাদের মূল লক্ষ্য।',
  },
  {
    title: 'Our Vision · আমাদের দৃষ্টিভঙ্গি',
    bodyEn: 'A peaceful sanctuary in Tarakeswar where families trust that their loved ones are cared for with patience, dignity, and warmth every day.',
    bodyBn: 'তারকেশ্বরের শান্ত পরিবেশে এমন একটি নির্ভরযোগ্য আশ্রয় গড়ে তোলা, যেখানে পরিবারগুলি নিশ্চিন্তে তাঁদের প্রিয়জনকে স্নেহ ও যত্নে রাখতে পারেন।',
  },
  {
    title: 'Core Principles · মূল আদর্শ',
    bodyEn: 'Utmost Care & Concern · Emotional Dignity · Round-the-Clock Safety · Cleanliness & Transparency',
    bodyBn: 'সর্বোচ্চ যত্ন ও সহানুভূতি · মানসিক শান্তি · সার্বক্ষণিক সুরক্ষা · পরিচ্ছন্নতা ও স্বচ্ছতা',
  },
];

export const CARE_PILLARS = [
  {
    id: 'old-age-home',
    kicker: '01 · Elder Sanctuary · প্রবীণ নিবাস',
    title: 'Old Age Home (বৃদ্ধাশ্রম)',
    descriptionEn:
      'Designed for senior citizens who deserve peaceful companionship, attentive attendants, and comfortable daily living surrounded by Bengal greenery.',
    descriptionBn:
      'প্রবীণ নাগরিকদের জন্য স্নেহময় ও পারিবারিক পরিবেশে নিরাপদ বসবাস, সময়মতো আহার এবং সার্বক্ষণিক দেখাশোনার ব্যবস্থা।',
    image: ASSETS.careOldAgeBedroom,
    imageAlt: 'Sunlit three-bed bedroom with wooden cots and green trees outside windows',
    highlights: [
      'Affectionate, respectful daily care · স্নেহময় পরিবেশ ও আন্তরিক যত্ন',
      'Breezy rooms with fresh bedding · আলো-বাতাসযুক্ত পরিচ্ছন্ন শয়নকক্ষ',
      'Gentle mobility & medication support · ওষুধ ও দৈনন্দিন কাজে সহায়তা',
    ],
  },
  {
    id: 'rehab-center',
    kicker: '02 · Recovery & Renewal · পুনর্বাসন কেন্দ্র',
    title: 'Rehabilitation Center (নেশামুক্তি ও পুনর্বাসন)',
    descriptionEn:
      'A calm, structured environment helping individuals overcome alcohol or substance dependency through compassionate counseling, medical care, and steady routine.',
    descriptionBn:
      'মদ্যপান ও মাদকাসক্তি থেকে মুক্তির জন্য সহানুভূতিশীল কাউন্সেলিং, নিয়মিত স্বাস্থ্য পরীক্ষা ও সুশৃঙ্খল জীবনধারার মাধ্যমে সুস্থ জীবনে প্রত্যাবর্তন।',
    image: ASSETS.careRehabCounseling,
    imageAlt: 'Compassionate counselor speaking gently with recovering resident in green courtyard',
    highlights: [
      'Structured recovery & daily routine · সুশৃঙ্খল রুটিন ও মানসিক পরামর্শ',
      'Supervised campus with safety gates · নিরাপদ প্রাঙ্গণ ও সার্বক্ষণিক তত্ত্বাবধান',
      'Family counseling & dignified reintegration · পারিবারিক সহায়তা ও আত্মবিশ্বাস গঠন',
    ],
  },
];

export const FACILITIES_GRID = [
  {
    icon: 'cctv' as const,
    title: '24×7 CCTV Security',
    bn: '২৪ ঘণ্টা সিসিটিভি নজরদারি',
    detail: 'Monitored corridors, gates, and common halls with collapsible iron safety grilles for round-the-clock peace of mind.',
  },
  {
    icon: 'doctor' as const,
    title: 'Anytime Doctor Consultation',
    bn: 'তাৎক্ষণিক চিকিৎসকের পরামর্শ',
    detail: 'Prompt medical consultation whenever needed, routine blood pressure & vitals tracking, and timely prescription support.',
  },
  {
    icon: 'hotwater' as const,
    title: 'Hot Water Facility',
    bn: 'স্নানের জন্য গরম জলের ব্যবস্থা',
    detail: 'Dedicated warm water availability across seasons for comfortable bathing and elder personal hygiene.',
  },
  {
    icon: 'aquaguard' as const,
    title: 'AquaGuard Drinking Water',
    bn: 'অ্যাকোয়াগার্ড বিশুদ্ধ পানীয় জল',
    detail: 'Wall-mounted AquaGuard RO purification provides safe, pure drinking water right inside the dining lounge.',
  },
  {
    icon: 'clean' as const,
    title: 'Clean & Sanitised Always',
    bn: 'সর্বদা পরিষ্কার ও জীবাণুমুক্ত',
    detail: 'Marble and smooth floors, fresh cotton sheets, and daily sanitization keep every corner spotless and odor-free.',
  },
  {
    icon: 'care' as const,
    title: 'Utmost Care & Concern',
    bn: 'সর্বোচ্চ যত্ন ও মানসিক শান্তি',
    detail: 'Attentive staff who treat elders and recovering residents with patience, kindness, and genuine personal warmth.',
  },
];

export interface DailyRhythmSlot {
  id: 'morning' | 'midday' | 'afternoon' | 'evening';
  tabEn: string;
  tabBn: string;
  timeWindow: string;
  headlineEn: string;
  headlineBn: string;
  summaryEn: string;
  summaryBn: string;
  activities: { en: string; bn: string }[];
}

export const DAILY_RHYTHM: DailyRhythmSlot[] = [
  {
    id: 'morning',
    tabEn: 'Morning Serenity',
    tabBn: 'সকালের সূচনা',
    timeWindow: '6:30 AM – 9:30 AM',
    headlineEn: 'Warm Bath, Morning Tea & Health Check',
    headlineBn: 'গরম জলে স্নান, সকালের চা ও স্বাস্থ্য পরীক্ষা',
    summaryEn:
      'Residents wake up gently to fresh green surroundings, enjoy hot water bathing comfort, morning tea, and routine vitals monitoring before a wholesome breakfast.',
    summaryBn:
      'সবুজ শান্ত সকালে গরম জলের আরামদায়ক স্নান, সকালের চা, নিয়মিত ব্লাড প্রেশার ও স্বাস্থ্য পরীক্ষা এবং পুষ্টিকর জলখাবারের মাধ্যমে দিনের শুরু।',
    activities: [
      { en: 'Hot water bath & fresh cotton attire', bn: 'গরম জলে স্নান ও পরিচ্ছন্ন পোশাক' },
      { en: 'Morning tea, prayers & veranda walk', bn: 'সকালের চা ও খোলা বারান্দায় হাঁটা' },
      { en: 'Blood pressure, vitals & morning medicines', bn: 'স্বাস্থ্য পরীক্ষা ও সময়মতো ওষুধ' },
    ],
  },
  {
    id: 'midday',
    tabEn: 'Care & Nutrition',
    tabBn: 'দুপুরের সেবা ও আহার',
    timeWindow: '10:30 AM – 2:30 PM',
    headlineEn: 'Guided Counseling, Doctor Visits & Bengali Lunch',
    headlineBn: 'কাউন্সেলিং, চিকিৎসকের পরামর্শ ও ঘরোয়া মধ্যাহ্নভোজ',
    summaryEn:
      'A structured mid-day blends personal support and counseling sessions with a freshly cooked, balanced Bengali lunch and AquaGuard RO hydration.',
    summaryBn:
      'ব্যক্তিগত যত্ন, পুনর্বাসন কাউন্সেলিং ও চিকিৎসকের তত্ত্বাবধানের পর তাজা ঘরোয়া ভাত, ডাল ও সবজি সহযোগে দুপুরের আহার।',
    activities: [
      { en: 'Doctor consultation & recovery counseling', bn: 'চিকিৎসকের পরামর্শ ও মানসিক সহায়তা' },
      { en: 'Freshly prepared homestyle Bengali lunch', bn: 'টাটকা ও পুষ্টিকর ঘরোয়া দুপুরের খাবার' },
      { en: 'AquaGuard RO pure drinking water & rest', bn: 'বিশুদ্ধ পানীয় জল ও দুপুরের বিশ্রাম' },
    ],
  },
  {
    id: 'afternoon',
    tabEn: 'Family & Fellowship',
    tabBn: 'বিকেলের আড্ডা',
    timeWindow: '4:00 PM – 7:00 PM',
    headlineEn: 'Veranda Tea, Companionship & Family Calls',
    headlineBn: 'বারান্দায় বিকেলের চা ও পরিবারের সাথে কথা',
    summaryEn:
      'Cool Tarakeswar breezes across our tiled veranda bring residents together over evening tea, light reading, companionship, and phone or video calls with family.',
    summaryBn:
      'বিকেলের নির্মল বাতাসে বারান্দায় বসে চা ও গল্পগুজব, একাকিত্ব দূর করে বন্ধুত্বপূর্ণ সময় কাটানো এবং পরিবারের সাথে ফোনে যোগাযোগ।',
    activities: [
      { en: 'Evening tea & light digestive snacks', bn: 'বিকেলের চা ও হালকা জলখাবার' },
      { en: 'Phone / video calls & scheduled family visits', bn: 'পরিবারের সাথে কথা ও দেখা করার সুযোগ' },
      { en: 'Friendly conversation & quiet relaxation', bn: 'পারস্পরিক স্নেহ ও মানসিক প্রশান্তি' },
    ],
  },
  {
    id: 'evening',
    tabEn: 'Evening Peace',
    tabBn: 'রাত্রির সুরক্ষা',
    timeWindow: '7:30 PM – 10:00 PM',
    headlineEn: 'Light Dinner, Night Medicines & 24×7 CCTV Vigilance',
    headlineBn: 'হালকা নৈশভোজ ও সার্বক্ষণিক সিসিটিভি নিরাপত্তা',
    summaryEn:
      'Warm, easy-to-digest dinner followed by evening medication assistance and calm sleep inside sanitized bedrooms protected by collapsible safety gates and 24×7 CCTV.',
    summaryBn:
      'সহজপাচ্য রাতের খাবার, শোওয়ার আগে ওষুধ খাওয়ানো এবং সিসিটিভি ও নিরাপত্তা গেটযুক্ত পরিচ্ছন্ন কক্ষে নিশ্চিন্ত নিদ্রা।',
    activities: [
      { en: 'Warm light dinner tailored for digestion', bn: 'সহজপাচ্য ও স্বাস্থ্যসম্মত রাতের খাবার' },
      { en: 'Night attendant check & scheduled medicines', bn: 'রাতের পরিচর্যা ও ওষুধের তদারকি' },
      { en: '24×7 CCTV corridors & locked safety grilles', bn: '২৪×৭ সিসিটিভি ও সুরক্ষিত করিডোর' },
    ],
  },
];

export const MEAL_HIGHLIGHTS = [
  { label: 'Morning Tea & Breakfast', bn: 'সকালের চা ও জলখাবার' },
  { label: 'Balanced Bengali Lunch', bn: 'পুষ্টিকর দুপুরের আহার' },
  { label: 'Snacks & Light Dinner', bn: 'বিকেলের টিফিন ও রাতের খাবার' },
];

export const FAQS = [
  {
    q: 'How do families reach the Tarakeswar campus? · তারকেশ্বর আশ্রমে কীভাবে আসবেন?',
    a: 'We are located on Loknath Parambua Road near Jol Tank, Mirzapur Shibtala (Tarakeswar, Hooghly — 712410), easily accessible by road and local transport from Tarakeswar town.',
  },
  {
    q: 'Are both elders and rehab residents cared for properly? · বৃদ্ধাশ্রম ও পুনর্বাসন কেন্দ্রের ব্যবস্থা কেমন?',
    a: 'Yes. Senior citizens enjoy calm, affectionate elder care while rehabilitation residents follow a structured daily recovery routine under close supervision and counseling.',
  },
  {
    q: 'How are medical emergencies or checkups handled? · অসুস্থ হলে চিকিৎসার ব্যবস্থা কী?',
    a: 'Doctors are available for consultation whenever needed, and our staff assists with regular medicines, vitals monitoring, and prompt hospital coordination if required.',
  },
  {
    q: 'Can family members visit or call residents? · পরিবারের সদস্যরা কি দেখা করতে পারবেন?',
    a: 'Yes, we warmly welcome scheduled family visits and regular phone/video calls so residents stay closely connected with their loved ones.',
  },
  {
    q: 'What are the monthly fees and required documents? · মাসিক খরচ ও ভর্তির নথিপত্র কী লাগবে?',
    a: 'Fees depend on room preference and care level. Call +91 91239 24975, message us on WhatsApp, or email drishtantofoundation07@gmail.com for exact fee details and the simple admission checklist.',
  },
];

// 7 completely unique campus photos ONLY for the Gallery & Auto-Showcase
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'entrance-banner',
    src: ASSETS.galleryEntranceBanner,
    category: 'exterior',
    title: { en: 'Main Balcony & Official Banner', bn: 'প্রধান বারান্দা ও পরিচিতি ব্যানার' },
    caption: {
      en: 'Welcoming front facade displaying registration details at Shibtala, Mirzapur.',
      bn: 'মির্জাপুর শিবতলা প্রাঙ্গণের সম্মুখ বারান্দা ও ফাউন্ডেশনের সাইনবোর্ড।',
    },
  },
  {
    id: 'twin-bedroom',
    src: ASSETS.galleryTwinRoom,
    category: 'rooms',
    title: { en: 'Twin-Sharing Sunlit Bedroom', bn: 'দুই-শয্যার আলোকিত শয়নকক্ষ' },
    caption: {
      en: 'Cross-ventilated marble-floored room with wide barred windows overlooking green trees.',
      bn: 'মার্বেল মেঝে ও খোলা জানালাযুক্ত শান্ত ও পরিচ্ছন্ন কক্ষ।',
    },
  },
  {
    id: 'tiled-veranda',
    src: ASSETS.galleryVeranda,
    category: 'rooms',
    title: { en: 'Covered Tiled Veranda Sanctuary', bn: 'প্রশস্ত ও সুরক্ষিত বারান্দা' },
    caption: {
      en: 'Breezy balcony protected by stainless railings and lush garden foliage.',
      bn: 'সকালের রোদ ও নির্মল বাতাস উপভোগের জন্য সুরক্ষিত বারান্দা।',
    },
  },
  {
    id: 'aquaguard-dining',
    src: ASSETS.galleryAquaguardDining,
    category: 'dining',
    title: { en: 'Dining Hall & AquaGuard Station', bn: 'ডাইনিং হল ও অ্যাকোয়াগার্ড জল' },
    caption: {
      en: 'Clean dining table, hand-wash basin, and wall-mounted AquaGuard RO water purifier.',
      bn: 'হাত ধোয়ার বেসিন ও অ্যাকোয়াগার্ড বিশুদ্ধ পানীয় জলের সুব্যবস্থা।',
    },
  },
  {
    id: 'common-doorway',
    src: ASSETS.galleryCommonDoorway,
    category: 'dining',
    title: { en: 'Common Hall Opening to Balcony', bn: 'কমন হল ও খোলা দরজা' },
    caption: {
      en: 'Bright indoor living space opening straight onto the fresh balcony breeze.',
      bn: 'আলো-বাতাস চলাচলের জন্য বারান্দার সাথে যুক্ত প্রশস্ত কমন হল।',
    },
  },
  {
    id: 'staircase-gate',
    src: ASSETS.galleryStaircaseGate,
    category: 'exterior',
    title: { en: 'Collapsible Safety Gate & Staircase', bn: 'নিরাপদ কলাপসিবল গেট ও সিঁড়ি' },
    caption: {
      en: 'Strong collapsible steel safety grille securing staircase landings day and night.',
      bn: 'আবাসিকদের সার্বক্ষণিক সুরক্ষার জন্য সিঁড়ির মুখে মজবুত কলাপসিবল গেট।',
    },
  },
  {
    id: 'wide-corridor',
    src: ASSETS.galleryWideHallway,
    category: 'rooms',
    title: { en: 'Spacious Indoor Lounge Corridor', bn: 'ভিতরের প্রশস্ত কমন করিডোর' },
    caption: {
      en: 'Easy-to-walk, clutter-free common hallway connecting bedrooms, dining, and terrace.',
      bn: 'সহজ চলাচলের উপযোগী পরিচ্ছন্ন ও প্রশস্ত করিডোর।',
    },
  },
];
