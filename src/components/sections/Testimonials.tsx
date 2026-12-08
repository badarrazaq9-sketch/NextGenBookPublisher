import { ArrowRight, PenLine } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/* The old testimonials on this site were invented, including names that
   were also the supposed authors of invented books, so they were removed
   in Dec 2026. This section is an honest call to action instead. Add
   real author testimonials here only when they are genuine and the
   author has agreed to be named. */
export default function Testimonials() {
  return (
    <section id="authors" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          kicker="For Authors"
          title="Your book could be"
          highlight="the next one."
          description="Every published book starts the same way: an author decides to finish it. If that is where you are, talk to us about the next step."
        />

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 px-8 py-14 text-center sm:px-16">
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[100px]" />
            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300">
                <PenLine size={22} />
              </span>
              <h3 className="mx-auto mt-6 max-w-xl font-display text-2xl font-semibold text-cream sm:text-3xl">
                Are you a NexGen author with a story to share?
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
                We would love to hear how publishing with us went, in your own
                words. And if you have not published with us yet, book a free
                consultation and tell us about your book.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a href="/contact" className="btn-gold">
                  Book a Free Consultation
                  <ArrowRight size={16} />
                </a>
                <a href="/blog/how-to-publish-a-book" className="btn-outline">
                  Read the Publishing Guide
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
