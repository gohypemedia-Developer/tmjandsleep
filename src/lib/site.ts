// Central site config — edit contact details / navigation here.
export const site = {
  name: "Sydney Centre for TMJ & Sleep Therapy",
  shortName: "TMJ & Sleep Therapy",
  phoneDisplay: "02 9025 7644",
  phoneHref: "tel:+61290257644",
  email: "info@tmjandsleep.com.au",
  address: ["Level 4, 307 Pitt Street", "Sydney NSW 2000"],
  hours: "Mon–Fri: 9:00 am–5:00 pm",
  practitioner: "Dr Manish Shah",
  affiliate: "Smile Concepts Advanced Dentistry",
  /** TODO: swap for the confirmed online booking URL once the client supplies it. */
  bookingHref: "https://www.tmjandsleep.com.au/contact-us/",
  ahpraRegisterHref: "https://www.ahpra.gov.au/Registration/Registers-of-Practitioners.aspx",
} as const;

export type NavLink = {
  label: string;
  href: string;
  /** Shorter label used inside a megamenu column (the column heading gives the context). */
  short?: string;
  /** One-line summary shown on placeholder pages. */
  blurb?: string;
};

export type NavGroup = { heading: string; links: NavLink[] };

export type NavItem =
  | (NavLink & { kind: "link" })
  | (NavLink & { kind: "dropdown"; links: NavLink[] })
  | (NavLink & { kind: "mega"; groups: NavGroup[] });

export const TEMPLATE_PAGE = "/tmj-pain-headache/";

/** The main live website. */
export const LIVE = "https://www.tmjandsleep.com.au";
const live = (path: string) => `${LIVE}${path}`;

/** Compare paths ignoring a trailing slash and #hash. */
export const samePath = (a: string, b: string) => {
  const norm = (p: string) => p.split("#")[0].replace(/\/+$/, "") || "/";
  return norm(a) === norm(b);
};

