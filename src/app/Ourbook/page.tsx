"use client";

import { BookOpen } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RelatedLinks from "@/components/sections/RelatedLinks";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { pageHeaders, books } from "@/lib/data";
import Contact from "@/components/sections/Contact";

/* Sample cover designs from the NexGen studio.
   Titles and authors shown are illustrative, so visitors can see the
   range of genres and styles we design. These are NOT real published
   books: no ratings, no review counts, no awards, no ISBNs and no
   Amazon links are shown here, and no Book or CollectionPage schema is
   emitted for them. Add real published books only when they are genuine
   and the author has agreed to be named. */

const siteUrl = "https://www.nextgenbookpublishers.com";

/* ─────────── Schema: BreadcrumbList only ─────────── */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Published Book Samples",
      item: `${siteUrl}/Ourbook`,
    },
  ],
};

/* ─────────── Components ─────────── */

function SampleCoverCard({ book, index }: { book: (typeof books)[number]; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.1}>
      <div className="group relative overflow-hidden rounded-2xl border border-gold-500/10 bg-ink-800/50 transition-all duration-500 hover:border-gold-500/25 hover:bg-ink-800">
        <div className="grid gap-6 p-6 sm:grid-cols-[160px_1fr] sm:p-8">
          {/* Cover */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-ink-700">
            <Image
              src={book.cover}
              alt={`${book.title}, a sample ${book.genre.toLowerCase()} cover design by NexGen Book Publishers`}
              fill
              sizes="(max-width: 640px) 50vw, 160px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute left-3 top-3 rounded-full border border-gold-500/40 bg-ink-900/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur">
              Sample Cover
            </span>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-gold-500/20 bg-gold-500/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-400">
                  {book.genre}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-cream sm:text-2xl">
                {book.title}
              </h3>
              <p className="mt-1 text-sm text-gold-400">by {book.author}</p>

              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted">
                <BookOpen size={15} className="mt-0.5 shrink-0 text-gold-400/70" />
                A sample cover design from the NexGen studio. The title and
                author shown are illustrative, to show the look we can create
                for your genre.
              </p>
            </div>

            <a href="/contact" className="btn-outline mt-5 w-fit text-xs">
              Design a Cover Like This
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────── Page ─────────── */
export default function PortfolioPage() {
  const header = pageHeaders.portfolio;

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-ink-900 pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-500/3 blur-[120px]" />
            <div className="absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-gold-500/2 blur-[100px]" />
          </div>

          <div className="container-site relative">
            <PageHeader
              kicker={header.kicker}
              title={header.title}
              highlight={header.highlight}
              description={header.description}
            />

            <Reveal delay={0.2}>
              <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-gold-500/15 bg-ink-800/50 p-6 text-center text-sm leading-relaxed text-cream/80">
                These covers are samples made by our studio to show what your
                book could look like. When your book is published with us, the
                cover is designed for your story, your genre and your readers,
                and it is yours to keep.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Sample Covers Grid ── */}
        <section className="bg-ink-950 py-20 lg:py-28">
          <div className="container-site">
            <div className="space-y-8">
              {books.map((book, index) => (
                <SampleCoverCard key={book.title} book={book} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <RelatedLinks
          title="Want a cover like these"
          links={[
          { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "How much does book cover design cost", href: "/blog/how-much-does-book-cover-design-cost" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "Start the cover design questionnaire", href: "/questionnaire?service=cover-design" },
          { label: "All book publishing services", href: "/services" },
          ]}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
