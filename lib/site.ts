// Single source of truth for copy-facing constants. Edit here, not in pages.

export const site = {
  brand: "Yoni Mudra",
  longName: "Yoni Mudra Creative Arts Counseling & Coaching",
  legalName: "Yoni Mudra PLLC",
  tagline: "Creative arts therapy for the people words keep failing.",
  locationShort: "Seattle, WA",
  serviceArea: "in person in Seattle and via telehealth across Washington",
  clinician: {
    name: "Jacqueline Wade",
    credentials: "MA",
    // Jacqueline has graduated and does not hold a WA license yet (Dec 2026).
    // When her LMHCA is issued: set credentials to "LMHCA", add the number
    // here, fill in the supervisor below, and set counselingOpen to true.
    licenseNumber: null as string | null,
    counselingOpen: false,
    pronouns: "she/her",
    bookingUrl: "/book",
  },
  // WAC 246-809-710: once licensed, an LMHCA tells clients she works under
  // an approved supervisor. Fill in when her license is issued.
  supervisor: {
    name: null as string | null,
    credentials: null as string | null,
    licenseNumber: null as string | null,
    state: "WA",
  },
  contact: {
    email: "hello@yonimudrahealing.com",
    phone: null as string | null,
  },
  // PLACEHOLDER: paste Jacqueline's Psychology Today profile URL here once
  // her listing is live. The About, Book and footer links appear only when
  // this is set. Her PT profile's Website button should point to
  // https://yonimudrahealing.com/book so prospects land on the consult form.
  psychologyTodayUrl: null as string | null,
};

export const fees = {
  counselingRange: "Fee shared at your free consult. Sliding scale spots open.",
  coachingRange: "Fee shared at your free consult. Sliding scale spots open.",
  insuranceStance:
    "Private pay. Superbills provided on request for out-of-network reimbursement.",
  consultNote: "First 15-minute consult is free.",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/fees", label: "Fees" },
  { href: "/book", label: "Book a consult", cta: true },
];

export const therapistId = process.env.NEXT_PUBLIC_THERAPIST_ID || "";
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
