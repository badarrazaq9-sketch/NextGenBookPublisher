import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Related internal links block, shared by service, pricing, process,
   FAQ, portfolio, contact and blog index pages so every page points
   readers (and crawlers) to the next relevant step instead of ending
   at a single contact button. Styles reuse the blog "How NexGen can
   help" box; no new design. */
export type RelatedLink = { label: string; href: string };

export default function RelatedLinks({
  title = "Keep exploring",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <section className="pb-24">
      <div className="container-site max-w-4xl">
        <div className="rounded-2xl border border-gold-500/15 bg-ink-800/50 p-7 md:p-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            {title}
          </h2>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-gold-300"
                >
                  <ArrowRight size={14} className="shrink-0 text-gold-400" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
