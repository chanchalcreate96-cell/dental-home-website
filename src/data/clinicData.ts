export type ServiceCategory = 'all' | 'restorative' | 'aesthetic' | 'preventive';

export interface DentalService {
  id: string;
  bookingKey: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  detailDescription: string;
  duration: string;
  comfortNote: string;
  highlights: string[];
  iconName:
    | 'HeartPulse'
    | 'Sparkles'
    | 'ShieldCheck'
    | 'Gem'
    | 'Crown'
    | 'Stethoscope'
    | 'SmilePlus';
  featured?: boolean;
}

export interface PatientReview {
  id: string;
  initials: string;
  name: string;
  neighborhood: string;
  treatment: string;
  quote: string;
  rating: number;
}

export interface AppointmentRequest {
  referenceId: string;
  fullName: string;
  phone: string;
  preferredDate: string;
  preferredSlot: 'morning' | 'afternoon' | 'evening';
  serviceKey: string;
  notes: string;
  createdAt: string;
}

export const CLINIC_INFO = {
  brandName: 'THE DENTAL HOME',
  subBrand: 'By Dr. Soniya',
  doctorName: 'Dr. Soniya Prajapat',
  doctorRole: 'Lead Dental Surgeon',
  doctorCredentials: 'BDS · Aesthetic & Endodontic Practitioner',
  councilBadge: 'Jaipur Dental Council Registered',
  phoneDisplay: '+91 99500 55437',
  phoneHref: 'tel:+919950055437',
  whatsappHref:
    'https://wa.me/919950055437?text=Hello%20The%20Dental%20Home%2C%20I%20would%20like%20to%20consult%20Dr.%20Soniya.',
  address: '659, New Sanganer Road, Vivek Vihar, Shyam Nagar, Jaipur, Rajasthan 302019',
  shortLocation: 'Shyam Nagar, Jaipur',
  metroLandmark: 'Vivek Vihar / Shyam Nagar Metro',
  mapsUrl:
    'https://maps.google.com/?q=659+New+Sanganer+Road+Vivek+Vihar+Shyam+Nagar+Jaipur+Rajasthan+302019',
  hoursPrimary: 'Monday – Saturday: 9:30 AM – 8:00 PM',
  hoursSunday: 'Sunday: By Prior Appointment Only',
};

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_suite_1796120495965.jpg',
  doctorPortrait: '/src/assets/images/dr_soniya_portrait_1796120495933.jpg',
  neighborhoodMap: '/src/assets/images/clinic_map_jaipur_1796120496430.jpg',
  smileAesthetic: '/src/assets/images/treatment_smile_aesthetic_1796120496831.jpg',
};

