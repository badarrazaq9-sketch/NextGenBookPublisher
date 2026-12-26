import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/lib/blog";

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogTeaser() {
  return (
    <section id="blog" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          kicker="The NexGen Blog"
          title="Publishing guides for"
          highlight="first-time authors."
          description="Plain answers to the questions every author asks before publishing: what it costs, how it works, and which route fits your book."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...posts].slice(-4).reverse().map((post, i) => (
            <Reveal key={post.slug} delay={(i % 4) * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group card-surface flex h-full flex-col p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/30"
              >
                <p className="flex items-center gap-2 text-xs text-muted">
                  <CalendarDays size={13} className="text-gold-400" />
                  {formatDate(post.date)}
                </p>
                <h3 className="mt-3 flex-1 font-display text-lg font-semibold leading-snug text-cream transition-colors group-hover:text-gold-200">
                  {post.title}
                </h3>
                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-300 transition-all group-hover:gap-3">
                  Read the guide
                  <ArrowRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            href="/blog"
            className="btn-outline text-[13px]"
          >
            Visit the Blog
            <ArrowRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
