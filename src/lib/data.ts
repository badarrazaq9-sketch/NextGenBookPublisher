/**
 * NexGen Book Publishers  central content store.
 * Edit this single file to update copy across every section and future pages.
 */

export const site = {
  name: "NexGen Book Publishers",
  shortName: "NexGen",
  tagline: "Where great stories become published legacies.",
  phone: "+1 (843) 410-9324",
  phoneHref: "tel:+18434109324",
  email: "hello@nexgenbookpublishers.com",
  address: "1320 Main St, Suite 300, Columbia, SC 29201, United States",
  hours: "Mon – Fri, 9:00 AM – 6:00 PM EST",
};
const navLinks = [
  { label: "Home", href: "/home" },        // ← Changed from "/"
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Portfolio", href: "/Ourbook" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/Faq" },
  { label: "Contact", href: "/contact" },
];
/* Stats are honest facts about the service, not unverified results.
   Do not put book counts, bestseller counts, satisfaction percentages
   or years in business here until the owner confirms real figures. */
export const heroStats = [
  { value: "100%", label: "Rights You Keep" },
  { value: "Free", label: "30-Min Consultation" },
  { value: "1", label: "Dedicated Project Manager" },
  { value: "40K+", label: "Retailer Network" },
];

export const services = [
  {
    slug: "ghostwriting",
    href: "/ghostwriting",
    icon: "PenLine",
    title: "Ghostwriting",
    description:
      "Ghostwriting services for authors who have a book in them and no time to write it. Our writers capture your voice and turn your ideas, notes or interviews into a manuscript that sounds like you.",
    points: ["Fiction & non-fiction", "Memoir & biography", "Full confidentiality"],
  },
  {
    slug: "editing-proofreading",
    href: "/editing-proofreading",
    icon: "BookOpenCheck",
    title: "Editing & Proofreading",
    description:
      "Book editing services by career editors. Developmental, line and copy editing plus a final proofread, so your manuscript is ready for design and distribution.",
    points: ["Developmental editing", "Line & copy editing", "Final proofread"],
  },
  {
    slug: "cover-design-typesetting",
    href: "/cover-design-typesetting",
    icon: "Palette",
    title: "Cover Design & Typesetting",
    description:
      "Book cover design services that sell. Custom cover art and interior typesetting made for your genre, your readers and the Amazon thumbnail.",
    points: ["Custom cover art", "Interior typesetting", "eBook formatting"],
  },
  {
    slug: "publishing-distribution",
    href: "/publishing-distribution",
    icon: "Library",
    title: "Publishing & Distribution",
    description:
      "Ebook publishing services and print distribution under your name. ISBN registration, print on demand and distribution to Amazon, Barnes and Noble and bookstores worldwide.",
    points: ["ISBN & copyright", "Print-on-demand", "Global distribution"],
  },
  {
    slug: "book-marketing-pr",
    href: "/book-marketing-pr",
    icon: "Megaphone",
    title: "Book Marketing & PR",
    description:
      "Book marketing services for authors with a finished book. Launch campaigns, Amazon ads, press outreach and author platform building.",
    points: ["Launch strategy", "Media & press kits", "Amazon optimization"],
  },
  {
    slug: "audiobook-production",
    href: "/audiobook-production",
    icon: "Headphones",
    title: "Audiobook Production",
    description:
      "Audiobook production services for authors. Professional narration, studio mastering and distribution to Audible, Apple Books and Spotify.",
    points: ["Pro narrators", "Studio mastering", "ACX-ready delivery"],
  },
  {
    slug: "booktok-author-marketing",
    href: "/booktok-author-marketing",
    icon: "Clapperboard",
    title: "BookTok Author Marketing",
    description:
      "BookTok marketing for authors. Genre hook planning, a content calendar and creator outreach guidance so readers can discover your book on TikTok, with no sales or viral guarantee.",
    points: ["Hook and trope planning", "Content calendar", "Creator outreach guidance"],
  },
  {
    slug: "author-website-design",
    href: "/author-website-design",
    icon: "Globe",
    title: "Author Website Design",
    description:
      "Author website design for writers. One professional home for your books, email list and reader enquiries, with buy buttons that go straight to the retailer.",
    points: ["Book and author pages", "Email list signup", "Mobile first design"],
  },
  {
    slug: "amazon-kdp-publishing-services",
    href: "/amazon-kdp-publishing-services",
    icon: "Rocket",
    title: "Amazon KDP Publishing",
    description:
      "Amazon KDP publishing services for authors. Setup under your own account, categories and keywords, and print and ebook files checked before upload.",
    points: ["KDP title setup", "Categories and keywords", "Book page copy"],
  },
];