export const TRUST_HIGHLIGHTS = [
  {
    title: 'Painless Protocol',
    subtitle: 'Gentle anesthesia',
    iconName: 'Flower2' as const,
  },
  {
    title: 'Digital Imaging',
    subtitle: 'Ultra-low radiation',
    iconName: 'ScanLine' as const,
  },
  {
    title: 'Class-B Autoclave',
    subtitle: '100% sterilization',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Sanctuary Setting',
    subtitle: 'Calm ambient care',
    iconName: 'Armchair' as const,
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Gentle & Compassionate Approach',
    description:
      'From initial consultation to follow-up, your comfort leads every decision. We combine minimally invasive protocols with unhurried communication so visits feel reassuring.',
    iconName: 'HeartHandshake' as const,
  },
  {
    number: '02',
    title: 'Cutting-Edge Tech & Ergonomics',
    description:
      'Memory-foam operatory seating, low-dose digital RVG diagnostics, rotary micro-endodontics, and quiet ultrasonic instrumentation improve clinical predictability.',
    iconName: 'Microscope' as const,
  },
  {
    number: '03',
    title: 'Transparent Treatment Guidance',
    description:
      'No unexpected fees or pressured recommendations. We walk through your intraoral imaging together on screen and outline clear options tailored to your goals.',
    iconName: 'FileCheck2' as const,
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'root-canal',
    bookingKey: 'rct',
    title: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Restorative Care',
    summary:
      'Micro-endodontics designed to save infected teeth. Single-sitting convenience and precision apex location with gentle, painless techniques.',
    detailDescription:
      'Using precision rotary instrumentation, electronic apex locators, and topical plus buffered local anesthesia, Dr. Soniya clears deep pulp infection comfortably—often completing uncomplicated cases in a single calm sitting.',
    duration: '45 – 60 mins',
    comfortNote: 'Topical numbing gel + gentle local anesthesia',
    highlights: [
      'Single-sitting availability for suitable cases',
      'Digital RVG imaging at every stage',
      'Biocompatible gutta-percha obturation',
    ],
    iconName: 'HeartPulse',
  },
  {
    id: 'teeth-whitening',
    bookingKey: 'whitening',
    title: 'Teeth Whitening',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Care',
    summary:
      'Professional, enamel-safe clinical brightening systems to remove deep lifestyle discolorations and reveal a radiant, natural glow.',
    detailDescription:
      'Our controlled in-office cold-light brightening protocol gently lifts coffee, tea, and age-related staining while protecting gum margins with a precision barrier and desensitizing mineral serum.',
    duration: '45 mins in-office',
    comfortNote: 'Enamel-safe desensitizing finish included',
    highlights: [
      'Up to 4–6 shades brighter in one visit',
      'Gum-barrier isolation for tissue safety',
      'Low-sensitivity post-care guidance',
    ],
    iconName: 'Sparkles',
  },
  {
    id: 'dental-cleaning',
    bookingKey: 'cleaning',
    title: 'Dental Cleaning',
    category: 'preventive',
    categoryLabel: 'Preventive Care',
    summary:
      'Gentle ultrasonic scaling and prophylactic polishing to eradicate plaque, tartar calculus, and refresh gum tissue health.',
    detailDescription:
      'A calm preventive session combining micro-ultrasonic piezo scaling, stain removal air-polishing, and periodontal pocket assessment to keep gums healthy and breath naturally fresh.',
    duration: '30 – 40 mins',
    comfortNote: 'Warm-water ultrasonic tips for sensitive teeth',
    highlights: [
      'Removes sub-gingival tartar & surface stains',
      'Full gum health screening included',
      'Recommended every 6 months',
    ],
    iconName: 'ShieldCheck',
  },
  {
    id: 'porcelain-veneers',
    bookingKey: 'veneers',
    title: 'Porcelain Veneers',
    category: 'aesthetic',
    categoryLabel: 'Aesthetic Artistry',
    summary:
      'Bespoke ultra-thin porcelain and aesthetic composite laminates to correct minor crowding, chips, gaps, and tooth contours.',
    detailDescription:
      'Handcrafted ultra-thin ceramic facings tailored to your natural tooth translucency and lip dynamics. Designed conservatively to harmonize symmetry, shade, and proportions.',
    duration: '2 – 3 visits',
    comfortNote: 'Minimal-prep conservative enamel approach',
    highlights: [
      'Natural enamel translucency & stain resistance',
      'Shade & shape trial preview before bonding',
      'Precision adhesive layering',
    ],
    iconName: 'Gem',
  },
  {
    id: 'crowns-bridges',
    bookingKey: 'crowns',
    title: 'Crowns & Bridges',
    category: 'restorative',
    categoryLabel: 'Prosthodontics',
    summary:
      'Durable, high-translucency Zirconia and ceramic restorations crafted to restore compromised chewing function and harmonious appearance.',
    detailDescription:
      'Precision-milled monolithic Zirconia and layered E-max ceramics engineered for natural bite alignment, lifelike luster, and long-term structural strength.',
    duration: '2 visits · 5–7 days',
    comfortNote: 'Digital shade matching & protective temporaries',
    highlights: [
      'Metal-free biocompatible Zirconia options',
      '10–15 year material warranty options',
      'Seamless marginal fit for gum comfort',
    ],
    iconName: 'Crown',
  },
  {
    id: 'tooth-extraction',
    bookingKey: 'extraction',
    title: 'Tooth Extraction',
    category: 'restorative',
    categoryLabel: 'Gentle Oral Surgery',
    summary:
      'Atraumatic surgical extraction for severely decayed or impacted wisdom teeth, emphasizing bone preservation and speedy healing.',
    detailDescription:
      'Executed with micro-elevators and gentle socket preservation techniques that minimize tissue trauma, reduce post-operative swelling, and promote rapid recovery.',
    duration: '25 – 45 mins',
    comfortNote: 'Complete regional anesthesia & healing follow-up',
    highlights: [
      'Impacted wisdom tooth management',
      'Bone-preserving atraumatic technique',
      'Detailed written recovery & diet kit',
    ],
    iconName: 'Stethoscope',
  },
  {
    id: 'smile-makeover',
    bookingKey: 'makeover',
    title: 'Comprehensive Smile Makeover',
    category: 'aesthetic',
    categoryLabel: 'Signature Program',
    summary:
      'A holistic transformation plan harmonizing tooth shade, symmetry, alignment, and facial aesthetics. We evaluate your facial proportions to curate a balanced, naturally confident smile.',
    detailDescription:
      'Our signature multi-disciplinary program blends digital facial proportion analysis, 3D mock-ups, laser gum contouring, brightening, and bespoke veneers or ceramic crowns—allowing you to preview your new smile before any clinical step begins.',
    duration: 'Custom phased plan',
    comfortNote: '3D Digital Mock-Up & trial smile included',
    highlights: [
      '3D Digital Smile Preview',
      'Custom Mock Fitting before final ceramics',
      'Coordinated whitening, alignment & contouring',
    ],
    iconName: 'SmilePlus',
    featured: true,
  },
];