export const mainNav: NavItem[] = [
  { kind: "link", label: "Home", href: live("/") },
  {
    kind: "dropdown",
    label: "About Us",
    href: live("/dr-manish-shah"),
    links: [
      { label: "Dr. Manish Shah", href: live("/dr-manish-shah"), blurb: "Dentist, medical practitioner and sleep medicine graduate." },
      { label: "Our Team", href: live("/our-team"), blurb: "The people who look after you at the clinic." },
      { label: "Our Practice", href: live("/our-practice"), blurb: "Our Sydney CBD clinic on Pitt Street." },
    ],
  },
  {
    kind: "mega",
    label: "TMJ and Sleep",
    href: live("/tmj-pain-and-headaches"),
    groups: [
      {
        heading: "TMJ Problems",
        links: [
          { label: "TMJ Pain and Headaches", href: live("/tmj-pain-and-headaches") },
          { label: "Jaw Clenching and Teeth Grinding", href: live("/jaw-clenching-and-teeth-grinding") },
          { label: "Jaw Clicking and Locked Jaw", href: live("/jaw-clicking-and-locked-jaw") },
          { label: "Jaw Related Ear Pain and Tinnitus", href: live("/jaw-related-ear-pain-and-tinnitus") },
        ],
      },
      {
        heading: "TMJ Treatments",
        links: [
          { label: "TMJ Treatments", href: live("/tmj-treatments") },
          { label: "Oral Appliances and Splints for TMJ", href: live("/oral-appliances-and-splints-for-tmj") },
          { label: "TMJ Physiotherapy", href: live("/tmj-physiotherapy") },
          { label: "Botox, Jaw Pain, Jaw Clenching and Teeth Grinding", href: live("/botox-jaw-pain-jaw-clenching-and-teeth-grinding") },
          { label: "Injections Jaw Pain", href: live("/injections-jaw-pain") },
        ],
      },
      {
        heading: "Snoring and Sleep Apnoea",
        links: [
          { label: "Snoring and Sleep Apnoea", href: live("/snoring-and-sleep-apnoea") },
          { label: "Mandibular Advancement Mouth Device for Snoring and Sleep Apnoea", href: live("/mandibular-advancement-mouth-device-for-snoring-and-sleep-apnoea") },
          { label: "CPAP for Snoring and Sleep Apnoea", href: live("/cpap-for-snoring-and-sleep-apnoea") },
          { label: "Myofunctional Therapy for Snoring and Sleep Apnoea", href: live("/myofunctional-therapy-for-snoring-and-sleep-apnoea") },
          { label: "Maxillary Expansion for Snoring and Sleep Apnoea", href: live("/maxillary-expansion-for-snoring-and-sleep-apnoea") },
          { label: "ENT Surgery for Snoring and Sleep Apnoea", href: live("/ent-surgery-for-snoring-and-sleep-apnoea") },
          { label: "Weight Loss for Snoring and Sleep Apnoea", href: live("/weight-loss-for-snoring-and-sleep-apnoea") },
          { label: "Maxillofacial Surgery for Snoring and Sleep Apnoea", href: live("/maxillofacial-surgery-for-snoring-and-sleep-apnoea") },
        ],
      },
      {
        heading: "Children",
        links: [
          { label: "Children Snoring and Sleep Apnoea", short: "Snoring and Sleep Apnoea", href: live("/children-snoring-and-sleep-apnoea") },
          { label: "Children Mouth Breathing", short: "Mouth Breathing", href: live("/children-mouth-breathing") },
          { label: "Children Teeth Grinding", short: "Teeth Grinding", href: live("/children-teeth-grinding") },
          { label: "Children Bed Wetting", short: "Bed Wetting", href: live("/children-bed-wetting") },
          { label: "Children ADHD", short: "ADHD", href: live("/children-adhd") },
          { label: "Children Adenoids and Tonsils", short: "Adenoids and Tonsils", href: live("/children-adenoids-and-tonsils") },
          { label: "Children ENT Surgery", short: "ENT Surgery", href: live("/children-ent-surgery") },
          { label: "Children Myofunctional Therapy", short: "Myofunctional Therapy", href: live("/children-myofunctional-therapy") },
          { label: "Children Jaw Expansion and Sleep", short: "Jaw Expansion and Sleep", href: live("/children-jaw-expansion-and-sleep") },
        ],
      },
    ],
  },
  { kind: "link", label: "Media", href: live("/media") },
  { kind: "link", label: "Payment Plans", href: live("/payment-plans") },
];

/** Right-hand header actions. */
export const contactLink: NavLink = { label: "Contact Us", href: live("/contact-us") };
export const bookLink: NavLink = { label: "Book With Us", href: live("/book-with-us") };

export const footerNav: Record<string, NavLink[]> = {
  "TMJ and Sleep": [
    { label: "TMJ Pain and Headaches", href: live("/tmj-pain-and-headaches") },
    { label: "Jaw Clenching and Teeth Grinding", href: live("/jaw-clenching-and-teeth-grinding") },
    { label: "Jaw Clicking and Locked Jaw", href: live("/jaw-clicking-and-locked-jaw") },
    { label: "TMJ Treatments", href: live("/tmj-treatments") },
    { label: "Snoring and Sleep Apnoea", href: live("/snoring-and-sleep-apnoea") },
    { label: "Children Snoring and Sleep Apnoea", href: live("/children-snoring-and-sleep-apnoea") },
  ],
  About: [
    { label: "Dr. Manish Shah", href: live("/dr-manish-shah") },
    { label: "Our Team", href: live("/our-team") },
    { label: "Our Practice", href: live("/our-practice") },
    { label: "Media", href: live("/media") },
  ],
  Contact: [
    { label: "Book With Us", href: live("/book-with-us") },
    { label: "Contact Us", href: live("/contact-us") },
    { label: "Payment Plans", href: live("/payment-plans") },
  ],
};

/** Links to the main live site open in a new tab; in-page / phone links don't. */
export const newTab = (href: string) => (/^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});