export const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "A dedicated publishing consultant maps your goals, audience, and market position  then builds a roadmap for your book.",
  },
  {
    step: "02",
    title: "Writing & Development",
    description:
      "Your ghostwriter drafts chapter by chapter with your feedback at every milestone, until the manuscript is unmistakably yours.",
  },
  {
    step: "03",
    title: "Editing & Design",
    description:
      "Career editors polish the manuscript while our design studio crafts a cover and interior that command attention.",
  },
  {
    step: "04",
    title: "Publishing & Launch",
    description:
      "We handle ISBNs, distribution, and launch marketing  you keep 100% of your rights and royalties.",
  },
];

export const books = [
  {
    cover: "/images/book-gilded-hour.jpg",
    title: "The Gilded Hour",
    author: "Eleanor Vance",
    genre: "Historical Fiction",
    badge: "Sample Cover",
  },
  {
    cover: "/images/book-silent-witness.jpg",
    title: "Silent Witness",
    author: "J.R. Calloway",
    genre: "Thriller",
    badge: "Sample Cover",
  },
  {
    cover: "/images/book-last-letter.jpg",
    title: "The Last Letter",
    author: "Clara Bennett",
    genre: "Romance",
    badge: "Sample Cover",
  },
  {
    cover: "/images/book-empire-mind.jpg",
    title: "Empire of Mind",
    author: "Marcus Reid",
    genre: "Business",
    badge: "Sample Cover",
  },
  {
    cover: "/images/book-echoes.jpg",
    title: "Echoes of Tomorrow",
    author: "A.D. Sinclair",
    genre: "Science Fiction",
    badge: "Sample Cover",
  },
  {
    cover: "/images/book-silver-skies.jpg",
    title: "Beneath Silver Skies",
    author: "Amelia Hart",
    genre: "Memoir",
    badge: "Sample Cover",
  },
];

export const whyUsPoints = [
  {
    title: "You keep 100% of rights & royalties",
    description: "Your name on the cover, your copyright, every dollar of royalty  always.",
  },
  {
    title: "An experienced publishing team",
    description: "Writers and editors who know what readers expect, and what retailers and reviewers look for in a professional book.",
  },
  {
    title: "One dedicated project manager",
    description: "A single point of contact from first call to launch day. No hand-offs, no black box.",
  },
  {
    title: "On-time, milestone-driven delivery",
    description: "Every engagement runs on a signed timeline with review gates you control.",
  },
];

/* Testimonials removed Dec 2026: the four quotes on the site were
   invented, and three of the named authors were the supposed authors of
   invented books. Add real author testimonials here only when they are
   genuine and the author has agreed to be named. */

export const pricingPlans = [
  {
    name: "Manuscript Essentials",
    tagline: "For authors with a finished draft",
    price: "$2,499",
    period: "starting at",
    featured: false,
    features: [
      "Professional copy edit & proofread",
      "Custom cover design",
      "Interior typesetting & eBook format",
      "ISBN registration",
      "Amazon & Kindle publication",
      "2 revision rounds",
    ],
    cta: "Get a Quote",
  },
  {
    name: "Signature Publication",
    tagline: "Our most popular end-to-end package",
    price: "$5,999",
    period: "starting at",
    featured: true,
    features: [
      "Everything in Essentials",
      "Developmental editing",
      "Premium illustrated cover",
      "40,000+ retailer distribution",
      "Launch marketing campaign",
      "Press kit & author website copy",
      "Dedicated project manager",
    ],
    cta: "Start Your Book",
  },
  {
    name: "Legacy Publication",
    tagline: "Ghostwritten, published & promoted",
    price: "$12,499",
    period: "starting at",
    featured: false,
    features: [
      "Everything in Signature",
      "Full ghostwriting by senior writer",
      "Audiobook production available as a custom quote",
      "PR & media outreach",
      "Launch marketing strategy",
      "12-month marketing support",
    ],
    cta: "Book a Consultation",
  },
];

