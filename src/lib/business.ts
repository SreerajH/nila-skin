// Single source of truth for all real clinic content.
// Everything here comes from the Nila Skin build brief (§1) — do not invent facts.

export const business = {
  name: "Nila Skin Hair & Laser Centre",
  nameTamil: "நிலா ஸ்கின் கேர்",
  shortName: "Nila",
  doctor: "Dr. Snehalatha",
  qualifications: "DDVL, MBBS",
  roles: ["Dermatologist", "Cosmetologist", "Venereologist"],
  experienceYears: 21,
  rating: "4.6",
  reviewCount: 725,
  recommendPct: 92,
  recommendCount: 686,
  consultFee: "₹1,500",
  followUpFee: "₹500",
  maxWait: "~15 min",
  phone: "+91 99419 95547",
  phoneHref: "tel:+919941995547",
  whatsapp: "919941995547",
  address: {
    line1: "No 83/B, Aathi Lakshmi Street",
    line2: "Rajeshwari Nagar, Selaiyur",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600073",
    country: "IN",
    landmark: "Opposite Mahindra Car Showroom street",
  },
  geo: {
    // Selaiyur, Chennai — from the supplied map embed.
    latitude: 12.923243,
    longitude: 80.135588,
  },
  // Placeholder domain — confirm the real one before deploy.
  url: "https://nilaskin.in",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.758411941186!2d80.13558839678956!3d12.92324300000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525fd048da9afd%3A0xa1e49e1a8a89ec2f!2sNila%20skin%20hair%20%26%20laser%20centre!5e0!3m2!1sen!2sin!4v1781884602081!5m2!1sen!2sin",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city} ${business.address.postalCode}`;

export const roleLine = business.roles.join(" · ");

// ---- The TWO WORLDS (signature organizing idea) ------------------------------

export type TreatmentCard = {
  name: string;
  line: string;
  items: string[];
};

export type World = {
  id: "skin" | "aesthetics";
  label: string;
  heading: string;
  intro: string;
  cards: TreatmentCard[];
};

export const worlds: Record<World["id"], World> = {
  skin: {
    id: "skin",
    label: "Skin Health",
    heading: "Medical dermatology, led by a doctor",
    intro:
      "Real skin conditions diagnosed and treated by a dermatologist with 21 years of practice — the medical side of the clinic comes first.",
    cards: [
      {
        name: "Acne & Scarring",
        line: "Active acne and the marks it leaves behind, treated together.",
        items: ["Acne treatment", "Acne-scar treatment", "Keloid & scar treatment"],
      },
      {
        name: "Infections",
        line: "Fungal and bacterial skin infections that other treatments haven't cleared.",
        items: ["Fungal infections", "Skin infections", "Allergy testing"],
      },
      {
        name: "Pigment & Patches",
        line: "Conditions that change the skin's colour, assessed and managed over time.",
        items: ["Vitiligo", "Pigmentation"],
      },
      {
        name: "Chronic Skin Disease",
        line: "Long-term conditions that need an ongoing, patient relationship with a doctor.",
        items: ["Eczema", "Psoriasis & skin disease"],
      },
      {
        name: "Diagnostics",
        line: "Tests that find the cause before the treatment begins.",
        items: ["Skin-condition blood tests", "Allergy testing"],
      },
    ],
  },
  aesthetics: {
    id: "aesthetics",
    label: "Aesthetics",
    heading: "Cosmetology & laser, for visible results",
    intro:
      "Aesthetic treatments performed under a dermatologist's supervision — radiance and rejuvenation with a clinician's caution.",
    cards: [
      {
        name: "Laser Hair Removal",
        line: "Long-term hair reduction, done on dermatologist-grade equipment.",
        items: ["Laser hair removal"],
      },
      {
        name: "Anti-Ageing",
        line: "Lines, wrinkles and volume, addressed with measured, natural-looking care.",
        items: ["Anti-ageing & wrinkles", "Botox & fillers"],
      },
      {
        name: "Glow & Brightening",
        line: "Treatments for clearer, brighter, better-hydrated skin.",
        items: ["HydraFacial", "Chemical peels", "Glutathione / skin brightening"],
      },
      {
        name: "Resurfacing & Tightening",
        line: "Texture, scars and laxity refined with fractional and PRP techniques.",
        items: ["CO₂ fractional resurfacing", "Skin tightening", "PRP / derma roller"],
      },
      {
        name: "Removal & Detailing",
        line: "Finer cosmetic procedures, performed under sterile conditions.",
        items: ["Tattoo removal", "Semi-permanent eyebrows", "Ear / nose piercing (sterile)"],
      },
    ],
  },
};

// ---- Why patients choose Nila (§3.4, all from real data) ---------------------

export type ValueTile = { title: string; body: string };

export const whyChoose: ValueTile[] = [
  {
    title: "Doctor-led, 21 years",
    body: "Every treatment — medical or cosmetic — is overseen by Dr. Snehalatha herself, not handed to a technician.",
  },
  {
    title: "~15-minute average wait",
    body: "An organised, appointment-led clinic that respects your time, open every day in two sittings.",
  },
  {
    title: "Both worlds, one roof",
    body: "Medical dermatology and aesthetic treatments in the same trusted place, by the same doctor.",
  },
  {
    title: "A trusted lady dermatologist",
    body: "A repeated reason women choose Nila — care from a dermatologist they feel comfortable with.",
  },
];

// ---- Patient stories (§1) — paraphrased, never quote >15 words ---------------

export type Story = { theme: string; body: string };

export const stories: Story[] = [
  {
    theme: "A months-long infection, cleared",
    body: "A fungal infection that earlier treatment hadn't resolved settled within about three days — with a warm, friendly manner throughout.",
  },
  {
    theme: "Quick relief for a child",
    body: "A child's stubborn eye-area rash cleared in roughly three days after a thorough, precise diagnosis and a notably hygienic visit.",
  },
  {
    theme: "Long-standing patches, reduced",
    body: "Visible patches present for years reduced by around 90% within a month — the patient now won't see another dermatologist.",
  },
];

// ---- Visit ------------------------------------------------------------------

export type HoursRow = { label: string; time: string };

export const hours: HoursRow[] = [
  { label: "Morning", time: "11:00 AM – 1:00 PM" },
  { label: "Evening", time: "5:30 PM – 8:30 PM" },
  { label: "Open", time: "All week, Mon–Sun" },
];

export const accessTags = [
  "Wheelchair accessible",
  "Gender-neutral toilets",
  "~12 waiting seats",
];

export const paymentTags = ["Credit cards", "Debit cards", "Google Pay", "Paytm"];

// ---- Hero trust chips --------------------------------------------------------

export const trustChips = [
  `${business.rating} ★ · ${business.reviewCount} reviews`,
  `${business.maxWait} wait`,
  "Trusted lady dermatologist",
  "Wheelchair accessible",
];

// ---- Nav --------------------------------------------------------------------

export const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "Dr. Snehalatha", href: "#doctor" },
  { label: "Visit", href: "#visit" },
];

// ---- Prefilled WhatsApp deep link -------------------------------------------

export const whatsappHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
  "Hello Nila Skin, I would like to book an appointment with Dr. Snehalatha.",
)}`;
