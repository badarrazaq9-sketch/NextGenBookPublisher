"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RelatedLinks from "@/components/sections/RelatedLinks";
import PageHeader from "@/components/ui/PageHeader";
import { pageHeaders } from "@/lib/data";
import { siteAddress, siteEmail, sitePhone, siteUrl } from "@/lib/seo";
import Contact from "@/components/sections/Contact";
import WhyUs from "@/components/sections/WhyUs";

/* ─────────── Schema JSON-LD ───────────
   Address and phone use the Columbia SC details shown across the site.
   The old schema here used a New York address and a 555 phone number
   that do not match anything else on the site. The owner still needs to
   confirm the real phone number and address. */
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact NexGen Book Publishers",
  description:
    "Get in touch with NexGen Book Publishers for ghostwriting, editing, cover design, publishing, and marketing services.",
  url: `${siteUrl}/contact`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: "NexGen Book Publishers",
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
    contactPoint: {
      "@type": "ContactPoint",
      telephone: sitePhone,
      contactType: "customer service",
      email: siteEmail,
      availableLanguage: ["English"],
      areaServed: "US",
    },
  },
};

/* ─────────── Page ───────────
   The form itself lives in the shared Contact section below, which posts
   to /api/contact. The old dead code in this file posted to a Formspree
   placeholder URL and was never rendered, so it was removed. */
export default function ContactPage() {
  const header = pageHeaders.contact;

  return (
    <>
      {/* Schema.org JSON-LD for Contact Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-ink-900 pb-16 pt-36 lg:pb-24 lg:pt-44">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-500/3 blur-[120px]" />
          </div>
          <div className="container-site relative">
            <PageHeader
              kicker={header.kicker}
              title={header.title}
              highlight={header.highlight}
              description={header.description}
            />
          </div>
        </section>

        {/* ── Contact Section ── */}
        <Contact />
        <RelatedLinks
          title="Before you write to us"
          links={[
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "All book publishing services", href: "/services" },
          { label: "Our book publishing process", href: "/process" },
          { label: "Book publishing guides for authors", href: "/blog" },
          { label: "Start the author questionnaire", href: "/questionnaire" },
          { label: "Publishing questions answered", href: "/Faq" },
          ]}
        />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
