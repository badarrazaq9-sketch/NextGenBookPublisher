"use client";

/* Blog presentation sliders (2027-01-01), adapted from the DezignLoop
   Jan 1 blog upgrade in NexGen black / gold / cream. Services and
   pricing data come from src/lib/data.ts only: every labelled service,
   and the existing $2,499 / $5,999 / $12,499 packages. No new prices,
   no invented reviews. */

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Clock3,
  Globe,
  Headphones,
  Library,
  Megaphone,
  Palette,
  PenLine,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  PenLine,
  BookOpenCheck,
  Palette,
  Library,
  Megaphone,
  Headphones,
  Clapperboard,
  Globe,
  Rocket,
};

function SliderShell({
  kicker,
  title,
  highlight,
  seeMoreHref,
  seeMoreLabel,
  children,
}: {
  kicker: string;
  title: string;
  highlight: string;
  seeMoreHref?: string;
  seeMoreLabel?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) =>
    ref.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  const arrowCls =
    "flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/25 bg-ink-800/80 text-gold-300 transition-colors hover:border-gold-400 hover:text-gold-200";
  return (
    <section aria-label={title} className="relative py-16 lg:py-20">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="kicker">{kicker}</span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
              {title}{" "}
              <span className="text-gold-gradient italic">{highlight}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {seeMoreHref && (
              <Link
                href={seeMoreHref}
                className="mr-2 hidden items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200 sm:inline-flex"
              >
                {seeMoreLabel ?? "See more"} <ArrowRight size={15} />
              </Link>
            )}
            <button
              type="button"
              aria-label={`Previous ${title.toLowerCase()}`}
              onClick={() => scroll(-1)}
              className={arrowCls}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label={`Next ${title.toLowerCase()}`}
              onClick={() => scroll(1)}
              className={arrowCls}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div
          ref={ref}
          className="mt-10 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>
        {seeMoreHref && (
          <Link
            href={seeMoreHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200"
          >
            {seeMoreLabel ?? "See more"} <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </section>
  );
}

const cardCls =
  "w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]";

export type BlogServiceCard = {
  title: string;
  href: string;
  icon: string;
  description: string;
  points: string[];
};

export function BlogServicesSlider({ services }: { services: BlogServiceCard[] }) {
  return (
    <SliderShell
      kicker="Services"
      title="Want this done"
      highlight="for your book?"
      seeMoreHref="/services"
      seeMoreLabel="See more services"
    >
      {services.map((service) => {
        const Icon = iconMap[service.icon] ?? PenLine;
        return (
          <article
            key={service.href}
            className={`${cardCls} card-surface group flex h-auto flex-col p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/30 hover:shadow-[0_25px_60px_-20px_rgba(212,175,55,0.18)]`}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
              <Icon size={26} strokeWidth={1.6} />
            </div>
            <h3 className="font-display text-xl font-semibold text-cream">
              {service.title}
            </h3>
            <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
              {service.description}
            </p>
            <ul className="mt-5 space-y-2 border-t border-gold-500/10 pt-5">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-[13px] text-cream/70"
                >
                  <Check size={14} className="shrink-0 text-gold-400" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href={service.href}
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-300 transition-all duration-300 hover:gap-3 hover:text-gold-200"
            >
              Explore service <ArrowRight size={14} />
            </Link>
          </article>
        );
      })}
    </SliderShell>
  );
}

export type BlogPricingCard = {
  name: string;
  tagline: string;
  price: string;
  period: string;
  featured: boolean;
  features: string[];
  cta: string;
};

export function BlogPricingSlider({ plans }: { plans: BlogPricingCard[] }) {
  return (
    <SliderShell
      kicker="Pricing"
      title="Publishing packages,"
      highlight="honest prices."
      seeMoreHref="/pricing"
      seeMoreLabel="See more pricing"
    >
      {plans.map((plan) => (
        <article
          key={plan.name}
          className={`${cardCls} relative flex h-auto flex-col rounded-2xl border p-8 ${
            plan.featured
              ? "border-gold-500/50 bg-gradient-to-b from-gold-500/15 via-ink-800 to-ink-800 shadow-[0_30px_70px_-25px_rgba(212,175,55,0.35)]"
              : "border-gold-500/15 bg-ink-800/80"
          }`}
        >
          {plan.featured && (
            <span className="absolute -top-3.5 left-8 flex items-center gap-1.5 rounded-full bg-gold-linear px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-900 shadow-lg">
              <Sparkles size={12} />
              Most Popular
            </span>
          )}
          <h3 className="font-display text-xl font-semibold text-cream">
            {plan.name}
          </h3>
          <p className="mt-1 text-xs text-muted">{plan.tagline}</p>
          <div className="mt-6 flex items-end gap-2">
            <span className="font-display text-4xl font-semibold text-gold-gradient">
              {plan.price}
            </span>
            <span className="pb-1.5 text-xs text-muted">{plan.period}</span>
          </div>
          <ul className="mt-7 flex-1 space-y-3 border-t border-gold-500/10 pt-7">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm text-cream/75"
              >
                <Check size={15} className="mt-0.5 shrink-0 text-gold-400" />
                {feature}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`mt-8 w-full ${plan.featured ? "btn-gold" : "btn-outline"}`}
          >
            {plan.cta}
          </a>
        </article>
      ))}
    </SliderShell>
  );
}

export type KeepReadingCard = {
  slug: string;
  title: string;
  description: string;
  minutes: number;
  imageSrc: string;
  imageAlt: string;
};

export function KeepReadingSlider({ posts }: { posts: KeepReadingCard[] }) {
  return (
    <SliderShell
      kicker="Guides"
      title="Keep"
      highlight="reading"
      seeMoreHref="/blog"
      seeMoreLabel="Browse all guides"
    >
      {posts.map((post) => (
        <article key={post.slug} className={`${cardCls} h-auto`}>
          <Link
            href={`/blog/${post.slug}`}
            className="group card-surface flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/30"
          >
            {/* Fixed 16/10 image box on every card, so images and cards
                line up equal whatever the source photo. No photo credit
                line on cards. */}
            <span className="relative block aspect-[16/10] shrink-0 overflow-hidden bg-ink-700">
              <Image
                src={post.imageSrc}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 400px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
            </span>
            <span className="flex flex-1 flex-col p-7">
              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <Clock3 size={13} className="text-gold-400" />
                {post.minutes} min read
              </span>
              <span className="mt-3 line-clamp-3 block min-h-[4.5rem] font-display text-lg font-semibold leading-snug text-cream transition-colors group-hover:text-gold-200">
                {post.title}
              </span>
              <span className="mt-2 line-clamp-3 block flex-1 text-sm leading-relaxed text-muted">
                {post.description}
              </span>
              <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-300">
                Read the guide <ArrowRight size={14} />
              </span>
            </span>
          </Link>
        </article>
      ))}
    </SliderShell>
  );
}