export const faqs = [
  {
    question: "Who owns the rights to my book?",
    answer:
      "You do  completely. Every contract assigns 100% of copyright, royalties, and creative control to you. We work for hire; your name is the only one on the cover.",
  },
  {
    question: "How long does it take to publish a book?",
    answer:
      "Editing-to-publication typically runs 6–10 weeks. A full ghostwritten book usually takes 4–6 months depending on length and review speed. You'll receive a milestone timeline before we begin.",
  },
  {
    question: "Will anyone know I used a ghostwriter?",
    answer:
      "Never. Every engagement is protected by a mutual NDA. Ghostwriting is a standard practice throughout the publishing industry  your confidentiality is absolute.",
  },
  {
    question: "Where will my book be sold?",
    answer:
      "We distribute to Amazon, Barnes & Noble, Apple Books, Kobo, IngramSpark, and through Ingram's network of 40,000+ bookstores and libraries worldwide  in print, eBook, and audio.",
  },
  {
    question: "Can I be involved in the writing process?",
    answer:
      "As much as you want to be. Some clients review every chapter; others check in at milestones. Your project manager adapts the workflow to your schedule and style.",
  },
  {
    question: "What does it cost to publish with NexGen?",
    answer:
      "Editing-and-publishing packages start at $2,499; full ghostwriting engagements are quoted per project after a free consultation. Payment plans are available on every package.",
  },
];

export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Ghostwriting", href: "/ghostwriting" },
      { label: "Editing & Proofreading", href: "/editing-proofreading" },
      { label: "Cover Design", href: "/cover-design-typesetting" },
      { label: "Publishing & Distribution", href: "/publishing-distribution" },
      { label: "Book Marketing", href: "/book-marketing-pr" },
      { label: "Audiobook Production", href: "/audiobook-production" },
      { label: "BookTok Author Marketing", href: "/booktok-author-marketing" },
      { label: "Author Website Design", href: "/author-website-design" },
      { label: "Amazon KDP Publishing", href: "/amazon-kdp-publishing-services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Process", href: "/process" },
      { label: "Published Books", href: "/Ourbook" },
      // { label: "Why NexGen", href: "#why-us" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Author Questionnaire", href: "/questionnaire" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
    {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];
// export const pageHeaders = {
//   home: {
//     kicker: "Premium Publishing House",
//     title: "Where Stories Become",
//     highlight: "Timeless Books",
//     description: "From first draft to global distribution...",
//   },
//   services: {
//     kicker: "What We Do",
//     title: "Services Built for",
//     highlight: "Serious Authors",
//     description: "From the first word to the final sale...",
//   },
//   contact: {
//     kicker: "Get in Touch",
//     title: "Let's Start Your",
//     highlight: "Book Journey",
//     description: "Have a manuscript in mind?...",
//   },
//   about: {
//     kicker: "Who We Are",
//     title: "Crafting Literary",
//     highlight: "Excellence",
//     description: "Two decades of publishing expertise...",
//   },
//   portfolio: {
//     kicker: "Our Work",
//     title: "Books That",
//     highlight: "Inspire Readers",
//     description: "Explore our portfolio...",
//   },
//   pricing: {
//     kicker: "Investment",
//     title: "Publishing Plans for",
//     highlight: "Every Author",
//     description: "Transparent pricing...",
//   },
// } as const;

// Add this to your existing lib/data.ts file

/** Page header data for each route */
export const pageHeaders = {
  home: {
    kicker: "Self-Publishing Services for Authors",
    title: "How to Publish",
    highlight: "Your Book",
    description:
      "From first draft to global distribution, we help first-time and experienced authors publish a professional book in the USA and UK, and keep every right and royalty.",
  },
  services: {
    kicker: "What We Do",
    title: "Self-Publishing Services",
    highlight: "for Authors",
    description:
      "From the first word to the final sale, everything you need to publish a professional book that stands out, from one team.",
  },
  process: {
    kicker: "Our Process",
    title: "From Idea to",
    highlight: "Published Book",
    description:
      "A clear journey that takes your manuscript from first draft to a published book available worldwide, with a milestone timeline you control.",
  },
  portfolio: {
    kicker: "Sample Cover Designs",
    title: "Covers From",
    highlight: "Our Studio",
    description:
      "Sample cover designs created by the NexGen studio, across fiction, memoir, business and more. Titles and authors shown are illustrative.",
  },
  pricing: {
    kicker: "Investment",
    title: "How Much Does It Cost",
    highlight: "to Publish a Book",
    description:
      "Clear packages with no hidden fees. Choose the package that fits your book and your budget, and get a free consultation before you commit.",
  },
  faq: {
    kicker: "Common Questions",
    title: "Everything You Need to",
    highlight: "Know",
    description:
      "Find answers to frequently asked questions about our publishing process, pricing, and services.",
  },
  contact: {
    kicker: "Get in Touch",
    title: "Let's Start Your",
    highlight: "Book Journey",
    description:
      "Have a manuscript in mind? Fill out the form below and our team will get back to you within 24 hours.",
  },
  about: {
    kicker: "Who We Are",
    title: "A Publishing Team",
    highlight: "for Authors",
    description:
      "A publishing team built for authors who want professional polish and full creative control, from first draft to launch day.",
  },
} as const;