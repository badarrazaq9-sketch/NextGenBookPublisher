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
  { title: "Book and Author Pages", desc: "A clear home page, an about page that builds trust, and a page for each book with cover, blurb and buy buttons that go straight to the retailer." },
  { title: "Email List Signup", desc: "A simple signup form so readers who are not ready to buy today can join your list and hear about your next book launch." },
  { title: "Mobile First Design", desc: "Most readers will find you on a phone, often from social media. Your site is designed to load fast and read well on small screens first." },
  { title: "Search Basics Built In", desc: "Page titles, descriptions and headings written around your name, your genre and your book titles, so readers searching for you can find you." },
];

const steps = [
  { step: "01", title: "Goals and Content Check", desc: "We look at your books, your readers and what you want the site to do, then agree the pages and content before design starts." },
  { step: "02", title: "Design in Your Genre", desc: "Colours, type and layout matched to your cover and genre, so the site feels like part of the same author brand." },
  { step: "03", title: "Build and Review", desc: "We build the pages, add your book details and buy links, and you review everything before it goes live." },
  { step: "04", title: "Launch and Handover", desc: "We connect your domain, check every link on phone and desktop, and show you how to ask for updates as new books arrive." },
];

const faqs = [
  { q: "How much does an author website cost?", a: "It is a custom quote add-on, and it is also included in our Elite publishing package. Cost depends on the number of pages and books. See our pricing page for package prices, then ask us for a website quote." },
  { q: "Do I need a website if my book is on Amazon?", a: "Amazon is where many sales happen, but you do not control that page or the reader relationship. Your own site gives readers one place to find every book, join your email list and contact you for speaking or media." },
  { q: "Can you redesign my existing author website?", a: "Yes. Send us your current site and we will tell you honestly what is working, what is losing readers, and what a redesign would involve before you commit." },
  { q: "Will a website guarantee book sales?", a: "No. No honest designer can guarantee sales. A clear site removes friction, so when a reader hears about you on BookTok, a podcast or a review, buying your book takes one click instead of a search." },
];

export default function AuthorWebsitePage() {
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
              kicker="Author Website Design"
              title="Author Website Design"
              highlight="That Sells the Next Click"
              description="Author website design for writers who want one professional home for their books, their email list and their reader enquiries, without learning web design themselves."
              align="center"
            />
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/contact" className="btn-gold inline-flex items-center justify-center gap-2">
                  Get a Website Quote <ArrowRight size={16} />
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
                  A reader hears about your book, searches your name, and decides in seconds whether you look like a serious author. An author website makes that decision easy. It shows your books properly, collects email signups you own, and gives podcast hosts, reviewers and event organisers one link to share.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-gold-500/10 py-24">
          <div className="container-site">
            <SectionHeading kicker="What Is Included" title="Everything an Author Site" highlight="Needs" align="center" />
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
                <h2 className="mt-6 font-display text-2xl font-bold text-cream md:text-3xl">Your Site Works With Every Other Service</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                  Send BookTok viewers to a page you control, collect readers before your audiobook launch, and give every marketing campaign one clear destination.
                </p>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  Pair your website with <Link href="/booktok-author-marketing" className="text-gold-300 underline">BookTok author marketing</Link>, <Link href="/audiobook-production" className="text-gold-300 underline">audiobook production</Link> and <Link href="/book-marketing-pr" className="text-gold-300 underline">book marketing and PR</Link>, or compare the <Link href="/pricing" className="text-gold-300 underline">publishing packages and prices</Link> first.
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
                  Ready for an Author Website Readers <span className="text-gold-shimmer italic">Trust</span>?
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                  Book a free 30-minute consultation. Tell us about your books and we will give you an honest custom quote with no pressure.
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
          title="Connect your website to your book"
          links={[
          { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
          { label: "Book publishing and distribution services", href: "/publishing-distribution" },
          { label: "How to sell books on your own website", href: "/blog/how-to-sell-books-on-your-own-website" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "Start the author website design questionnaire", href: "/questionnaire?service=author-website-design" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "See published book examples", href: "/Ourbook" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
