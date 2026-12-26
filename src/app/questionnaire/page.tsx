"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { collectSourceInfo } from "@/lib/source-tracking";

/* ─────────── Author questionnaire ───────────
   One guided form for every service. Answers are sent through the
   existing contact/lead pattern (POST /api/contact) as a clearly
   labelled message, so the lead lands in the same database, inbox
   and notification flow as the contact form. No separate backend.
   Preselect a service with /questionnaire?service=ghostwriting
   (aliases like kdp, booktok, audiobook also work). */

type Question = {
  id: string;
  label: string;
  type: "select" | "text" | "textarea";
  options?: string[];
  placeholder?: string;
  required?: boolean;
};

type ServiceOption = {
  slug: string;
  aliases: string[];
  title: string;
  blurb: string;
  questions: Question[];
};

const GENRES = [
  "Fiction",
  "Romance",
  "Mystery / Thriller",
  "Fantasy / Sci-Fi",
  "Memoir / Biography",
  "Business / Self-Help",
  "Children's Book",
  "Poetry",
  "Religious / Devotional",
  "Other",
];

const STAGES = [
  "Just an idea",
  "Outline or notes",
  "Partial draft",
  "Complete first draft",
  "Edited manuscript",
  "Already published",
];

const WORD_COUNTS = [
  "Under 20,000 words",
  "20,000–40,000 words",
  "40,000–60,000 words",
  "60,000–80,000 words",
  "80,000–100,000 words",
  "Over 100,000 words",
  "Not sure yet",
];

const TIMELINES = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Within 6–12 months",
  "No fixed date yet",
];

const GOALS = [
  "Publish my first book",
  "Build my author brand",
  "Grow sales of an existing book",
  "Support my business or speaking",
  "Leave a legacy for family",
  "Other",
];

const genreQ: Question = {
  id: "genre",
  label: "What genre is your book?",
  type: "select",
  options: GENRES,
  required: true,
};
const stageQ: Question = {
  id: "stage",
  label: "Where is your manuscript right now?",
  type: "select",
  options: STAGES,
  required: true,
};
const wordCountQ: Question = {
  id: "wordCount",
  label: "Approximate word count (or target length)",
  type: "select",
  options: WORD_COUNTS,
};
const referenceQ: Question = {
  id: "references",
  label: "Reference books or authors you like",
  type: "text",
  placeholder: "e.g. books in your genre whose style or cover you admire",
};
const goalQ: Question = {
  id: "goal",
  label: "What is your main goal?",
  type: "select",
  options: GOALS,
};
const timelineQ: Question = {
  id: "timeline",
  label: "Your ideal timeline",
  type: "select",
  options: TIMELINES,
};
const amazonQ: Question = {
  id: "amazonPage",
  label: "Existing Amazon / author page link (if any)",
  type: "text",
  placeholder: "Paste your Amazon book or author page URL, or leave blank",
};