export const WHY_CHOOSE_STANDARDS = [
  {
    title: 'Advanced Sterilization',
    description:
      'Class-B vacuum autoclaves, pouch-sealed single-use consumables unsealed in front of you, and hospital-grade surface asepsis between every appointment.',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Patient-Centric Comfort',
    description:
      'Ergonomic memory-foam operatory chairs, soft acoustic ambiance, and gentle topical numbing protocols designed to replace dental anxiety with calm.',
    iconName: 'Armchair' as const,
  },
  {
    title: 'Precise Diagnostics',
    description:
      'High-definition intraoral camera walk-throughs and ultra-low-dose digital RVG imaging let you clearly understand your tooth anatomy before deciding.',
    iconName: 'ScanEye' as const,
  },
  {
    title: 'Ethical & Transparent Pricing',
    description:
      'Honest clinical guidance with zero unnecessary upsells. You receive itemized treatment estimates and timelines upfront with complete clarity.',
    iconName: 'ReceiptText' as const,
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    initials: 'RK',
    name: 'Rahul Khandelwal',
    neighborhood: 'Shyam Nagar, Jaipur',
    treatment: 'Root Canal & Crown',
    rating: 5,
    quote:
      'I was terrified of getting a root canal done, but Dr. Soniya explained every micro-step clearly. Zero pain throughout the procedure and the crown fit feels completely natural.',
  },
  {
    id: 'rev-2',
    initials: 'AS',
    name: 'Ananya Sharma',
    neighborhood: 'Vivek Vihar, Jaipur',
    treatment: 'Cleaning & Polish',
    rating: 5,
    quote:
      'The clinic feels like a quiet wellness studio rather than a sterile hospital. Spotlessly clean, unhurried care, and a very gentle cleaning session.',
  },
  {
    id: 'rev-3',
    initials: 'VS',
    name: 'Vikramaditya S.',
    neighborhood: 'C-Scheme, Jaipur',
    treatment: 'Veneer Consultation',
    rating: 5,
    quote:
      'Appreciated the realistic, conservative advice instead of being pushed into aggressive treatments. Honest, transparent pricing and genuinely skilled care.',
  },
];

export const TIME_SLOTS: {
  id: 'morning' | 'afternoon' | 'evening';
  label: string;
  window: string;
}[] = [
  { id: 'morning', label: 'Morning', window: '10:00 AM – 01:00 PM' },
  { id: 'afternoon', label: 'Afternoon', window: '01:00 PM – 05:00 PM' },
  { id: 'evening', label: 'Evening', window: '05:00 PM – 08:00 PM' },
];

export const BOOKING_SERVICES: { key: string; label: string }[] = [
  { key: 'general', label: 'General Checkup & Consultation' },
  { key: 'rct', label: 'Root Canal Treatment (Micro-Endodontics)' },
  { key: 'whitening', label: 'Teeth Whitening (Aesthetic Laser)' },
  { key: 'cleaning', label: 'Dental Cleaning & Stain Removal' },
  { key: 'veneers', label: 'Veneers & Aesthetic Laminates' },
  { key: 'crowns', label: 'Crowns & Bridges (Zirconia / Ceramic)' },
  { key: 'extraction', label: 'Tooth Extraction (Atraumatic Removal)' },
  { key: 'makeover', label: 'Full Smile Makeover Consultation' },
  { key: 'pain', label: 'Urgent Toothache / Pain Evaluation' },
];
