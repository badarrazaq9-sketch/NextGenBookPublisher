import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/lib/blog";
import { ogImage, siteUrl } from "@/lib/seo";
import Contact from "@/components/sections/Contact";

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
      images: [{ url: ogImage, width: 1251, height: 835, alt: post.title }],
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
      images: [ogImage],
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
    image: ogImage,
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
     ties, so guides link across the whole blog instead of every post
     pointing at the same first three. Previous and next guide links
     below guarantee no post is left orphaned. */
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
    .slice(0, 3)
    .map((entry) => entry.post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Navbar />
      <main>
        <article className="relative overflow-hidden bg-ink-900 pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-500/3 blur-[120px]" />
          </div>
          <div className="container-site relative mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
            >
              <ArrowLeft size={15} /> All guides
            </Link>

            <p className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-400">
              <CalendarDays size={14} />
              {formatDate(post.date)} · NexGen Book Publishers
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-cream sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted">
              {post.description}
            </p>

            <div className="mt-12 space-y-10 border-t border-gold-500/10 pt-10">
              {post.sections.map((section, i) => (
                <div key={i}>
                  {section.heading && (
                    <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((paragraph, j) => (
                    <p
                      key={j}
                      className="mt-4 text-base leading-relaxed text-cream/85"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Related services */}
            <div className="mt-14 rounded-2xl border border-gold-500/15 bg-ink-800/50 p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                How NexGen can help
              </h2>
              <ul className="mt-4 space-y-2.5">
                {post.serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-gold-300"
                    >
                      <ArrowRight size={14} className="text-gold-400" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {!post.serviceLinks.some((l) => l.href === "/pricing") && (
                <p className="mt-4 text-sm text-muted">
                  Comparing costs? See our{" "}
                  <Link
                    href="/pricing"
                    className="font-semibold text-gold-300 underline-offset-4 hover:underline"
                  >
                    book publishing packages and prices from $2,499
                  </Link>
                  .
                </p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/contact" className="btn-gold text-[13px]">
                  Book a Free Consultation
                </a>
                <Link
                  href={questionnaireHref}
                  className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 px-6 py-3 text-[13px] font-semibold text-gold-300 transition-colors hover:border-gold-400 hover:text-gold-200"
                >
                  Start the author questionnaire
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Keep reading */}
        <section className="border-t border-gold-500/10 bg-ink-950 py-20">
          <div className="container-site">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                Keep reading
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group card-surface flex h-full flex-col p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/30"
                >
                  <h3 className="font-display text-lg font-semibold leading-snug text-cream transition-colors group-hover:text-gold-200">
                    {rel.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {rel.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-300">
                    Read the guide
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {(previousPost || nextPost) && (
          <nav
            aria-label="More guides"
            className="border-t border-gold-500/10 bg-ink-950 pb-20"
          >
            <div className="container-site flex flex-col gap-4 sm:flex-row sm:justify-between">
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
            </div>
          </nav>
        )}

        <Contact />
      </main>
      <Footer />
    </>
  );
}
