import type { BlogPost } from "@/lib/blog";

/* Hero photos for blog guides. All photos are real free-license Pexels
   photos downloaded into public/blog-images (no hotlinking, no AI
   images). Credits: public/blog-images/CREDITS.md.
   New guides: add one entry here, or the publishing fallback is used. */
export type BlogVisual = { src: string; alt: string; credit: string };

const v = (file: string, alt: string, id: number): BlogVisual => ({
  src: `/blog-images/${file}.jpg`,
  alt,
  credit: `https://www.pexels.com/photo/${id}/`,
});

const visuals: Record<string, BlogVisual> = {
  "how-to-publish-a-book": v("publishing", "Tall library shelves filled with classic books", 18298091),
  "how-much-does-a-ghostwriter-cost": v("ghostwriting", "Writer drafting pages by hand at a wooden desk", 6830879),
  "self-publishing-vs-traditional-publishing": v("distribution", "Grand old library shelves reaching to the ceiling", 3860451),
  "how-to-publish-a-book-on-amazon-kdp": v("kdp", "Author working on a laptop beside a notebook and coffee", 7034449),
  "how-to-market-a-self-published-book": v("marketing", "Social media marketing guide and light box on a desk", 15595051),
  "how-much-does-book-cover-design-cost": v("cover", "Classic book spines beside a lit candle", 9272182),
  "how-to-format-a-book-for-amazon-kdp": v("formatting", "Manuscript pages and a pen on a wooden desk", 8036323),
  "how-much-does-it-cost-to-self-publish-a-book": v("cost", "Author planning publishing costs in a notebook by a laptop", 7674917),
  "how-to-find-a-ghostwriter": v("query", "Writing a letter by hand with a cup of coffee", 6830863),
  "how-to-publish-a-childrens-book": v("children", "Parent and child reading a picture book together", 6743202),
  "how-to-self-publish-a-book-on-amazon": v("shelf", "Row of published books standing on a shelf", 18446787),
  "how-much-does-book-editing-cost": v("editing", "Editing a handwritten manuscript beside a typewriter", 6980542),
  "how-to-publish-an-audiobook": v("audiobook", "Narrator recording an audiobook with a studio microphone", 4476162),
  "how-to-write-a-book-blurb": v("choosing", "Hand choosing a book from a library shelf", 11955044),
  "how-to-publish-a-book-on-ingramspark": v("distribution", "Grand old library shelves reaching to the ceiling", 3860451),
  "how-to-write-a-query-letter-to-a-literary-agent": v("query", "Writing a letter by hand with a cup of coffee", 6830863),
  "how-to-get-book-reviews-as-a-new-author": v("reviews", "Reader holding an open book beside a bookshelf", 11954964),
  "book-launch-checklist-for-authors": v("launch", "Warm bookstore shelves under string lights", 13603106),
  "how-to-choose-a-book-title": v("choosing", "Hand choosing a book from a library shelf", 11955044),
  "booktok-marketing-for-authors": v("booktok", "Creator holding a for-you sign for social video", 7481281),
  "how-to-get-an-isbn-for-your-book": v("shelf", "Row of published books standing on a shelf", 18446787),
  "how-to-price-your-ebook-on-amazon-kdp": v("cost", "Author planning publishing costs in a notebook by a laptop", 7674917),
};

/* Topic fallback so newer guides still get a fitting photo instead
   of one generic image. First matching topic wins. */
const topicFallbacks: [RegExp, string][] = [
  [/childrens|coloring/, "how-to-publish-a-childrens-book"],
  [/audiobook/, "how-to-publish-an-audiobook"],
  [/booktok|tiktok/, "booktok-marketing-for-authors"],
  [/cover/, "how-much-does-book-cover-design-cost"],
  [/editing|proofread/, "how-much-does-book-editing-cost"],
  [/ghostwriter|memoir|outline|poetry|romance|novel|blurb|title/, "how-much-does-a-ghostwriter-cost"],
  [/marketing|sell-books|launch|reviews|film/, "how-to-market-a-self-published-book"],
  [/cost|price|royalt|isbn|copyright|print/, "how-much-does-it-cost-to-self-publish-a-book"],
  [/kdp|amazon|format|ebook/, "how-to-publish-a-book-on-amazon-kdp"],
  [/ingram|bookstore|distribution|traditional/, "self-publishing-vs-traditional-publishing"],
  [/query|agent/, "how-to-write-a-query-letter-to-a-literary-agent"],
];

export function blogVisual(post: BlogPost): BlogVisual {
  if (visuals[post.slug]) return visuals[post.slug];
  const match = topicFallbacks.find(([pattern]) => pattern.test(post.slug));
  return visuals[match ? match[1] : "how-to-publish-a-book"];
}

export function readingMinutes(post: BlogPost): number {
  const words = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/* Key takeaways come from the guide's own section headings, so the
   box always matches the article below it. */
export function keyTakeaways(post: BlogPost): string[] {
  return post.sections
    .map((s) => s.heading.trim())
    .filter(Boolean)
    .slice(0, 4);
}