const SERVICES: ServiceOption[] = [
  {
    slug: "ghostwriting",
    aliases: ["ghostwriter", "book-writing"],
    title: "Ghostwriting",
    blurb: "We write your book in your voice, from idea to finished manuscript.",
    questions: [
      genreQ,
      stageQ,
      wordCountQ,
      referenceQ,
      {
        id: "material",
        label: "What material do you already have for us?",
        type: "select",
        options: [
          "Just the idea in my head",
          "Notes or voice recordings",
          "An outline",
          "Partial chapters",
          "Interviews we can record together",
        ],
      },
      timelineQ,
    ],
  },
  {
    slug: "book-editing",
    aliases: ["editing", "editor"],
    title: "Book Editing",
    blurb: "Developmental, line and copy editing that makes your draft publish-ready.",
    questions: [
      genreQ,
      stageQ,
      wordCountQ,
      {
        id: "editingType",
        label: "What kind of editing do you think you need?",
        type: "select",
        options: [
          "Developmental editing (structure and story)",
          "Line editing (flow and voice)",
          "Copy editing (grammar and consistency)",
          "Not sure — please advise",
        ],
      },
      referenceQ,
      timelineQ,
    ],
  },
  {
    slug: "proofreading",
    aliases: ["proofread", "proofreader"],
    title: "Proofreading",
    blurb: "A final careful pass for typos and small errors before you publish.",
    questions: [
      genreQ,
      stageQ,
      wordCountQ,
      {
        id: "format",
        label: "What format is your manuscript in?",
        type: "select",
        options: ["Word document", "Google Docs", "PDF", "Typeset / print-ready file", "Other"],
      },
      goalQ,
      timelineQ,
    ],
  },
  {
    slug: "cover-design",
    aliases: ["cover", "book-cover", "design"],
    title: "Cover Design",
    blurb: "A custom cover that works on a shelf and at thumbnail size on Amazon.",
    questions: [
      genreQ,
      {
        id: "coverType",
        label: "What do you need designed?",
        type: "select",
        options: [
          "eBook cover only",
          "Paperback cover (front, spine, back)",
          "Hardcover cover",
          "Full set — eBook, paperback and hardcover",
          "Cover plus interior typesetting",
        ],
        required: true,
      },
      referenceQ,
      {
        id: "coverStyle",
        label: "Style direction you like",
        type: "select",
        options: [
          "Bold and minimal",
          "Illustrated",
          "Photographic",
          "Classic / literary",
          "Not sure — show me options",
        ],
      },
      stageQ,
      timelineQ,
    ],
  },
  {
    slug: "book-publishing",
    aliases: ["publishing", "kdp", "amazon-kdp", "publishing-distribution"],
    title: "Book Publishing / KDP",
    blurb: "Publishing setup, ISBN, Amazon KDP and distribution under your accounts.",
    questions: [
      genreQ,
      stageQ,
      wordCountQ,
      {
        id: "formats",
        label: "Which formats do you want to publish?",
        type: "select",
        options: [
          "eBook only",
          "Paperback only",
          "eBook and paperback",
          "eBook, paperback and hardcover",
          "Not sure — please advise",
        ],
      },
      amazonQ,
      timelineQ,
    ],
  },
  {
    slug: "audiobook-production",
    aliases: ["audiobook", "audio"],
    title: "Audiobook Production",
    blurb: "Professional narration and mastering, quoted to your book's length.",
    questions: [
      genreQ,
      wordCountQ,
      {
        id: "narrator",
        label: "Narrator preference",
        type: "select",
        options: [
          "Male narrator",
          "Female narrator",
          "Dual / multi-voice narration",
          "I want to narrate it myself",
          "No preference — please advise",
        ],
        required: true,
      },
      {
        id: "audioLength",
        label: "Approximate finished length, if you know it",
        type: "select",
        options: [
          "Under 3 hours",
          "3–6 hours",
          "6–10 hours",
          "Over 10 hours",
          "Not sure",
        ],
      },
      amazonQ,
      timelineQ,
    ],
  },
  {
    slug: "booktok-author-marketing",
    aliases: ["booktok", "tiktok"],
    title: "BookTok Author Marketing",
    blurb: "Honest TikTok content planning for your genre — no viral or sales guarantee.",
    questions: [
      genreQ,
      {
        id: "tiktokHandle",
        label: "Your TikTok handle (if you have one)",
        type: "text",
        placeholder: "@yourhandle — or write 'no account yet'",
      },
      {
        id: "cameraComfort",
        label: "How comfortable are you making content?",
        type: "select",
        options: [
          "Happy on camera talking about my book",
          "On camera, but I need scripts and guidance",
          "Prefer voiceover / text-on-screen videos",
          "Prefer not to appear — book-focused videos only",
        ],
        required: true,
      },
      {
        id: "bookStatus",
        label: "Is your book already published?",
        type: "select",
        options: ["Yes, it is live on Amazon", "Published elsewhere", "Launching soon", "Not published yet"],
      },
      amazonQ,
      goalQ,
    ],
  },
  {
    slug: "book-marketing",
    aliases: ["marketing", "pr", "book-marketing-pr"],
    title: "Book Marketing",
    blurb: "Launch and ongoing marketing planned around your book and readers.",
    questions: [
      genreQ,
      {
        id: "bookStatus",
        label: "Where is your book right now?",
        type: "select",
        options: ["Already published", "Launching in the next 3 months", "Still being written or edited"],
        required: true,
      },
      amazonQ,
      {
        id: "marketingDone",
        label: "What marketing have you tried so far?",
        type: "textarea",
        placeholder: "Social media, ads, reviews, email list — or 'nothing yet'",
      },
      goalQ,
      timelineQ,
    ],
  },
  {
    slug: "author-website-design",
    aliases: ["author-website", "website", "website-design"],
    title: "Author Website Design",
    blurb: "A book-focused website with buy buttons and an email list signup.",
    questions: [
      genreQ,
      {
        id: "booksCount",
        label: "How many books should the website feature?",
        type: "select",
        options: ["One book", "2–3 books", "A series (4+ books)", "No book yet — building ahead of launch"],
        required: true,
      },
      {
        id: "existingSite",
        label: "Do you have a website or domain already?",
        type: "text",
        placeholder: "Paste the URL, or write 'none yet'",
      },
      referenceQ,
      amazonQ,
      timelineQ,
    ],
  },
  {
    slug: "logo-branding",
    aliases: ["logo", "branding", "author-branding"],
    title: "Logo / Branding for Authors",
    blurb: "An author logo and simple brand kit for your books and profiles.",
    questions: [
      genreQ,
      {
        id: "brandNeeds",
        label: "What do you need?",
        type: "select",
        options: [
          "Author logo only",
          "Logo plus social media kit",
          "Full author brand (logo, colours, fonts)",
          "Series branding across my books",
        ],
        required: true,
      },
      referenceQ,
      {
        id: "brandStyle",
        label: "Style direction you like",
        type: "select",
        options: ["Elegant and classic", "Modern and minimal", "Bold and dramatic", "Warm and friendly", "Not sure"],
      },
      amazonQ,
      timelineQ,
    ],
  },
  {
    slug: "something-else",
    aliases: ["other", "general"],
    title: "Something Else",
    blurb: "Not sure which service fits? Tell us about your book and we will advise.",
    questions: [
      genreQ,
      stageQ,
      wordCountQ,
      {
        id: "helpNeeded",
        label: "What help are you looking for?",
        type: "textarea",
        placeholder: "Describe your book and where you feel stuck",
        required: true,
      },
      goalQ,
      timelineQ,
    ],
  },
];

