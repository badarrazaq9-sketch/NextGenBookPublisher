import { Metadata } from "next";

export const siteUrl = "https://www.nextgenbookpublishers.com";
export const siteName = "NexGen Book Publishers";
export const ogImage = `${siteUrl}/images/Nextgen.png`;

/* ─── Contact info as shown across the site ───
   NOTE: the owner still needs to confirm the real phone number and
   address. The site currently shows this Columbia SC number and address
   in most places, a different toll-free number on click-to-call links,
   and a New York address with a 555 number in two page schemas. Do not
   invent a replacement; confirm with the owner first. */
export const sitePhone = "+1-843-410-9324";        // Schema format (dashes)
export const sitePhoneDisplay = "+1 (843) 410-9324"; // Human format
export const siteEmail = "hello@nextgenbookpublishers.com";
export const siteAddress = {
  street: "1320 Main St, Suite 300",
  city: "Columbia",
  state: "SC",
  zip: "29201",
  country: "US",
};

type MetaPreset = {
  title: string;
  description: string;
  path: string;
};

export function makeMetadata({ title, description, path }: MetaPreset): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    // NOTE: title is the page part only. The root layout template appends
    // "| NexGen Book Publishers" once. Appending the brand here too used
    // to render every title twice.
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url,
      siteName,
      images: [{ url: ogImage, width: 1251, height: 835, alt: title }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [ogImage],
    },
    other: {
      // Click-to-call support for mobile browsers
      "business:contact_data:phone_number": sitePhoneDisplay,
      "business:contact_data:email": siteEmail,
      "business:contact_data:street_address": siteAddress.street,
      "business:contact_data:locality": siteAddress.city,
      "business:contact_data:region": siteAddress.state,
      "business:contact_data:postal_code": siteAddress.zip,
      "business:contact_data:country_name": "USA",
    },
  };
}

