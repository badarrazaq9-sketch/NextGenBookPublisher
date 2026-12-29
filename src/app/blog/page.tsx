import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import RelatedLinks from "@/components/sections/RelatedLinks";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/lib/blog";
import { blogVisual, readingMinutes } from "@/lib/blog-visual";
import { meta } from "@/lib/seo";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = meta.blog;

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  return (
    <main>
        <section className="relative overflow-hidden bg-ink-900 pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-500/3 blur-[120px]" />
          </div>
          <div className="container-site relative">
            <PageHeader
              kicker="The NexGen Blog"
              title="Book Publishing"
              highlight="Guides for Authors"
              description="Plain, practical guides for authors. How to publish a book, what a ghostwriter costs, self-publishing versus traditional publishing, and Amazon KDP, written for first-time authors."
            />
          </div>
        </section>

        <section className="bg-ink-950 py-20 lg:py-28">
          <div className="container-site">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group card-surface flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/30"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={blogVisual(post).src}
                        alt={blogVisual(post).alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                    </span>
                    <span className="flex flex-1 flex-col p-7">
                      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={14} className="text-gold-400" />
                          {formatDate(post.date)}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <Clock3 size={14} className="text-gold-400" />
                          {readingMinutes(post)} min read
                        </span>
                      </span>
                      <span className="mt-4 block font-display text-[1.35rem] font-semibold leading-snug text-cream transition-colors group-hover:text-gold-200">
                        {post.title}
                      </span>
                      <span className="mt-3 block flex-1 text-sm leading-relaxed text-muted">
                        {post.description}
                      </span>
                      <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-300 transition-all group-hover:gap-3">
                        Read the guide
                        <ArrowRight size={14} />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <RelatedLinks
          title="Popular author services"
          links={[
          { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
          { label: "Audiobook production services", href: "/audiobook-production" },
          { label: "BookTok author marketing", href: "/booktok-author-marketing" },
          { label: "Author website design", href: "/author-website-design" },
          { label: "Book publishing packages and prices from $2,499", href: "/pricing" },
          { label: "Book a free publishing consultation", href: "/contact" },
          { label: "Start the author questionnaire", href: "/questionnaire" },
          { label: "Ghostwriting services for authors", href: "/ghostwriting" },
          ]}
        />
        <Contact />
    </main>
  );
}
