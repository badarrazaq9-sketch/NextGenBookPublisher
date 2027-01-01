import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  ListOrdered,
  UserRound,
} from "lucide-react";
import { posts } from "@/lib/blog";
import { blogVisual, readingMinutes } from "@/lib/blog-visual";
import { pricingPlans, services } from "@/lib/data";
import { siteUrl } from "@/lib/seo";
import Contact from "@/components/sections/Contact";
import {
  BlogPricingSlider,
  BlogServicesSlider,
  KeepReadingSlider,
} from "@/components/blog/BlogSliders";

/* Blog presentation upgrade 2027-01-01, adapted from the DezignLoop
   Jan 1 improvements in NexGen black / gold / cream:
   homepage-style heading with a gold-gradient second part, clear of
   the fixed navbar, article width aligned to the sliders below,
   meta bar + table of contents, styled headings / callouts / tables,
   services slider with See more, pricing slider with the existing
   $2,499 / $5,999 / $12,499 packages only, Keep reading slider with
   equal fixed images and no photo credit, then the same contact form
   (schedule / get a quote) with every labelled service in its
   dropdown. No reviews block: there are no verified author reviews
   to show (the old invented testimonials were removed Dec 2026), so
   that slot stays empty rather than inventing any. No extra CTA
   block between the article and Keep reading. */

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | NexGen Book Publishers`,
      description: post.description,
      url,
      siteName: "NexGen Book Publishers",
      images: [{ url: blogVisual(post).src, width: 1200, height: 800, alt: blogVisual(post).alt }],
      locale: "en_US",
      type: "article",
      publishedTime: `${post.date}T12:00:00-05:00`,
      section: "Guides",
      tags: [post.keyword],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | NexGen Book Publishers`,
      description: post.description,
      images: [blogVisual(post).src],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* Homepage heading style: cream first part, gold-gradient italic
   second part (see Hero "to Bookstore."). Split after a colon when
   the title has one, otherwise near the middle, never leaving a
   one-word tail. */
function splitTitle(title: string): [string, string] {
  const colon = title.indexOf(": ");
  if (colon > 0 && colon < title.length - 8) {
    return [title.slice(0, colon + 1), title.slice(colon + 2)];
  }
  const words = title.split(" ");
  if (words.length < 4) return [title, ""];
  const at = Math.min(words.length - 2, Math.ceil(words.length / 2));
  return [words.slice(0, at).join(" "), words.slice(at).join(" ")];
}

const CALLOUT_HEADING = /short version|short answer|bottom line|final word/i;

/* A short "Label: rest" lead-in is presented bold in gold; the words
   themselves are never changed. */
function leadIn(paragraph: string): [string, string] | null {
  const match = paragraph.match(/^([A-Z][^.:]{2,42}):\s+([\s\S]+)$/);
  if (!match || match[1].split(" ").length > 6) return null;
  return [match[1], match[2]];
}

/* A run of three or more short Label: value paragraphs reads better
   as a styled table than as a wall of text (for example the novel
   outline template). Intro and closing paragraphs stay as prose. */
