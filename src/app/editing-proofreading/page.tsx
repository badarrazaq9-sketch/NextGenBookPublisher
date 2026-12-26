"use client";

import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { Check, ArrowRight, Phone, Star } from "lucide-react";
import Footer from "@/components/layout/Footer";
import RelatedLinks from "@/components/sections/RelatedLinks";
import Navbar from "@/components/layout/Navbar";

export default function EditingPage() {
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
              kicker="Editing & Proofreading"
              title="Book Editing and"
              highlight="Proofreading Services"
              description="Book editing services for authors. Developmental, line and copy editing by career editors, then a final proofread, without ever losing your voice."
              align="center"
            />
          </div>
        </section>

        <section className="pb-20">
          <div className="container-site max-w-4xl">
            <Reveal>
              <div className="rounded-2xl border border-gold-500/10 bg-ink-800/30 p-8 md:p-12">
                <p className="text-lg leading-relaxed text-cream/90 md:text-xl">
                  Whether you've written the draft yourself or worked with a ghostwriter, editing is where good manuscripts become great books. Our three-tier editing process addresses the big picture (developmental), the sentence level (line editing), and the microscopic details (copy editing & proofreading). You receive a clean, professional manuscript ready for design and distribution.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-gold-500/10 py-24">
          <div className="container-site">
            <SectionHeading kicker="What's Included" title="Everything You Need to" highlight="Succeed" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {[
                { title: "Developmental Editing", desc: "Big-picture feedback on plot, pacing, structure, character arcs, and narrative flow." },
                { title: "Line Editing", desc: "Sentence-level refinement that improves clarity, rhythm, and style while preserving your voice." },
                { title: "Copy Editing", desc: "Grammar, syntax, consistency, and fact-checking to ensure professional polish." },
                { title: "Final Proofread", desc: "A meticulous last pass to catch typos, formatting errors, and stray punctuation before publication." },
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
            <SectionHeading kicker="How It Works" title="A Refined Process, Four" highlight="Golden Steps" align="center" />
            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Manuscript Assessment", desc: "We review your draft and recommend the right editing tier or a combination based on its current state." },
                { step: "02", title: "Editor Assignment", desc: "Your manuscript is matched with an editor who specializes in your genre and understands your audience." },
                { step: "03", title: "Editing & Review", desc: "The editor works through your manuscript with tracked changes and margin notes. You review every suggestion." },
                { step: "04", title: "Final Pass & Approval", desc: "After you accept or decline changes, we run a final proofread to ensure the manuscript is pristine." },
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
                <h2 className="mt-6 font-display text-2xl font-bold text-cream md:text-3xl">Why This Service Matters</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                  An unedited book is an unfinished book. Our editors know exactly what agents, retailers, and readers expect from a professional book. They don't just fix errors they elevate your writing while keeping it authentically yours.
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
                { q: "Do I need all three types of editing?", a: "Not always. We assess your manuscript first and recommend only what it needs. Some drafts need developmental work; others just need a copy edit and proofread." },
                { q: "Will the editor change my voice?", a: "Never. Our editors refine and clarify; they don't rewrite. Your voice remains exactly as you intended just sharper and cleaner." },
                { q: "How long does editing take?", a: "Typically 2–4 weeks depending on manuscript length and the level of editing required. We provide a timeline before we begin." },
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
                  Give Your Manuscript the <span className="text-gold-shimmer italic">Edit It Deserves</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                  Book a free 30-minute consultation. We'll discuss your project, answer your questions, and give you an honest quote no pressure, no obligation.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
                    Book a Free Consultation <ArrowRight size={16} />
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
          title="After editing, the next steps"
          links={[
          { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
          { label: "Book publishing and distribution services", href: "/publishing-distribution" },
          { label: "How much does book editing cost", href: "/blog/how-much-does-book-editing-cost" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "Start the book editing questionnaire", href: "/questionnaire?service=book-editing" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "See published book examples", href: "/Ourbook" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}