/* ─── Page Presets ─── */
export const meta = {
  home: makeMetadata({
    title: "How to Publish a Book",
    description:
      "How to publish a book in the USA, from finished manuscript to a book readers can buy. Ghostwriting, editing, cover design, publishing and marketing under one roof. You keep every right and royalty.",
    path: "/home",
  }),
  services: makeMetadata({
    title: "Self-Publishing Services for Authors",
    description:
      "Self-publishing services for authors in the USA and UK. Ghostwriting, editing, cover design, publishing, marketing and audiobook production, all from one team.",
    path: "/services",
  }),
  ghostwriting: makeMetadata({
    title: "Ghostwriting Services for Authors",
    description:
      "Ghostwriting services for authors who have a book in them and no time to write it. Fiction, memoir and business books written in your voice, with full confidentiality.",
    path: "/ghostwriting",
  }),
  editing: makeMetadata({
    title: "Book Editing and Proofreading Services",
    description:
      "Book editing and proofreading services for authors. Developmental, line and copy editing by career editors, then a final proofread before publication.",
    path: "/editing-proofreading",
  }),
  design: makeMetadata({
    title: "Book Cover Design Services",
    description:
      "Book cover design services for authors. Custom covers and interior typesetting that stand out on a shelf and work at thumbnail size on Amazon.",
    path: "/cover-design-typesetting",
  }),
  publishing: makeMetadata({
    title: "Book Publishing and Distribution",
    description:
      "Book publishing and distribution for authors. ISBN registration, print on demand and ebook publishing, distributed to Amazon, Barnes and Noble and bookstores worldwide.",
    path: "/publishing-distribution",
  }),
  marketing: makeMetadata({
    title: "Book Marketing and PR Services",
    description:
      "Book marketing and PR services for authors with a finished book. Launch campaigns, Amazon ads, press outreach and author platform building.",
    path: "/book-marketing-pr",
  }),
  booktok: makeMetadata({
    title: "BookTok Marketing for Authors",
    description:
      "BookTok marketing for authors. Genre hook planning, content calendar, profile setup and creator outreach guidance, with honest expectations and no sales guarantee.",
    path: "/booktok-author-marketing",
  }),
  authorWebsite: makeMetadata({
    title: "Author Website Design Services",
    description:
      "Author website design services for writers. Book pages with buy buttons, email list signup and mobile first design, quoted to your books and goals.",
    path: "/author-website-design",
  }),
  amazonKdp: makeMetadata({
    title: "Amazon KDP Publishing Services",
    description:
      "Amazon KDP publishing services for authors. KDP setup under your account, categories and keywords, book page copy and print and ebook files checked before upload.",
    path: "/amazon-kdp-publishing-services",
  }),
  audiobook: makeMetadata({
    title: "Audiobook Production Services",
    description:
      "Audiobook production services for authors. Professional narration, studio mastering and distribution to Audible, Apple Books and Spotify.",
    path: "/audiobook-production",
  }),
  process: makeMetadata({
    title: "Our Book Publishing Process",
    description:
      "Our book publishing process, from first call to launch day. Discovery, writing, editing, design, publishing and marketing, with a milestone timeline you control.",
    path: "/process",
  }),
  ourbook: makeMetadata({
    title: "Published Book Samples",
    description:
      "Sample cover designs from the NexGen studio, across fiction, memoir, business and more. Titles and authors shown are illustrative.",
    path: "/Ourbook",
  }),
  blog: makeMetadata({
    title: "Book Publishing Blog for Authors",
    description:
      "Practical guides for authors. How to publish a book, what a ghostwriter costs, self-publishing versus traditional publishing, and Amazon KDP, in plain language.",
    path: "/blog",
  }),
  pricing: makeMetadata({
    title: "How Much Does It Cost to Publish a Book",
    description:
      "How much does it cost to publish a book? Editing and publishing packages, what each one includes, and a free consultation before you commit to anything.",
    path: "/pricing",
  }),
  faq: makeMetadata({
    title: "Publishing FAQs for Authors",
    description:
      "Answers about rights, timelines, ghostwriting confidentiality, distribution, and publishing costs, for authors considering NexGen.",
    path: "/Faq",
  }),
  questionnaire: makeMetadata({
    title: "Author Questionnaire — Tell Us About Your Book",
    description:
      "Answer a few short questions about your book and the service you need — ghostwriting, editing, cover design, publishing, audiobook or BookTok marketing — and get an honest quote.",
    path: "/questionnaire",
  }),
  contact: makeMetadata({
    title: "Contact NexGen Book Publishers",
    description:
      "Book a free 30-minute consultation. Call, email, or fill out our form and we respond within one business day.",
    path: "/contact",
  }),
  privacy: makeMetadata({
    title: "Privacy Policy",
    description:
      "How NexGen Book Publishers collects, uses, and protects your personal and creative information.",
    path: "/privacy",
  }),
  terms: makeMetadata({
    title: "Terms of Service",
    description:
      "The rules of engagement for authors who choose NexGen. Payments, rights, confidentiality, and liability.",
    path: "/terms",
  }),
  cookies: makeMetadata({
    title: "Cookie Policy",
    description:
      "Transparency about cookies and tracking on the NexGen Book Publishers website.",
    path: "/cookies",
  }),
} as const;

/* ─── JSON-LD Schemas ───
   sameAs social links removed: the nexgenpublishers profiles are
   unverified and the name is also used by other businesses. Add them
   back only once the owner confirms they belong to this agency. */
export const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/images/Nextgen.png`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: sitePhone,
    email: siteEmail,
    contactType: "sales",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export const localSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteName,
  image: `${siteUrl}/images/Nextgen.png`,
  url: siteUrl,
  telephone: sitePhone,
  email: siteEmail,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteAddress.street,
    addressLocality: siteAddress.city,
    addressRegion: siteAddress.state,
    postalCode: siteAddress.zip,
    addressCountry: siteAddress.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 34.0007,
    longitude: -81.0348,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$$",
};
