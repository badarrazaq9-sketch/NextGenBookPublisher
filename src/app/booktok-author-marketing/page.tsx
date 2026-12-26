"use client";

import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { Check, ArrowRight, Phone, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RelatedLinks from "@/components/sections/RelatedLinks";

export default function BookTokPage() {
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
              kicker="BookTok Author Marketing"
              title="BookTok Marketing"
              highlight="for Authors"
              description="BookTok marketing for authors who want readers to discover their book on TikTok, with honest content planning and no sales or viral guarantee."
              align="center"
            />
          </div>
        </section>

        <section className="pb-20">
          <div className="container-site max-w-4xl">
            <Reveal>
              <div className="rounded-2xl border border-gold-500/10 bg-ink-800/30 p-8 md:p-12">
                <p className="text-lg leading-relaxed text-cream/90 md:text-xl">
                  Many readers now find their next book in short videos. We help you plan BookTok content around your genre, tropes and reader hooks, set up a profile that makes buying easy, and build a posting rhythm you can keep. BookTok rewards patience and authenticity, so we plan for steady reader discovery, not overnight fame.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-gold-500/10 py-24">
          <div className="container-site">
            <SectionHeading kicker="What's Included" title="Everything You Need to" highlight="Start" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {[
                { title: "Genre and Hook Planning", desc: "We map the tropes, themes and opening hooks your readers respond to, so each video speaks to the right audience." },
                { title: "Content Calendar", desc: "A practical posting plan with video ideas, captions and calls to action you can film on a phone." },
                { title: "Profile and Buy Path", desc: "Profile wording, pinned videos and links checked so an interested viewer can reach your book page easily." },
                { title: "Creator Outreach Guidance", desc: "Help shortlisting BookTok creators in your genre and agreeing deliverables, timing and disclosure in writing. Creator fees are separate." },
              ].map((f, i) => (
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
            <SectionHeading kicker="How It Works" title="A Simple Process, Four" highlight="Golden Steps" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Book and Reader Check", desc: "We review your book, cover, blurb and genre to see how BookTok readers are likely to respond." },
                { step: "02", title: "Content Plan", desc: "You receive video hooks, scripts or talking points, captions and a posting calendar." },
                { step: "03", title: "Posting Support", desc: "We review early videos and comments with you and adjust hooks that are not landing." },
                { step: "04", title: "Review and Next Steps", desc: "We look at views, saves, profile visits and sales signals together and plan the next month honestly." },
              ].map((s, i) => (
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
                <h2 className="mt-6 font-display text-2xl font-bold text-cream md:text-3xl">Honest Expectations</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                  BookTok can help the right readers find a book, and sometimes a video travels far. Most videos reach a modest audience. We do not guarantee sales, views or a viral video. A strong cover, clear blurb and easy buy path matter as much as the content.
                </p>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  Pair BookTok with our <Link href="/audiobook-production" className="text-gold-300 underline">audiobook production</Link> and <Link href="/book-marketing-pr" className="text-gold-300 underline">book marketing and PR</Link> services, or read our <Link href="/blog/booktok-marketing-for-authors" className="text-gold-300 underline">BookTok guide for authors</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-24">
          <div className="container-site max-w-3xl">
            <SectionHeading kicker="Common Questions" title="Everything You Need to" highlight="Know" align="center" />
            <div className="mt-12 space-y-6">
              {[
                { q: "How much does BookTok marketing cost?", a: "It is a custom quote add-on. Cost depends on how much content planning and support you need. Any creator fees are separate and agreed with the creator in writing first." },
                { q: "Do I have to appear on camera?", a: "Not always. Some authors film themselves, others use book covers, page flips, text on screen and voiceover. We plan around what you are comfortable doing." },
                { q: "Will BookTok guarantee book sales?", a: "No. No honest marketer can guarantee sales or a viral video. We improve your chances of reaching the right readers and make buying easy when interest arrives." },
              ].map((faq, i) => (
                <Reveal key={i} delay={i * 0.08}>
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
                  Help Readers Find Your Book on <span className="text-gold-shimmer italic">BookTok</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                  Book a free 30-minute consultation. We will look at your book and genre, answer your questions, and give you an honest custom quote with no pressure.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
                    Get a Custom Quote <ArrowRight size={16} />
                  </Link>
                  <a href="tel:+18434109324" className="rounded-full border border-gold-500/20 px-8 py-3 text-sm font-medium text-gold-300 transition-all hover:border-gold-400 hover:bg-gold-500/10 hover:text-gold-200 inline-flex items-center gap-2">
                    <Phone size={16} /> Call Us Now
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <RelatedLinks
          title="Make the buy path easy"
          links={[
          { label: "Author website design", href: "/author-website-design" },
          { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
          { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "Start the booktok author marketing questionnaire", href: "/questionnaire?service=booktok-author-marketing" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "See published book examples", href: "/Ourbook" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
