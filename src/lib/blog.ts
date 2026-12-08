/* Blog posts for NextGen Book Publishers.
   Each post targets one keyword from the Dec 2026 keyword research.
   New posts follow the same shape: slug, title, keyword, description,
   date, sections, and links to the service pages the post relates to.
   Content rules: no double hyphens, no double underscores, no double
   colons, no >>, no angle brackets, no decorative double quotes. No
   invented prices, clients or results. Prices quoted here are public
   market ranges (KDP royalties, Bowker ISBN prices, Reedsy and EFA
   ghostwriter ranges) as written in the drafts. */

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  keyword: string;
  description: string;
  date: string;
  sections: BlogSection[];
  serviceLinks: { label: string; href: string }[];
};

export const posts: BlogPost[] = [
  {
    slug: "how-to-publish-a-book",
    title: "How to Publish a Book in the USA: A First-Time Author Guide",
    keyword: "how to publish a book",
    description:
      "A plain guide to publishing your first book in the USA, from finished manuscript to a book readers can buy.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished your manuscript. Or you are close. Now comes the part nobody warns you about: turning that manuscript into a published book. This guide walks through the whole process in plain order, so you can see what happens next and what it costs.",
        ],
      },
      {
        heading: "Step one: finish the book, then polish it",
        paragraphs: [
          "A first draft is not a publishable book. Every author, even a bestselling one, rewrites. Read the whole manuscript out loud once. You will catch clumsy sentences your eyes skip on screen. Then ask two or three honest readers to read it. Not friends who will say it is wonderful. Readers who will tell you where they got bored.",
          "After that, the book needs professional editing. There are three layers, and they happen in this order. Developmental editing looks at the big picture: structure, plot, pacing, characters, argument. Copy editing fixes sentences, grammar and consistency. Proofreading is the final pass for typos. Skipping the first layer is the most common mistake first-time authors make. A proofread cannot fix a broken structure.",
        ],
      },
      {
        heading: "Step two: choose how to publish",
        paragraphs: [
          "In the USA, you have three routes. Traditional publishing means a publisher buys your book, pays you an advance, and handles production and distribution. You keep a smaller royalty, usually 8 to 15 percent of the cover price, but you pay nothing upfront. The catch is access. Most big publishers only read manuscripts sent by a literary agent, and agents are hard to land.",
          "Self-publishing means you are the publisher. You control everything, from the cover to the price, and you keep most of the money. Amazon KDP pays 70 percent royalties on ebooks priced between 2.99 and 9.99 dollars. You pay for editing, cover design and formatting yourself, or you hire a team to handle it.",
          "Hybrid publishing sits in the middle. You pay a publisher for production and distribution help, and you keep a larger royalty than in traditional publishing. Be careful here. Some hybrid publishers charge a lot and deliver little. Ask exactly what is included, what you keep, and what happens to your rights.",
        ],
      },
      {
        heading: "Step three: get the cover and formatting right",
        paragraphs: [
          "Your cover is your best marketing tool. On Amazon, readers see it at the size of a postage stamp, so it has to work small. The title and your name must be readable at thumbnail size. Genre matters too. A romance cover looks nothing like a thriller cover. Readers judge in under a second, so hire a designer who knows book covers, not just graphic design in general.",
          "Formatting means preparing the inside of the book. Print books need the right trim size, usually 5 by 8 or 6 by 9 inches, with page numbers, headers and margins set. Ebooks need a clean, reflowable layout with a working table of contents and chapter breaks. Bad formatting is the fastest way to look amateur, even if the writing is good.",
        ],
      },
      {
        heading: "Step four: sort out the ISBN and copyright",
        paragraphs: [
          "An ISBN is the number that identifies your book in stores and libraries. In the USA, Bowker sells them. One ISBN costs 125 dollars. A pack of ten costs 295 dollars, which is better value if you plan more than one book. You need a separate ISBN for each format, so the paperback and the ebook each get their own. If you publish only on Amazon KDP and use their free ISBN, Amazon is listed as the publisher of record. That is fine for many authors, but it means you cannot use that ISBN anywhere else.",
          "Your copyright is automatic the moment you write the words. Registering it with the US Copyright Office, which costs 45 to 65 dollars, gives you stronger legal protection if someone copies your work.",
        ],
      },
      {
        heading: "Step five: pick your platforms",
        paragraphs: [
          "Amazon KDP is where most self-published authors start. It puts your book on Amazon in print and ebook, with no upfront cost, and you can publish in a day. IngramSpark gets your book into bookstores and libraries, which Amazon does not do well. Apple Books and Barnes and Noble Press add more readers. You do not need every platform on day one. Start with Amazon, then expand once the book is live and selling.",
        ],
      },
      {
        heading: "Step six: set the price and launch",
        paragraphs: [
          "Price your ebook between 2.99 and 9.99 dollars to earn the 70 percent royalty on KDP. Paperbacks usually land between 9.99 and 19.99 dollars depending on length. Check what similar books in your genre charge and sit in the same range.",
          "A launch is not just pressing publish. Ask your early readers for honest reviews in the first week. Reviews help Amazon show your book to more people. Tell your email list, your social media followers and anyone who has been waiting for the book. A quiet launch is the most common reason a good book sells nothing.",
        ],
      },
      {
        heading: "What it costs, honestly",
        paragraphs: [
          "Uploading to KDP is free. The real costs are the services around it. Editing runs 500 to 3,000 dollars depending on depth. A professional cover costs 100 to 800 dollars. Formatting runs 100 to 700 dollars. Marketing is open ended, from 100 dollars to a few thousand. A full-service package that covers all of it typically starts around 2,499 dollars for the basics and goes up from there. Get a quote in writing before you commit to anything.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Finish the book, edit it properly, choose your publishing route, get a cover that works at thumbnail size, sort out your ISBN, publish on Amazon first, then expand. Publishing a book is a process, not a single step. Take it in order and you will get there.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Self-publishing services", href: "/services" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book editing services", href: "/editing-proofreading" },
    ],
  },
  {
    slug: "how-much-does-a-ghostwriter-cost",
    title: "How Much Does a Ghostwriter Cost in 2026",
    keyword: "how much does a ghostwriter cost",
    description:
      "What hiring a book ghostwriter really costs in 2026, from budget writers to top agencies, and what changes the price.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You have a book in you and no time to write it. Or you have the story and not the craft. That is what a ghostwriter is for. But before you hire one, you need to know what it costs, because the range is huge, from a few thousand dollars to more than a hundred thousand.",
        ],
      },
      {
        heading: "The short answer",
        paragraphs: [
          "A full-length nonfiction book ghostwritten by a professional typically costs 15,000 to 50,000 dollars. A memoir in the same range. A business book runs 30,000 to 60,000 dollars at a good agency, and elite writers charge far more. Short ebooks and lead magnets cost much less, usually 3,000 to 10,000 dollars. These are the 2026 market ranges reported by Reedsy, the Editorial Freelancers Association and Gotham Ghostwriters, and they are the best public benchmarks available.",
        ],
      },
      {
        heading: "How ghostwriters charge",
        paragraphs: [
          "Most full books are priced as a flat project fee. You agree on a price for the whole book before the writing starts, and you usually pay in parts: a deposit to start, a payment at the outline, and the rest on delivery. Typical deposits run 25 to 33 percent.",
          "Some writers charge per word. Entry-level writers charge 5 to 15 cents a word. Mid-range writers with published credits charge 20 to 50 cents a word. Experienced specialists charge 50 cents to a dollar a word. Top agency writers charge a dollar a word or more. A 60,000-word business book at mid-range rates runs roughly 12,000 to 30,000 dollars.",
          "A few charge by the hour, usually 50 to 200 dollars an hour, but hourly pricing is rare for full books. It suits short work like articles and speeches better.",
        ],
      },
      {
        heading: "What changes the price",
        paragraphs: [
          "Length matters most. A 30,000-word short book costs far less than an 80,000-word memoir. Research is the second factor. A business book that needs ten interviews and a reading list costs more than a personal story you can tell in a few calls. The writer's experience is third. A writer with bestsellers behind them charges more than a talented newcomer, and for good reason: they know how to shape a book that sells.",
          "Revisions are part of the price too. A good contract includes two or three rounds of revisions. Check how many are included before you sign, because extra rounds cost extra.",
        ],
      },
      {
        heading: "What you get for the money",
        paragraphs: [
          "A professional ghostwriter does more than type. They interview you, sometimes for hours, to capture your voice. They structure the book, write the draft, revise it with your feedback, and deliver a manuscript ready for editing. The best ones make it sound like you on your best day, not like them.",
          "You keep the rights. The ghostwriter signs a non-disclosure agreement and a work-for-hire contract. Your name goes on the cover. Their name stays off it, unless you agree otherwise.",
        ],
      },
      {
        heading: "How to hire one without getting burned",
        paragraphs: [
          "First, ask for samples. A real ghostwriter has books you can read, even if their name is not on them. Ask for references from authors they have worked with. Second, agree on the process in writing: how many interviews, how many drafts, how many revisions, what happens if the book goes in a different direction. Third, pay in stages tied to delivery, not everything upfront. Fourth, check that the writer understands your subject. A great novelist is not automatically a great business ghostwriter.",
        ],
      },
      {
        heading: "What to avoid",
        paragraphs: [
          "Avoid anyone who promises a full book for a few hundred dollars. That price cannot buy the hours a real book takes. Avoid writers who will not show samples or references. And avoid vague contracts. If the price, the deliverables and the revision count are not in writing, walk away.",
        ],
      },
      {
        heading: "What a ghostwriter costs at NextGen",
        paragraphs: [
          "Ghostwriting is priced by the book, after a short call to scope your project. Short ebooks and lead magnets start lower, full memoirs and business books are quoted on length and research. You get a written quote before anything starts, and you keep every right and every royalty. If you want a number for your book, get in touch and tell us what the book is about.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Ghostwriting services", href: "/ghostwriting" },
      { label: "Book editing services", href: "/editing-proofreading" },
      { label: "How much does it cost to publish a book", href: "/pricing" },
    ],
  },
  {
    slug: "self-publishing-vs-traditional-publishing",
    title: "Self-Publishing vs Traditional Publishing: Which Is Right for Your Book",
    keyword: "self-publishing vs traditional publishing",
    description:
      "A fair comparison of self-publishing and traditional publishing, with costs, royalties, control and speed, so you can choose.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Every author reaches the same fork in the road: try to get a traditional publisher, or publish the book yourself. Both routes work. They just work for different authors and different books. Here is the honest comparison.",
        ],
      },
      {
        heading: "What traditional publishing gives you",
        paragraphs: [
          "A traditional publisher pays you an advance, usually 5,000 to 50,000 dollars for a first book, and handles editing, cover design, printing and distribution. Your book can land in physical bookstores, which is still hard to do on your own. You get a team, an editor who knows the market, and a brand name behind you. For many authors, the validation matters too. Being picked by a publisher feels like proof the book is good.",
          "The price is control and money. You earn 8 to 15 percent royalties on the cover price, and you do not see a royalty cheque until the advance is earned back. The publisher chooses the cover, the title and the release date. You do not. And getting in is slow. Most big publishers only read manuscripts through a literary agent, and landing an agent can take a year of querying. From signed deal to book on the shelf is often another year or more.",
        ],
      },
      {
        heading: "What self-publishing gives you",
        paragraphs: [
          "You are in charge. You choose the cover, the price, the release date and the platforms. You keep most of the money: 70 percent on ebooks priced between 2.99 and 9.99 dollars on Amazon KDP, and a larger share of paperback sales than a traditional royalty. You can publish in weeks, not years. And you keep your rights. If the book takes off, nobody else owns it.",
          "The price is that you pay for everything upfront. Editing, cover design, formatting and marketing come out of your pocket, or you hire a team to handle them. A basic full-service package starts around 2,499 dollars. You also do your own marketing. Nobody will push your book into bookstores for you unless you work for it.",
        ],
      },
      {
        heading: "The money, side by side",
        paragraphs: [
          "Take a 15 dollar paperback. In traditional publishing, you might earn about 1.50 dollars per copy after the advance is earned back. Self-published through Amazon KDP, you might earn 4 to 5 dollars per copy, depending on print costs. On a 4.99 dollar ebook, a traditional royalty is around 1.25 dollars. Self-published, it is about 3.50 dollars. The traditional author needs far more copies to earn the same money, but the traditional author also paid nothing upfront.",
        ],
      },
      {
        heading: "Speed, side by side",
        paragraphs: [
          "Self-publishing can take a book from finished manuscript to live on Amazon in a few weeks. Traditional publishing takes 18 months to two years from deal to shelf, and that is after you find an agent. If your book is timely, say a book about a trend happening now, self-publishing is usually the only route fast enough.",
        ],
      },
      {
        heading: "Control, side by side",
        paragraphs: [
          "Traditional publishing gives the publisher final say on the cover, the title, the price and the marketing plan. Self-publishing gives you all of it. That is a blessing and a burden. If you love making decisions, self-publishing suits you. If you want someone else to handle the details, it will frustrate you.",
        ],
      },
      {
        heading: "Which authors should go traditional",
        paragraphs: [
          "Go traditional if your book needs bookstore distribution to succeed, if you want the validation of a big publisher, and if you are willing to wait two years and give up control. Literary fiction, big nonfiction and celebrity memoirs still do best this way.",
        ],
      },
      {
        heading: "Which authors should self-publish",
        paragraphs: [
          "Self-publish if you want the book out fast, if you have an audience already, if your book serves a niche that big publishers ignore, or if you want to keep your rights and most of the money. Business books, self-help, memoirs and genre fiction all do well self-published.",
        ],
      },
      {
        heading: "What about hybrid",
        paragraphs: [
          "Hybrid publishers charge you for production and distribution and pay you a higher royalty than traditional. It can work, but be careful. Ask exactly what is included, what you keep, and what happens if the book does not sell. A good hybrid publisher is transparent about every fee. A bad one is a vanity press with better branding.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Traditional publishing is slower, pays less per copy, and gives you a team and bookstore reach. Self-publishing is faster, pays more per copy, and puts all the work and cost on you. There is no wrong answer, only the answer that fits your book, your timeline and your tolerance for control. If you are still unsure, talk to someone who has done both. That conversation is usually free, and it saves authors from choosing the wrong road.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Self-publishing services", href: "/services" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "How to publish a book on Amazon KDP", href: "/blog/how-to-publish-a-book-on-amazon-kdp" },
    ],
  },
  {
    slug: "how-to-publish-a-book-on-amazon-kdp",
    title: "How to Publish a Book on Amazon KDP: The 5 Steps That Matter",
    keyword: "how to publish a book on Amazon KDP",
    description:
      "Publish your book on Amazon KDP in five steps, from formatting and cover to keywords, categories and launch day.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Amazon KDP, Kindle Direct Publishing, is where most self-published authors start. It costs nothing to upload, it puts your book on the biggest bookstore on earth, and you can go from finished manuscript to live listing in a day. Here are the five steps that actually matter.",
        ],
      },
      {
        heading: "Step one: format the manuscript properly",
        paragraphs: [
          "Word documents break on Kindle. The cleanest way to format is Kindle Create, Amazon's free tool, which turns a Word file into a proper ebook and paperback layout. Vellum on Mac and Atticus on any computer do the same job with more control. Whatever you use, the rules are the same: use real chapter headings, not bold text pretending to be a heading. Keep the font simple. Add a working table of contents. For paperback, pick a trim size, 6 by 9 inches is the common choice, and set your margins so the text does not disappear into the spine.",
        ],
      },
      {
        heading: "Step two: edit in three layers",
        paragraphs: [
          "Edit before you upload, not after. Developmental editing fixes the structure. Copy editing fixes the sentences. Proofreading catches the typos. Do them in that order. A book that reads clean sells better and gets better reviews, and reviews decide whether Amazon shows your book to more readers. If your budget only stretches to one layer, pick copy editing. It catches the most visible problems.",
        ],
      },
      {
        heading: "Step three: pick your keywords and categories",
        paragraphs: [
          "This is the step most authors skip, and it is the step that decides whether anyone finds your book. Amazon gives you two tools. The first is seven backend keywords, the search terms Amazon matches your book against. Do not waste them on single words like book or novel. Use phrases readers actually type, like small town romance slow burn, or memoir of growing up in Texas. Think in phrases, not words.",
          "The second is two BISAC categories, the shelves your book sits on. Broad categories look impressive but bury you against thousands of books. A narrower category, even a slightly odd one, gets you visible with far less competition. Ranking number three in a small, accurate category beats sitting at number forty thousand in a huge one.",
        ],
      },
      {
        heading: "Step four: design a cover that survives the thumbnail test",
        paragraphs: [
          "On Amazon, your cover appears about an inch tall. If the title is not readable at that size, the cover fails. Test it yourself: shrink the cover to a thumbnail and see if you can read it. Genre alignment matters too. A thriller cover should look like a thriller cover. Readers decide in under a second whether to click, and the cover makes that decision. Hire a designer who knows book covers, and ask to see their work at thumbnail size before you approve it.",
        ],
      },
      {
        heading: "Step five: plan your launch day",
        paragraphs: [
          "Publishing is not the finish line. It is the starting gun. Before launch, gather a small group of readers who will leave honest reviews in the first week. Reviews help Amazon's system show your book to more people. On launch day, tell everyone: your email list, your social media, your friends, anyone who has been waiting. Price your ebook between 2.99 and 9.99 dollars to earn the 70 percent royalty. A paperback usually lands between 9.99 and 19.99 dollars.",
          "After launch, watch your KDP dashboard. It shows sales, pages read and royalties in near real time. If the book is not selling, the first things to check are the cover, the description and the categories, in that order. Small changes there often fix a slow start.",
        ],
      },
      {
        heading: "What KDP costs and what you earn",
        paragraphs: [
          "Uploading to KDP is free. Amazon takes its cut from each sale, and you keep the rest. On a 4.99 dollar ebook you keep about 3.50 dollars. On a 14.99 dollar paperback you keep roughly 4 to 5 dollars after print costs. There are no inventory costs, because Amazon prints on demand. You never hold stock.",
        ],
      },
      {
        heading: "What KDP does not do",
        paragraphs: [
          "KDP does not edit your book, design your cover, or market it for you. It does not get your book into physical bookstores. For that, you need IngramSpark as well. And KDP does not fix a book that is not ready. The platform is only as good as the manuscript you upload.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Format properly, edit in three layers, choose phrase keywords and narrow categories, design a cover that works at thumbnail size, and launch with reviews ready. Do those five things and your book has a real chance. Skip them and the book will sit invisible, however good the writing is.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book cover design services", href: "/cover-design-typesetting" },
      { label: "Book editing services", href: "/editing-proofreading" },
    ],
  },
];