const PACKAGE_OPTIONS = [
  "Manuscript Essentials — starting at $2,499",
  "Signature Publication — starting at $5,999",
  "Legacy Publication — starting at $12,499",
  "Add-on / single service — custom quote",
  "Not sure yet — please advise",
];

const HEAR_OPTIONS = [
  "Google search",
  "ChatGPT / AI assistant",
  "TikTok / BookTok",
  "Instagram",
  "Facebook",
  "A friend or fellow author referred me",
  "Other",
];

function findService(param: string | null): ServiceOption {
  if (param) {
    const needle = param.trim().toLowerCase();
    const match = SERVICES.find(
      (s) => s.slug === needle || s.aliases.includes(needle)
    );
    if (match) return match;
  }
  return SERVICES[0];
}

const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-gold-400";

function QuestionnaireForm() {
  const [serviceSlug, setServiceSlug] = useState(SERVICES[0].slug);
  // Preselect from ?service= after mount (keeps the page static).
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (param) setServiceSlug(findService(param).slug);
  }, []);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hearAbout, setHearAbout] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const service = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const name = (formData.get("name") as string) || "";
    const email = (formData.get("email") as string) || "";
    const phone = (formData.get("phone") as string) || "";
    const packageInterest = (formData.get("package") as string) || "";
    const referralName = (formData.get("referralName") as string) || "";
    const extra = (formData.get("extra") as string) || "";

    // Labelled answers, so whoever reads the lead sees every question
    // next to its answer in the dashboard, inbox and notification.
    const lines = [
      "Author questionnaire submission",
      `Service: ${service.title}`,
      "",
      ...service.questions.map(
        (q) => `${q.label} ${answers[q.id]?.trim() || "Not answered"}`
      ),
      "",
      `Budget / package interest: ${packageInterest || "Not selected"}`,
      `How did you hear about us: ${hearAbout || "Not answered"}`,
    ];
    if (referralName.trim()) lines.push(`Referred by: ${referralName.trim()}`);
    if (extra.trim()) lines.push("", `Anything else: ${extra.trim()}`);

    const data = {
      name,
      email,
      phone,
      service: `${service.title} (Questionnaire)`,
      message: lines.join("\n"),
      company_website: honeypot,
      ...collectSourceInfo(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Something went wrong");
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="card-surface relative overflow-hidden p-8 sm:p-10">
        <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-linear text-ink-900">
            <CheckCircle2 size={30} />
          </span>
          <h3 className="mt-6 font-display text-2xl font-semibold text-cream">
            Thank you — your questionnaire is in.
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            A publishing consultant will review your answers and reach out
            within one business day with honest next steps and a quote. Keep
            an eye on your inbox (and spam folder, just in case).
          </p>
          <Link href="/pricing" className="btn-outline mt-8 text-[13px]">
            View Packages While You Wait
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface relative overflow-hidden p-8 sm:p-10">
      <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-gold-500/10 blur-3xl" />
      <input
        type="text"
        name="company_website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />

      {/* Step 1 — service */}
      <div className="relative">
        <h2 className="font-display text-xl font-semibold text-cream">
          1. Which service are you interested in?
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => {
            const active = s.slug === serviceSlug;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => setServiceSlug(s.slug)}
                aria-pressed={active}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? "border-gold-400/70 bg-gold-500/10"
                    : "border-gold-500/15 bg-ink-800/20 hover:border-gold-500/35"
                }`}
              >
                <span className="block text-sm font-semibold text-cream">{s.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">{s.blurb}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2 — service questions */}
      <div className="relative mt-12">
        <h2 className="font-display text-xl font-semibold text-cream">
          2. About your book — {service.title}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {service.questions.map((q) => (
            <div key={`${service.slug}-${q.id}`} className={q.type === "textarea" ? "sm:col-span-2" : ""}>
              <label htmlFor={`q-${q.id}`} className={labelClass}>
                {q.label}
                {q.required ? " *" : ""}
              </label>
              {q.type === "select" ? (
                <select
                  id={`q-${q.id}`}
                  required={q.required}
                  value={answers[q.id] || ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  className="input-lux appearance-none"
                >
                  <option value="" disabled className="bg-ink-800">
                    Please select…
                  </option>
                  {q.options?.map((o) => (
                    <option key={o} value={o} className="bg-ink-800">
                      {o}
                    </option>
                  ))}
                </select>
              ) : q.type === "textarea" ? (
                <textarea
                  id={`q-${q.id}`}
                  required={q.required}
                  rows={4}
                  placeholder={q.placeholder}
                  value={answers[q.id] || ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  className="input-lux resize-none"
                />
              ) : (
                <input
                  id={`q-${q.id}`}
                  required={q.required}
                  placeholder={q.placeholder}
                  value={answers[q.id] || ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  className="input-lux"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 3 — package, referral, contact */}
      <div className="relative mt-12">
        <h2 className="font-display text-xl font-semibold text-cream">
          3. Package interest and your details
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Packages start at $2,499, $5,999 and $12,499. Single services and
          add-ons like audiobook production and BookTok marketing are quoted
          to your book — no pressure, and no sales or bestseller guarantee,
          just an honest quote.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="package" className={labelClass}>
              Budget / Package Interest
            </label>
            <select name="package" id="package" className="input-lux appearance-none" defaultValue="">
              <option value="" disabled className="bg-ink-800">
                Please select…
              </option>
              {PACKAGE_OPTIONS.map((o) => (
                <option key={o} value={o} className="bg-ink-800">
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hearAbout" className={labelClass}>
              How Did You Hear About Us?
            </label>
            <select
              id="hearAbout"
              value={hearAbout}
              onChange={(e) => setHearAbout(e.target.value)}
              className="input-lux appearance-none"
            >
              <option value="" disabled className="bg-ink-800">
                Please select…
              </option>
              {HEAR_OPTIONS.map((o) => (
                <option key={o} value={o} className="bg-ink-800">
                  {o}
                </option>
              ))}
            </select>
          </div>
          {hearAbout === "A friend or fellow author referred me" && (
            <div className="sm:col-span-2">
              <label htmlFor="referralName" className={labelClass}>
                Who Referred You?
              </label>
              <input
                name="referralName"
                id="referralName"
                placeholder="Their name, so we can thank them"
                className="input-lux"
              />
            </div>
          )}
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name *
            </label>
            <input name="name" id="name" required placeholder="Jane Austen" className="input-lux" />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email *
            </label>
            <input name="email" id="email" type="email" required placeholder="jane@example.com" className="input-lux" />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input name="phone" id="phone" type="tel" placeholder="+1 (555) 000-0000" className="input-lux" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="extra" className={labelClass}>
              Anything Else We Should Know?
            </label>
            <textarea
              name="extra"
              id="extra"
              rows={3}
              placeholder="Deadlines, questions, or anything about your book that did not fit above"
              className="input-lux resize-none"
            />
          </div>
        </div>

        {error && <p className="mt-5 text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={sending}
          className="btn-gold mt-8 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send My Questionnaire
              <Send size={15} />
            </>
          )}
        </button>
        <p className="mt-4 text-[11px] text-muted">
          Protected by our mutual NDA. We never share your ideas or
          information, and you keep 100% of your rights and royalties.
        </p>
      </div>
    </form>
  );
}

export default function QuestionnairePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ink-900">
        <section className="relative overflow-hidden pb-14 pt-36 lg:pt-44">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gold-500/5 blur-[120px]" />
          </div>
          <div className="container-site relative">
            <PageHeader
              kicker="Author Questionnaire"
              title="Tell us about"
              highlight="your book."
              description="Pick a service and answer a few short questions. It takes about two minutes, and it helps us give you an honest quote and a clear plan instead of a generic reply."
              align="center"
            />
          </div>
        </section>

        <section className="pb-24">
          <div className="container-site max-w-4xl">
            <Reveal>
              <QuestionnaireForm />
            </Reveal>
            <p className="mt-8 text-center text-sm text-muted">
              Prefer to talk first?{" "}
              <Link href="/contact" className="text-gold-300 underline">
                Book a free consultation
              </Link>{" "}
              or see our{" "}
              <Link href="/pricing" className="text-gold-300 underline">
                publishing packages
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