function renderParagraphs(paragraphs: string[]) {
  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < paragraphs.length) {
    const run: [string, string][] = [];
    while (i + run.length < paragraphs.length) {
      const lead = leadIn(paragraphs[i + run.length]);
      if (!lead || lead[1].length > 220) break;
      run.push(lead);
    }
    if (run.length >= 3) {
      blocks.push(
        <div
          key={`table-${i}`}
          className="mt-6 overflow-x-auto rounded-2xl border border-gold-500/15"
        >
          <table className="w-full text-left text-[15px]">
            <tbody>
              {run.map(([label, value]) => (
                <tr
                  key={label}
                  className="border-t border-gold-500/10 first:border-t-0 odd:bg-ink-800/50"
                >
                  <th className="w-1/3 px-5 py-4 align-top font-semibold text-gold-200">
                    {label}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-cream/85">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i += run.length;
    } else {
      const paragraph = paragraphs[i];
      const lead = leadIn(paragraph);
      blocks.push(
        <p key={i} className="mt-5 text-[1.05rem] leading-8 text-cream/85">
          {lead ? (
            <>
              <strong className="font-semibold text-gold-200">
                {lead[0]}:
              </strong>{" "}
              {lead[1]}
            </>
          ) : (
            paragraph
          )}
        </p>
      );
      i += 1;
    }
  }
  return blocks;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = `${siteUrl}/blog/${post.slug}`;
  /* Questionnaire preselect from the first service this guide links
     to, so a ready author lands on the right questions. */
  const questionnaireByService: Record<string, string> = {
    "/ghostwriting": "ghostwriting",
    "/editing-proofreading": "book-editing",
    "/cover-design-typesetting": "cover-design",
    "/publishing-distribution": "book-publishing",
    "/amazon-kdp-publishing-services": "book-publishing",
    "/book-marketing-pr": "book-marketing",
    "/audiobook-production": "audiobook-production",
    "/booktok-author-marketing": "booktok-author-marketing",
    "/author-website-design": "author-website-design",
  };
  const questionnaireService = post.serviceLinks
    .map((link) => questionnaireByService[link.href])
    .find(Boolean);
  const questionnaireHref = questionnaireService
    ? `/questionnaire?service=${questionnaireService}`
    : "/questionnaire";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    image: blogVisual(post).src,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: "NexGen Book Publishers",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "NexGen Book Publishers",
      url: siteUrl,
      logo: `${siteUrl}/images/Nextgen.png`,
    },
  };

  /* Related by shared service links first, nearest neighbours win
     ties, so guides link across the whole blog. Nine cards feed the
     Keep reading slider. Previous and next guide links below the
     article guarantee no post is left orphaned. */
  const postIndex = posts.findIndex((p) => p.slug === post.slug);
  const previousPost = posts[postIndex - 1];
  const nextPost = posts[postIndex + 1];
  const related = posts
    .map((p, i) => ({
      post: p,
      score: p.serviceLinks.filter((l) =>
        post.serviceLinks.some((own) => own.href === l.href)
      ).length,
      distance: Math.min(
        Math.abs(i - postIndex),
        posts.length - Math.abs(i - postIndex)
      ),
    }))
    .filter((entry) => entry.post.slug !== post.slug)
    .sort((a, b) => b.score - a.score || a.distance - b.distance)
    .slice(0, 9)
    .map((entry) => entry.post);

  /* Services slider: the services this guide already links to come
     first, then every other labelled service. */
  const linkedHrefs = post.serviceLinks.map((l) => l.href);
  const orderedServices = [...services].sort((a, b) => {
    const ai = linkedHrefs.indexOf(a.href);
    const bi = linkedHrefs.indexOf(b.href);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  const [titleFirst, titleSecond] = splitTitle(post.title);
  const toc = post.sections
    .map((section, i) => ({ id: `section-${i + 1}`, text: section.heading.trim() }))
    .filter((item) => item.text);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <main>
        {/* Same background as the rest of the site: ink with the gold
            radial glow from the homepage hero, not a flat panel.
            Top padding clears the fixed navbar at every size, so the
            heading never sits behind it. */}
        <article className="relative overflow-hidden pb-16 pt-36 sm:pt-44 lg:pb-20 lg:pt-52">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-20%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-gold-radial blur-3xl" />
            <div className="absolute right-[-10%] top-[30%] h-[420px] w-[420px] rounded-full bg-gold-500/5 blur-3xl" />
          </div>
          <div className="container-site relative">
            <div className="mx-auto max-w-5xl">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1 text-sm font-medium text-muted"
              >
                <Link href="/home" className="transition-colors hover:text-gold-300">
                  Home
                </Link>
                <ChevronRight size={15} aria-hidden className="text-gold-500/60" />
                <Link href="/blog" className="transition-colors hover:text-gold-300">
                  Blog
                </Link>
                <ChevronRight size={15} aria-hidden className="text-gold-500/60" />
                <span className="text-gold-300">Guides</span>
              </nav>

              <span className="kicker mt-10">Author Guide</span>

              <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.08] text-cream sm:text-6xl">
                {titleFirst}
                {titleSecond && (
                  <>
                    {" "}
                    <span className="text-gold-shimmer italic">{titleSecond}</span>
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
                {post.description}
              </p>

              {/* Meta bar */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-gold-500/15 py-4 text-sm font-medium text-muted">
                <span className="inline-flex items-center gap-2">
                  <UserRound size={16} className="text-gold-400" />
                  NexGen Book Publishers
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="text-gold-400" />
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} className="text-gold-400" />
                  {readingMinutes(post)} min read
                </span>
                <Link
                  href="/services"
                  className="font-semibold text-gold-300 transition-colors hover:text-gold-200"
                >
                  Our services
                </Link>
                <Link
                  href={questionnaireHref}
                  className="font-semibold text-gold-300 transition-colors hover:text-gold-200"
                >
                  Start the author questionnaire
                </Link>
              </div>

              <figure className="mt-10">
                <span className="relative block aspect-[16/9] overflow-hidden rounded-3xl border border-gold-500/15 shadow-[0_30px_80px_-30px_rgba(212,175,55,0.35)]">
                  <Image
                    src={blogVisual(post).src}
                    alt={blogVisual(post).alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-900/45 via-transparent to-transparent" />
                </span>
              </figure>

              {/* Table of contents */}
              {toc.length > 2 && (
                <nav
                  aria-label="Table of contents"
                  className="mt-10 rounded-3xl border border-gold-500/20 bg-ink-800/60 p-7 sm:p-8"
                >
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                    <ListOrdered size={16} /> In this guide
                  </p>
                  <ol className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {toc.map((item, i) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-[15px] font-medium leading-relaxed text-cream/85 transition-colors hover:text-gold-300"
                        >
                          <span className="mr-2 font-semibold text-gold-400">
                            {i + 1}.
                          </span>
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Article body, same width as the header above */}
              <div className="mt-12 space-y-12">
                {post.sections.map((section, i) => {
                  const isCallout = CALLOUT_HEADING.test(section.heading);
                  const body = renderParagraphs(section.paragraphs);
                  return (
                    <div
                      key={i}
                      id={`section-${i + 1}`}
                      className={
                        isCallout
                          ? "scroll-mt-44 rounded-3xl border border-gold-500/25 bg-gradient-to-br from-gold-500/10 via-ink-800/70 to-ink-900 px-7 py-2 pb-7 sm:px-9"
                          : "scroll-mt-44"
                      }
                    >
                      {section.heading && (
                        <h2
                          className={`font-display text-2xl font-semibold leading-snug text-cream before:mb-4 before:block before:h-1 before:w-12 before:rounded-full before:bg-gold-linear sm:text-3xl ${
                            isCallout ? "mt-7" : "border-t border-gold-500/10 pt-10 first:pt-0"
                          }`}
                        >
                          {section.heading}
                        </h2>
                      )}
                      {body}
                    </div>
                  );
                })}
              </div>

              {(previousPost || nextPost) && (
                <nav
                  aria-label="More guides"
                  className="mt-14 flex flex-col gap-4 border-t border-gold-500/10 pt-8 sm:flex-row sm:justify-between"
                >
                  {previousPost ? (
                    <Link
                      href={`/blog/${previousPost.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-gold-300"
                    >
                      <ArrowLeft size={15} className="shrink-0 text-gold-400" />
                      Previous guide: {previousPost.title}
                    </Link>
                  ) : (
                    <span />
                  )}
                  {nextPost && (
                    <Link
                      href={`/blog/${nextPost.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-gold-300 sm:text-right"
                    >
                      Next guide: {nextPost.title}
                      <ArrowRight size={15} className="shrink-0 text-gold-400" />
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </div>
        </article>

        {/* Services, then pricing. Reviews slot intentionally empty:
            no verified author reviews exist to show, and none are
            invented here. */}
        <div className="border-t border-gold-500/10">
          <BlogServicesSlider services={orderedServices} />
        </div>
        <div className="border-t border-gold-500/10 bg-ink-800/40">
          <BlogPricingSlider plans={pricingPlans} />
        </div>

        {/* Keep reading, then the schedule / get a quote form: the
            same contact form as the homepage, dropdown carrying every
            labelled service. */}
        <div className="border-t border-gold-500/10">
          <KeepReadingSlider
            posts={related.map((rel) => ({
              slug: rel.slug,
              title: rel.title,
              description: rel.description,
              minutes: readingMinutes(rel),
              imageSrc: blogVisual(rel).src,
              imageAlt: blogVisual(rel).alt,
            }))}
          />
        </div>

        <div className="border-t border-gold-500/10 bg-ink-800/40">
          <Contact
            kicker="Get a Quote"
            title="Schedule a free"
            highlight="consultation."
            description="Tell us about your book and the service you need. We will reply within one business day with the next step and a clear quote."
          />
        </div>
      </main>
    </>
  );
}
