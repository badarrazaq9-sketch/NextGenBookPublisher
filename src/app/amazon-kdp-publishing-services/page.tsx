"use client";

import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { Check, ArrowRight, Phone, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RelatedLinks from "@/components/sections/RelatedLinks";

const included = [
  { title: "KDP Account and Title Setup", desc: "Your book set up in Amazon KDP with the right trim size, formats and territories, under your own account so royalties come to you." },
  { title: "Categories and Keywords", desc: "Category and keyword choices researched around how readers in your genre actually search on Amazon, not guesswork." },
  { title: "Book Page That Converts", desc: "A clear book description, author page setup and series page linking where it applies, so a visitor understands the book in seconds." },
  { title: "Print and eBook Files Checked", desc: "Interior and cover files checked against KDP requirements before upload, so avoidable rejection emails do not delay your launch." },
];

const steps = [
  { step: "01", title: "Manuscript and Files Check", desc: "We review your manuscript, cover and goals, and tell you plainly what is ready and what needs editing or design first." },
  { step: "02", title: "Metadata and Pricing Plan", desc: "Title, subtitle, description, categories, keywords and price agreed with you before anything is uploaded." },
  { step: "03", title: "Upload and Proof", desc: "Files uploaded to KDP, the online previewer checked page by page, and a proof copy ordered for print editions where needed." },
  { step: "04", title: "Publish and Next Steps", desc: "Your book goes live on Amazon, we check the listing together, and plan reviews, marketing and your next format honestly." },
];

const faqs = [
  { q: "How much does Amazon KDP publishing help cost?", a: "KDP publishing is included in our publishing packages, which start at $2,499. Standalone KDP setup help for a finished book is a custom quote. See the pricing page, then ask us which route fits your book." },
  { q: "Will the KDP account and royalties be mine?", a: "Yes. We set the book up under your own Amazon KDP account, you keep your rights, and Amazon pays royalties to you directly." },
  { q: "My book was rejected by KDP. Can you help?", a: "Often, yes. Rejections are usually file, cover or metadata problems. Send us the rejection message and we will tell you what needs fixing before you re-upload." },
  { q: "Will publishing on KDP guarantee sales or a bestseller?", a: "No. KDP puts your book where readers shop, but sales depend on your cover, blurb, reviews and marketing. We do not guarantee sales, rankings or bestseller status, and you should be careful with anyone who does." },
];

export default function AmazonKdpPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ink-900">
        <section className="relative overflow-hidden pt-32 pb-20">
          <div className="pointer-events-none absolute inset-0 flex justify-center">
            <div className="h-[500px] w-[500px] rounded-full bg-gold-500/5 blur-[120px]" />
          </div>
          <div className="container-site relative">
            <PageHeader
              kicker="Amazon KDP Publishing Services"
              title="Amazon KDP Publishing"
              highlight="Done Properly"
              description="Amazon KDP publishing services for authors who want their book live on Amazon without file rejections, weak categories or a book page that loses readers."
              align="center"
            />
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/contact" className="btn-gold inline-flex items-center justify-center gap-2">
                  Get a KDP Quote <ArrowRight size={16} />
                </Link>
                <Link href="/pricing" className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-500/20 px-8 py-3 text-sm font-medium text-gold-300 transition-all hover:border-gold-400 hover:bg-gold-500/10 hover:text-gold-200">
                  See Publishing Packages
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="pb-20">
          <div className="container-site max-w-4xl">
            <Reveal>
              <div className="rounded-2xl border border-gold-500/10 bg-ink-800/30 p-8 md:p-12">
                <p className="text-lg leading-relaxed text-cream/90 md:text-xl">
                  Publishing on Amazon KDP is free, but doing it well is not automatic. The wrong trim size, a cover that fails at thumbnail size, or categories no reader browses can quietly cost you sales for years. We handle the setup carefully, under your account, and explain every choice.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-gold-500/10 py-24">
          <div className="container-site">
            <SectionHeading kicker="What Is Included" title="Everything Your KDP Launch" highlight="Needs" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {included.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.1}>
                  <div className="flex gap-5 rounded-xl border border-gold-500/10 bg-ink-800/20 p-6 transition-all hover:border-gold-500/20 hover:bg-ink-800/40">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-500/20 bg-gold-500/10 text-gold-400">
                      <Check size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-cream">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container-site">
            <SectionHeading kicker="How It Works" title="A Simple Process, Four" highlight="Clear Steps" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.1}>
                  <div className="relative rounded-2xl border border-gold-500/10 bg-ink-800/20 p-6 text-center transition-all hover:border-gold-500/20">
                    <span className="font-display text-4xl font-bold text-gold-500/20">{s.step}</span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-cream">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gold-500/10 py-24">
          <div className="container-site max-w-4xl">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-gold-500/15 bg-gradient-to-br from-gold-500/10 via-transparent to-gold-500/5 p-8 text-center md:p-12">
                <Star size={32} className="mx-auto text-gold-400" fill="currentColor" />
                <h2 className="mt-6 font-display text-2xl font-bold text-cream md:text-3xl">Live on Amazon Is the Start, Not the Finish</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                  Once your book is live, readers still have to find it. Add formats and marketing in the order that fits your budget, with honest expectations at every step.
                </p>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  Continue with <Link href="/audiobook-production" className="text-gold-300 underline">audiobook production</Link>, <Link href="/booktok-author-marketing" className="text-gold-300 underline">BookTok author marketing</Link> and <Link href="/author-website-design" className="text-gold-300 underline">author website design</Link>, read our <Link href="/blog/how-to-publish-a-book-on-amazon-kdp" className="text-gold-300 underline">Amazon KDP guide</Link>, or compare <Link href="/pricing" className="text-gold-300 underline">publishing packages and prices</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-24">
          <div className="container-site max-w-3xl">
            <SectionHeading kicker="Common Questions" title="Everything You Need to" highlight="Know" align="center" />
            <div className="mt-12 space-y-6">
              {faqs.map((faq, i) => (
                <Reveal key={faq.q} delay={i * 0.08}>
                  <div className="rounded-xl border border-gold-500/10 bg-ink-800/20 p-6 md:p-8">
                    <h3 className="font-display text-lg font-semibold text-cream">{faq.q}</h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">{faq.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-site">
            <Reveal>
              <div className="flex flex-col items-center text-center">
                <h2 className="font-display text-3xl font-bold text-cream md:text-5xl">
                  Ready to Publish on <span className="text-gold-shimmer italic">Amazon KDP</span>?
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                  Book a free 30-minute consultation. Tell us where your manuscript stands and we will give you an honest quote and next step with no pressure.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
                    Get a Custom Quote <ArrowRight size={16} />
                  </Link>
                  <a href="tel:+18434109324" className="inline-flex items-center gap-2 rounded-full border border-gold-500/20 px-8 py-3 text-sm font-medium text-gold-300 transition-all hover:border-gold-400 hover:bg-gold-500/10 hover:text-gold-200">
                    <Phone size={16} /> Call Us Now
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <RelatedLinks
          title="Before and after your KDP launch"
          links={[
          { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
          { label: "Book editing and proofreading services", href: "/editing-proofreading" },
          { label: "How to format a book for Amazon KDP", href: "/blog/how-to-format-a-book-for-amazon-kdp" },
          { label: "How to price your ebook on Amazon KDP", href: "/blog/how-to-price-your-ebook-on-amazon-kdp" },
          { label: "Start the amazon kdp publishing questionnaire", href: "/questionnaire?service=book-publishing" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "See published book examples", href: "/Ourbook" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
