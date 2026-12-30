/* Blog posts for NextGen Book Publishers.
   Each post targets one keyword from the Dec 2026 keyword research.
   New posts follow the same shape: slug, title, keyword, description,
   date, sections, and links to the service pages the post relates to.
   Content rules: no double hyphens, no double underscores, no double
   colons, no >>, no angle brackets, no decorative double quotes. No
   invented prices, clients or results. Prices quoted here are public
   market ranges (KDP royalties, Bowker ISBN prices, Reedsy and EFA
   ghostwriter ranges, EFA 2026 editing rates) as written in the drafts. */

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
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
      { label: "Self-publishing vs traditional publishing", href: "/blog/self-publishing-vs-traditional-publishing" },
      { label: "How to publish a cookbook", href: "/blog/how-to-publish-a-cookbook" },
      { label: "How to publish a poetry book", href: "/blog/how-to-publish-a-poetry-book" },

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
      { label: "Book publishing packages and prices", href: "/pricing" },
      { label: "How to write a query letter to a literary agent", href: "/blog/how-to-write-a-query-letter-to-a-literary-agent" },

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
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
      { label: "How to publish a book on IngramSpark", href: "/blog/how-to-publish-a-book-on-ingramspark" },
      { label: "Amazon KDP vs IngramSpark", href: "/blog/amazon-kdp-vs-ingramspark-2026" },

    ],
  },
  {
    slug: "how-to-market-a-self-published-book",
    title: "How to Market a Self-Published Book: A Practical Plan That Works",
    keyword: "how to market a self-published book",
    description:
      "A practical plan for marketing a self-published book, from pre-launch and your Amazon page to reviews, email and BookTok.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Publishing your book is only half the job. The other half is getting readers to find it, and that is where most self-published books quietly fail. It is not because the book is bad. It is because nobody knew it existed. Learning how to market a self-published book is not about shouting louder than everyone else. It is about a short list of practical steps, done in the right order, that put your book in front of the readers most likely to buy it.",
        ],
      },
      {
        heading: "Start marketing before launch day",
        paragraphs: [
          "The biggest marketing mistake self-published authors make is waiting until release day. By then, the best opportunities are already gone. Reviewers need your book weeks or months early. Bookstores and libraries plan ahead. Podcast hosts book guests in advance. Start about three to six months before launch if you can, and at least a month if you cannot.",
          "Before launch, gather a small group of early readers. Twenty to forty people is enough. Give them a free advance copy and ask for an honest review on launch day. These are not paid reviewers. They are real readers who liked the book enough to help. Their reviews give your Amazon page the social proof new buyers look for, and they help Amazon show your book to more people.",
        ],
      },
      {
        heading: "Fix your Amazon page before you spend a penny",
        paragraphs: [
          "Your Amazon page is your shop window, and most marketing fails because the window is broken. Before you spend anything on ads or promotion, check four things. First, the cover reads clearly at thumbnail size. Second, the title and subtitle say what the book is and who it is for. Third, the description reads like a sales page, not a summary, with a hook in the first line and a clear promise of what the reader gets. Fourth, your seven backend keywords are phrases real readers type, like small town romance slow burn, not single words like book or novel.",
          "Categories matter just as much. Amazon lets you pick two, and a narrower category is usually better than a broad one. Ranking near the top of a small, accurate category puts you in front of readers who actually want your kind of book. Sitting at number forty thousand in a huge category puts you in front of nobody. Fix the page first, then drive traffic to it. Every click on a weak page is a wasted click.",
        ],
      },
      {
        heading: "Build an email list, even a small one",
        paragraphs: [
          "Social media can change its rules overnight. Your email list cannot be taken away from you. It is the one channel you own outright, and for most authors it is the channel that sells the most books over time. You do not need thousands of subscribers. Three hundred people who actually want to hear from you will do more than ten thousand followers who scroll past.",
          "Offer something free in exchange for an email address. A short prequel, a sample chapter, a checklist from the book, a bonus scene. Put the offer on your website and mention it at the back of the book. Then email your list when the book launches, when you have news, and when you have something useful to share. Keep it short and regular, once or twice a month. A list you email once a year is a list that forgot you exist.",
        ],
      },
      {
        heading: "Earn reviews the honest way",
        paragraphs: [
          "Reviews are the fuel of book marketing. Readers check them before they buy, and Amazon uses them to decide how widely to show your book. The honest way to earn them is slow and simple. Ask your launch team. Ask readers at the back of the book, in plain words, to leave a review if they enjoyed it. Ask your email list once, politely, in launch week.",
          "Never buy reviews and never trade them. Amazon removes fake reviews and can remove your book with them. Services like NetGalley and Edelweiss can put your book in front of real reviewers, librarians and booksellers for a fee, and that is a legitimate route. A steady trickle of genuine reviews beats a burst of suspicious ones every time.",
        ],
      },
      {
        heading: "Use BookTok and social media without living on them",
        paragraphs: [
          "BookTok, the book community on TikTok, is a real sales engine for many genres, especially romance, fantasy and young adult. Bookstagram, the same community on Instagram, works well for literary fiction and nonfiction. You do not need to be on every platform. Pick one where your readers already spend time, and show up there a few times a week.",
          "The content that works is not buy my book repeated ten times a day. Talk about the book the way readers talk about books. Share a line that made you laugh. Film the cover reveal. Answer a question about your research. React to a review. One genuine post a week beats ten desperate ones, and it leaves you time to write the next book, which is the best marketing of all.",
        ],
      },
      {
        heading: "Paid ads: small budgets, warm readers",
        paragraphs: [
          "Paid ads work best when they reach people who already know you. A small budget aimed at your own website visitors, your email list, or people who watched your videos will usually beat a big budget aimed at strangers. Start with twenty or thirty dollars, test one cover and one description, and only spend more when you can see sales coming back. If an ad is not selling books, fix the Amazon page and the cover before you spend another dollar.",
        ],
      },
      {
        heading: "Keep going after launch week",
        paragraphs: [
          "Most authors market hard for one week and then stop. That is why most books stop selling. Marketing is a habit, not an event. Keep the email list warm. Keep posting once or twice a week. Pitch podcasts a few at a time over months, not all in one day. Look for book clubs, local events and online communities where your readers gather. A book that is still being talked about six months after launch is a book that is still selling.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Start before launch day, fix your Amazon page, build a small email list, earn honest reviews, pick one social channel and use it well, spend a little on ads only once the page converts, and keep going after launch week. That is how to market a self-published book without burning out or going broke. The work is steady, not flashy, and that is exactly why it works.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Self-publishing services", href: "/services" },
      { label: "How to publish a book on Amazon KDP", href: "/blog/how-to-publish-a-book-on-amazon-kdp" },
      { label: "BookTok author marketing", href: "/booktok-author-marketing" },
      { label: "Author website design", href: "/author-website-design" },
      { label: "Book launch checklist for authors", href: "/blog/book-launch-checklist-for-authors" },
      { label: "Book marketing plan for authors", href: "/blog/book-marketing-plan-for-authors" },
      { label: "Selling film rights to your book", href: "/blog/selling-film-rights-to-your-book" },

    ],
  },
  {
    slug: "how-much-does-book-cover-design-cost",
    title: "How Much Does Book Cover Design Cost in 2026",
    keyword: "how much does book cover design cost",
    description:
      "What a book cover costs in 2026, from premade covers to freelance designers and agencies, and how to choose without wasting money.",
    date: "2026-12-09",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Ask ten authors what a book cover costs and you will get ten different answers. Some paid fifty dollars. Some paid two thousand. Both might be right, because a book cover is not one product. It is a range of services, from a ready made design you buy off the shelf to a fully illustrated original made just for your book. This guide answers the question authors ask most, how much does book cover design cost in 2026, what you get at each price, and how to choose without wasting money.",
        ],
      },
      {
        heading: "The short answer",
        paragraphs: [
          "For most self-published authors, a professional custom cover costs between 300 and 1,200 dollars. That is the range reported by several 2026 pricing guides, and it matches what most freelancers charge for an ebook cover with a print wrap. Reedsy, the largest marketplace for publishing freelancers, analysed more than 9,600 cover projects completed on its platform in 2025 and reported an average of 880 dollars, with most projects falling between 625 and 1,250 dollars. Treat that as a benchmark, not a price list. Your book, your genre and your designer will move the number.",
          "Below that range, premade covers run 50 to 350 dollars. Above it, design agencies charge 1,000 to 2,500 dollars and more, and original illustration can push the price past 3,000 dollars. The right choice depends on your budget, your genre and how much the cover matters to your sales, which in most genres is a great deal.",
        ],
      },
      {
        heading: "Premade covers: 50 to 350 dollars",
        paragraphs: [
          "A premade cover is a finished design a designer made in advance and sells once, to one author. You pick it from a catalogue, the designer swaps in your title and name, and the cover is yours. Most premade ebook covers cost 75 to 200 dollars, and adding a print wrap usually brings the total to 150 to 350 dollars.",
          "Premade covers suit authors on a tight budget and books in genres with clear visual conventions, like romance and cosy mystery. The risk is fit. The cover was not made for your book, so it may not match your story or your tone. If you go premade, choose a cover made for your exact genre and check that the title space fits your title. A long title squeezed onto a cover made for a short one looks wrong at any size.",
        ],
      },
      {
        heading: "Freelance designers: 300 to 1,200 dollars",
        paragraphs: [
          "Hiring a freelance designer is the most common route for serious self-published authors. You get a cover made for your book, in your genre, with your title and your tone. Most freelancers charge 300 to 800 dollars for an ebook cover, and 400 to 1,200 dollars when the print wrap is included. Designers with long waiting lists and genre specialisms charge at the top of that range and above.",
          "Where the designer works matters. Budget marketplaces can be as cheap as 30 to 150 dollars, but the quality varies wildly and many of those covers are built from the same templates. Vetted marketplaces like Reedsy cost more because the designers are screened and matched to your genre. A designer who knows your genre is worth paying for. They already know what your readers expect to see, and they will not hand you a thriller cover for a romance novel.",
        ],
      },
      {
        heading: "Design agencies: 1,000 to 2,500 dollars and up",
        paragraphs: [
          "A design agency gives you a team rather than one designer: an art director, a designer and a project manager. Most agencies charge 1,000 to 2,500 dollars for a cover package, which usually includes the ebook cover, the print wrap and the source files. That price suits authors launching a series, publishers with several books, and anyone who wants a consistent brand across a whole catalogue.",
          "For a single first book, an agency is usually more than you need. The same money spent with a good freelancer buys a cover just as strong.",
        ],
      },
      {
        heading: "What changes the price",
        paragraphs: [
          "Four things move the price more than anything else. The first is the artwork. A cover built from licensed photography and typography costs less than one built from original illustration. An illustrated fantasy scene can add 800 to 5,000 dollars on its own. The second is the genre. Romance and fantasy cost more than nonfiction on average, because the artwork is more complex and the competition is fiercer.",
          "The third is format. An ebook front cover is one flat image. A paperback wrap is the front, spine and back as one print-ready file, and it usually adds 100 to 300 dollars. A hardcover with a dust jacket adds more. The fourth is speed. A rush job, two days instead of two weeks, can add 60 to 350 dollars. Revisions matter too. Most designers include two or three rounds. Check how many are in the price before you pay, because extra rounds cost extra.",
        ],
      },
      {
        heading: "Ebook cover versus print cover",
        paragraphs: [
          "If you only sell ebooks, you only need a front cover, usually 1600 by 2560 pixels. If you sell paperbacks, you need a full wrap, and the spine width depends on your page count, so the cover cannot be finished until the book is formatted. Order the print wrap after the manuscript is final. A cover built for a 200 page book will not fit a 300 page book, and fixing it later costs money.",
          "The thumbnail test applies to both. Shrink the cover to the size of a postage stamp. If you cannot read the title and tell the genre, the cover is not working. Test it on your phone, because that is where most readers will see it first.",
        ],
      },
      {
        heading: "DIY and AI covers",
        paragraphs: [
          "You can design a cover yourself with Canva or BookBrush for little or nothing, and AI cover tools now produce a usable image for 20 to 60 dollars. For a nonfiction book with a clean typographic cover, that can be enough. For fiction, a homemade cover usually shows, and readers notice.",
          "If you do go the DIY route, be careful with stock images. Amazon has removed books whose covers used improperly licensed images, including some from popular design tools. Use images you have a proper licence for, and keep the design simple. One strong image, one clear title, your name. That is all a good cover needs.",
        ],
      },
      {
        heading: "How to choose a designer",
        paragraphs: [
          "Start with the portfolio. Look for covers in your genre, not just covers you like. A designer who makes beautiful literary covers may be the wrong choice for your thriller. Ask for the full price in writing, including the print wrap, the source files and the number of revisions. Ask how long it takes and what happens if you do not like the first draft.",
          "Get two or three quotes before you decide. The cheapest quote is rarely the best value, and the most expensive is rarely the best cover. What you are buying is a designer who understands your readers and can make your book look like it belongs next to the books they already buy.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "A professional custom book cover costs most authors 300 to 1,200 dollars in 2026, with premade covers at 50 to 350 dollars and agencies from 1,000 dollars up. Pay for a designer who knows your genre, get the price and the revisions in writing, and test the cover at thumbnail size before you approve it. The cover is the smallest line in your publishing budget and the one that sells the most books. Spend it well.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book cover design services", href: "/cover-design-typesetting" },
      { label: "Self-publishing services", href: "/services" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book cover design trends 2027", href: "/blog/book-cover-design-trends-2027" },

    ],
  },
  {
    slug: "how-to-format-a-book-for-amazon-kdp",
    title: "How to Format a Book for Amazon KDP: Ebook and Paperback, Step by Step",
    keyword: "how to format a book for Amazon KDP",
    description:
      "Format your book for Amazon KDP without the headaches: ebook and paperback steps, the free tools that work, and the mistakes that get books rejected.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished the manuscript, you edited it, and now Amazon KDP is asking you to upload a file. This is where many first-time authors get stuck, because formatting sounds technical and a badly formatted book looks amateur the moment a reader opens it. Learning how to format a book for Amazon KDP is mostly a matter of following a few rules in the right order. You need no design software, just a clean manuscript, the right tool, and a careful check before you hit publish.",
        ],
      },
      {
        heading: "Start with a clean manuscript file",
        paragraphs: [
          "Formatting goes wrong when the manuscript file is messy, so clean it first. Remove double spaces, extra blank lines and manual line breaks. Use real heading styles for your chapter titles, Heading 1 in Word, instead of bold text in a bigger font. Kindle and paperback both rely on those heading styles to build the table of contents.",
          "Set the body text to one simple font, like Times New Roman or Garamond, at 11 or 12 point, with justified text and a first-line indent of about half an inch. Do not use the tab key or the space bar to indent paragraphs. Use the paragraph settings in Word instead. Tabs and spaces create uneven indents that show up badly on a Kindle screen.",
        ],
      },
      {
        heading: "Pick your formatting tool",
        paragraphs: [
          "Kindle Create is Amazon's own free tool, and it is the simplest choice for most first-time authors. You open your Word file in it, it detects your chapters, and it exports a file KDP accepts for both ebook and paperback. It handles the table of contents and the chapter headings for you, and it lets you preview the book exactly as a reader will see it.",
          "Vellum is the favourite of many professional authors, but it only runs on Mac and costs about 250 dollars. Atticus works on any computer and costs a similar amount. Both give you more control than Kindle Create. If your book has images, tables or complex layouts, a paid tool or a professional formatter is worth the money. For a straightforward novel or nonfiction book, Kindle Create is enough.",
        ],
      },
      {
        heading: "How to format a book for Amazon KDP as an ebook",
        paragraphs: [
          "Ebooks reflow, which means the text rearranges itself to fit whatever screen the reader uses. Never set a fixed page size or fixed line breaks in an ebook file, because the reader's device controls those. Keep images under 5 megabytes each and size them to the width of the page, not wider. A wide image forces the reader to scroll sideways, which nobody enjoys.",
          "Build a working table of contents. On Kindle, readers tap the contents to jump to a chapter, and a missing or broken table of contents is one of the most common complaints in reviews. Kindle Create builds one from your chapter headings automatically, so test every link. Add a clickable link at the end of the book too, pointing readers to your next book or your mailing list.",
          "Check the look in the Kindle Previewer, Amazon's free preview app. Read the first three chapters on the smallest font size and the largest. If the text looks right at both extremes, it will look right for everyone.",
        ],
      },
      {
        heading: "Formatting the paperback",
        paragraphs: [
          "Paperback formatting is stricter, because the pages are fixed. Pick a trim size first, because everything else follows from it. The most common choice is 6 by 9 inches for novels and nonfiction, while shorter books often use 5.5 by 8.5 inches. Once you pick, do not change it halfway through, or you will redo every margin.",
          "Set your margins with the binding in mind. The inside margin, the gutter, needs to be wider than the outside margin so the text does not disappear into the spine. For a 300 page book, an inside margin of 0.75 inches and an outside margin of 0.5 inches works well. Add page numbers in the footer. Many clean paperbacks skip headers entirely.",
          "If your book has images that run to the edge of the page, set bleed, which means the image extends past the trim edge so the printer can cut it cleanly. KDP asks for a PDF with bleed of 0.125 inches on all sides. If your book has no full-bleed images, turn bleed off.",
        ],
      },
      {
        heading: "The table of contents and front matter",
        paragraphs: [
          "Front matter is everything before chapter one. Put the title page first, then the copyright page, then the table of contents. Do not number the front matter pages. Page numbering should start on the first page of chapter one.",
          "Keep the front matter short. A dedication and a short author note are fine. In an ebook, the table of contents should be a proper navigable list, not a typed list of chapter names. If a reader taps a chapter name and nothing happens, the file is broken.",
        ],
      },
      {
        heading: "Common formatting mistakes that get books rejected",
        paragraphs: [
          "KDP rejects files for a short list of reasons, and most are easy to avoid. The most common is a missing or broken table of contents in the ebook. The second is images that are too low resolution. Kindle covers and interior images need to be at least 300 dots per inch at their printed size, or they look blurry and KDP may flag them.",
          "Another common rejection is text running into the margins on the paperback, usually because the gutter was set too narrow for the page count. KDP shows you a preview of every page before you publish, with problem pages highlighted, so read it page by page. The third is fonts that are not embedded in the PDF. If you export the paperback PDF from Word, make sure font embedding is on, or the printer will substitute a different font and your book will look wrong.",
        ],
      },
      {
        heading: "Check the proof before you publish",
        paragraphs: [
          "Never publish a book you have not previewed. For the ebook, use the Kindle Previewer and read it on a phone and a tablet. For the paperback, order a printed proof copy from KDP. It costs a few dollars plus postage, and it is the only way to see what the real book looks and feels like. Check the cover alignment, the page numbers, the margins near the spine, and the first and last pages.",
          "If you find a mistake after publishing, you can upload a corrected file at any time, and readers who already bought the ebook get the update if they have automatic updates turned on. But the first impression matters, and the readers who buy on day one are the ones who leave the first reviews. Get it right before they do.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Clean the manuscript, use real heading styles, format with Kindle Create or a tool you trust, build a working table of contents, set the paperback margins wide enough for the spine, and preview everything before you publish. A clean, professional layout tells readers the author took the book seriously, and that is exactly the impression you want.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "How to publish a book on Amazon KDP", href: "/blog/how-to-publish-a-book-on-amazon-kdp" },
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" }
    ],
  },
  {
    slug: "how-much-does-it-cost-to-self-publish-a-book",
    title: "How Much Does It Cost to Self-Publish a Book in 2026",
    keyword: "how much does it cost to self-publish a book",
    description:
      "The full cost of self-publishing a book in 2026, broken into three budgets: lean, standard and full, with the hidden costs first-time authors miss.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Every first-time author asks the same question, how much does it cost to self-publish a book, and every answer seems different. One author says they spent nothing. Another says five thousand dollars. Both can be right, because self-publishing is not one product with one price. It is a set of services, and you choose how many of them you buy. This guide breaks the real costs into three budgets, lean, standard and full, so you can see what each one buys.",
        ],
      },
      {
        heading: "How much does it cost to self-publish a book, in short",
        paragraphs: [
          "A professionally produced self-published book typically costs between 2,940 and 5,660 dollars, according to Reedsy, the largest marketplace for publishing freelancers, in its 2026 pricing data. That range covers editing, cover design, formatting and the basics of getting the book ready to sell. You can spend far less if you do most of the work yourself, and you can spend far more if you hire a full team and market aggressively. The range below shows you how.",
        ],
      },
      {
        heading: "The lean budget: under 500 dollars",
        paragraphs: [
          "The lean budget is for authors with more time than money. Uploading to Amazon KDP costs nothing, so the platform itself never appears in your budget. What you pay for is the preparation. A premade cover costs 50 to 350 dollars, and a good one in your genre is the single best spend at this level. Formatting is free if you use Kindle Create, Amazon's free tool, and do it yourself.",
          "Editing is the hard part on a lean budget. A professional edit is out of reach, so you trade money for effort. Swap manuscripts with two or three other writers, ask honest readers to mark every place they got confused or bored, and read the whole book out loud yourself. That catches more than most authors expect. A single proofread from a freelancer, 200 to 500 dollars for a typical novel, is worth adding if you can stretch to it, because typos are the first thing reviewers complain about.",
          "A lean budget can produce a good book, but it has limits. You are doing the jobs a team would normally do, and the quality depends on how honestly you judge your own work. If you go lean, spend the money on the cover and the proofread.",
        ],
      },
      {
        heading: "The standard budget: 1,500 to 3,500 dollars",
        paragraphs: [
          "The standard budget is where most serious self-published authors land, and it buys the three services that matter most. Copy editing for a typical novel runs 800 to 1,800 dollars, depending on length and how clean the manuscript is. A custom cover from a freelance designer runs 300 to 1,200 dollars, with most authors paying in the middle of that range. Professional formatting runs 100 to 700 dollars for ebook and paperback together.",
          "Add the small fixed costs. An ISBN costs 125 dollars for one, or 295 dollars for a pack of ten from Bowker, and you need a separate ISBN for each format. Copyright registration with the US Copyright Office costs 45 to 65 dollars. Proof copies of the paperback cost a few dollars each. Put together, a standard budget buys a book that looks and reads like a traditionally published one.",
          "This is also the budget where a full-service package starts to make sense. A package that covers editing, cover, formatting and distribution in one place typically costs around the same as doing it separately, and it saves you finding and managing four different freelancers. Compare the package against the separate quotes before you decide, and get what is included in writing.",
        ],
      },
      {
        heading: "The full budget: 5,000 dollars and up",
        paragraphs: [
          "The full budget adds two things the standard budget leaves out: deeper editing and real marketing. Developmental editing, which fixes the structure of the book rather than just the sentences, runs 1,000 to 3,000 dollars on its own. It is the most expensive edit and the one that improves a book the most.",
          "Marketing is where the full budget grows fastest. A book launch with paid ads, review services and a publicist can run 1,000 to 5,000 dollars and more, with no ceiling. A professionally built author website adds a few hundred dollars. Original cover illustration can add 800 to 5,000 dollars. Audiobook production runs 1,500 to 4,000 dollars for a typical novel.",
          "A full budget of 5,000 to 10,000 dollars is normal for an author launching a series or treating the book as a business. It is not necessary for a first book, and spending it does not guarantee sales. What it buys is a better book and a louder launch, which is a real advantage, but only if the book itself is ready.",
        ],
      },
      {
        heading: "The costs most first-time authors forget",
        paragraphs: [
          "Four costs surprise first-time authors, and all are small enough to plan for. The first is the ISBN. Many authors assume one ISBN covers the book, but each format needs its own, so an ebook and a paperback need two. If you publish only on KDP and use their free ISBN, there is no cost, but Amazon is listed as the publisher of record for that edition.",
          "The second is proof copies. You will want at least two or three printed proofs before you approve the paperback, and each one costs a few dollars plus postage and takes days to arrive. The third is software. A tool like Vellum or Atticus costs around 250 dollars if you prefer it to Kindle Create. The fourth is your time. A first book takes most authors months of evenings and weekends, and that time has a value even if it never appears on a receipt.",
        ],
      },
      {
        heading: "Where not to cut corners",
        paragraphs: [
          "Two places punish corner-cutting more than any others: the cover and the editing. Readers judge a book by its cover in under a second, and a cheap-looking cover costs you sales every day the book is live. A book full of typos gets one-star reviews that no amount of marketing can fix, and those reviews stay on the listing forever.",
          "The safest way to spend less is to do the formatting yourself, keep the marketing simple for the first book, and skip the services you do not need yet, like an audiobook or a hardcover edition. Spend the money where readers can see it: the cover, the first pages, and the editing that makes the book read cleanly from start to finish.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Self-publishing a book costs under 500 dollars if you do most of the work yourself, 1,500 to 3,500 dollars for a professionally produced book with editing, a custom cover and formatting, and 5,000 dollars or more when you add developmental editing and a marketing launch. Reedsy puts the typical professional range at 2,940 to 5,660 dollars. Start with the standard budget if you can. It is the cheapest way to publish a book you will still be proud of in five years.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book publishing services and pricing", href: "/pricing" },
      { label: "Self-publishing services", href: "/services" },
      { label: "Book cover design services", href: "/cover-design-typesetting" },
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" },
      { label: "How much does it cost to print a book", href: "/blog/how-much-does-it-cost-to-print-a-book" },

    ],
  },
  {
    slug: "how-to-find-a-ghostwriter",
    title: "How to Find a Ghostwriter for Your Book",
    keyword: "how to find a ghostwriter",
    description:
      "Where to find a ghostwriter you can trust, what to ask before you hire, and the red flags that mean you should keep looking.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You have a story worth telling and no time to write it yourself. Maybe you run a business and the book is the next step. Maybe it is a memoir and the memories are clear but the writing feels out of reach. Learning how to find a ghostwriter is the first real step, because the right writer turns your ideas into a book that sounds like you, and the wrong one turns your money into a manuscript you cannot use.",
        ],
      },
      {
        heading: "How to find a ghostwriter: where to look",
        paragraphs: [
          "Start with people who have already done it. Ask authors you know, or authors in your field, who wrote their book and whether they would recommend the writer. A referral from an author you trust beats any search result, because you can ask what the writer was actually like to work with, not just what their website claims.",
          "If you have no referrals, use a vetted marketplace. Reedsy is the best known, and it screens its writers before they can take work. You post your project, writers apply, and you compare their samples and their published books. The Association of Ghostwriters runs a directory of professional ghostwriters, and it is a good place to find writers who do this full time rather than as a side job.",
          "Agencies are the third route. A ghostwriting agency matches you with a writer from its own roster and manages the project. Scribe Media is one of the better known names in this space, and other agencies work the same way. An agency costs more than hiring direct, but you get a project manager, a backup writer if the first one does not work out, and a contract that covers the whole job.",
        ],
      },
      {
        heading: "What to ask before you hire anyone",
        paragraphs: [
          "Treat the first call like a job interview, because that is what it is. Ask to read samples. A real ghostwriter has books you can read, even if their name is not on the cover. Ask which books they wrote and what part they played. A writer who did the research and the interviews is different from one who only polished a finished draft.",
          "Ask for references from authors they have worked with, and actually call one. Ask how the writer handled feedback, whether they hit their deadlines, and whether the author would hire them again. Then ask about process. How many interviews will they do with you. How long does the outline take. How many drafts are included. How many revision rounds. A writer who cannot answer these questions clearly has not done this many times.",
          "Ask who owns the copyright and get the answer in writing before you pay anything. In a normal ghostwriting deal, you own everything. The writer signs a work for hire agreement and a non-disclosure agreement, your name goes on the cover, and their name stays off it unless you agree otherwise. If a writer is vague about copyright, walk away. That vagueness is how authors lose control of their own books.",
        ],
      },
      {
        heading: "Red flags that should stop you",
        paragraphs: [
          "Some warning signs are easy to spot once you know them. A quote under 3,000 dollars for a full book is the biggest one. A professional ghostwriter spends hundreds of hours on a book, interviewing, structuring, drafting and revising. Nobody does that work for a few hundred dollars and does it well. A price that low means the work will be rushed, outsourced, or written by software.",
          "A promise to finish a full book in four to six weeks is another red flag. A real book takes months. The interviews alone take weeks, and a good writer reads back each chapter to you and revises it with your feedback. Speed at that level means the writer is skipping the parts that make a book good.",
          "Other red flags are simpler. No samples to show. No references to call. A contract that does not say how many drafts and revisions are included. A demand for the full fee upfront. Any one of these is reason to keep looking. A ghostwriter is a partner for months of work, and the wrong partner costs you far more than time.",
        ],
      },
      {
        heading: "How a good project runs",
        paragraphs: [
          "A good ghostwriting project has a shape you can follow. It starts with discovery calls, where the writer learns what the book is and who it is for. Then comes an outline, which you approve before any chapter is written. The writer interviews you, often for hours across several calls, to capture your stories and your voice. Then they write chapter by chapter, sending you drafts to read and comment on.",
          "You should expect to be involved throughout. The best ghostwritten books sound like the author on their best day, and that only happens if the writer keeps checking back with you. If a writer wants to disappear for three months and return with a finished book, say no. You are the author. The book needs your voice in it, and your voice only gets in if you stay part of the process.",
          "On price, the honest answer is that it varies widely by length, research and experience. Reedsy reported a 2026 benchmark of 18,000 to 50,000 dollars for a professionally ghostwritten nonfiction book. That is a market figure from a third party, not a quote, and your book may land above or below it. If you want the full picture on price, our guide to ghostwriter costs breaks the ranges down in detail.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Ask authors you trust for a referral, or find a vetted writer through Reedsy or the Association of Ghostwriters directory. Interview them like you would hire anyone for a serious job. Read their samples, call their references, and get the process, the revisions and the copyright in writing. Walk away from cheap quotes, impossible timelines and vague contracts. The right ghostwriter is out there, and finding them is mostly a matter of checking carefully before you commit.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Ghostwriting services", href: "/ghostwriting" },
      { label: "How much does a ghostwriter cost", href: "/blog/how-much-does-a-ghostwriter-cost" },
      { label: "Book editing services", href: "/editing-proofreading" },
      { label: "How to outline a novel", href: "/blog/how-to-outline-a-novel" },

    ],
  },
  {
    slug: "how-to-publish-a-childrens-book",
    title: "How to Publish a Children's Book: A First-Time Author Guide",
    keyword: "how to publish a children's book",
    description:
      "Publish your first children's book, from choosing the format and planning 32 pages to illustrations, printing and ordering a colour proof.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Your child has a favourite story, or you have one in your head that will not go away. Maybe you wrote it down years ago and it has sat in a drawer ever since. Learning how to publish a children's book is simpler than most first-time authors expect, once you know the steps in order. The book is shorter than an adult book, but the pictures carry as much weight as the words, and that changes how you plan it.",
        ],
      },
      {
        heading: "First, decide what kind of children's book it is",
        paragraphs: [
          "Children's books are not one thing. A picture book is for ages three to eight, usually 32 pages, with an illustration on nearly every spread and only a few hundred words of text. An early reader is for ages five to seven, with short sentences, larger type and pictures on most pages. A chapter book is for ages seven to ten, with short chapters and a few illustrations. Middle grade is for ages eight to twelve and reads like a short novel.",
          "The kind of book decides everything that follows: how long the text is, how many illustrations you need, what size the book is, and where it will sell. Write the wrong kind of book for your story and the whole project fights you. A 5,000 word story with no pictures is not a picture book, and a 300 word story is not a chapter book. Decide the format first, then write to fit it.",
        ],
      },
      {
        heading: "Plan for 32 pages",
        paragraphs: [
          "Most picture books are 32 pages long, and that number is not an accident. Printers fold large sheets into groups of eight pages, so picture books are printed in multiples of eight, and 32 is the standard length that keeps printing costs down. If your story runs to 40 pages, it costs more to print and the price goes up. If it runs to 24, it can feel thin for the price.",
          "Plan the book as 14 or 15 spreads, each spread a double page, plus the front matter. Write your text with the spreads in mind. Each spread should carry one moment in the story, with a clear image to match. If a spread has no clear picture in it, the story needs reworking, not the illustrator. Storyboard the book on paper before anyone draws a line. It takes an afternoon and it saves weeks of revisions later.",
        ],
      },
      {
        heading: "Illustrations: the part that takes the longest",
        paragraphs: [
          "For a picture book, the illustrations are half the book, and they take the longest to finish. A professional illustrator usually needs two to four months for a full picture book, and the work is done in stages: rough sketches first, then colour studies, then finished art. Agree on the stages and the number of revisions before the work starts, and get it in writing.",
          "The technical rules are simple but strict. Illustrations must be at least 300 dots per inch at their final printed size, or they will look blurry in print. Artwork that runs to the edge of the page needs bleed, which means the image extends 0.125 inches past the trim edge so the printer can cut it cleanly. The most common trim sizes for picture books are 8.5 by 8.5 inches square and 8 by 10 inches. Pick the size before the illustrator starts, because art drawn for one size does not fit another.",
          "Professional illustration for a full picture book typically costs 2,000 to 10,000 dollars, according to published market figures. That range covers most freelance illustrators, and it is the largest single cost in most children's books. Some illustrators charge per spread, some charge a flat project fee. Either way, agree the fee, the timeline, the file format and who owns the copyright before the first sketch.",
        ],
      },
      {
        heading: "How to publish a children's book through KDP or IngramSpark",
        paragraphs: [
          "Most first-time authors publish through Amazon KDP, IngramSpark, or both. KDP is free to use and prints on demand, so you hold no stock. It lists the book on Amazon, which is where most children's books are bought online. KDP paperbacks work well for picture books, but KDP hardcovers need at least 75 pages, which rules them out for a standard 32 page picture book. For colour picture books, KDP charges premium colour printing, which raises the print cost and leaves less profit per copy.",
          "IngramSpark reaches bookstores and libraries, which KDP does not do well, and it prints hardcovers at any page count. The trade-off is cost. IngramSpark charges a setup fee per title and its colour printing is also expensive, though its bookstore distribution is stronger. Many authors use KDP for Amazon sales and IngramSpark for bookstores and libraries, publishing the same files on both platforms. If you do that, use the same ISBN on both so the book is one edition, not two.",
        ],
      },
      {
        heading: "Always order a printed colour proof",
        paragraphs: [
          "Never approve a children's book from a screen. Order a printed proof copy and hold the real book in your hands. Check the colours first, because screens lie about colour and a bright illustration on screen can print dull or dark. Check that nothing important sits near the trim edge, that the text is not lost in the gutter, and that the cover lines up with the spine.",
          "Read the proof out loud to a child if you can. You will hear where the rhythm breaks and where a page turn falls flat, and those are the places to fix. A proof copy costs a few dollars plus postage and takes days to arrive, so order it early and expect to order a second one after fixes. The book will sit on shelves for years. A week spent checking proofs is cheap insurance.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Decide the format first, plan a 32 page picture book in spreads, hire an illustrator with time to do the work properly, print through KDP for Amazon and IngramSpark for bookstores, and always order a printed colour proof before you approve anything. Children's books are short, but they are not simple. Get the pictures, the pages and the proof right, and the book will look like it belongs on a shelf next to the books children already love.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Self-publishing services", href: "/services" },
      { label: "How much does it cost to publish a children's book", href: "/blog/how-much-does-it-cost-to-publish-a-childrens-book" },

    ],
  },
  {
    slug: "how-to-self-publish-a-book-on-amazon",
    title: "How to Self-Publish a Book on Amazon: A Step-by-Step Guide",
    keyword: "how to self-publish a book on Amazon",
    description:
      "Publish your book on Amazon KDP, from a finished manuscript to a live ebook and paperback, with the 2026 royalty rates explained.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished your book, or you are nearly there, and now you want it on Amazon where readers can actually buy it. Learning how to self-publish a book on Amazon is mostly a matter of following the steps in order: prepare the manuscript, set up a free KDP account, upload the files, set the price, and press publish. There is no gatekeeper and no waiting for a publisher to say yes. This guide walks through the whole process so you know what to do, what it costs, and what to watch out for along the way.",
        ],
      },
      {
        heading: "How to self-publish a book on Amazon: get the book ready first",
        paragraphs: [
          "Amazon does not check whether your book is good. It checks whether the files work. That means the quality is your job, and it starts before you ever open KDP. Finish the manuscript, then edit it properly. A developmental edit looks at structure and pacing, a copy edit fixes sentences and consistency, and a proofread catches the last typos. Readers leave one star reviews for books that needed an editor.",
          "You also need a cover that works at thumbnail size, because that is how most readers will first see it. Amazon shows your cover small in search results, so the title and your name must be readable when the image is tiny. If you are publishing a paperback, the cover needs a back and a spine as well, sized to the exact page count. Get the cover and the formatting done before you start uploading, because fixing files mid-process is where most first-time authors get stuck.",
        ],
      },
      {
        heading: "Set up your KDP account",
        paragraphs: [
          "KDP stands for Kindle Direct Publishing, and it is the free self-publishing platform Amazon runs for authors. Go to kdp.amazon.com and sign in with your Amazon account, or create one. You will be asked for your name, address, and tax information, plus bank details so Amazon can pay you. Fill this in carefully. If your tax details are wrong, your payments can be held up, and fixing it later takes longer than getting it right the first time.",
          "Read the royalty and tax pages while you are there. KDP pays royalties monthly, roughly 60 days after the month in which the sales happened. There is no fee to open the account and no fee to publish a book. Amazon earns its money by taking a share of each sale, not by charging you upfront.",
        ],
      },
      {
        heading: "Upload your ebook",
        paragraphs: [
          "Once the account is ready, start with the ebook. KDP asks for the book details first: title, subtitle, author name, description, and keywords. The description is your sales pitch, so write it for readers, not for a search engine. Pick your categories carefully, because a book in the right category gets shown to the right readers.",
          "Then upload the manuscript file. KDP accepts Word documents and EPUB files, and it also has a free formatting tool called Kindle Create if your file needs work. Upload the cover as a separate image file, then use the online previewer to check every page. The previewer shows exactly what readers will see on a Kindle, including how the table of contents behaves. Fix anything that looks wrong before you move on.",
          "Then comes the price. For ebooks sold on Amazon.com, you earn a 70 percent royalty on prices from 2.99 to 12.99 dollars. Price below 2.99 dollars, or above 12.99, and the royalty drops to 35 percent. That range changed in 2026, when Amazon raised the top of the 70 percent band from 9.99 to 12.99 dollars, so older guides that quote 9.99 as the ceiling are out of date. Pick a price in line with similar books in your genre, then press publish. The ebook usually goes live within about 72 hours, often faster.",
        ],
      },
      {
        heading: "Publish the paperback",
        paragraphs: [
          "After the ebook, you can add a paperback version from the same KDP dashboard. KDP prints on demand, so there is no print run and no stock to store. You choose the trim size, usually 5 by 8 or 6 by 9 inches, pick the paper type and the cover finish, and upload the print-ready files. KDP gives you a template for the cover based on your exact page count, so use it rather than guessing the spine width.",
          "Paperback royalties work differently. For books priced at 9.99 dollars or more, you earn 60 percent of the list price minus the printing cost. The printing cost depends on page count, ink type, and trim size, and KDP shows you the exact figure before you publish. Always order a printed proof copy first. Check the colours, the margins, and the cover alignment with the real book in your hands, not just on screen.",
        ],
      },
      {
        heading: "KDP Select and Kindle Unlimited: worth it?",
        paragraphs: [
          "When you publish the ebook, KDP asks whether you want to enrol in KDP Select. Enrolling puts your ebook in Kindle Unlimited, where subscribers read it for free and you get paid per page read. It also lets you run free promotions and countdown deals. The trade is exclusivity. While the book is in KDP Select, you cannot sell the ebook on any other platform. Each enrolment lasts 90 days and renews automatically unless you turn it off.",
          "For a first book by an unknown author, Kindle Unlimited can be a good way to get readers. For an author who already sells well on other stores, the exclusivity usually costs more than it earns. There is no wrong answer, only a trade-off. If you are unsure, try one 90 day term and look at the numbers before you renew.",
        ],
      },
      {
        heading: "What it costs, honestly",
        paragraphs: [
          "Publishing on KDP is free. Amazon charges nothing to upload, nothing to list, and nothing per sale beyond its royalty share. The real costs are the services around the book: editing, cover design, and formatting. Those are also the costs that decide whether the book sells. A book with a clean edit and a professional cover can compete with traditionally published books. A book without them usually cannot, however good the story is.",
          "Budget honestly before you start. Editing is the largest cost, then the cover, then formatting. Our guide to book editing costs breaks down the current market rates. If money is tight, spend it on editing first and the cover second. Formatting can be learned, and KDP offers free tools for it. Editing and cover design cannot be faked.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Finish and edit the book, get a cover that reads at thumbnail size, open a free KDP account with your tax and bank details filled in, upload the ebook and price it inside the 70 percent band, add the paperback and order a proof, then decide whether KDP Select is right for you. Your book can be live on Amazon within about 72 hours of pressing publish. The publishing itself is the easy part. The work that makes the book sell is everything you did before you uploaded it.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Self-publishing services", href: "/services" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "How much does book editing cost", href: "/blog/how-much-does-book-editing-cost" },
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" }
    ],
  },
  {
    slug: "how-much-does-book-editing-cost",
    title: "How Much Does Book Editing Cost in 2026?",
    keyword: "how much does book editing cost",
    description:
      "What book editing costs in 2026, by type of edit and word count, using the published EFA and Reedsy market rates, plus how to get a fair quote.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished the manuscript and now someone has to read it with fresh eyes before readers do. The first question most authors ask is how much does book editing cost, and the honest answer is that it depends on the kind of editing, the length of the book, and the editor. This guide uses the current published market rates to give you real numbers, so you can budget properly and spot a quote that is too good to be true.",
        ],
      },
      {
        heading: "How much does book editing cost in 2026: the short answer",
        paragraphs: [
          "For a typical 80,000 word novel, a single professional editing pass costs roughly 1,000 to 2,800 dollars, according to the Editorial Freelancers Association 2026 rate chart. The full pipeline, developmental editing plus line editing plus copyediting plus proofreading, runs about 7,100 to 9,400 dollars for the same book. Those are median market rates for fiction, not a quote, and your book may land above or below them depending on genre, condition, and the editor you choose.",
          "Editors usually charge per word, which makes it easy to estimate. Multiply your word count by the per word rate and you have the price. A short book costs less than a long one, and a clean manuscript costs less than one that needs heavy work. Always get the quote in writing, with the type of editing and the number of revision passes spelled out, before you pay anything.",
        ],
      },
      {
        heading: "The four types of editing, and what each costs",
        paragraphs: [
          "Developmental editing is the big picture pass. The editor looks at structure, plot, pacing, character arcs, and argument, and tells you what to change. It is the most expensive pass, at 3.0 to 3.5 cents per word for fiction in the 2026 EFA rates, which works out to 2,400 to 2,800 dollars for an 80,000 word novel. Specialists and nonfiction editors often charge more, up to 5.3 cents a word in some published market surveys. This is the pass that fixes a book. Skipping it is the most common mistake first-time authors make.",
          "Line editing works at the sentence level, improving rhythm, clarity, and voice without changing the story. It runs 2.7 to 3.5 cents a word, or 2,160 to 2,800 dollars for 80,000 words. Copyediting is the technical pass: grammar, punctuation, consistency, and style. It costs 2.0 to 2.7 cents a word, or 1,600 to 2,160 dollars for the same book. Proofreading is the final check for typos and layout errors in the finished pages, at 1.2 to 2.0 cents a word, or 960 to 1,600 dollars. Each pass catches different problems, which is why they are priced differently.",
          "Not every book needs every pass. A novel that has already been through a writing group and several drafts may only need a copyedit and a proofread. A first draft almost always needs the full pipeline. Ask the editor which passes your manuscript actually needs, and be suspicious of anyone who says you need all four without reading the book first.",
        ],
      },
      {
        heading: "What changes the price",
        paragraphs: [
          "Word count is the biggest factor. Editing is priced per word, so a 120,000 word fantasy novel costs half as much again as an 80,000 word one at the same rate. Genre matters too. Nonfiction costs more than fiction for the same passes, because fact checking and structure take longer. The published 2026 figures show a full edit of an 80,000 word nonfiction book running about 51 percent more than a romance novel of the same length.",
          "The condition of the manuscript matters as much as its length. A clean, well revised draft takes an editor less time than a rough first draft, and some editors charge more for manuscripts that need heavy work. Turnaround matters too. A rush job with a two week deadline costs more than the same edit with six weeks. Give the editor time and you will pay less and get a better result.",
        ],
      },
      {
        heading: "How to get a fair quote",
        paragraphs: [
          "Start by asking for a sample edit. Most professional editors will edit a few pages for free, or for a small fee, so you can see how they work and they can see what your manuscript needs. A sample edit also gives you an accurate quote, because the editor has seen the actual writing instead of guessing from the word count. Never hire an editor who will not show you a sample of their work.",
          "Compare at least three quotes, and compare the same thing each time: the same type of edit, the same word count, and the same number of revision rounds. Ask what is included. Some quotes include a second pass after you revise, some do not. Ask about the contract too. It should say what the editor will do, when they will do it, what happens if either side needs to stop, and who owns the edited text. If any of that is vague, keep looking.",
        ],
      },
      {
        heading: "Do you need every pass?",
        paragraphs: [
          "The minimum for a book you plan to sell is a copyedit and a proofread. Readers forgive a slow middle but they do not forgive a book full of typos, and reviews will say so. If the book is your first, add a developmental edit. It costs the most because it does the most, and it is the pass that turns a draft into a book readers finish.",
          "There are cheaper ways to get part of the way there. A writing group or a few honest beta readers can catch structural problems before you pay an editor. Writing software can catch basic grammar. Neither replaces a professional editor, but both make the professional edit cheaper, because the manuscript arrives in better shape. The cheapest edit is always a manuscript that arrives clean.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "For an 80,000 word novel, budget 1,000 to 2,800 dollars per editing pass at 2026 market rates, or 7,100 to 9,400 dollars for the full pipeline. Developmental editing costs the most and proofreading the least. Get a sample edit, compare three quotes for the same work, and get everything in writing. Editing is the largest cost in self-publishing, and it is also the one that shows most clearly in the finished book.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book editing services", href: "/editing-proofreading" },
      { label: "Self-publishing services", href: "/services" },
      { label: "How to self-publish a book on Amazon", href: "/blog/how-to-self-publish-a-book-on-amazon" },
    ],
  },
  {
    slug: "how-to-publish-an-audiobook",
    title: "How to Publish an Audiobook: A Guide for Self-Published Authors",
    keyword: "how to publish an audiobook",
    description:
      "Publish your audiobook from manuscript to storefront: narration, recording specs, royalties, and where to sell it.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished the book and it sells in print and ebook, but a growing share of readers never opens a printed page. They listen on the commute, in the gym, and while they cook, and a book that only exists in print and ebook misses all of them. Learning how to publish an audiobook sounds technical, but the process is straightforward once you see it in order. You prepare the manuscript for the ear, you get it narrated, you produce the files to the standard the stores ask for, and you upload them where readers listen. This guide walks through each step in plain order.",
        ],
      },
      {
        heading: "How to publish an audiobook: the short answer",
        paragraphs: [
          "You take your finished manuscript, produce clean narration, either by recording it yourself, hiring a narrator, or sharing royalties with one, split it into one audio file per chapter that meets the distributor's technical specification, and upload those files to a platform like ACX, Spotify for Authors, Kobo Writing Life, or a distributor such as Voices by INaudio. Uploading is free on all of them. That is the whole arc of how to publish an audiobook, and the details are where authors get stuck, so the rest of this guide takes them one at a time.",
          "The money works like this. ACX, Audible's own platform, pays 50 percent royalties on exclusive titles and 30 percent on non-exclusive ones under its new rates, which replace the old 40 and 25 percent rates at the end of 2026. Spotify for Authors pays 50 percent of the price. Kobo Writing Life pays 45 percent. Voices by INaudio pays 80 percent of what the stores pay it. Going exclusive with ACX rules out the other routes, so that choice matters more than any other decision in the process.",
        ],
      },
      {
        heading: "Step one: prepare the manuscript for the ear",
        paragraphs: [
          "A book written for the eye does not always work for the ear, so start by reading the manuscript out loud. You will find sentences that look fine on the page and fall apart when spoken. Mark every name, place, and foreign term that could trip a narrator, and write a short pronunciation guide. Decide what gets read aloud and what gets left out. Front matter like the copyright page and the table of contents is normally skipped, and footnotes, long appendices, and charts usually need to be rewritten as spoken sentences or dropped. If a chart is essential to the book, describe it in words the listener can follow.",
          "Prepare a short script for the opening and closing credits, with the title, your name, and the narrator's name exactly as they appear on the cover. Add a spoken chapter announcement at the top of every chapter, such as Chapter One, so listeners always know where they are. These small details are what make an audiobook feel professional instead of improvised.",
        ],
      },
      {
        heading: "Step two: choose how to narrate it",
        paragraphs: [
          "There are three ways to get a book narrated, and each one changes your budget, your schedule, and your store options. The first is to narrate it yourself. You pay for a microphone and spend your own time recording and editing, and you keep the full royalty. It suits nonfiction authors and memoirists, because listeners often want to hear the author's own voice, but it takes far longer than most authors expect. A 90,000 word novel runs to roughly nine or ten finished hours of audio, at about 9,300 words per finished hour, and recording takes several times that long.",
          "The second way is to hire a narrator and pay per finished hour. You pay up front, the narrator delivers finished files, and you keep the full royalty. Listen to auditions read from your own pages, not from demo reels, and choose the voice that matches your main character's age, tone, and accent. Most candidates will sound professional, so listen for fit, not polish. The third way is royalty share, where a narrator or producer works for no up-front fee and takes half of your royalty instead. On ACX this option requires exclusive distribution, so weigh it against going wide.",
          "A fourth option, synthetic narration, is cheap and fast, but it is not accepted everywhere. Audible accepts AI narrated audiobooks under its own program with specific rules, while ACX bans unauthorised text to speech narration. Check each store's rules first, or you may produce a book you cannot sell.",
        ],
      },
      {
        heading: "Step three: record and master the files",
        paragraphs: [
          "Whatever route you choose, the files have to meet the technical standard of the store you upload to. Produce one file per chapter, plus a separate opening credits file and a closing credits file. ACX asks for files mastered to an RMS level between minus 23 and minus 18 dB, with peaks under minus 3 dB, a noise floor under minus 60 dB, and 192 kbps constant bit rate MP3 files. Other stores have their own numbers, but they are close to these. If your files fail the check, the store rejects them, so test them before you upload. ACX provides a free checking tool for exactly this.",
          "You also need a square cover, 3000 by 3000 pixels, with the title and your name readable at the size of a phone screen. The same cover rules apply as in print: genre appropriate, title legible, no clutter.",
        ],
      },
      {
        heading: "Step four: choose where to sell it",
        paragraphs: [
          "ACX is the self-serve route to Audible, the biggest audiobook market by a wide margin, and it also puts your book on Amazon and Apple Books. That reach is why most authors start there. Spotify for Authors lets you upload a finished audiobook straight to Spotify, free and non-exclusive, and it usually goes live within three business days. Kobo Writing Life and Google Play Books cover other readers directly. A distributor such as Voices by INaudio takes your finished audio and sends it to retail, library, and streaming stores, including Audible, Apple, Spotify, Google Play, Hoopla, and Libby, with no exclusivity, and you keep all your rights.",
          "The real decision is exclusive or wide. Exclusive with ACX pays the higher royalty and puts you in front of the largest audience, but you cannot sell the audiobook anywhere else. Wide means a smaller royalty per sale in some stores, but your book is everywhere, including libraries, where many listeners discover new authors. Most titles go live within days to weeks, though Audible through a distributor can take one to two months, so plan your launch date around that.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "Uploading is free, so the cost of an audiobook is almost entirely the narration. Self-narration costs a microphone and editing software, roughly a few hundred dollars, plus your time. A hired narrator charges per finished hour, and the total for a full novel runs into the low thousands of dollars. Royalty share costs nothing up front but gives away half of every sale. A producer or studio that handles recording, editing, and mastering adds to the bill but saves you weeks of work. Get the price in writing before recording starts, with the number of revision rounds spelled out, because fixing a finished recording costs more than recording it right the first time.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Prepare the manuscript for the ear, choose your narrator, record one file per chapter to the store's specification, and upload through ACX for Audible or a distributor for everywhere else. Decide early whether to go exclusive or wide, because that choice shapes everything after it.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Audiobook production services", href: "/audiobook-production" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "How to publish a book on Amazon KDP", href: "/blog/how-to-publish-a-book-on-amazon-kdp" },
      { label: "Book marketing and PR services", href: "/book-marketing-pr" }
    ],
  },
  {
    slug: "how-to-write-a-book-blurb",
    title: "How to Write a Book Blurb That Sells: A Practical Guide for Authors",
    keyword: "how to write a book blurb",
    description:
      "Write a book blurb that turns browsers into buyers: the four-part formula, fiction and nonfiction, length by platform, and the mistakes to avoid.",
    date: "2026-12-10",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Your cover earns the click. Your blurb earns the sale. A reader who finds your book on Amazon sees the cover first, then reads the description, and in about twenty seconds decides whether to buy or move on. That description is your blurb, and learning how to write a book blurb that sells is one of the highest leverage skills an author can develop. It is not a summary of your plot, and it is definitely not a synopsis. It is short sales copy that promises a specific reading experience and leaves a question the reader can only answer by opening the book.",
        ],
      },
      {
        heading: "How to write a book blurb: the four-part formula",
        paragraphs: [
          "Most effective fiction blurbs share one shape, and you can write a rough first draft in ten minutes with it. Write in third person and present tense, which is the convention in nearly every genre, even when the book itself is in first person. The shape has four parts: a hook, a setup, stakes, and a close.",
          "The hook is one bold line that sets the tone and grabs attention, often the core conflict or a striking situation. Something like: the lighthouse has been dark for thirty years, and someone just lit it. The setup introduces the protagonist and what they want, in two or three sentences. Name one main character, or two in a romance, not five. The stakes say what stands in the way and what they lose if they fail. Be specific. Losing everything is weaker than losing the lighthouse and the only family she has left. The close ends on an unresolved question or a turn, never on the answer. Then, if you have room, add one line that tells the reader who the book is for, such as perfect for fans of slow burn romance and found family.",
          "Write the hook last, not first. Most authors get stuck trying to nail the opening line before anything else exists. Draft the middle first, the conflict and the stakes, and the hook usually writes itself once you can see what the book is really about.",
        ],
      },
      {
        heading: "Blurb versus synopsis: know the difference",
        paragraphs: [
          "A blurb sells the promise of the story. A synopsis reveals how the story resolves. Agents and publishers ask for a synopsis to prove your story works structurally, so it walks through the major plot points in order, including the ending. A blurb does the opposite. It opens a question and refuses to close it, because the only way for the reader to get the answer is to buy the book.",
          "If your blurb reads like a book report, you have written a synopsis. Rewrite it. Cut every sentence that explains what happens after the middle of the book, and replace it with a sentence that raises the stakes. The test is simple. After reading the blurb, a stranger should know who the book is about, what they want, what stands in the way, and what they stand to lose. They should not know how it ends.",
        ],
      },
      {
        heading: "The nonfiction blurb works differently",
        paragraphs: [
          "Nonfiction blurbs follow a different logic. Readers are not looking for suspense. They are looking for a promise, and your blurb must answer one question: what will I get from reading this? The shape is problem, promise, credibility, and takeaways. Name the reader's pain point first, and be specific. Vague problems attract nobody. Name the exact problem, such as running your first team meeting without losing the room, not the general idea of leadership.",
          "Then state what the book delivers, the transformation or knowledge the reader walks away with, and why they should believe you. A line about your experience, your research, or the number of people you have helped is enough. Close with three to five specific takeaways, written as plain statements. Bullet points work well here and are standard on Amazon listings. A nonfiction reader buys a result, so sell the result, not the chapters.",
        ],
      },
      {
        heading: "Length and format by platform",
        paragraphs: [
          "One size does not fit all. Different platforms need different lengths. Amazon and other online retailers work best at 150 to 250 words, long enough to hook and to carry a few keywords, short enough to read in under a minute. A back cover on a paperback has less room, about 100 to 150 words, because the cover real estate is limited. Ad copy needs only 20 to 30 words, one sentence of hook and one of stakes. Write the long version first, then cut it down for each platform.",
          "Mind the rules of the store you publish on. Amazon can flag a listing that makes claims you cannot support, that quotes reviews you did not earn, or that stuffs keywords into the description. Keep the language honest, keep the promises in the book itself, and let the blurb describe what the reader will actually find inside. A blurb that overpromises wins one sale and loses the reader for the next book.",
        ],
      },
      {
        heading: "Mistakes that kill a blurb",
        paragraphs: [
          "The most common mistake is giving away the ending. The second is writing a summary instead of a sales pitch, listing events in order instead of building tension. The third is naming too many characters. One protagonist, one problem, one threat. Every extra name dilutes the hook. The fourth is vague stakes. A blurb that says she must risk everything tells the reader nothing, while a blurb that names the exact loss makes them feel it.",
          "The fifth mistake is burying the hook. If the interesting thing about your book is in the third paragraph, most readers never reach it. Put the most striking sentence first and earn the rest. And the last mistake is sounding like everyone else. A blurb that could belong to any book in your genre will sell like any book in your genre. Read five blurbs from the top sellers in your category, then write yours in the voice of your book, not theirs.",
        ],
      },
      {
        heading: "Test the blurb before you publish",
        paragraphs: [
          "Before you publish, test the blurb the way a reader will meet it. Read it out loud and time it. If it takes longer than twenty seconds, cut it. Show it to three people who read your genre and have not read your book, and ask them what they think the book is about and whether they would buy it. If they cannot answer, the blurb is not clear enough. If they would not buy it, the stakes are not high enough.",
          "After launch, the blurb is not fixed. Amazon lets you change the description at any time, so treat it as a living page. If the book is getting clicks but few sales, rewrite the blurb before you spend money on ads. Change one thing at a time, the hook or the close, and watch the sales for a week.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "A good blurb is 100 to 200 words in four parts: a hook, a setup, stakes, and an open close. Fiction sells a question the reader can only answer by buying the book. Nonfiction sells a result. Keep it short, name one character and one threat, never give away the ending, and test it on strangers in your genre before you publish. The blurb is the smallest piece of writing in your book, and it sells more copies than any other page.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Book cover design services", href: "/cover-design-typesetting" },
      { label: "How to market a self-published book", href: "/blog/how-to-market-a-self-published-book" },
      { label: "BookTok author marketing", href: "/booktok-author-marketing" },
      { label: "How to choose a book title", href: "/blog/how-to-choose-a-book-title" },

    ],
  },
  {
    slug: "how-to-publish-a-book-on-ingramspark",
    title: "How to Publish a Book on IngramSpark: A Step-by-Step Guide for Authors",
    keyword: "how to publish a book on IngramSpark",
    description:
      "Get your book into bookshops and libraries with IngramSpark: ISBNs, print specs, wholesale discount, returns, and the step-by-step upload process.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Amazon is where most self-published authors start, but it is not where bookshops shop. If you want your book on a shelf in an independent bookshop, you need a different route. That route is IngramSpark, the self-publishing arm of Ingram, the wholesaler that bookshops and libraries order from every day. Learning how to publish a book on IngramSpark takes a little more preparation than Amazon KDP, because the platform asks for your own ISBN and stricter print files, but the payoff is distribution no other self-publishing platform offers. This guide walks through it in order, with the costs and settings as they stand in December 2026.",
        ],
      },
      {
        heading: "How to publish a book on IngramSpark: the short answer",
        paragraphs: [
          "Create a free IngramSpark account, buy an ISBN for each format of your book, add a new title, enter the book details, choose your print specifications, set your list price, wholesale discount and returns policy, then upload print ready PDF files and approve the proof. That is the whole arc of how to publish a book on IngramSpark.",
          "Two decisions matter more than any others. The wholesale discount decides whether bookshops will stock your book at all, and the returns policy decides whether they will take a chance on an unknown author. Get those two right and the rest is paperwork.",
        ],
      },
      {
        heading: "What IngramSpark is, and what it is not",
        paragraphs: [
          "IngramSpark is not a shop. Readers do not browse it and buy from it. It is a print on demand printer and a distributor. When a bookshop orders a copy, IngramSpark prints it and ships it, and your book appears in Ingram's catalogue, which is where bookshops, libraries and online retailers outside Amazon look when they order stock. That catalogue reaches more than 40,000 retailers, libraries and bookshops around the world.",
          "It is not a replacement for Amazon KDP, and it is not a marketing service. KDP sells your book to readers on Amazon. IngramSpark sells it to the trade. Most authors who want real distribution use both.",
        ],
      },
      {
        heading: "Before you start: four things to have ready",
        paragraphs: [
          "IngramSpark will not let you save a half finished title and come back to the ISBN later, so gather four things before you open the dashboard. First, your own ISBN for each format. IngramSpark does not provide free ISBNs the way Amazon does. In the USA you buy them from Bowker. One ISBN costs 125 dollars and a block of ten costs 295 dollars. Each format needs its own ISBN, so the paperback and the ebook each get one.",
          "Second, a finished manuscript, edited and proofread. Third, a print ready interior PDF built to the PDF/X-1a standard, with all fonts embedded, no transparency and no layers. Fourth, a cover PDF built on IngramSpark's own template for your exact trim size, page count and paper type. Decide your print specs first, because the template is generated from those numbers.",
        ],
      },
      {
        heading: "Step one: create your account and add a title",
        paragraphs: [
          "Go to ingramspark.com and create a free account. You will enter your publisher details, your tax information and your bank details so IngramSpark can pay you. Use your own name or your publishing imprint as the publisher name.",
          "From the dashboard, click Add a New Title and choose print book, ebook, or both. Then enter the title information: title, subtitle, author name exactly as it appears on the cover, description, language, keywords and BISAC categories. Pick at least one BISAC category, and three is better, because categories decide which shelf your book appears on.",
        ],
      },
      {
        heading: "Step two: choose your print specs",
        paragraphs: [
          "Print specs are the physical choices: trim size, binding, paper and ink. The common paperback trim sizes are 5 by 8 inches and 6 by 9 inches, and 6 by 9 is the safer choice because bookshops expect it. Paperback binding is the usual choice for a first book. Hardcover earns more per copy, but bookshops are slower to order one from an unknown author.",
          "For paper, white paper suits most books, while cream paper suits novels and books readers spend a long time with. Colour ink costs far more to print than black and white, so use it only when the book needs it. Every choice changes the print cost, and IngramSpark shows the cost as you go.",
        ],
      },
      {
        heading: "Step three: set the price, the discount, and the returns policy",
        paragraphs: [
          "The wholesale discount is the share of the list price kept by the distributor and the bookshop. IngramSpark lets you set it between 40 and 55 percent in the USA and Canada. Set it at 55 percent if you want bookshops to stock your book, because that is the discount they expect. A lower discount earns you more per copy, but bookshops will not order a book at 40 percent.",
          "The returns policy matters just as much. Bookshops order with far more confidence when they can return unsold copies, so allowing returns, with the option to have returned copies destroyed or shipped back to you, makes your book a much easier yes for a buyer. You pay the print cost of returned copies, but a book nobody can return is a book nobody stocks. Set the list price last, and check that the maths leaves you a royalty on every sale.",
        ],
      },
      {
        heading: "Step four: upload your files and approve the proof",
        paragraphs: [
          "Upload the interior PDF and the cover PDF and let IngramSpark check them. Its file review is the strictest of the self-publishing platforms, which is exactly why its print quality is trusted. The interior must be a PDF built to the PDF/X-1a standard, all fonts embedded, no transparency, no layers and no embedded colour profiles. The cover must match the template for your trim size, page count and paper exactly.",
          "File review takes three to five business days for new print titles. After the files pass, IngramSpark sends you a digital proof to review on screen. Check every page, especially the first and last pages and the spine text, then approve it. Order a printed proof as well. A printed proof catches problems a screen never shows, like paper colour and spine alignment. Once you approve, the title goes live and reaches retailer and library systems within one to two weeks.",
        ],
      },
      {
        heading: "What it costs in 2026",
        paragraphs: [
          "Setting up a title on IngramSpark is free, and file revisions have been free since February 1, 2026, when IngramSpark removed its old setup and revision fees. What you pay now is the print cost of each copy, plus a market access fee of 1.875 percent of the list price on each distributed sale. Your royalty is the list price, minus the wholesale discount, minus the print cost, minus that fee. There is no monthly fee and no minimum print run.",
        ],
      },
      {
        heading: "IngramSpark and Amazon KDP together",
        paragraphs: [
          "Most authors use both platforms, and the combination works well if you set one thing correctly. If you publish the same paperback on KDP and on IngramSpark, turn off KDP's Expanded Distribution, because it puts the same book into Ingram's catalogue through Amazon, and the two listings conflict.",
          "Use the same ISBN on both platforms for the same format, which you can do because you own the ISBN, and use the same list price on both. Readers on Amazon buy the KDP copy. Bookshops in Ingram's catalogue order the IngramSpark copy. You earn from both.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Buy your own ISBNs, create a free IngramSpark account, add your title, choose print specs that bookshops expect, set a 55 percent wholesale discount and allow returns, upload print ready PDFs, approve the digital proof, then order a printed proof. Turn off KDP Expanded Distribution if you publish the same book on Amazon.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
      { label: "How to publish a book on Amazon KDP", href: "/blog/how-to-publish-a-book-on-amazon-kdp" },
      { label: "How to get your book into bookstores", href: "/blog/how-to-get-your-book-into-bookstores" },

    ],
  },
  {
    slug: "how-to-write-a-query-letter-to-a-literary-agent",
    title: "How to Write a Query Letter to a Literary Agent: A Practical Guide for Authors",
    keyword: "how to write a query letter to a literary agent",
    description:
      "Write a query letter that gets your manuscript read: the hook, the pitch, the housekeeping line, and the mistakes that send letters straight to the no pile.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "You finished the manuscript, you edited it, and now you need someone in the publishing world to read it. For most authors aiming at traditional publishing, that someone is a literary agent, and the way in is one page: the query letter. Learning how to write a query letter to a literary agent is worth doing properly, because agents receive hundreds of them every week. A good query does one job: it makes the agent want to read your pages. This guide shows you how to write one, piece by piece.",
        ],
      },
      {
        heading: "How to write a query letter to a literary agent: the short answer",
        paragraphs: [
          "A query letter is a one page email, about 250 to 400 words, with five parts in order: a greeting addressed to the agent by name, one sentence saying why you chose them, a housekeeping line with your title, genre, word count and two comparable titles, two short paragraphs pitching the story, and a brief bio.",
          "The pitch is the heart of it. It introduces one protagonist, what they want, what stands in the way, and what they lose if they fail, and it ends on the stakes, not on the ending.",
        ],
      },
      {
        heading: "What a query letter is, and what it is not",
        paragraphs: [
          "A query letter is a business pitch, not a summary and not your autobiography. Agents use it to judge two things: whether the book fits what they sell, and whether you can write.",
          "It is not a synopsis. A synopsis walks through the whole plot in order, including the ending, so an agent can check the story works structurally. A query does the opposite. It opens a question and refuses to close it, because the only way to get the answer is to read the book.",
        ],
      },
      {
        heading: "Start with the agent, not with your book",
        paragraphs: [
          "Before you write a word of the pitch, pick the agent. Check the agency website for the exact submission requirements, and confirm the agent represents your genre and is open to queries.",
          "Then write one personalised sentence. Reference a book they represented, a title on their manuscript wish list, or something they said in an interview. One sentence is enough, and it does real work: it proves you did your research instead of mass sending the same letter to two hundred agents.",
        ],
      },
      {
        heading: "The hook: two sentences that earn the next paragraph",
        paragraphs: [
          "The first one or two sentences must make the agent want to keep reading. Introduce your protagonist, their situation, and the central conflict. Name a specific person in a specific situation, not a vague one that could describe a thousand books.",
          "Three openings kill a query fast. The rhetorical question is the most recognised one in the slush pile, and it signals inexperience the moment an agent sees it. The catalogue opening names three protagonists, two timelines and a subplot, and buries the book under its own cast. And the slow opening spends a paragraph on backstory before anything happens, and loses the agent before the story starts.",
        ],
      },
      {
        heading: "The pitch: character, want, obstacle, stakes",
        paragraphs: [
          "The pitch runs two short paragraphs, about 200 to 250 words, and it follows one shape: character, want, obstacle, stakes. Introduce the protagonist and what they want. Show the moment everything changes. Name what stands in their way. Then say what they lose if they fail, and be specific. Write it in present tense and third person, which is the convention in nearly every genre.",
          "End the pitch on the stakes, not on the resolution. Never reveal the ending in a query. The agent requests your pages because they need to know what happens next, and if the letter already told them, there is nothing left to be curious about. After reading it, a stranger should know who the book is about, what they want, what stands in the way, and what they stand to lose. They should not know how it ends.",
        ],
      },
      {
        heading: "The housekeeping line and the bio",
        paragraphs: [
          "The housekeeping line is one sentence of facts: title, genre, age category, word count, and one or two comparable titles. Write it like this: my title is a 95,000 word upmarket thriller that will appeal to readers of two recent books in the genre. Round the word count to the nearest thousand, and be specific about genre.",
          "The bio is two to four sentences and only includes what is relevant to why you are the right person to write this book: previous publications, a writing qualification, or direct experience of the world the book is set in. Close with a plain thank you and a note of what is attached or pasted below the letter.",
        ],
      },
      {
        heading: "Comp titles: pick recent books, not famous ones",
        paragraphs: [
          "Comp titles, the comparable books in your housekeeping line, tell the agent where your manuscript fits on the shelf and which audience already exists for it. They are not a claim about quality. They say: here is the shelf this belongs on, and here is roughly how many copies that audience buys. Pick books published in the last two to three years, not older titles.",
          "Pick books that match your tone and audience, not just your plot, and that the agent will know. Never compare yourself to a classic or a blockbuster as your only comp.",
        ],
      },
      {
        heading: "Mistakes that get a query rejected fast",
        paragraphs: [
          "The fastest rejections come from basic errors. Sending a query for an unfinished manuscript is the first, because agents only take finished books. Querying an agent who does not represent your genre is the second. Ignoring the submission guidelines is the third, because it shows you did not read the instructions.",
          "Then there are the writing mistakes. Naming too many characters, so the agent cannot tell who the book is about. Writing a summary that walks through the plot in order instead of building tension. Burying the hook in the third paragraph, where most readers never reach it. And sounding like everyone else: a pitch that could belong to any book in your genre will sell like any book in your genre.",
        ],
      },
      {
        heading: "Before you send: a final check",
        paragraphs: [
          "Before you send, read the letter out loud and time it. If it takes longer than a minute to read, cut it. Check the agent's name is spelled right and the personalisation sentence matches that agent. Then send it to one agent at a time, or in small batches of five to eight, and wait for replies before you send the next batch.",
          "Agents reject good books every day because the book does not fit their list, or because they just signed something similar. If every agent rejects the same letter without asking for pages, the letter is the problem, and rewriting it is cheaper than writing a new book.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "A query letter is one page and about 250 to 400 words: a greeting with the agent's name, one personalised sentence, a housekeeping line with title, genre, word count and recent comp titles, two paragraphs pitching one protagonist against one obstacle with real stakes, and a short bio. Never reveal the ending, never open with a rhetorical question, and research each agent before you send. The letter earns the read. The manuscript earns the offer.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book editing and proofreading services", href: "/editing-proofreading" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "How to write a book blurb", href: "/blog/how-to-write-a-book-blurb" },
    ],
  },
  {
    slug: "how-to-get-book-reviews-as-a-new-author",
    title: "How to Get Book Reviews as a New Author: Honest Ways That Work",
    keyword: "how to get book reviews as a new author",
    description: "Practical, honest ways for a first time author to earn early book reviews on Amazon and Goodreads without breaking the rules.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Every new author hits the same wall. Readers will not buy a book with no reviews, and reviews only come from readers. It feels like a trap, but it is a solvable one. Learning how to get book reviews as a new author is mostly about timing and manners: start before launch day, put the book in front of people who already read your genre, ask plainly for an honest opinion, and never try to buy or swap your way there. This guide walks through what actually works for a first book, and the lines you must not cross.",
        ],
      },
      {
        heading: "How to get book reviews as a new author: the short answer",
        paragraphs: [
          "Build a small advance reader team six to eight weeks before launch, send them a free copy with a clear date and a polite request for an honest review, and make the same request inside the back of your book so ordinary buyers can act on it. Add a handful of genre book bloggers and reader communities, follow up once, then stop chasing. That simple system, done early and honestly, beats every shortcut.",
          "Notice what is not on that list. Paying for reviews, swapping reviews with other authors, and asking family to post five star ratings are all against Amazon rules and can get reviews removed or your account in trouble. Honest reviews take longer, but they stay up and they persuade real readers.",
        ],
      },
      {
        heading: "Why early reviews matter so much",
        paragraphs: [
          "A review is proof that a stranger read the book and had something to say about it. When a reader lands on your page and sees no reviews at all, they have nothing to go on except your cover and blurb, and most will move on to a book that looks lived in. Even a handful of thoughtful reviews changes that first impression.",
          "Reviews also help the stores. Amazon and Goodreads use reader activity as one signal when deciding which books to show similar readers. You do not need hundreds. A steady trickle of genuine reviews in the first few weeks is a strong start.",
        ],
      },
      {
        heading: "Start before launch: build an advance reader team",
        paragraphs: [
          "An advance reader copy, often shortened to ARC, is a free copy of your book given out before or around launch so readers can finish it in time to review near release day. Reading takes time, so this work starts six to eight weeks before you publish, not the week of.",
          "Your team does not need to be big. Ten to thirty readers who genuinely enjoy your genre will do more than two hundred random names. Good places to find them include your email list if you have one, beta readers who gave you useful feedback, reader groups you already take part in, and readers of similar authors who volunteer for advance copies. Ask, do not assume, and make it easy to say no.",
          "When you send the copy, include a short note. Thank them, give the launch date, say where a review would help most, and state clearly that you want their honest opinion and that a mixed review will not upset you. Send the file in a format that is easy to open, with a clean cover and a working table of contents. A messy file quietly costs you reviews.",
        ],
      },
      {
        heading: "Ask inside the book, where readers finish it",
        paragraphs: [
          "The simplest review request is the one inside your own book. Add a short note after the final chapter, before the author bio, thanking the reader and asking them to leave a brief honest review where they bought the book. Keep it to two or three sentences and make it warm rather than needy.",
          "Timing is why this works. The reader has just finished, the story is fresh, and the ask takes them seconds to act on. Many authors skip this page and then wonder why happy readers never say anything. Happy readers are busy. A gentle prompt at the exact moment they close the book is the difference between silence and a review.",
        ],
      },
      {
        heading: "Book bloggers and reader communities",
        paragraphs: [
          "Book bloggers are readers who review in public, usually within one or two genres. Small and mid sized bloggers with a loyal audience are often more reachable, and more useful, than the famous ones. Find bloggers who cover your genre, read their review policy, and follow it exactly. Most policies state what formats they accept, how far ahead to pitch, and whether they are open to requests at all.",
          "Pitch briefly: who you are, title, genre, length, blurb, and an offer of a free copy in their preferred format. Do not attach files they did not ask for, and do not chase more than once.",
          "Reader communities work the same way. Goodreads groups, genre forums and social media reading groups often have threads where authors may offer review copies. Use those threads, and only those threads. Dropping promotional posts where they are not welcome annoys exactly the readers you hope will review you. Take part as a reader first. People review books by authors they recognise as part of the community.",
        ],
      },
      {
        heading: "Know the rules before you ask anyone",
        paragraphs: [
          "Amazon is strict, and its rules protect you as much as they limit you. You may give a free copy in exchange for an honest review. You may not pay for a review in money, gifts or bonuses beyond the copy itself. You may not swap reviews with another author, organise a ring of authors reviewing each other, or ask family members and close friends to review your book. You also may not ask for a positive review, suggest wording, or ask a reader to hide that they received a free copy where a platform asks them to disclose it.",
          "Goodreads is a reader community first, so reviews there tend to be franker and more discussion driven. That is normal and healthy. A blunt three star review that explains who the book suits can sell more copies than a vague five star one, because the next reader trusts it.",
        ],
      },
      {
        heading: "Follow up once, then let go",
        paragraphs: [
          "One gentle reminder near launch, and at most one more after it, is enough for your advance readers. Thank everyone who reviews, whatever they said. Do not argue with a critical review in public, and do not message a reviewer to defend the book. Other readers are watching how you behave, and grace under criticism sells the next book.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Start six to eight weeks before launch with a small advance reader team who love your genre, send a clean free copy with a clear and honest request, and put the same request in the back of the book. Pitch a handful of genre bloggers properly, take part in reader communities as a reader, and follow up once. Never pay, swap or script reviews. Do that, and your first book will not launch into silence.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "BookTok author marketing", href: "/booktok-author-marketing" }
    ],
  },
  {
    slug: "book-launch-checklist-for-authors",
    title: "Book Launch Checklist for Authors: From Three Months Out to Launch Week",
    keyword: "book launch checklist for authors",
    description: "A week by week book launch checklist for authors, covering editing, cover, pre orders, advance readers, launch week and the month after.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "A book launch rarely fails because of one big mistake. It fails because ten small things were left until the last week, and the last week ran out. A book launch checklist for authors fixes that by putting every job in the right order, months before release day, so launch week itself is calm. This checklist works backwards from your publication date, whether you are self publishing or working with a publisher, and it covers the month after launch too, because that is where many good books quietly stall.",
        ],
      },
      {
        heading: "Book launch checklist for authors: the short answer",
        paragraphs: [
          "Three months out, lock the edited manuscript, the cover and the launch date, and start your email list and advance reader team. One month out, finish the print and ebook files, order a printed proof, set up your store listings and pre order, and send advance copies. In launch week, check every listing, email your list, post where your readers are, and ask for honest reviews. In the month after, keep promoting, share the reviews you earn, and start the next book while this one finds its readers.",
          "The goal is not one dramatic day. It is a strong first few weeks, when early sales and reviews help stores show your book to more of the right readers.",
        ],
      },
      {
        heading: "Three months out: lock the foundations",
        paragraphs: [
          "Choose a launch date you can actually meet, and work backwards from it. The most common reason launches slip is a date announced before the book was finished. Your manuscript should be edited and proofread, or firmly booked with an editor who has given you dates, before you commit to a day.",
          "Finalise the cover early, because everything else depends on it. Your store page, your social posts, your advance copies and any adverts all use that cover, and a late redesign throws the whole plan off. The cover must read clearly at thumbnail size and look at home beside other books in your genre.",
          "Write your book description now, while you have time to improve it, and research your categories, keywords and comparable prices so pricing is a decision rather than a guess.",
          "Start or revive your author platform. A simple website with a clear sign up form, and an email list you actually write to, is worth more than a large social following you do not control. Offer new subscribers something useful, such as a bonus chapter or a short story, and mention it in the front and back of the book.",
        ],
      },
      {
        heading: "Six to four weeks out: files, listings and pre orders",
        paragraphs: [
          "Finish production in this window. Format the ebook and the print interior, check the table of contents and chapter breaks, and order a printed proof. Read the proof on paper, slowly. Screens hide problems that paper shows, from widowed lines to a spine that sits slightly wrong.",
          "Sort your ISBNs, one for each format, and double check your metadata: title, subtitle, author name, description, categories and keywords, spelled the same way everywhere. Small inconsistencies here cause listing problems that are tedious to fix after launch.",
          "Set up your listings on the platforms you have chosen, and decide whether to offer a pre order. A pre order gives you a working link to share before release, and early orders count towards your launch. Windows and file deadlines differ by store and change over time, so read each store help page rather than relying on old advice. Upload final files well before any deadline, never on the last day.",
        ],
      },
      {
        heading: "One month out: advance readers and anticipation",
        paragraphs: [
          "Send advance copies to your reader team with clear instructions: the release date, where an honest review would help, and a plain note that you want their real opinion, not praise. Give them enough time to finish. A rushed reader either skips the review or writes a vague one.",
          "Reveal the cover to your email list first, then in public. Share a short extract or the story behind the book. Schedule your launch emails and social posts now, while you are calm, rather than writing them in launch week when everything feels urgent. Book any interviews, podcast spots, newsletter swaps or local events in this window too, because other people calendars fill up.",
        ],
      },
      {
        heading: "Launch week: check, announce, thank",
        paragraphs: [
          "On release day, check every listing yourself. Click the links, look at the cover, read the description, confirm the price and formats are right, and buy or download a copy if you can, to be sure the file readers receive is the final one. Fix anything wrong immediately, before you announce widely.",
          "Then announce, in this order: your email list first, because those readers asked to hear from you, then your social channels, then any groups where self promotion is welcome. Tell people plainly that the book is out, who it is for, and where to get it. Ask early readers for honest reviews, and thank your advance team by name where you can.",
        ],
      },
      {
        heading: "The month after: where launches are really won",
        paragraphs: [
          "Many authors stop promoting after launch week, just as reviews begin to arrive. Keep going for at least a month. Share genuine review quotes with permission, write a guest post or two in your genre, pitch a few more bloggers now that the book is live, and consider a modest price promotion once you have reviews to support it.",
          "Watch your numbers without obsessing. Note which posts and emails led to sales and what reviewers praise or criticise. That shapes your next launch more than general advice.",
          "Finally, start writing the next book, or at least planning it. Nothing markets a first book like a second one coming, and readers who enjoyed this book are the warmest audience you will ever have. Put a note in the back of the book telling them how to hear about it.",
        ],
      },
      {
        heading: "Common checklist mistakes to avoid",
        paragraphs: [
          "Announcing a date before the edit is done, finalising the cover in launch week, uploading files at the last possible moment, and asking for reviews only after release are the four mistakes that cause most launch stress. Every one of them is avoided by starting three months out and working the list in order.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Three months out, lock the book, the cover, the date and your list. One month out, finish files, proof on paper, set up listings and send advance copies. Launch week, check everything, email your list, announce in public and ask for honest reviews. Then keep promoting for a month and start the next book. Work the checklist in order and launch week becomes the easy part.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "BookTok author marketing", href: "/booktok-author-marketing" },
      { label: "Author website design", href: "/author-website-design" },
      { label: "How to get book reviews as a new author", href: "/blog/how-to-get-book-reviews-as-a-new-author" },

    ],
  },
  {
    slug: "how-to-choose-a-book-title",
    title: "How to Choose a Book Title That Sells: A Practical Guide for Authors",
    keyword: "how to choose a book title",
    description: "Learn how to choose a book title readers can remember, search for and click, with simple tests for genre, promise, clarity and Amazon KDP rules.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Your title is often the first thing a reader sees, sometimes before the cover art has even loaded properly. It should hint at the genre, promise something worth reading, and stay in the mind long enough for someone to search for it later. Learning how to choose a book title is not about waiting for a flash of inspiration. It is a practical process, and the best titles usually survive a series of simple tests. This guide walks through those tests so you can judge your shortlist with clear eyes.",
        ],
      },
      {
        heading: "How to choose a book title: the short answer",
        paragraphs: [
          "Start with the reader, not with your favourite line from chapter nine. Write down who the book is for, what feeling or result it promises, and which shelf it would sit on in a bookshop. Then brainstorm widely, at least twenty or thirty options, before you judge any of them. Shortlist five, then put each one through the same checks. Does it signal the genre? Does it make a clear emotional promise? Can a person say it, spell it and type it into a search box after hearing it once? Does it still read well at thumbnail size? Is another well known book already using it?",
          "The title that passes most of those checks, and still sounds like your book, is usually the right one. Cleverness comes last. Clarity, fit and memorability come first.",
        ],
      },
      {
        heading: "Signal the genre before you try to be clever",
        paragraphs: [
          "Readers browse quickly and they use titles as signposts. A romance title tends to promise love, tension or a relationship. A thriller title suggests danger, secrets or a ticking clock. A business book title names a problem or an outcome. When your title sends the wrong signal, two things go wrong at once. The readers who would love your book scroll past, and the readers who do click feel misled, which shows up later in disappointed reviews.",
          "Look at the current bestsellers in your exact category and study their titles as a group. Note the length, the words that repeat, and the tone. You are learning the language your readers already understand.",
        ],
      },
      {
        heading: "Make an emotional promise, not just a label",
        paragraphs: [
          "A strong title promises an experience. For fiction that might be dread, wonder, comfort or the pleasure of a puzzle being solved. For nonfiction it is usually a result, a transformation or relief from a nagging problem. A flat label tells the reader what the book contains. A promise tells them why they should care.",
          "Try finishing this sentence for each option on your shortlist. A reader who picks this up expects to feel, learn or solve the following. If you cannot finish it clearly, the title is probably too vague. If the promise is bigger than the book can honestly deliver, scale it back.",
        ],
      },
      {
        heading: "Keep it sayable, spellable and searchable",
        paragraphs: [
          "Word of mouth still sells books, and word of mouth needs a title people can repeat. Say each option out loud as if you were recommending it to a friend. Then imagine that friend typing it into Amazon or Google from memory. Unusual spellings, invented words with no clue to pronunciation, and very long titles all create friction at exactly the moment interest is highest.",
          "Search each shortlisted title before you commit. Check Amazon, Goodreads and a general web search. Titles cannot usually be protected in the same way as a brand name, but sharing a title with a famous book in your genre will bury yours in search results and confuse readers. A near duplicate is almost as bad. If your search brings up pages of someone else, choose a different title.",
        ],
      },
      {
        heading: "Run the thumbnail test with your cover",
        paragraphs: [
          "Most readers first meet your book as a small image in a row of other small images. Put your title on a rough cover mock up, shrink it to the size it will appear on a phone, and look at it beside real books in your genre. Can you read every word at a glance? Does it stand out without looking like it belongs to a different shelf?",
          "This test often settles arguments. A long poetic title may look beautiful on a full size cover and turn into grey mush at thumbnail size. Shorter titles with strong, concrete words usually survive shrinking best. If you love a longer phrase, consider moving part of it into the subtitle, especially for nonfiction.",
        ],
      },
      {
        heading: "Use the subtitle well, especially for nonfiction",
        paragraphs: [
          "Nonfiction gives you a useful division of labour. The main title can carry the memorable idea, while the subtitle explains who the book is for and what it helps them do. A short, striking title followed by a plain, specific subtitle often beats one long title trying to do both jobs. Fiction can use a subtitle too, mainly to signal a series, a genre or a hook, but keep it honest and brief.",
          " Keep the title and subtitle consistent everywhere, on the cover, title page, listing and metadata.",
        ],
      },
      {
        heading: "Respect the Amazon KDP title rules",
        paragraphs: [
          "If you publish through Amazon KDP, the title field has rules and they are enforced. The title must match the cover and the manuscript. It must not be stuffed with extra keywords, promotional claims or repeated phrases added only to game search. Claims such as bestselling, number one or award winning do not belong in the title, and neither do references to other authors or famous books. Misleading titles can lead to the listing being blocked or the book being removed until you fix it.",
          "The safe approach is simple. Put the real title in the title field, the real subtitle in the subtitle field, and use the separate keyword and category fields for discovery. That is what those fields are for, and using them properly protects your account and your launch.",
        ],
      },
      {
        heading: "Test with real readers before you lock it in",
        paragraphs: [
          "Once you have two or three finalists, test them with people who read your genre. Show the titles without explaining the book and ask what they think each book is about, who it is for, and which one they would click. Then show the cover mock ups and ask again. Listen for confusion as much as praise. If several readers guess the wrong genre, believe them.",
          " A small test will catch blind spots you cannot see after months inside the manuscript. Combine what readers tell you with the other checks, then decide and move on.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Brainstorm widely, then judge your shortlist as a reader would. Signal the genre, promise a feeling or a result, keep it easy to say and search, check for duplicates, and test it at thumbnail size on a real cover mock up. Use the subtitle to add clarity, follow the KDP rules without keyword stuffing or sales claims, and let a few genre readers sense check the finalists. Do that, and your title will help the right readers find the book you actually wrote.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
    ],
  },
  {
    slug: "booktok-marketing-for-authors",
    title: "BookTok Marketing for Authors: How to Sell Books on TikTok in 2026",
    keyword: "BookTok marketing for authors",
    description: "A realistic guide to BookTok marketing for authors in 2026, covering genres that work, profile setup, content that sells and honest expectations.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "BookTok, the book corner of TikTok, has changed how many readers discover their next read. A thirty second video of someone reacting to a plot twist can send a backlist title up the charts, and unknown authors can find their first real audience there. BookTok marketing for authors works best when you treat it as a community to join rather than a billboard to shout from. This guide explains which books suit the platform, how to set up your profile, what to post, and what to honestly expect.",
        ],
      },
      {
        heading: "BookTok marketing for authors: the short answer",
        paragraphs: [
          "Set up a clear author profile that names your genre and your book. Post short, specific videos built around tropes, hooks and reader feelings rather than general promotion. Show the book, talk like a reader, and give people a reason to comment. Post consistently for months, engage with other readers and creators, and send interested viewers to a tidy link page where buying takes one tap.",
          "The hard part is patience. Most authors who do well posted many ordinary videos before one travelled. Plan for a steady rhythm you can keep.",
        ],
      },
      {
        heading: "Which genres work best on BookTok",
        paragraphs: [
          "Some genres have a natural advantage because their readers are already there in large numbers. Romance and romantasy lead the way, followed closely by fantasy, thriller and mystery, and young adult fiction. Horror, science fiction, contemporary fiction and memoir can also do well when the hook is strong. Readers in these communities share recommendations constantly, build reading lists together, and love talking about tropes, couples and endings.",
          " Business, academic and technical books rarely find the same ready made audience. Whatever your genre, search your comparable titles on TikTok first. If readers are posting about books like yours, there is a conversation to join. If nobody is, your time may be better spent elsewhere.",
        ],
      },
      {
        heading: "Set up a profile that turns viewers into buyers",
        paragraphs: [
          "When a video does well, people visit your profile to decide whether you are worth following and whether your book is for them. Make that decision easy. Use a clear photo or your book cover, state your genre and the kind of stories you write in the bio, and pin your best videos at the top. One pinned video should introduce you and your book in under a minute. Another should answer the questions readers always ask, such as whether the book is a standalone or part of a series.",
          "Use the link in your bio wisely. Send people to one clean page with your book, your other titles and a way to join your email list. Every extra step between watching and buying loses readers, so keep the path short and check that every link works on a phone.",
        ],
      },
      {
        heading: "Content that actually sells books",
        paragraphs: [
          "The videos that sell books usually lead with a hook in the first two seconds. That might be a trope reveal, a dilemma from the story, a line that captures the tension, or a direct promise to a specific kind of reader. Viewers decide almost instantly whether to keep watching, so do not waste the opening on a slow introduction. Start with the interesting part, then explain.",
          "Trope based content works because readers shop by taste. Naming the ingredients of your story, such as enemies to lovers, a found family, a haunted house or an unreliable narrator, helps the right readers recognise their book. Pair that with honest emotion. Show the book in your hand, talk about the scene you loved writing, read a short extract, or react to a reader comment. Polished adverts tend to underperform on TikTok. A real person who clearly loves books tends to do better.",
          " Rotate formats so you do not run dry: trope reveals, behind the scenes moments, cover reveals, genre recommendations and reader questions. Recommending other authors builds goodwill and tells the platform which readers should see you.",
        ],
      },
      {
        heading: "Posting rhythm and staying consistent",
        paragraphs: [
          "Consistency matters more than perfection. A rhythm many authors can sustain is three to five videos a week, filmed in one batching session, with captions added so the videos work without sound. Use a small set of relevant hashtags that readers in your genre actually use, and write a plain caption that invites a reply. Asking a genuine question gives people something to comment on, and comments help a video reach more readers.",
          "Study your own numbers without obsessing over them. Note which hooks kept people watching, which topics brought comments, and which videos sent people to your profile. Make more of what works and quietly drop what does not. Growth on TikTok is rarely a straight line. Flat weeks followed by a sudden jump is normal, which is why quitting after ten videos tells you nothing.",
        ],
      },
      {
        heading: "Creator partnerships and paid promotion",
        paragraphs: [
          "Working with BookTok creators is the other main route. Some creators accept free copies and post honest reactions if they enjoy the book. Others charge for sponsored posts, and prices vary widely with audience size and engagement, so always agree the deliverable, timing and disclosure in writing before you send anything. A smaller creator whose followers read exactly your genre is often worth more than a large account with a general audience.",
          "Be careful with expectations and with rules. Paid posts should be disclosed as advertising where the platform requires it, and no honest creator can guarantee sales. Judge a partnership by whether it put your book in front of the right readers and started real conversations, not by whether it produced an instant chart position. Many authors do best by combining steady organic posting with a handful of thoughtful creator relationships built over time.",
        ],
      },
      {
        heading: "Honest expectations before you start",
        paragraphs: [
          "BookTok can sell books, sometimes a great many, but it is not a vending machine. Most videos reach a modest number of people. A few reach further. Very occasionally one breaks out, and even then the sales depend on the book being easy to buy, well presented and right for the readers who saw it. A strong cover, a clear blurb and early reviews matter just as much when attention arrives.",
          " Think of BookTok as community building that sometimes produces sales spikes. The reader relationships you build have value beyond any single video, especially when you publish your next book. Authors who genuinely take part tend to last. Authors who only appear to promote tend to be ignored.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Check that your genre has an active readership on TikTok, set up a profile that makes buying easy, and post short videos led by hooks and tropes that help the right readers recognise your book. Keep a rhythm you can sustain for months, join the community as a reader, and consider creator partnerships with clear agreements and modest expectations. BookTok marketing for authors rewards patience and authenticity far more than polish. Start small, learn from your numbers, and let the community grow around the books.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book cover design and typesetting", href: "/cover-design-typesetting" },
      { label: "BookTok author marketing", href: "/booktok-author-marketing" },
      { label: "Author website design", href: "/author-website-design" },
      { label: "How to self publish a romance novel", href: "/blog/how-to-self-publish-a-romance-novel" },

    ],
  },
  {
    slug: "how-to-get-an-isbn-for-your-book",
    title: "How to Get an ISBN for Your Book: Costs, Free Options and Steps",
    keyword: "how to get an ISBN for your book",
    description: "A plain guide to how to get an ISBN for your book in the US and UK, what Bowker and Nielsen charge, when a free platform ISBN is fine, and the steps to assign one.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Learning how to get an ISBN for your book sounds like dull admin, and honestly it is. It quietly affects where your book can be sold, whose name appears as publisher, and how easily bookshops can order it. The process itself takes less than an hour once you know which route fits your plans. This guide covers what an ISBN does, where to buy one in the US and UK, what it costs, when a free platform ISBN is fine, and the mistakes first time authors make.",
        ],
      },
      {
        heading: "What an ISBN is and why your book needs one",
        paragraphs: [
          "An ISBN, short for International Standard Book Number, is a thirteen digit identifier for one specific edition of a book. Bookshops, libraries, wholesalers and online retailers all order and track books by ISBN. If two books share a title, and plenty do, the ISBN tells their systems apart.",
          "Each format gets its own number. Your paperback needs one, your hardcover needs a different one, and your ebook and audiobook each need their own if you assign ISBNs to them. A new edition with major changes also gets a fresh number, while a simple reprint of the same edition keeps the old one. Kindle ebooks are the main exception, since Amazon assigns its own ASIN and does not require an ISBN, although many authors still assign one so the ebook edition is recorded consistently everywhere else.",
        ],
      },
      {
        heading: "How to get an ISBN for your book, step by step",
        paragraphs: [
          "Start by counting your formats. List every edition you genuinely plan to publish in the next year or two, because that decides whether a single number or a block makes sense. Then choose your publisher name, sometimes called your imprint. This is the name that will appear as publisher of record wherever the book is listed. It can simply be your own name or a small business name you trade under. Pick something you are happy to keep, and use it consistently on every platform.",
          "Next, buy from the official agency for the country where you, the publisher, are based. This is the part people get wrong. It does not matter where your readers live or where the book will be sold. In the United States the agency is Bowker, and you buy through its MyIdentifiers site. In the UK and Ireland the agency is Nielsen. In Canada, ISBNs are free to eligible publishers through the national agency, which is worth knowing before a Canadian author pays a US company by mistake.",
          "Once you have your numbers, assign one to each format inside your agency account. You enter the title, author name, format, publication date and price details against that number, and that record is what feeds into the trade databases. Then put the ISBN on the copyright page of each edition, enter it when you upload your files to your printer or distributor, and make sure the title, author and imprint details match exactly everywhere. Small mismatches between your agency record and your upload are a common reason a platform blocks a book at the final step.",
        ],
      },
      {
        heading: "What an ISBN costs in the US and UK",
        paragraphs: [
          "In the US, Bowker currently charges 125 dollars for a single ISBN, 295 dollars for a block of ten, 575 dollars for a block of one hundred, and 1,500 dollars for a block of one thousand. The maths pushes most authors towards the block of ten. Three singles would cost 375 dollars, which is more than the ten pack, and unused ISBNs never expire. If you plan a paperback, a hardcover and an ebook for one book, and there is any chance of a second book, the block of ten is usually the sensible buy.",
          "In the UK, Nielsen charges 93 pounds for one ISBN, 174 pounds for ten, and 387 pounds for one hundred, with prices including VAT. Again the block of ten works out far cheaper per number than buying singles. Print books also need a barcode on the back cover, which is simply the ISBN rendered as scannable bars. Bowker sells a single ISBN with a barcode for 150 dollars, but many print on demand platforms generate the barcode for you free of charge when they lay out the cover, so check before you pay extra for one.",
        ],
      },
      {
        heading: "Free ISBNs from KDP and IngramSpark: the honest trade off",
        paragraphs: [
          "Amazon KDP will give you a free ISBN for a paperback or hardcover, and IngramSpark offers a free option too. For plenty of authors this is genuinely fine. If you only ever plan to sell that print edition through Amazon, taking the free number saves real money and nothing bad happens.",
          "The trade off is control. A free KDP ISBN lists the publisher as Independently published, it only works on KDP, and it cannot move with you to another platform. If you later want the same paperback distributed through IngramSpark so bookshops can order it, you will need your own ISBN and effectively a new edition listing, which can split your reviews and sales history across two listings. IngramSpark only accepts ISBNs where you are the publisher of record, so a cheap resold number registered to someone else will not work there either. Buying your own ISBN from the official agency is what keeps every door open.",
          "A useful rule of thumb: if this book is a one off, Amazon only, and budget is tight, take the free ISBN and spend the money on editing and a cover instead. If you are building a series, an author brand, or any plan that involves bookshops, libraries or multiple distributors, buy your own block early. It is much cheaper than untangling listings later.",
        ],
      },
      {
        heading: "Common ISBN mistakes to avoid",
        paragraphs: [
          "The first is buying from a reseller website that looks official. Plenty of sites sell single ISBNs at tempting prices, but those numbers are registered to the reseller, not to you, so their company appears as your publisher and the number may not be accepted by distributors who require you to be publisher of record. The second mistake is reusing one ISBN across formats to save money. A paperback and an ebook sharing a number creates chaos in ordering systems and can get listings merged or rejected.",
          "The third is leaving it until upload day. Agency accounts are quick to set up, but you want the number assigned and printed on your copyright page before your files are final, not after. Sort the ISBN when you commission the cover, since the barcode area on the back cover depends on it, and the whole publication process runs more smoothly.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Count your formats, choose your imprint name, and buy from the official agency in your country, Bowker in the US and Nielsen in the UK. A block of ten is usually the best value, a free platform ISBN is fine for an Amazon only book, and every format needs its own number. If you would rather hand the whole publishing setup to a team, our publishing and distribution service covers ISBN assignment, formatting, cover design and getting your book listed properly from day one.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Self-publishing services", href: "/services" },
      { label: "How to copyright a book", href: "/blog/how-to-copyright-a-book" },

    ],
  },
  {
    slug: "how-to-price-your-ebook-on-amazon-kdp",
    title: "How to Price Your Ebook on Amazon KDP: Royalty Bands Explained",
    keyword: "how to price your ebook on Amazon KDP",
    description: "A practical guide to how to price your ebook on Amazon KDP, covering the 70 percent royalty band, delivery fees, genre price points and simple tests that find your best price.",
    date: "2026-12-11",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Working out how to price your ebook on Amazon KDP looks like a five minute job at the end of the upload process, which is exactly why so many authors get it wrong. The price you pick decides which royalty rate Amazon pays you, how your book looks next to competing titles, and whether a promotion later is even possible. Price too high and you can earn less per sale than a cheaper book. Price too low and you need five times the readers just to stand still. This guide explains the royalty bands in plain numbers, what readers in each genre expect to pay, and a simple way to test your way to the right price.",
        ],
      },
      {
        heading: "The royalty bands that decide everything",
        paragraphs: [
          "KDP offers two royalty options for ebooks. The 35 percent option works at almost any list price, from 99 cents upwards, with no extra fees. The 70 percent option pays double the rate, but only when your ebook is priced inside a set band. For years that band on Amazon.com ran from 2.99 to 9.99 dollars. In July 2026 Amazon raised the ceiling, so the 70 percent band now runs from 2.99 to 12.99 dollars. A lot of pricing advice online still quotes the old ceiling, so check the date on anything you read.",
          "The cliff edge matters. An ebook priced at 12.99 dollars on the 70 percent option earns roughly 8.90 dollars a copy before the small delivery fee. Push the price to 14.99 dollars and you fall onto the 35 percent option, earning about 5.25 dollars a copy. You charged the reader more and kept less. At the bottom end, a 99 cent ebook earns 35 cents a copy, while a 2.99 dollar ebook on the 70 percent option earns around 1.90 dollars. The 99 cent book has to sell more than five copies to match one sale at 2.99 dollars, which is why 99 cents works as a short promotion and rarely as a permanent price.",
        ],
      },
      {
        heading: "The delivery fee most authors forget",
        paragraphs: [
          "The 70 percent option is not quite 70 percent. Amazon deducts a delivery cost based on your file size before working out your share, currently 15 cents per megabyte on Amazon.com. For a normal novel with a file around one or two megabytes, that is a few cents and barely worth worrying about. For a picture book, cookbook or illustrated guide with a file of twenty megabytes, the delivery fee reaches three dollars a sale, which can wipe out most of the royalty on a mid priced ebook.",
          "The fix is simple and happens before pricing. Compress your images properly when you build the ebook file, keep them at the size readers actually need, and check the file size KDP reports on the pricing page. A lean file earns more at every price point, and it downloads faster for readers too.",
        ],
      },
      {
        heading: "How to price your ebook on Amazon KDP by genre",
        paragraphs: [
          "Once you are safely inside the 70 percent band, the right price depends on what readers in your genre are used to paying. Most genre fiction sits between 2.99 and 5.99 dollars, with series authors often pricing the first book lower to pull readers in and later books a little higher. Literary fiction and serious nonfiction commonly sit between 6.99 and 9.99 dollars, and business or professional titles can now use the space up to 12.99 dollars while keeping the 70 percent rate, which was not possible before the band changed.",
          "Do not guess in a vacuum. Search Amazon for the ten books most similar to yours in genre, length and author profile, and note their ebook prices. Readers compare your book against that shelf, not against the whole store. Sitting inside the range they expect signals that your book belongs there. Sitting far below it can signal low quality, and sitting far above it needs a reason, such as an established name or a specialist topic with few alternatives.",
        ],
      },
      {
        heading: "Set the ebook and print prices together",
        paragraphs: [
          "The 70 percent option also requires your ebook list price to be at least 20 percent below the list price of any print edition of the same book on Amazon. So a 12.99 dollar ebook needs a paperback priced at roughly 16.24 dollars or more. Authors who price the ebook first and the paperback second sometimes find one price quietly forcing the other to change. Decide both numbers in the same sitting, with the print edition priced to cover its printing cost and still leave a margin.",
          "If you publish wide on Apple Books, Kobo or Barnes and Noble as well, keep the ebook price consistent across stores. Amazon price matches, and if it finds your ebook cheaper elsewhere it may lower your Amazon price for you, which can drop you out of the 70 percent band without you noticing.",
        ],
      },
      {
        heading: "Promotions, countdown deals and price testing",
        paragraphs: [
          "If your ebook is enrolled in KDP Select, a Kindle Countdown Deal lets you drop the price for up to seven days while keeping the 70 percent royalty, so a 99 cent deal pays about 69 cents a copy instead of 35 cents. Your regular price needs to have been steady for the thirty days before the deal, which is another reason to choose a sensible everyday price rather than changing it every week.",
          "Treat your first price as a starting point, not a life sentence. Ebook prices can be changed in minutes, so run a simple test. Hold a price for at least two to four weeks, note your sales and royalty income, then try one step up or down and compare the income, not just the units. A price that sells slightly fewer copies can easily earn more money. Change one thing at a time, avoid testing during a launch spike or a promotion, and give each price enough days to produce numbers you can trust.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Price inside the 2.99 to 12.99 dollar band to keep the 70 percent royalty, watch your file size so delivery fees stay small, sit where your genre expects, and set the print price alongside the ebook price. Then test in small steps and follow the income. If you would like help with pricing, formatting and launching your ebook properly, our publishing team can handle the setup with you.",
        ],
      },
    ],
    serviceLinks: [
      { label: "Book publishing and distribution", href: "/publishing-distribution" },
      { label: "Book marketing and PR services", href: "/book-marketing-pr" },
      { label: "Amazon KDP publishing services", href: "/amazon-kdp-publishing-services" }
    ],
  },
  {
    "slug": "selling-film-rights-to-your-book",
    "title": "You Deserve Each Other and the Hard Lesson in Selling Film Rights to Your Book",
    "keyword": "selling film rights to your book",
    "description": "What the December 2026 row over the You Deserve Each Other film teaches authors about selling film rights to your book, from options and creative consultation to reversion clauses.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Selling film rights to your book sounds like the dream ending. A producer calls, a streaming service wants your story, and suddenly the novel you wrote at the kitchen table might reach millions of people. The row that broke out in December 2026 over the film version of You Deserve Each Other is a useful reminder that the dream comes with fine print. Author Sarah Hogle told readers she was heartbroken by how much of her 2020 romantic comedy had been changed for the screen, and she called selling the rights a naive leap of trust. NextGen Book Publishers has no association with that book or that film. We are using the story only because it shows, in public, the questions every author should ask before signing anything.",
          "None of this means refuse a film offer. A good adaptation can bring new readers and lift your whole backlist. It means understanding what you are selling, what control you keep, and what happens if the project stalls, before you talk to an agent or a publishing lawyer."
        ]
      },
      {
        "heading": "What selling film rights to your book actually means",
        "paragraphs": [
          "Film and television rights are often called dramatic rights or adaptation rights. They are separate from the right to publish your book. When you grant them, you are giving a producer or studio permission to turn your story into a film, a series, or another screen version. You normally keep your book, your publishing income, and the right to keep selling copies. What changes hands is the screen version of the story, and that can be a much wider bundle than authors expect.",
          "Read the list of rights slowly. A deal might cover film only, or it might also cover television, streaming, sequels, remakes, spin offs, and sometimes stage or audio versions. Each extra right you hand over is one you cannot sell again later. If a producer only needs a film, there is little reason to give away every possible screen format forever. The same care applies to territory and time. Worldwide rights for decades are worth more than a narrow licence, and the price and protections should reflect that."
        ]
      },
      {
        "heading": "Options come first, purchases come later",
        "paragraphs": [
          "Most book to screen deals start with an option, not an outright sale. The producer pays an option fee for the exclusive right to develop your book for a set period, commonly twelve to twenty four months, sometimes with a paid renewal. During that time they hire a screenwriter, attach actors or a director, and try to raise finance. Nobody else can shop your book for the screen while the option runs, which is why the fee and the clock both matter.",
          "If the project gets the green light, the producer exercises the option and pays the purchase price agreed in the contract. That price is often linked to the production budget, with a floor so you are not left with a tiny sum on a small budget, and sometimes a ceiling as well. If the option expires without a film being made, the rights should come back to you so another producer can try. An option is not a promise that a film will happen. Plenty of optioned books never reach a camera, so treat the option fee as real money for real exclusivity, not as a down payment on fame.",
          "Fees vary enormously. Guides for independent authors often mention option fees from a few hundred dollars to several thousand, with far larger sums for bestsellers. Judge the whole package, not the headline. A modest fee with a short option and your other rights protected can beat a flashy fee that ties the book up for years."
        ]
      },
      {
        "heading": "Creative control is the part authors feel most",
        "paragraphs": [
          "This is where the You Deserve Each Other story stings. Hogle said the trailer showed characters who felt like strangers to her, even though the title and basic premise remained. Whether readers end up loving the film is a separate question. The lesson for authors is simpler. Unless your contract gives you a say, the screen version can change plot, characters, setting, tone, and ending, and you may only learn the details when the public does.",
          "Full creative control is rare, especially for a first deal, and studios will push back hard against an author veto over casting or the script. Consultation rights are more realistic. That might mean you are shown the screenplay, consulted on major changes, or invited to comment on casting, without the final decision resting with you. Some authors negotiate approval over a small number of sensitive points, such as how a real person is portrayed in a memoir adaptation. Whatever you agree, get the exact wording in the contract. A warm promise in a meeting is not a right.",
          "Settle your credit and public role too. Authors usually want a clear based on the book credit, and you should know whether you must promote the film, and whether a publicity clause limits what you can say if you dislike the result. That is far easier to raise before money changes hands."
        ]
      },
      {
        "heading": "Check who owns the rights before you pitch",
        "paragraphs": [
          "Self published authors usually start with an advantage, because they kept their rights when they published. If you signed with a traditional or hybrid publisher, check your agreement for subsidiary rights, dramatic rights, and motion picture clauses. Some contracts reserve film rights to the author, some share the income, and some give the publisher the right to handle the sale. A literary agent may also have a claim under your agency agreement. Pitching a book you do not control wastes everyone time and can create a legal mess.",
          "Keep a simple rights record for every title, noting who controls each right and when any option expires. That one page saves confusion years later. If the contract language is unclear, a short review by a publishing lawyer is money well spent before you negotiate."
        ]
      },
      {
        "heading": "Questions to ask before you sign",
        "paragraphs": [
          "Ask who is really buying. Is it a studio, a streamer, an established producer, or a new company with no track record? Ask what they loved about the book and what they plan to change, and listen for whether they talk about your story or only about a market trend. Ask how long the option runs, what a renewal costs, what triggers the purchase price, and when rights revert if nothing is produced. Ask about sequels and remakes, because a throwaway clause there can follow you for decades.",
          "Then ask about the money in full. When is each payment due, and are there bonuses tied to release? Film profit definitions are famously slippery, so a clear fixed payment is usually worth more than a vague share of profits. These are the normal questions a good agent asks on every deal.",
          "If you are still at the publishing stage, protect your future options now. Keep your rights where you can, publish a polished book with a strong cover and clean metadata, and build the reader base that makes producers notice. Our publishing and distribution team can help you launch the book properly, and our marketing team can help more readers find it. A loved book is your best calling card."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Book publishing and distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Book marketing and PR services",
        "href": "/book-marketing-pr"
      }
    ]
  },
  {
    "slug": "how-to-write-a-memoir",
    "title": "How to Write a Memoir: Pick One Slice of Life and Tell It Well",
    "keyword": "how to write a memoir",
    "description": "A practical guide to how to write a memoir, from choosing one slice of life and listing scenes to handling real people fairly and revising for readers.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to write a memoir starts with a small act of honesty. Your whole life will not fit in one book, and it does not need to. A memoir is one slice of a life, told as a story, in service of one idea. That is what separates it from an autobiography, which tries to record everything. Readers do not come to a memoir for a complete timeline. They come because one part of your experience speaks to a question they are carrying in their own life.",
          "That is good news. You do not need to be famous. You need a clear thread, scenes you remember in detail, and the willingness to look at what they meant."
        ]
      },
      {
        "heading": "Find the one question your memoir answers",
        "paragraphs": [
          "Start by writing one sentence that holds the book together. It might be about rebuilding after a business failed, caring for a parent, leaving a faith, surviving an illness, or learning a trade late in life. Notice that each of those is a stretch of life with a beginning, a pressure, and a change. If your sentence tries to cover childhood, career, marriage, and retirement all at once, it is still a life summary rather than a memoir.",
          "Three questions help narrow it down. What did I go through? What did I figure out that nobody told me at the time? What would I say to someone standing where I stood at the start? The overlap between those answers is usually your book. Keep that sentence somewhere visible while you draft. Every scene you include should push the question forward, complicate it, or show its cost. Scenes that do none of those things may be true and still belong in a different book."
        ]
      },
      {
        "heading": "List scenes, not just memories",
        "paragraphs": [
          "Once you know the slice, spend a week listing scenes rather than writing chapters. A scene has a place, people, and something happening. The hospital corridor where you got the news is a scene. A general feeling that those years were hard is not. Aim for fifteen to twenty five scenes that carry the story, each noted in a line or two with one detail you can still see or hear. That list, roughly ordered, is the skeleton of your book.",
          "Gather evidence as you go. Photos, letters, journals, and old calendars pin down dates memory blurs, and people who were there may remember things differently. Small verified details make the writing feel solid.",
          "Most published memoirs land somewhere between fifty thousand and ninety thousand words. That sounds huge until you break it down. Five hundred words a day, five days a week, gives you a first draft in roughly seven months. One scene at a time is a pace real people with jobs and families can actually keep."
        ]
      },
      {
        "heading": "How to write a memoir with a structure that holds",
        "paragraphs": [
          "Chronological order is the default for a reason. It is the easiest structure to write and the easiest for readers to follow. Start where the slice of life starts, move through the pressure and the turning points, and end where the change becomes clear. If your story has a natural build, do not complicate it.",
          "A frame structure opens at the decisive moment, then loops back to show how you got there. This buys instant tension, but you must return to that moment with new understanding. A braided structure alternates two timelines, such as the journey and the earlier loss behind it. It is powerful, but readers must always know which strand they are in.",
          "Whichever shape you choose, open inside a moment rather than with a summary of your background. Put the reader in a place, with a person, facing something. Background can arrive later, in small pieces, when the reader actually needs it. The first page makes a promise. The rest of the book keeps it."
        ]
      },
      {
        "heading": "Write scenes, then add the reflection",
        "paragraphs": [
          "Memoir lives in the gap between what happened and what you understand now. Good pages move between the two. First, write the scene as the younger you lived it, with dialogue, action, and sensory detail. Then step back, briefly, and let the older you say what it meant. Too much scene with no reflection reads like a diary. Too much reflection with no scene reads like an essay about a life the reader never gets to see.",
          "Dialogue in a memoir is reconstructed, and readers understand that. Nobody carries a transcript of a conversation from twenty years ago. Rebuild it faithfully, in the way that person actually spoke, and keep it true to the substance of what was said. Do not invent events, merge people into one character without saying so, or sharpen a quote to make someone look worse. If you change names or compress timelines, say so in a short author note. That small honesty builds trust for everything else in the book."
        ]
      },
      {
        "heading": "Handle real people with care",
        "paragraphs": [
          "Real people did not volunteer to be in your book, including the ones you love. Decide early how you will treat each person. Changing names and identifying details protects people who play a small part, and it is standard practice. Write about what people did rather than diagnosing what they are. The first is your story to tell. The second invites argument and, in the worst cases, legal trouble.",
          "Truth is your best protection, but it is not the only consideration. Laws on defamation and privacy differ between the US and the UK, and this guide is not legal advice. If your memoir makes serious claims about a living, identifiable person, have a publishing lawyer read the manuscript before it goes out. A few difficult conversations with family before publication are also far better than a shocked phone call after it."
        ]
      },
      {
        "heading": "Revise like a reader, then get professional eyes",
        "paragraphs": [
          "Finish the draft before you judge it. Then put it away for a few weeks and read it as a stranger would. Mark where you get bored, where you explain the same lesson twice, and where a scene earns its place or does not. Cut bravely. The scenes you love most are sometimes the ones serving your memory rather than your reader.",
          "After your own revision, professional editing works in layers. A developmental edit looks at structure, pacing, and whether the thread holds. Copy editing and proofreading clean up sentences, consistency, and typos. Memoir needs the first layer more than most genres, because the author is too close to the material to see the shape clearly. If writing it alone feels too much, a ghostwriter can interview you and draft in your voice, which is how many busy founders and professionals get their story told. Our ghostwriting team and our editing and proofreading team both work with memoir authors at exactly this stage.",
          "Your life does not need to be remarkable for your memoir to matter. It needs one honest question, scenes told in detail, and care for the people inside it. Pick the slice, list the scenes, and write the first one this week. The book grows from there, one true page at a time."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Ghostwriting services",
        "href": "/ghostwriting"
      },
      {
        "label": "Editing and proofreading services",
        "href": "/editing-proofreading"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      },
      { "label": "How to publish a memoir", "href": "/blog/how-to-publish-a-memoir" }
    ]
  },
  {
    "slug": "how-to-copyright-a-book",
    "title": "How to Copyright a Book: What Authors Own and What Registration Adds",
    "keyword": "how to copyright a book",
    "description": "A plain guide to how to copyright a book, covering automatic protection, US registration, the copyright page, and the mistakes that weaken your claim.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are searching for how to copyright a book, here is the reassuring short answer. In the United States, the United Kingdom, and most other countries, you already own the copyright the moment your words are saved in a file or written on paper. There is no form to complete and no fee to pay for that basic protection to exist. What you can choose to do, and what many authors mean by the question, is register the copyright. Registration is optional, but in the US it gives you practical legal advantages if someone copies your work. This guide explains the difference in plain language, so you can protect your book without paying for myths. It is general information, not legal advice."
        ]
      },
      {
        "heading": "How to copyright a book starts automatically",
        "paragraphs": [
          "Under the Berne Convention, which the US, the UK, the EU, Canada, and Australia all belong to, copyright arises automatically when an original work is fixed in a tangible form. A saved manuscript counts. So does a printed draft. You do not need to publish first, and you do not need a symbol on the page for the right to exist, although putting a notice in the book is still standard practice and costs nothing.",
          "In the US and the UK, protection generally lasts for the life of the author plus seventy years, though the details differ for joint works and works made for hire. The author is normally the first owner. That matters if you hire help. A ghostwriter, illustrator, or photographer may own their contribution unless your written agreement says otherwise, so settle ownership in writing before work begins, not after the book is selling. Our ghostwriting team works on that basis, with rights agreed up front.",
          "Keep simple evidence of your authorship as you go. Dated drafts, notes, and version history in your writing software all help show the work is yours."
        ]
      },
      {
        "heading": "Why US authors still register",
        "paragraphs": [
          "If protection is automatic, why register at all? In the US, registration with the Copyright Office creates a public record of your claim and is generally required before you can bring a copyright infringement lawsuit over a US work. Registering promptly, ideally before publication or within three months of it, can also preserve your ability to seek statutory damages and legal fees if you ever have to enforce your rights. Without timely registration, recovering money from an infringer can be much harder, even when you are clearly in the right.",
          "In the UK there is no official copyright registration system, and you should be wary of anyone selling you one. UK authors rely on automatic protection, dated records of drafts, and, where needed, a solicitor. The same caution applies in the US. Only the Copyright Office registers US copyrights. Services that charge large fees to file a simple form on your behalf are rarely necessary for a single book."
        ]
      },
      {
        "heading": "Registering step by step",
        "paragraphs": [
          "First, finish the version you intend to publish. Registering a rough draft and then changing half the book creates a messy record. Most authors register shortly before launch or soon after publication, once the text is final. Decide what you are registering too. The text is one thing. Cover art and illustrations are separate contributions, and if someone else created them, your agreement with that person should say who owns what.",
          "Next, apply online through the US Copyright Office at copyright.gov, using its electronic registration system. A book is filed as a literary work. You will enter the title, the author, the copyright claimant, and whether the work is published or unpublished, then pay the fee and upload a copy of the book as your deposit. At the time of writing, the online fee is 45 dollars for a qualifying single author, single work application and 65 dollars for the standard application, but fees change, so confirm the current figure on the Copyright Office website before you file.",
          "Choose the application honestly. The single application suits one author who also owns the work and did not create it as a work made for hire. Co authors, hired contributors, and business claimants usually belong on the standard application. Small inaccuracies can be corrected, but deliberate shortcuts cause trouble later, so take the extra ten minutes. Processing takes months, not days. Your effective date of registration is the day the office receives your complete application, fee, and deposit copy, which is why filing promptly matters more than waiting for the certificate."
        ]
      },
      {
        "heading": "The copyright page and Amazon",
        "paragraphs": [
          "Every published book should carry a copyright page, usually on the back of the title page. A typical page shows the copyright symbol, the year of first publication, and the name of the owner, followed by a short statement that no part of the book may be reproduced without permission, and any permissions contact. It is not what creates your copyright. It tells readers, retailers, and potential copiers exactly who owns the work.",
          "Amazon KDP does not register your copyright, and you cannot register it through KDP. When you publish there, you confirm that you hold the necessary publishing rights, and you keep ownership of your book. If you want US registration, you apply separately to the Copyright Office. The same applies to other retailers and distributors. Publishing a book and registering its copyright are two different jobs, and only one of them happens on a retailer dashboard."
        ]
      },
      {
        "heading": "If someone copies your book",
        "paragraphs": [
          "Piracy and plagiarism are different problems. Piracy is unauthorised copying and distribution, often of the whole ebook. Plagiarism is passing off your words as the work of someone else. In both cases, gather evidence first. Save links, screenshots, and dates before you contact anyone, because pages disappear quickly once a complaint lands.",
          "For material hosted online, a takedown notice to the hosting platform or retailer is usually the first step, and the major platforms have standard forms for it. A clear, factual notice that identifies your work and the infringing copy works better than an angry essay. If the copying is commercial, repeated, or causing real harm, speak to a lawyer. This is where timely US registration earns its keep, because it strengthens your position before any court is involved.",
          "Protecting your book is mostly housekeeping. Keep your drafts, agree ownership in writing with anyone you hire, put a proper copyright page in the book, and register in the US if the book matters commercially. Then get back to the part only you can do. If you would like help publishing the finished book properly, with clean files and distribution handled for you, our publishing and distribution team can take it from manuscript to market while you keep your rights."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Book publishing and distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Ghostwriting services",
        "href": "/ghostwriting"
      }
    ]
  },
  {
    "slug": "how-to-sell-books-on-your-own-website",
    "title": "How to Sell Books on Your Own Website Without Losing Your Mind",
    "keyword": "how to sell books on your own website",
    "description": "A practical guide to how to sell books on your own website, from checking exclusivity and choosing a platform to delivery, tax, and bringing readers to your store.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to sell books on your own website is one of the most useful moves an author can make, and it is simpler than it used to be. Selling direct means the reader pays you through a checkout on your site, or a store linked from it, instead of paying a retailer who later sends you a royalty. You keep more of each sale, you set your own offers and bundles, and, just as valuable, you learn who your readers are. A retailer rarely shares a buyer email address. Your own store can, with the readers permission, and that list is how you launch the next book without starting from zero.",
          "Direct sales will not replace Amazon for most authors, and they do not need to. Think of your website as the shop you own, sitting alongside the big retailers. Readers who already love your work buy from you. Everyone else discovers you where they already shop. This guide walks through the setup in order."
        ]
      },
      {
        "heading": "First check you are allowed to sell it",
        "paragraphs": [
          "Before you build anything, check exclusivity. If your ebook is enrolled in Amazon KDP Select, the digital edition must be exclusive to Amazon while it is enrolled, and that includes your own website. You cannot sell it or give it away elsewhere during that period. Print editions are not affected by KDP Select exclusivity. Your options are simple. If the book is not enrolled, you can sell direct alongside every store. If it is enrolled and you want direct sales, turn off auto renewal and wait for the current term to end. If you want to stay enrolled, sell something else direct, such as the paperback, a companion guide, or a different title."
        ]
      },
      {
        "heading": "How to sell books on your own website, platform by platform",
        "paragraphs": [
          "You need three things working together. A finished book file, a checkout that takes payment and delivers the book automatically, and a book page where readers land and buy. Never email files by hand after each sale. It feels personal for the first five orders and becomes a burden by the fiftieth, and readers expect instant delivery at midnight, not when you wake up.",
          "For ebooks, creator storefronts such as Payhip and Gumroad are the fastest route. You upload your file, set a price, and the service hosts the checkout and emails the download link. They charge a percentage of each sale, and some act as the seller for tax purposes on digital goods, which removes a real headache. For print plus ebooks plus merchandise, a full store such as Shopify or WooCommerce gives you more control, and print on demand services can print and post paperbacks when an order arrives, so you hold no stock. The trade off is setup time and responsibility. With your own store, tax settings, customer support, and fulfilment rules are yours to manage."
        ]
      },
      {
        "heading": "Prepare files readers will thank you for",
        "paragraphs": [
          "Your ebook file should be a clean, validated EPUB, which opens in Apple Books, Kobo, Google Play Books, and most reading apps. Kindle owners can send an EPUB to their Kindle library using the Send to Kindle service from Amazon, so one good EPUB covers nearly everyone. A PDF is a useful extra for workbooks and illustrated books, but it is a poor main format for a novel, because it does not adapt to screen size.",
          "Add a short page at the back of the book that links to your website rather than to a retailer. Invite the reader to join your mailing list, read the next book in the series, or pick up a bonus chapter. That back matter is prime space, because the reader has just finished your book and is at their warmest. For print, you need a print ready interior PDF and a full cover file with spine and back cover, prepared to your printer specification. Order a proof copy before you launch and check it like a reader, page by page. Our cover design and typesetting team prepares both ebook and print files to retailer and printer standards, which saves a lot of trial and error at this stage."
        ]
      },
      {
        "heading": "Price, tax, and the boring parts that matter",
        "paragraphs": [
          "Price your direct edition with your retailer prices in mind. Many authors match the retailer price and compete on value instead, offering a signed bookplate, a bonus chapter, or a series bundle that retailers cannot match. Bundles are where direct sales shine. Three ebooks sold together can earn you more than three separate retailer sales, and readers love a complete series in one click.",
          "Tax is the part authors put off, so decide it early. Digital goods attract VAT or sales tax in many places, and the rules depend on where the buyer lives. This is a strong reason to use a platform that handles tax on digital sales for you, at least at first. If you run your own store, use its tax tools and take proper advice for your country. Keep clean records of every sale from day one. Your future self, doing accounts, will be grateful.",
          "Test the whole journey before you announce anything. Buy your own book, on your phone, with a real card. Check that the payment works, the download arrives, the file opens, and the receipt looks professional. Then ask a friend in another country to do the same. Small problems found in testing are free. The same problems found by readers cost reviews."
        ]
      },
      {
        "heading": "Bring readers to your store",
        "paragraphs": [
          "A store with no visitors sells nothing, so plan the traffic. Your mailing list is the strongest channel, because those readers asked to hear from you. Announce new releases and direct only offers there first. Your social profiles, podcast interviews, and the back matter of every book should point to your site as well as to retailers. Give readers a reason to choose you, whether that is a bundle, early access, signed copies, or simply the honest message that buying direct supports the author more.",
          "Keep the book page itself simple. Cover, a hook led description, a sample chapter, clear format and price, and one obvious buy button. Every extra distraction costs sales. If marketing is the part you would rather hand over, our book marketing and PR team helps authors build the audience that makes direct sales worthwhile.",
          "Selling from your own website is not an all or nothing decision. Start with one ebook, one checkout, and one page. Learn what your readers do. Then add print, bundles, and offers as the list grows. The retailers will still be there. The difference is that now, part of your business belongs to you."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Book marketing and PR services",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      }
    ]
  },
  {
    "slug": "book-cover-design-trends-2027",
    "title": "Book Cover Design Trends 2027: What Authors Should Follow and Skip",
    "keyword": "book cover design trends 2027",
    "description": "The book cover design trends 2027 shaping shelves and screens, from bold type and illustrated covers to texture, and how to use them without dating your book.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Every December, authors ask the same question in a new form. What will book covers look like next year, and should mine follow? The book cover design trends 2027 conversation is already loud, with designers, booksellers, and readers all pointing at a similar set of shifts. Big confident typography. Illustrated covers spreading well beyond romance. Rich saturated colour. Texture you can almost feel through a screen. Series branding a reader recognises at a glance.",
          "Trends are useful, but they are not instructions. A cover has one job before any other. It must tell the right reader, in about two seconds, that this book is for them. Follow a trend where it helps that job. Skip it where it fights your genre, your title, or your readers. This guide walks through what is actually changing, what to borrow, and what to leave alone."
        ]
      },
      {
        "heading": "The book cover design trends 2027 worth knowing",
        "paragraphs": [
          "Start with type. Titles are getting bigger, bolder, and more confident, often carrying the whole cover with little or no imagery behind them. That suits a world where most readers first meet your book as a thumbnail on a phone. Small elegant type that looked refined in a bookshop window simply vanishes at thumbnail size. If a stranger cannot read your title at the size of a postage stamp, the cover is not finished.",
          "Illustrated covers are the second big shift. They began in romance and cosy fantasy, where they signalled warmth and a lighter tone, and they have since spread into fantasy, literary fiction, and even some thrillers. Illustration lets a designer show a scene, a mood, or a cast of characters without the cost and stiffness of a photo shoot. It also ages more gracefully than a stock photograph everyone has seen before.",
          "Colour is getting richer. Muted, washed out palettes are giving way to saturated jewel tones, deep greens, oxblood reds, and warm golds. On a crowded online shelf, a confident colour block stops the scroll in a way tasteful beige rarely does. The trick is contrast. Rich colour behind pale type, or pale colour behind dark type, so the title still punches through."
        ]
      },
      {
        "heading": "Texture, handmade feel, and the reaction against smooth",
        "paragraphs": [
          "The most interesting trend is texture. Covers that look printed, painted, or handmade, with visible grain, brush strokes, linocut edges, or risograph style colour, are winning attention. Readers spend their days looking at smooth generated imagery, and a cover with a human hand in it feels like a relief. Matte finishes, uncoated paper, and embossed details on print editions push the same idea further. The book becomes an object worth picking up, photographing, and keeping.",
          "This connects to a caution worth stating plainly. Readers are getting good at spotting obvious generated artwork, the glossy skin, the odd hands, the background details that melt on inspection. In reader communities, a cover that looks machine made can become the story, and not in a good way. Tools can help a designer explore ideas, but the finished cover should look deliberate, crafted, and unmistakably yours. If your budget is tight, strong typography over a simple textured background often beats ambitious imagery done cheaply."
        ]
      },
      {
        "heading": "Minimal, symbolic, and built for a series",
        "paragraphs": [
          "At the other end of the shelf, minimal symbolic covers keep their ground, especially in literary fiction, memoir, and business books. One strong object, one colour field, generous empty space, and the title doing the talking. Minimal does not mean empty or lazy. It means every element earns its place, and the one image chosen carries the whole idea of the book. When it works, it looks timeless. When it fails, it looks like a placeholder.",
          "Whatever style you choose, think in series from day one, even if you have only written one book. Consistent type placement, a repeatable colour system, and a recognisable layout mean book two and three sit beside book one like a family. Readers binge series, and a shelf or screen that reads as a set quietly sells the next volume. Changing your whole look with every release throws that advantage away.",
          "Print finishes deserve a mention too. Foil, sprayed edges, and decorated hardcover cases under the dust jacket have become collector signals, driven by readers who share their shelves online. You do not need them to sell a book. But if your readers are collectors, a special edition later can reward your most loyal fans. Design the standard cover first, and keep the fancy version as a treat, not a crutch."
        ]
      },
      {
        "heading": "How to use a trend without dating your book",
        "paragraphs": [
          "Here is a simple test. Look at the twenty best selling books in your exact genre right now, not books in general. Your cover should sit comfortably among them while still being distinguishable. That is the whole game. Belonging tells the reader what kind of pleasure is on offer. Distinctiveness gives them a reason to pick yours. A trend that pulls you away from your genre shelf is a trend to skip, however fashionable it looks elsewhere.",
          "Brief your designer with readers, not adjectives. Who is this for, what else do they read, where will they see it first, and what should they feel in two seconds? Share covers you admire and say why. Then judge the concepts at thumbnail size, in greyscale, and printed at real size if print matters to you. Check the spine too. In a bookshop, and in many reader photos, the spine is all anyone sees.",
          "Finally, remember that trends move in cycles. Hand lettered type, photographic covers, and flat illustration have each been declared dead and then returned. A cover built on clear type, honest genre signals, and one memorable idea will outlast several fashion cycles. If you would like a second pair of eyes, our cover design and typesetting team designs covers for ebook, paperback, and hardcover as one family, so your book looks right at every size. Pick the trend that serves your reader, and let the rest pass by."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book publishing and distribution",
        "href": "/publishing-distribution"
      },
      { "label": "How to publish a graphic novel", "href": "/blog/how-to-publish-a-graphic-novel" }
    ]
  },
  {
    "slug": "how-to-get-your-book-into-bookstores",
    "title": "How to Get Your Book Into Bookstores as a Self Published Author",
    "keyword": "how to get your book into bookstores",
    "description": "A realistic guide to how to get your book into bookstores, covering wholesale discounts, returns, Ingram distribution, sell sheets, and pitching local shops.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Seeing your book on a bookshop shelf is a milestone most authors quietly dream about, and learning how to get your book into bookstores is where the dream meets the trade. The honest news first. It is possible for self published authors, and independent bookshops stock local and niche titles every week. The equally honest news is that bookshops run on terms, not favours, and most copies still arrive through wholesalers rather than through an author walking in with a box.",
          "That is not a reason to give up. It is a reason to prepare properly. A professional book, sensible trade terms, and a short respectful pitch will put you ahead of most authors who try. This guide explains how bookshops actually buy, what they expect from you, and the order to do things in."
        ]
      },
      {
        "heading": "How bookstores actually buy books",
        "paragraphs": [
          "Most bookshops order most of their stock from wholesalers. A buyer browses catalogues, places orders, and returns unsold copies under agreed terms. For a self published author, the practical route into that system is a distributor that lists your print edition in the main wholesale catalogues. IngramSpark is the name you will hear most, because Ingram is the largest book wholesaler and its catalogue is what many bookshops and libraries order from in the US and the UK.",
          "Two settings decide whether a shop will consider your book at all. The first is the wholesale discount. Bookshops do not pay your list price. They buy at a discount and keep the difference as their margin. Through a wholesaler, stores commonly expect a discount in the region of 50 to 55 percent, because the wholesaler takes a share too. Offer much less and many shops simply will not order, however much they like you.",
          "The second setting is returns. Bookshops are used to returning unsold stock for credit, and a non returnable book is often ordered only when a customer asks for it by name. Allowing returns opens the door to shelf space, but you carry the cost of copies that come back. Neither setting is a judgement on your book. They are how the trade manages risk on thousands of titles, most of which sell modestly."
        ]
      },
      {
        "heading": "Get the book itself trade ready",
        "paragraphs": [
          "Before terms, there is the object itself. A bookseller will judge your book in seconds, and it needs to look at home beside traditionally published titles in your genre. That means a professional cover, clean typesetting with proper margins, no obvious typos, and a standard trim size for your category. A book that looks homemade tells the buyer it will be hard to sell, fairly or not.",
          "You also need the trade basics in place. An ISBN the shop can order by, a barcode on the back cover with the price encoded, and a list price that leaves room for the wholesale discount after printing costs. Do that maths before you set the price, not after. A price that works for online sales can leave you losing money on every bookshop copy once a 55 percent discount and print cost come out. Our publishing and distribution team sets up print editions with exactly these trade requirements in mind.",
          "Order a proof copy and inspect it like a bookseller. Check the spine text, the barcode placement, the paper, and the binding. If you would hesitate to put it on a shelf, fix it now, while fixing is cheap."
        ]
      },
      {
        "heading": "Pitch independent bookshops first",
        "paragraphs": [
          "Independent bookshops are your best starting point. They choose their own stock, value local authors, and can say yes on the spot. Chains buy centrally, and a single store manager usually cannot add your book even if they want to. Start local, where you can offer something a distant publisher cannot, namely yourself.",
          "Prepare a one page sell sheet the owner can keep or pass to a buyer. Cover image, title, author, ISBN, format, page count, list price, wholesale availability, discount, and returns policy, plus one short paragraph on why their customers would care. Add any genuine reviews, local connections, or events you can offer. Keep it scannable. A busy bookseller should grasp the offer in half a minute.",
          "Then approach the shop like a professional. Visit as a customer first and learn what it stocks and where your book would sit. Ask for the buyer or owner, and pick a quiet moment rather than a busy Saturday. Make a short pitch, who you are, what the book is, and why it fits their shelves. Offer a reading, signing, or workshop if you can. An event gives the shop a reason to order copies and a date to sell them by. If they say not now, thank them, leave the sell sheet, and stay a customer. Shelves change, and goodwill lasts."
        ]
      },
      {
        "heading": "Consignment, direct supply, and doing the sums",
        "paragraphs": [
          "Some shops, especially with local authors, offer consignment instead. You supply copies, the shop displays them, and you are paid an agreed share when they sell. Consignment can work well locally because it bypasses wholesale terms, but agree the details in writing first. How many copies, what share, how often you are paid, and what happens to unsold stock. A simple one page agreement protects both sides and keeps the relationship friendly.",
          "Selling direct to a shop is also an option, and many small independents like dealing with local authors that way. A wholesale discount around 40 percent is a common starting point for direct supply, since no wholesaler is taking a cut. Whatever route you choose, run your numbers honestly. Bookshop sales rarely beat online sales on margin. Their value is discovery, credibility, local press, events, and readers who would never have found you through a search box.",
          "One last duty falls to you. Tell your readers where the book is stocked, and send them there. A shop that sells through its copies orders more, and a shop that watches your book gather dust does not. If you want help preparing a trade ready edition and a launch that supports it, our book marketing and PR team works with authors on exactly this stage. Start with one local shop, prepared properly, and build from there."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Book publishing and distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Book marketing and PR services",
        "href": "/book-marketing-pr"
      }
    ]
  },
  {
    "slug": "book-marketing-plan-for-authors",
    "title": "Book Marketing Plan for Authors: A 90 Day Plan That Starts Before Launch",
    "keyword": "book marketing plan",
    "description": "A practical book marketing plan for authors, built in four phases from foundation and pre-launch to launch week and the 60 days after, with an email list and advance reviews at its centre.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Most authors start thinking about marketing far too late. The book is finished, the launch date is set, and suddenly there are three weeks left to find readers who have never heard of them. A good book marketing plan works the other way round. It starts while the book is still being written, builds a small audience first, and then gives that audience clear reasons to buy, review, and recommend the book when it appears.",
          "This guide sets out a practical 90 day plan in four phases: foundation, pre-launch, launch, and the weeks after. It will not promise bestseller lists, because no honest plan can. What it can do is stop you relying on luck, and put the activities that genuinely move books into an order you can follow."
        ]
      },
      {
        "heading": "What a book marketing plan actually needs to do",
        "paragraphs": [
          "Strip away the jargon and a marketing plan has three jobs. It helps the right readers discover the book. It gives them enough confidence to buy it. And it turns early readers into reviewers and recommenders, because word of mouth still sells more books than any single advert. Every task in your plan should serve at least one of those jobs. If it serves none of them, cut it, however fashionable it looks on social media.",
          "The other principle worth settling early is the difference between owned assets and rented reach. An email list, your own website, and a direct relationship with readers belong to you. Followers on a social platform are rented. The platform can change its rules, cut your reach, or disappear, and your audience goes with it. Social channels are useful for discovery, but the plan should always move interested readers towards something you own, above all an email list you can write to whenever you have news."
        ]
      },
      {
        "heading": "Phase one: build the foundation before the book is finished",
        "paragraphs": [
          "The foundation phase runs while you are still writing or editing, ideally 60 to 90 days before launch. Start by getting specific about your reader. Not everyone who likes fiction, but the person who will love this book. What else do they read, where do they spend time online, and what problem or pleasure does your book offer them? That clarity makes every later decision easier, from cover brief to podcast pitches.",
          "Next, set up the basics and keep them simple. A clean author website with a page for the book, a short biography, and a way to join your email list. An email provider account, even if the list starts with twelve people. One or two social profiles where your readers actually are, rather than six you cannot maintain. Offer a small reason to subscribe, such as a sample chapter or a useful checklist, and write to the list regularly so launch week is not the first time subscribers hear from you.",
          "This is also the moment to make sure the book itself is marketable. A professional cover that signals its genre at thumbnail size, a blurb that promises a clear experience, and categories and keywords chosen with care will do more quiet selling than any launch day stunt. If you want help with that side, our book marketing and PR team works with authors on positioning as well as promotion, so the two pull in the same direction."
        ]
      },
      {
        "heading": "Phase two: pre-launch, about 30 days out",
        "paragraphs": [
          "Pre-launch is where advance readers earn their keep. Send advance review copies, often called ARCs, to a small team of readers who agree to read early and leave an honest review around publication. Recruit them from your email list, reader groups in your genre, and people who reviewed similar books. Be clear about the deadline, make the file easy to open, and thank people properly. Honest reviews matter here. Never pay for reviews or ask for five stars. Ask for an honest opinion, and accept what comes.",
          "Use the same month to prepare launch assets in one sitting: cover reveal graphics, sample chapter posts, and emails drafted in advance. Line up appearances that suit your book, such as a guest post, podcast interview, or library talk. Pitch early, and make the pitch about their audience, not your launch date.",
          "Finally, decide your launch offer and say it plainly. That might be a modest introductory ebook price for the first week, a signed bookplate for early buyers, or a bonus chapter for email subscribers. Whatever you choose, keep it simple enough to explain in one sentence. Confusing offers do not get shared."
        ]
      },
      {
        "heading": "Phase three: launch week without burning out",
        "paragraphs": [
          "Launch week is a short burst, not a marathon. Email your list on publication day with a clear subject line, a short personal note about why you wrote the book, and one obvious link to buy. Post on your chosen social channels, share early reviews as they arrive, and thank people publicly when they share the book. If you have a launch event, online or in person, keep it warm and brief, and make buying effortless for anyone who attends.",
          "Resist refreshing your sales dashboard every hour. It tells you little and costs energy you need for follow up. Instead, answer messages, visit the groups and podcasts you lined up, and note which messages readers respond to. If distribution is holding you back at this stage, our publishing and distribution service can help get print and ebook editions properly listed so readers can buy wherever they prefer."
        ]
      },
      {
        "heading": "Phase four: the 60 days after launch",
        "paragraphs": [
          "Many books sell steadily long after launch week, but only if the author keeps going. The post-launch phase is about rhythm rather than intensity. One useful email to your list every two to four weeks. One piece of content a week that helps or entertains your kind of reader. A monthly look at your book page to check the blurb, reviews, and also bought titles still make sense. Small, regular, and sustainable beats a frantic fortnight followed by silence.",
          "Keep asking happy readers for reviews, politely and without pressure. A steady trickle looks healthier than a sudden spike. Test one thing at a time, such as a new blurb opening, and give each test long enough to judge. And keep writing. For most authors, the next book is the single best marketing tool for the last one, because every new reader has somewhere else to go.",
          "That is the whole plan. Audience before the book is finished, owned assets before rented reach, advance reviews before launch day, and a calm rhythm afterwards. Do those things in order and you will have given your book a fair chance, which is all any honest marketing can promise."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Book marketing and PR services",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Book publishing and distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      }
    ]
  },
  {
    "slug": "how-to-outline-a-novel",
    "title": "How to Outline a Novel: A Simple Method and Template for New Writers",
    "keyword": "how to outline a novel",
    "description": "Learn how to outline a novel with a one sentence premise, a clear want and need for your main character, the big turning points, and a scene list template you can copy.",
    "date": "2026-12-14",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Plenty of novels die in the middle. The opening chapters fly, the idea feels alive, and then somewhere around chapter ten the story wanders, the characters stop wanting anything in particular, and the draft quietly stalls. Learning how to outline a novel is the simplest protection against that stall. An outline is not a cage for your imagination. It is a map you draw before the journey, so that when you get lost, and you will, you can find the road again.",
          "You do not need a 60 page planning document. A good outline can fit on two or three pages: a premise in one sentence, a character who wants something and needs something different, a handful of turning points, and a scene list joining them up."
        ]
      },
      {
        "heading": "How to outline a novel starts with one sentence",
        "paragraphs": [
          "Before scenes, before chapters, write your premise in a single sentence. Who is the main character, what do they want, what stands in their way, and what happens if they fail? A retired detective must prove her estranged son innocent of a murder before the trial begins, or watch him go to prison for a crime she believes someone else committed. That sentence already contains a person, a goal, an obstacle, and stakes. If your premise needs three sentences and a footnote, the idea may still be fuzzy, and it is far cheaper to sharpen it now than at page 200.",
          "Keep that sentence visible while you draft. It is your compass. When a subplot starts eating the book, the premise tells you whether the detour serves the story or replaces it."
        ]
      },
      {
        "heading": "Know what your character wants and what they need",
        "paragraphs": [
          "Stories run on the gap between what a character wants and what they actually need. The want is external and visible. Win the case, save the family business, get the girl, escape the island. The need is internal and usually uncomfortable. Learn to trust people, forgive a parent, accept that control is not the same as love. The plot chases the want. The emotional arc delivers the need, often by forcing the character to give up the want, or to achieve it in a way that changes them.",
          "Write both down in plain language, along with the flaw or fear keeping your character from the need. Do the same, briefly, for your opposing force, who should want something that directly blocks your hero. When wants collide, scenes write themselves."
        ]
      },
      {
        "heading": "Mark the big turning points",
        "paragraphs": [
          "With premise and character in place, plot the handful of moments the whole book hangs on. Most novels, whatever their genre, share a similar skeleton. The inciting incident disturbs the ordinary world and sets the story moving. The first turning point commits your character to the journey, with no easy way back. The midpoint raises the stakes or reveals information that changes what the goal means. The crisis is the darkest moment, where the plan fails and the flaw costs your character dearly. The climax forces a final choice that answers the premise, and the resolution shows the new normal that choice creates.",
          "Each turning point should leave your character in a different position, with higher stakes or fewer options. If it changes nothing, it is decoration, and the outline is the cheapest place to discover that. Bend the skeleton to your genre. The shape is a tool, not a law."
        ]
      },
      {
        "heading": "Turn turning points into a scene list",
        "paragraphs": [
          "Now bridge the gaps between turning points with scenes. A scene is a unit of story where something changes: a decision is made, a secret comes out, a relationship shifts, a plan succeeds or collapses. For each scene in your list, note four things in a line or two. Who is in it and what do they want in this moment. What conflict or obstacle they meet. How the scene ends, better or worse than it began. And what question it leaves pulling the reader into the next scene.",
          "Aim for 30 to 60 scenes for a typical novel. Read down the list and check the rhythm: alternate pressure and breathing space, action and reflection. If a scene changes nothing, merge it with a neighbour or cut it before you spend a week writing it. A developmental editor can help here, since spotting a sagging middle in an outline takes an hour, while fixing it in a finished draft takes months. Our editing and proofreading team reads for structure as well as sentences."
        ]
      },
      {
        "heading": "A simple novel outline template you can copy",
        "paragraphs": [
          "Here is the whole method as a plain template. Copy it into a notebook or document and fill in each line in your own words. Short answers are better than polished ones at this stage.",
          "Premise in one sentence: who, wants what, blocked by what, at what cost if they fail.",
          "Main character want: the external goal they chase through the plot.",
          "Main character need: the internal change they resist until the end.",
          "Flaw or fear: the habit that keeps them from the need.",
          "Opposing force: who or what blocks the want, and what they want instead.",
          "Inciting incident: the event that disturbs ordinary life and starts the story.",
          "First turning point: the choice or event that commits the character, with no easy way back.",
          "Midpoint: the revelation or setback that raises the stakes and changes the goal.",
          "Crisis: the darkest moment, where the old way of coping fails completely.",
          "Climax: the final confrontation or choice that answers the premise.",
          "Resolution: the new normal, showing how the character has changed.",
          "Scene list: one line per scene, noting who wants what, the conflict, how it ends, and the question it leaves open.",
          "Fill that in and you have a working outline. It will have gaps. Mark them, write towards them, and let the draft teach you what belongs there."
        ]
      },
      {
        "heading": "Hold the outline lightly",
        "paragraphs": [
          "An outline is a map, not a contract. Characters will say things you did not plan, and a minor scene may open a door you never noticed. When the draft discovers something better than the plan, follow it, then update the outline to match. Do not abandon structure at the first surprise, or cling to a plan the story has outgrown.",
          "If you would rather develop the story with help, whether that means shaping an idea into an outline or turning your outline into a finished manuscript, our ghostwriting team works with authors at exactly that stage. Either way, start with one sentence, a want, a need, and five turning points. The novel that felt too big to hold becomes a series of scenes you can actually write, one at a time."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Editing and proofreading services",
        "href": "/editing-proofreading"
      },
      {
        "label": "Ghostwriting services",
        "href": "/ghostwriting"
      }
    ]
  },
  {
    "slug": "kdp-royalties-explained-2026",
    "title": "KDP Royalties Explained: What Authors Actually Earn in 2026",
    "keyword": "kdp royalties explained",
    "description": "KDP royalties explained in plain English, with current ebook and paperback rates, delivery and printing costs, worked examples and payment timing.",
    "date": "2026-12-15",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you want KDP royalties explained without the jargon, start with one simple idea. Amazon does not pay a fixed amount per book. What you earn depends on format, list price, marketplace and, for print, the cost of making each copy. Get the price wrong by a small amount and you can lose a surprising share of every sale.",
          "This guide uses rates reported in December 2026 from Amazon KDP help pages, including the wider ebook price band that took effect on 7 July 2026. Rates can change and vary by marketplace, so confirm your own book in the KDP royalty calculator before you publish or change a price."
        ]
      },
      {
        "heading": "KDP royalties explained for ebooks",
        "paragraphs": [
          "For ebooks sold on Amazon.com, the headline rate is 70 percent when your list price is between $2.99 and $12.99. That upper limit matters. Until 7 July 2026 the top of the 70 percent band was $9.99, so authors often kept longer or more valuable books below ten dollars. The band now runs to $12.99, giving more room for box sets and premium editions.",
          "Price outside that band and the rate falls to 35 percent, both below $2.99 and above $12.99. A very low price can suit a short lead magnet or first book in a series, but choose it knowingly. At 35 percent, a $0.99 ebook earns roughly 35 cents, while a $2.99 ebook at 70 percent earns a little over $2 before delivery costs. The jump at $2.99 is one of the biggest pricing cliffs in self-publishing.",
          "At the 70 percent rate there is also a delivery fee based on file size, at $0.15 per megabyte on Amazon.com. For an image heavy book it can add up, so compress images sensibly and check the file size in KDP. The fee is taken into account before your 70 percent is worked out.",
          "Here is a worked example. Your ebook is priced at $4.99 and the file is about 1 megabyte, so delivery is $0.15. That leaves $4.84, and 70 percent of $4.84 is about $3.39 per sale. Price the same book at $1.99 and it falls into the 35 percent band, earning about $0.70. You would need to sell nearly five copies at the lower price to match one sale at $4.99.",
          "Higher is not always better, though. Price affects how many readers buy and whether a series reader carries on to book two. Our guide to how to price your ebook on Amazon KDP looks at that balance in more detail."
        ]
      },
      {
        "heading": "Paperback royalties and printing costs",
        "paragraphs": [
          "Paperbacks work differently because every copy has to be printed. On Amazon.com, the standard paperback royalty is 60 percent of list price when the book is priced at $9.99 or more. Below $9.99 the rate is 50 percent. Amazon then deducts the printing cost, and what remains is your royalty.",
          "Printing cost depends on page count, trim size, ink and marketplace. For black ink books, a useful rule from current KDP guidance is a flat $2.30 for books up to about 110 pages. Above that, printing is $1.00 plus $0.012 per page. Colour printing and larger trim sizes cost more, so check the exact figure KDP shows for your book.",
          "Take a 250 page black ink paperback priced at $14.99. Printing is $1.00 plus 250 times $0.012, which is $4.00. Sixty percent of $14.99 is about $8.99. Take away printing and your royalty is about $4.99 per copy sold through Amazon.",
          "Now price that same book at $8.99. Below $9.99 the rate drops to 50 percent, so half of $8.99 is about $4.50, minus the same $4.00 printing, leaving roughly $0.50. That is the paperback cliff. A friendlier looking price can leave you with almost nothing on a longer book, which is why many authors price a standard paperback at $12.99 or $14.99 even when the ebook is $4.99. The formats have completely different costs behind them."
        ]
      },
      {
        "heading": "Expanded distribution",
        "paragraphs": [
          "Expanded distribution makes your paperback available to bookshops, libraries and other retailers beyond Amazon. The royalty is 40 percent of list price minus printing cost. On the 250 page example at $14.99, 40 percent is about $6.00, minus $4.00 printing, leaving about $2.00 per copy.",
          "That is lower than an Amazon sale because the retailer takes a share. Many authors still switch it on, since a book shops and libraries can order is easier to sell at events. Price with that 40 percent in mind."
        ]
      },
      {
        "heading": "When you get paid",
        "paragraphs": [
          "Royalties are paid about 60 days after the end of the month in which the sale was made, so January sales are paid around the end of March. Payment goes to your bank account by electronic transfer where available, with timing and any minimum thresholds depending on your country and payment method. Keep tax and bank details up to date in KDP. The dashboard shows estimates as sales arrive, while the monthly report is the record to trust, since refunds, returns and marketplace differences can change the final figure."
        ]
      },
      {
        "heading": "Marketplace differences for UK authors",
        "paragraphs": [
          "The figures above are for Amazon.com in US dollars. Other marketplaces, including Amazon.co.uk, use their own price bands, delivery fees and printing costs in local currency. A price neatly inside the 70 percent band in dollars may land differently in pounds, and paperback printing costs vary by printing location. Set prices marketplace by marketplace rather than accepting every automatic conversion, and check the royalty KDP shows beside similar books in your category."
        ]
      },
      {
        "heading": "Pricing with royalties in mind",
        "paragraphs": [
          "Start with the royalty you need per copy, then work backwards. For an ebook, stay inside the $2.99 to $12.99 band unless you have a clear reason not to. For a paperback, check printing cost first, keep the US price at or above $9.99 where the book allows it, and leave margin for expanded distribution. Then sense check against similar books.",
          "Royalties are only one side of the picture. Editing, cover design, formatting and marketing must be paid for before a book turns a profit, and our breakdown of how much it costs to self publish a book helps you plan that side honestly.",
          "KDP is transparent once you know where to look. Enter page count, trim size and price into the KDP calculator, read the royalty for each marketplace, and adjust before you publish. A ten minute check there can be worth more than months of extra sales at the wrong price. If you would like help with pricing, formatting or your publishing plan, the NextGen Book Publishers team is happy to work through the numbers with you."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Book marketing and PR services",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Amazon KDP publishing services",
        "href": "/amazon-kdp-publishing-services"
      }
    ]
  },
  {
    "slug": "amazon-kdp-vs-ingramspark-2026",
    "title": "Amazon KDP vs IngramSpark: Which Should Authors Choose in 2026?",
    "keyword": "amazon kdp vs ingramspark",
    "description": "Amazon KDP vs IngramSpark compared for 2026: royalties, bookstore access, hardcovers, ISBN rules and when using both platforms makes sense for authors.",
    "date": "2026-12-15",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "The Amazon KDP vs IngramSpark decision confuses many authors because the two services look similar and do different jobs. Both print books on demand, both are free to set up in 2026, and both can sell your paperback online. The difference is where the sale happens and how much of the price you keep. December 2026 comparisons from Self Publishing Agency, Revise and Bookbird, all working from KDP help pages and the IngramSpark 2026 rate card, reach the same conclusion. KDP pays more per copy on Amazon. IngramSpark reaches bookstores and libraries. Many authors use both, carefully."
        ]
      },
      {
        "heading": "The short answer on Amazon KDP vs IngramSpark",
        "paragraphs": [
          "Choose KDP only if most of your sales will come from Amazon and you want the simplest setup with the highest royalty per copy. That describes many first books, series fiction and authors who market mainly online.",
          "Add IngramSpark if you plan signings, library events or local bookstore placement, or if you want a hardcover with a dust jacket. Bookstores order through Ingram, so being in that catalogue matters when a shop or library wants your book.",
          "Use both if you want Amazon royalties and wider reach. That setup works only if you own your ISBN and leave KDP Expanded Distribution switched off, so the two systems do not clash over the same edition."
        ]
      },
      {
        "heading": "How royalties compare",
        "paragraphs": [
          "KDP pays 60 percent of list price for paperbacks priced at 9.99 dollars and above on Amazon.com, minus printing cost. Below that price the rate is 50 percent. IngramSpark pays list price minus the wholesale discount you set, which ranges from 40 to 55 percent in the US, minus printing cost and a small distribution fee.",
          "A worked example shows the gap. On a 300 page paperback listed at 14.99 dollars, recent comparisons put the KDP royalty at roughly 4.39 to 4.99 dollars per Amazon sale, depending on trim and paper. The same book through IngramSpark earns about 3.00 dollars at a 40 percent discount and well under 1.50 dollars at the 55 percent discount bookstores expect. Exact figures move with page count, trim size and printing location, so run your own book through both calculators before you set a price.",
          "The lesson is not that IngramSpark is poor value. The bookstore discount is how shops make their margin. You earn less per copy in exchange for access to shelves and library catalogues that Amazon alone does not reach."
        ]
      },
      {
        "heading": "Distribution, returns and hardcovers",
        "paragraphs": [
          "KDP Expanded Distribution can place a paperback beyond Amazon at a 40 percent royalty, with no control over discount or returns. It is simple, and for some authors it is enough. IngramSpark gives you control. You choose the discount, decide whether returns are allowed, and appear in a network the company describes as more than 45,000 retailers, libraries, universities and educators.",
          "Returns deserve honest thought. Bookstore friendly settings, usually a 55 percent discount with returns allowed, earn the least per copy and carry the risk of returned stock being charged back. Many independent authors start with a lower discount and no returns, then adjust if a real bookstore opportunity appears.",
          "Format is the other clear difference. KDP hardcovers are case laminate, with artwork printed onto the board. IngramSpark offers dust jacket and cloth hardcovers, which matter for gift books, illustrated titles and authors who want a premium edition for events."
        ]
      },
      {
        "heading": "ISBN rules and setup costs",
        "paragraphs": [
          "Setup is free on both platforms in 2026. IngramSpark removed its setup and revision fees, with free setup confirmed in its 2026 rate card. That removes an old argument against using it.",
          "The ISBN rule is the one to get right. If you use a free KDP ISBN, that edition belongs to KDP and cannot simply move elsewhere. To publish the same edition through both KDP and IngramSpark, buy and own your ISBN, use it on both platforms, and keep KDP Expanded Distribution off. Our guide to getting an ISBN for your book explains ownership in plain terms.",
          "Ebooks are a separate decision. KDP pays 70 percent on ebooks priced from 2.99 to 12.99 dollars, minus a delivery fee, and KDP Select adds exclusivity terms that some authors love and others avoid. Decide the ebook route on its own merits rather than bundling it with print."
        ]
      },
      {
        "heading": "Payment timing and pricing strategy",
        "paragraphs": [
          "KDP pays monthly, about 60 days after the end of the month in which the sale was reported. IngramSpark pays about 90 days after the end of the month in which the book shipped. Neither is fast, so plan launch cash flow around that gap.",
          "Price with the thinnest channel in mind. If a bookstore sale at a 55 percent discount leaves you almost nothing, your list price is too low for that channel, however healthy the Amazon royalty looks. Check printing cost first, then set a price that survives every route you plan to use. Our breakdown of KDP royalties explained walks through the Amazon side step by step.",
          "There is no single winner in the Amazon KDP vs IngramSpark choice, only the right setup for how you will actually sell. Start where your readers are, add wider distribution when you have a plan to use it, and keep your ISBN and pricing decisions in your own hands. If you would like help choosing, formatting or publishing across both platforms, the NextGen Book Publishers team is happy to work through the numbers with you."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "How to get an ISBN for your book",
        "href": "/blog/how-to-get-an-isbn-for-your-book"
      },
      {
        "label": "KDP royalties explained",
        "href": "/blog/kdp-royalties-explained-2026"
      },
      {
        "label": "Amazon KDP publishing services",
        "href": "/amazon-kdp-publishing-services"
      }
    ]
  },
  {
    "slug": "how-much-does-it-cost-to-publish-a-childrens-book",
    "title": "How Much Does It Cost to Publish a Children's Book in 2026?",
    "keyword": "how much does it cost to publish a children's book",
    "description": "A clear 2026 breakdown of illustration, editing, layout, ISBN and printing costs for picture books, board books and early readers in the USA and UK.",
    "date": "2026-12-16",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are asking how much does it cost to publish a children's book, the honest answer is that the story is rarely the expensive part. The pictures are. A short picture book may have only a few hundred words, yet it still needs a cover, a full set of illustrations, careful layout, editing, an ISBN if you want one, proof copies and some marketing. That is why two authors with similar manuscripts can receive very different quotes.",
          "Recent 2026 guidance gives a useful range. Scholars.direct, checked in November 2026, put a professional picture book at about $3,500 to $12,000 all in, with illustration commonly $2,000 to $5,000 or more and a single ISBN at $125 or $295 for a block of 10 in the United States. Spines, in early December 2026, gave $2,500 to $14,000 for a self-published 32 page picture book, again noting illustration makes up most of the spend, while traditional publishing normally costs the author $0 upfront. Xpress Publisher put a picture book at $4,000 to $10,000 in total."
        ]
      },
      {
        "heading": "How much does it cost to publish a children's book, step by step",
        "paragraphs": [
          "Illustration is usually the largest line. A 32 page picture book often needs around 12 to 16 full spreads, plus a cover and spot art. A new illustrator in a simple style may cost far less than an experienced illustrator with a detailed approach. Character consistency matters. Young readers notice when a character changes face or clothing from page to page, and parents notice even faster. Before you book anyone, agree the number of illustrations, size, file format, revision rounds, deadlines and who owns or licenses the final art.",
          "Editing is not just spell checking. A good children's editor looks at age fit, read aloud rhythm, repetition, page turns and whether each spread earns its place. Picture book text must leave room for the pictures to tell part of the story. Editing may look modest beside illustration, but it can save you paying to illustrate scenes that later need to be cut.",
          "Layout and cover design turn story and art into a printable book. The designer sets trim size, margins, bleed, text placement and page order, then prepares print ready files. Text too close to the spine, images without enough bleed, or low resolution art can cause printing problems or a homemade look. A strong cover must also read clearly as a small thumbnail online and feel warm in a parent's hand.",
          "An ISBN identifies your edition in bookshops, libraries and online stores. In the United States, many authors buy a block if they plan a series, because paperback, hardcover and ebook editions may each need their own ISBN. In the UK, check current UK ISBN agency pricing before budgeting. Some platforms supply a free ISBN, but it may list that platform as publisher and limit use elsewhere. For a series, owning your ISBNs usually gives cleaner control.",
          "Proof copies are risky to skip. Order a physical proof and check colour, margins, page order and readability under normal light. Screens flatter colours, while print can look darker and muddy if files are not prepared well. Budget for one or two proof rounds, plus postage.",
          "Marketing is the cost many authors leave too late. You need a clear description, good categories and keywords, review copies, a simple author page and a plan for schools, libraries or parent groups. Paid adverts help only once cover, price and reviews are strong."
        ]
      },
      {
        "heading": "Board books, picture books and early readers cost differently",
        "paragraphs": [
          "A board book is short and sturdy, made for babies and toddlers. Thick pages and rounded corners can make printing more specialised, and print on demand options are often more limited than for paperbacks, so check availability early.",
          "A picture book is the classic 32 page format for ages roughly three to eight. It carries the highest illustration cost per word because almost every spread is visual. Hardcover editions look lovely as gifts, but they cost more to print and ship, so your price and royalty need care.",
          "An early reader for ages six to nine usually has more words and fewer illustrations. Black and white spot art keeps costs lower than full colour spreads, while editing matters more because sentence length and vocabulary must suit new readers. Early readers are often cheaper to produce than picture books, despite longer manuscripts.",
          "Printing route also changes the maths. With Amazon KDP there is no upfront publishing fee, and printing costs are deducted when a copy sells. For KDP paperbacks, the royalty context is commonly described as 60 percent of list price minus printing costs, so your trim size, page count and colour choice directly affect what you earn per copy. Full colour picture books have higher printing costs than black and white interiors, which is why pricing needs to be tested before you publish, not after."
        ]
      },
      {
        "heading": "Where not to cut corners",
        "paragraphs": [
          "Do not cut corners on illustration consistency, editing or print files. Those three decide whether the book feels professional. You can save money in smarter ways. Choose a simpler art style that suits the story, limit the number of locations and characters, write tight text that needs fewer spreads, and plan a series look from the start so later books are faster to produce. You can also stage your spending. Get the manuscript edited before illustration, approve rough sketches before final colour, and proof before ordering a large print run.",
          "If you are comparing routes, our guide on how to publish a children's book at /blog/how-to-publish-a-childrens-book walks through the process in order, and /blog/kdp-royalties-explained-2026 explains how royalties and printing costs affect what you keep from each sale.",
          "A realistic plan starts with your format, page count and art style, then builds the budget around them. If you would like help shaping that plan, contact NextGen Book Publishers through the website or visit the pricing page to see the current publishing options and talk through which route fits your book, your timeline and your budget."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "How to publish a children's book",
        "href": "/blog/how-to-publish-a-childrens-book"
      },
      {
        "label": "KDP royalties explained",
        "href": "/blog/kdp-royalties-explained-2026"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      },
      { "label": "How to publish a coloring book", "href": "/blog/how-to-publish-a-coloring-book" }
    ]
  },
  {
    "slug": "how-to-publish-a-cookbook",
    "title": "How to Publish a Cookbook in 2026: A Practical Guide for Home Cooks and Chefs",
    "keyword": "how to publish a cookbook",
    "description": "Learn how to publish a cookbook in 2026, from concept and recipe testing to photography, design, KDP and IngramSpark, pricing and marketing in the USA and UK.",
    "date": "2026-12-16",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are researching how to publish a cookbook, you have probably already got the hardest asset in hand: recipes people actually ask you for. Turning those recipes into a book that sells is a different job. A cookbook has to work in a busy kitchen, look appetising on a phone screen, print cleanly in colour, and still leave you a sensible margin after printing costs. That balance is where many first cookbooks struggle, and it is also where a clear plan helps most.",
          "Budgets vary widely. Chapter.pub, in 2026 guidance, put total cost at under $100 to $5,000 or more, with most authors spending $500 to $2,000, and 50 to 80 recipes as a typical first book. Margo Moments gave tiers of $300 to $1,500 for do it yourself, $3,000 to $10,000 mid range, and $15,000 or more premium. Photography, design, editing, and how much you do yourself explain most of the gap."
        ]
      },
      {
        "heading": "How to publish a cookbook, step by step",
        "paragraphs": [
          "Start with a sharp concept. A book for everyone often appeals to no one. A book for busy parents needing 30 minute dinners, for sourdough bakers, or for cooks who love one region has a clear reader and promise. Write that promise in one sentence and test every recipe against it.",
          "Next, decide the shape. How many recipes, how will chapters run, and will each recipe have a photo? Fewer, well tested recipes will outsell a larger collection that feels rushed.",
          "Recipe testing is the stage readers never see but always feel. Test each recipe exactly as written, ideally more than once, and ask another cook to follow it without help. Check quantities, pan sizes, temperatures, timings, servings, and method order. Decide early on metric, imperial, or both for USA and UK readers. Small errors damage trust fast, because readers find them while dinner is on the stove.",
          "Editing matters too. An editor checks consistency in ingredient names and style, and whether headnotes add warmth without slowing the cook. Personal notes help sell the book, but methods should stay clear and scannable.",
          "Photography often decides whether someone picks the book up. Natural light, simple props, and food that looks like the finished dish beat over styled images no home cook could repeat. You do not need a photo for every recipe, but the cover and hero recipes must look strong as online thumbnails. If you hire a photographer, agree the shot list, image count, file sizes, usage rights, and whether styling and ingredients are included.",
          "Design pulls it together. Cookbook layout is demanding because each spread balances title, headnote, ingredients, method, timing, servings, and often a photo. Chapter.pub put a layout designer at $1,500 to $4,000, reflecting that complexity. A good designer sets trim, margins, bleed, readable type, and a system for tips and substitutions. BookSpace has highlighted colour print on demand and the 8.5 x 11 inch trim as a practical cookbook example, giving recipes room while printing one copy at a time. Always order a physical proof and check colour, margins, and spine clearance."
        ]
      },
      {
        "heading": "KDP, IngramSpark, pricing and marketing",
        "paragraphs": [
          "For distribution, many authors compare Amazon KDP with IngramSpark. KDP suits selling on Amazon, with no upfront publishing fee and printing costs deducted per sale. IngramSpark suits authors wanting wider bookshop and library reach through Ingram, who accept its setup, file rules, and wholesale discount choices. Some authors use both, carefully avoiding duplicate listings.",
          "An ISBN identifies your edition for bookshops and libraries. Margo Moments listed $125 for a single ISBN or $295 for ten in the United States. Each format may need its own, so a block can suit a series. In the UK, check current agency pricing. Free platform ISBNs may list the platform as publisher and limit where the edition can be sold.",
          "Pricing needs honest maths. Colour, larger trim, and more pages all raise printing cost. Work backwards from a realistic retail price, subtract printing, retailer discount, and platform share, and check what remains per copy. If margin is tiny, adjust trim, pages, photos, or price before launch. Hardcover suits gift buyers, paperback suits daily kitchen use.",
          "Marketing should start during testing. Share the process, ask followers which dishes they want, build an email list, and line up early readers to cook and review honestly. Food bloggers, local shops, cookery teachers, and niche podcasts can reach the right readers more cheaply than broad adverts. Match your description, categories, and keywords to the exact promise of the book.",
          "If you want the wider process in order, read our guide on how to self publish a book on Amazon, and for budgeting, see how much does it cost to self publish a book before you commit to photography or design.",
          "A cookbook succeeds when the concept is clear, recipes work first time, photos make people hungry, and the printed book feels worth its price. If you would like help, contact NextGen Book Publishers through the website to talk through your recipes, timeline, and route."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "How to self publish a book on Amazon",
        "href": "/blog/how-to-self-publish-a-book-on-amazon"
      },
      {
        "label": "How much does it cost to self publish a book",
        "href": "/blog/how-much-does-it-cost-to-self-publish-a-book"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      }
    ]
  },
  {
    "slug": "how-to-publish-a-poetry-book",
    "title": "How to Publish a Poetry Book: A Practical Guide for First Collections",
    "keyword": "how to publish a poetry book",
    "description": "Learn how to publish a poetry book, from ordering your collection and protecting line breaks to ISBN choices, KDP pricing, proofs and launch.",
    "date": "2026-12-17",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are working out how to publish a poetry book, the good news is that poetry suits self publishing rather well. Collections are usually shorter than novels, print costs can stay modest, and readers often find poets through readings, journals and word of mouth. The challenge is making a slim book feel deliberate, not rushed into print, through careful ordering, editing, typesetting and a sensible choice between KDP, IngramSpark, or both."
        ]
      },
      {
        "heading": "Start with how to publish a poetry book that reads as a collection",
        "paragraphs": [
          "Before platforms, decide what the book is. A pile of good poems is not quite the same as a collection. Look for threads that connect them, whether place, family, grief, humour, faith, work or a season of life. Then arrange the poems so the reader feels movement. Strong opening and closing poems matter, but so does the middle, where energy can dip if similar pieces sit together.",
          "Columbia Publication, in guidance from October 2026, suggests many collections contain 48 to 80 poems, run to roughly 48 to 96 pages, and divide into three or four sections. Treat that as a useful shape, not a rule. A tight pamphlet can be exactly right, while a longer book must earn its length. Read the sequence aloud and move poems around. Notice repeated images, clashing titles, and pieces that only worked in a journal because of the company they kept there.",
          "Check rights for poems published before. Journals, anthologies, competitions and websites may set terms on republication, credit lines or waiting periods. Keep a spreadsheet with poem title, first publication, date and any acknowledgement wording required. It is far easier to sort early than after design."
        ]
      },
      {
        "heading": "Edit for the page, not only for the ear",
        "paragraphs": [
          "Poetry editing is delicate because voice matters as much as correctness. Still, a fresh editor can spot unclear references, accidental repetition, punctuation that fights the rhythm, and line breaks that confuse rather than deepen. Ask whether each poem earns its place in this book, in this order. Cutting a favourite can hurt, yet a leaner collection often feels braver.",
          "Mind titles, dedications and notes. Explain a reference only when the poem truly needs it. A short acknowledgements page can credit journals, mentors and early readers warmly. If your poems use dialect, another language or unusual spacing, tell your editor and designer at the start so those choices are protected rather than corrected away."
        ]
      },
      {
        "heading": "Typesetting and cover design need a poet's eye",
        "paragraphs": [
          "Typesetting is where many poetry books quietly succeed or fail. Columbia Publication notes that typesetting must preserve line breaks, which sounds obvious until a long line wraps awkwardly or a stanza splits across pages without care. Check contents pages, page numbers and whether each poem starts where you intended. One poem per page or poems flowing on can both work, if the choice feels intentional.",
          "Poetry covers are often typographic. Strong type, good spacing and one memorable image can suit the work better than a busy illustration. Poeta, updated on 5 November 2026, puts professional cover design broadly at $100 to $500 or more. Test the cover at thumbnail size, since many readers first see it small on a phone. Title and name should stay readable. Global Publishers House, in November 2026, notes a KDP paperback needs at least 24 pages, and 79 pages for spine text, so a slim collection may have a plain spine and the front cover must do its job well."
        ]
      },
      {
        "heading": "ISBN, KDP and IngramSpark choices",
        "paragraphs": [
          "An ISBN identifies a specific edition. Poeta notes KDP can provide a free ISBN, while buying your own costs about $125 for one or $295 for ten in the United States. A free ISBN suits many poets, but ties that edition to Amazon as publisher of record and cannot be reused elsewhere. Your own ISBN gives more control across editions or a small press identity. In the UK, check current Nielsen ISBN options rather than assuming United States pricing applies.",
          "KDP is the simplest route to Amazon and print on demand. IngramSpark can help bookshops and libraries order through wholesale channels, though listing does not guarantee shelf space. Columbia Publication suggests KDP plus IngramSpark for bookstores and libraries, a balanced approach if you expect readings, local shop interest or library events. Keep trim size, page count, barcode and metadata consistent, and order proofs before announcing a date.",
          "Copyright registration is optional, as copyright exists on creation, but some writers like the record. Poeta gives a United States range of $45 to $65."
        ]
      },
      {
        "heading": "Price the book with real print costs",
        "paragraphs": [
          "Poetry readers understand a short book still costs money to make. Price too low and you earn almost nothing. Too high and a first collection feels hard to risk. Poeta explains a black ink paperback up to 110 pages has a print cost of $2.30 in the United States, with KDP royalties at 60 percent at $9.99 or more and 50 percent below that, minus printing. Their example helps: a 64 page collection at $9.99 earns $3.69 per copy.",
          "Do that maths before pricing. Consider page count, trim, paper, colour inside, and selling copies yourself at readings. Direct sales keep more margin, but you handle stock and payments. A price that works on Amazon, in a local bookshop and at a reading table is usually the sweet spot."
        ]
      },
      {
        "heading": "Proof carefully, then launch where poetry lives",
        "paragraphs": [
          "Always order a physical proof. Screens hide problems. Hold the book, check margins, feel the paper, view cover colour in daylight, and read every page with a pen nearby. Ask a trusted reader to check contents, acknowledgements, page numbers and journal credits. Small errors feel larger in poetry because the page holds so much white space.",
          "Choose categories and keywords real readers might search, such as contemporary poetry, love poems, grief poetry or nature poetry, but stay accurate. Misleading categories bring the wrong readers and disappointed reviews.",
          "For launch, go where poetry already happens: readings, libraries, bookshops, festivals, podcasts and newsletters. Share one poem well rather than posting the cover again and again. Read a short piece on video and invite readers onto your mailing list. Poetry often sells slowly and steadily, so keep showing up after launch week.",
          "If you would like support with editing, design, formatting or publishing itself, NextGen Book Publishers can help turn your manuscript into a book you are proud to hand to a reader. Respect the white space, check the proof, and give your work its deserved finish."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "How much does it cost to self publish a book",
        "href": "/blog/how-much-does-it-cost-to-self-publish-a-book"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      }
    ]
  },
  {
    "slug": "how-to-self-publish-a-romance-novel",
    "title": "How to Self Publish a Romance Novel That Readers Finish and Review",
    "keyword": "how to self publish a romance novel",
    "description": "Learn how to self publish a romance novel, from editing and cover design to KDP pricing, Kindle Unlimited decisions, series planning and launch.",
    "date": "2026-12-17",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to self publish a romance novel means learning a genre with its own economics. Romance readers read fast, buy in series, and forgive a great deal except a book that breaks its promises. A slow release schedule, a cover that signals the wrong subgenre, or a price that fights the market can sink a good story. The good news is that the route is well mapped, and authors who plan for series readers from the start give themselves a real advantage."
        ]
      },
      {
        "heading": "Start with how to self publish a romance novel as a series",
        "paragraphs": [
          "Before platforms and pricing, decide what kind of romance you are writing and who it is for. Contemporary, historical, paranormal, romantic suspense and dark romance each have readers with clear expectations about tone, heat level, tropes and endings. Read the current bestsellers in your corner of the genre and note the covers, blurbs, lengths and prices. You are not copying anyone. You are learning the language your readers shop in.",
          "Series thinking matters more in romance than almost anywhere else. Finxter, analysing indie romance data checked on 2 November 2026, reports that around 76 to 77 percent of Top 100 romance titles sit inside a series, and that a Book 1 reader can be worth several times the first purchase across five books. Even if you publish one novel first, write it so a second book has somewhere to go, and end with a reason to continue."
        ]
      },
      {
        "heading": "Edit for pace, promise and payoff",
        "paragraphs": [
          "Romance editing is about more than clean sentences. The central relationship needs a believable arc, the turning points need to land, and the ending must pay off what the blurb promised. A developmental editor looks at structure, pacing and character arcs. A copy editor handles sentences, grammar and consistency. A proofread catches what remains.",
          "Margo Moments, in a guide updated in November 2026, puts typical costs for a 70,000 word romance at about $1,000 to $3,500 for a developmental edit, $700 to $2,000 for copy editing, and $300 to $800 for proofreading. Not every author needs all three on every book. Many use beta readers who know the subgenre, then pay for the edit their manuscript needs most. What you cannot skip is fresh eyes that understand romance readers."
        ]
      },
      {
        "heading": "Your cover is your shop window",
        "paragraphs": [
          "Romance covers are genre signals first and art second. Typography, imagery and colour tell a browsing reader in one second whether your book is sweet small town, steamy billionaire, or dark and dangerous. If the signal is wrong, the right readers scroll past and the wrong readers leave disappointed reviews.",
          "Margo Moments puts premade covers at about $50 to $250 and custom covers at $300 to $1,000 or more, depending on the designer and whether illustration is involved. Whatever you spend, test the cover at thumbnail size. Title and author name should stay readable on a phone, and the mood should match the books yours will sit beside."
        ]
      },
      {
        "heading": "KDP, Kindle Unlimited, or wide",
        "paragraphs": [
          "Amazon KDP is where most self published romance sells, and publishing there costs nothing upfront. You upload a formatted ebook, paperback or hardcover, set your price and categories, and the book can be live within days.",
          "The big decision is Kindle Unlimited, through KDP Select. Enrolling means your ebook is exclusive to Amazon for each 90 day term, and in return subscribers can read it as part of their subscription while you earn from pages read. Margo Moments notes that Kindle Unlimited is strong for romance, especially for debut authors and series released quickly, because subscribers binge. Finxter reports Kindle share varying sharply by subgenre in October 2026, from around 71 percent in dark romance to roughly 38 to 39 percent in historical and romantasy, which is why the right answer depends on your corner of the genre.",
          "Publishing wide means selling on Kobo, Apple Books, Barnes and Noble and Google Play as well, and keeping control of your own store. Wide suits authors with readers on those platforms or a long game in libraries. Paperbacks can be sold anywhere either way. Decide per series, review after a term, and do not drift into exclusivity by accident."
        ]
      },
      {
        "heading": "Pricing that fits the genre",
        "paragraphs": [
          "Price is a signal as much as a number. Margo Moments puts common self published romance ebook prices at $0.99 to $2.99 for novellas and $2.99 to $4.99 for full length debut novels, with paperbacks often landing between $12.99 and $17.99 depending on length and trim size.",
          "Royalty bands matter here. LitMemo, checking KDP terms in December 2026, reports the 70 percent ebook royalty option applying to list prices from $2.99 to $12.99 on Amazon.com since 7 July 2026, with 35 percent outside that band, and paperback royalties of 50 percent up to $9.98 and 60 percent from $9.99, minus printing costs. Many romance authors price Book 1 low or free to pull readers into a series, then price later books at full value. That only works if the later books exist, which brings us back to series planning."
        ]
      },
      {
        "heading": "Launch with readers, not hope",
        "paragraphs": [
          "Advance review copies, a small launch team, a newsletter you actually write to, and a back matter page that points to the next book all matter more than one launch day post. Romance readers discover through recommendations, series pages and also bought lists. Give them a clean path from the last page of Book 1 to the first page of Book 2, and keep release dates you can meet.",
          "Budget honestly. Margo Moments puts a careful self publishing budget for a romance novel at roughly $500 to $3,000, covering a copy edit, a premade or modest custom cover, formatting tools and a small launch budget. Spend where readers notice: editing, cover and a blurb that sells the tropes clearly."
        ]
      },
      {
        "heading": "Publishing your romance novel with NextGen",
        "paragraphs": [
          "NextGen Book Publishers helps romance authors across the USA and UK with editing, cover design, typesetting, publishing and distribution, so your series reaches readers looking its best. If you are planning a first novel or relaunching a backlist, talk to us about the route that fits your subgenre, your budget and your release pace. No invented promises, just honest help from manuscript to market."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      }
    ]
  },
  {
    "slug": "how-to-publish-a-memoir",
    "title": "How to Publish a Memoir: Traditional, Self-Publishing and the Real Costs",
    "keyword": "how to publish a memoir",
    "description": "How to publish a memoir explained, from traditional and self-publishing routes to editing, cover, ISBN and distribution costs, plus writing about real people safely.",
    "date": "2026-12-18",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a memoir starts with a choice most first time authors underestimate. You can pursue traditional publishing, where a publisher pays for production and takes most of the revenue and control. Or you can self-publish, where you fund the production, keep control, and keep a far larger share of every sale. Neither route is the right answer for everyone. The right answer depends on your story, your audience, your budget and how long you are willing to wait.",
          "Memoir is also personal in a way fiction is not. You are writing about real people, some of whom will read it. Handling that well, legally and humanly, is part of publishing a memoir properly, and it is covered near the end of this guide."
        ]
      },
      {
        "heading": "Route one: traditional publishing",
        "paragraphs": [
          "The traditional path runs through a literary agent. You write a query letter and a book proposal, agents who represent memoir consider it, and an interested agent pitches publishers. Published guides put the full timeline at eighteen months to three years or more from first query to bookshop shelf, with querying alone often taking six to eighteen months.",
          "The publisher covers editing, design, printing and distribution, and may pay an advance. Guides commonly cite debut memoir advances in the region of $5,000 to $25,000, sometimes less, against royalties that are typically a small percentage of each sale. Your out of pocket cost is usually close to zero, unless you hire an editor before querying.",
          "The trade offs are control and odds. The publisher decides the title, cover, price and publication date, and most memoir submissions are declined, often because the author has no existing audience. Traditional publishing suits memoirs with a strong platform, a remarkable story with wide appeal, or both."
        ]
      },
      {
        "heading": "Route two: self-publishing",
        "paragraphs": [
          "Self-publishing puts you in charge. You hire the editor, designer and formatter, choose the platforms, set the price and keep the rights. A realistic timeline from finished manuscript to on sale is three to six months, and print on demand means no warehouse of books and no upfront print bill.",
          "Costs are where authors need clear eyes. Memoir Movies, in its traditional versus self-publishing guide, puts a professional quality self-published memoir at $4,000 to $12,000, with a budget conscious route at $1,500 to $3,000. Memoir Master puts the realistic investment at $2,000 to $8,000 depending on how much professional help you hire. BookSpace notes that editing and cover design are the main optional spends, taking a memoir from a few hundred dollars to $3,000 or more.",
          "Those ranges come from published guides, not from any single publisher, and the spread reflects real choices. The main line items are developmental editing, copy editing and proofreading, cover design, interior formatting, and an ISBN if you want your own rather than a free platform one. Our guide to how much book editing costs breaks the editing side down in detail.",
          "In exchange, royalties are far higher than traditional deals, and the book exists on your timetable. For family history, community stories, professional memoirs and authors building an audience book by book, self-publishing is often the practical route."
        ]
      },
      {
        "heading": "The production steps, in order",
        "paragraphs": [
          "Finish the manuscript first, then edit in passes. A developmental edit looks at structure, pacing and theme, which is where most memoirs need the most work. A copy edit and proofread follow once the shape is settled. Skipping straight to proofreading a structurally weak memoir is money spent polishing the wrong thing.",
          "Next comes design. Memoir covers lean on a strong image, clear typography and an honest subtitle that tells browsers whose story this is and why it matters. Interior formatting must handle print and ebook properly, including chapter openings, photo sections if you include them, and page numbers that behave.",
          "Then distribution. Amazon KDP handles print on demand paperback and Kindle ebook with no upfront printing cost. IngramSpark adds wider reach into bookshops and libraries. Many memoir authors use both, which is where owning your ISBN matters. Our publishing and distribution page explains how those channels fit together, and cover design and typesetting covers the design side.",
          "Pricing needs thought rather than guesswork. Trade paperback memoirs commonly sit in the mid teens in dollars, with ebooks below that. Price too low and the book looks disposable. Price too high for an unknown author and browsers move on."
        ]
      },
      {
        "heading": "Writing about real people",
        "paragraphs": [
          "This is the part to slow down for. Change names and identifying details where someone has not agreed to appear, especially for private individuals. Be accurate about events you present as fact, and keep notes or documents that support your account. Consider a legal read if the memoir touches on crime, abuse, business disputes or anyone likely to object strongly.",
          "Humanly, warn the people closest to the story before publication, not after. A difficult conversation before launch is far better than a family rupture after it, and several memoirists find that relatives who feel respected become the book's first champions."
        ]
      },
      {
        "heading": "Marketing a memoir honestly",
        "paragraphs": [
          "Memoirs sell through connection. Local media, community groups, speaking, podcasts in your subject area, book clubs and the networks the story touches all matter more than generic advertising for most authors. Reviews from genuine readers, gathered patiently, do heavy lifting on retail pages.",
          "Set expectations with care. Most memoirs sell modestly, and that is not failure if the book reaches the family, community or professional audience it was written for. Authors with a platform, a speaking circuit or a business behind the book are the ones who turn a memoir into a serious revenue line."
        ]
      },
      {
        "heading": "Choosing your route",
        "paragraphs": [
          "Choose traditional if you have a platform, a story with national media potential, and patience measured in years. Choose self-publishing if you want control, speed, higher royalties and a book that serves a defined audience, and you can fund professional editing and design. Hybrid arrangements exist too, and deserve the same contract scrutiny as any publishing deal, particularly around rights, royalties and who owns the files."
        ]
      },
      {
        "heading": "The bottom line",
        "paragraphs": [
          "How to publish a memoir comes down to matching the route to the book. The story deserves professional editing, a cover that earns the click, clean formatting and distribution that puts it where readers actually buy. Get those right and the memoir stands beside traditionally published titles on the shelf, whichever route you chose.",
          "NextGen Book Publishers helps memoir authors with editing, design, formatting and distribution, with clear packages and honest advice on route. If your manuscript is ready, or nearly ready, talk to us about the next step for your story."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      },
      { "label": "How to write a memoir", "href": "/blog/how-to-write-a-memoir" }
    ]
  },
  {
    "slug": "how-to-publish-a-self-help-book",
    "title": "How to Publish a Self-Help Book: Routes, Real Costs and a January Launch Plan",
    "keyword": "how to publish a self-help book",
    "description": "How to publish a self-help book explained, from structure and editing to cover, ISBN, distribution costs and timing a launch readers actually notice.",
    "date": "2026-12-19",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a self-help book starts with a promise. Readers buy self-help to change something specific, their habits, their money, their health, their relationships, their focus at work. A book that promises a clear transformation and delivers a practical plan can sell for years, especially around January when resolutions send readers looking for exactly that help. A loose collection of tips, however warm, usually disappears.",
          "You have two broad routes. Traditional publishing means a publisher funds production, controls the title, cover and date, and pays you a small share of each sale. Self-publishing means you fund production, keep control, and keep a far larger share. This guide walks through structure, editing, design, distribution and real costs so you can choose with your eyes open."
        ]
      },
      {
        "heading": "Start with the problem, the promise and the plan",
        "paragraphs": [
          "Strong self-help books follow a shape readers recognise. Name the problem honestly, explain where it comes from, offer one clear insight that reframes it, then give a step by step plan with exercises, examples and a way to track progress. Chapters that end with a small action beat chapters that end with inspiration alone, because readers recommend books that changed their behaviour, not books that merely made them feel understood.",
          "Define your reader before you write another chapter. A book for new managers who dread difficult conversations is a different book from one for founders who cannot switch off. Narrow sounds risky and is usually the opposite. Narrow books get clearer covers, sharper subtitles, better reviews and stronger word of mouth in the exact community that needs them.",
          "Your title and subtitle carry much of the selling. The title can be memorable, but the subtitle should state the transformation and the reader plainly, because that is what a stranger sees in a search result or a thumbnail listing."
        ]
      },
      {
        "heading": "Editing is where self-help books earn trust",
        "paragraphs": [
          "Self-help readers forgive a plain cover faster than sloppy thinking. Edit in stages. Self-edit first for structure and repetition. Then hire a developmental editor to test whether the argument holds, whether chapters earn their place, and whether exercises actually work. Then a copyeditor for grammar, consistency and clarity, and finally a proofread once the book is formatted.",
          "Published 2026 guides put real numbers on this. One self-help publishing guide, drawing on the Editorial Freelancers Association rate chart, budgets roughly four to five cents per word for developmental editing and three to four cents per word for copyediting. For an eighty thousand word book, that is real money, and it is usually the largest line in the budget. Shorter, tighter self-help books cost less to edit and often read better, which is another reason to cut ruthlessly.",
          "Be careful with health, money and relationship claims. Advice that touches medical conditions, mental health or personal finance needs responsible wording, clear limits and, where appropriate, a disclaimer. Honest claims protect readers and protect you."
        ]
      },
      {
        "heading": "What it really costs to publish",
        "paragraphs": [
          "Uploading a book is free on the major platforms. Getting it ready is where money goes. The same self-help guide, citing the Reedsy 2026 cost guide, puts total self-publishing costs typically between $2,940 and $5,660 for a professional package, with editing for an eighty thousand word book at $2,160 to $5,040, cover design at $630 to $1,200, interior formatting at $475 to $1,275, and a single ISBN at about $125 through Bowker in the United States. A bare bones do it yourself route can cost $500 to $1,000, and a high end launch with premium design and publicity can pass $8,000.",
          "A second 2026 guide, updated in October 2026 and also drawing on Reedsy quote data and the Editorial Freelancers Association, puts a professionally prepared book at about $3,500 to $5,400 once cover, editing, proofreading and your own ISBNs are included, with a free tools route under $150. The lesson is consistent. The platform is not the cost. The preparation is the cost, and preparation is what separates a book that looks published from a book that looks uploaded.",
          "Plan for proof copies too. Order a printed proof, read it on paper, check the cover spine, margins, page numbers and exercise layouts, and fix what you find before launch. Skipping the proof is the most common avoidable embarrassment in self-publishing."
        ]
      },
      {
        "heading": "Cover, interior and metadata that sell the transformation",
        "paragraphs": [
          "Self-help covers need bold, readable type and one clear idea that survives being shrunk to a thumbnail. Readers should grasp the topic and the promise in two seconds. Interior design matters more than authors expect, because exercises, checklists, tables and chapter summaries are part of the product. Clean layouts with breathing room make a plan feel doable.",
          "Metadata is your quiet salesperson. Lock your title, subtitle, description, categories and keywords before launch, and write the description around the reader problem and the outcome, not around your biography. Buy your own ISBNs if you want your imprint named as publisher and the freedom to move printers later. A free platform ISBN is fine for a first test, but it ties that edition to that platform."
        ]
      },
      {
        "heading": "Distribution and timing",
        "paragraphs": [
          "Most self-help authors launch ebook and paperback through Amazon KDP for reach, then add IngramSpark or a similar distributor for bookshops, libraries and wider retail. Ebook pricing commonly sits where the seventy percent royalty band applies, while paperback pricing must leave room for printing costs and retailer discounts. Run the numbers for each format before you set a price, not after.",
          "Timing is a genuine advantage in this genre. January is resolution season, and September brings a second wave of fresh start energy. Publishing a few weeks before those moments, with reviews gathered from advance readers and a simple launch plan, gives your book its best chance to be found while demand is warm. A workbook, journal or course companion can follow once readers ask for one, rather than launching everything at once.",
          "Marketing for self-help is mostly trust building. Advance readers in your niche, honest reviews, podcast and newsletter appearances, and useful free material that demonstrates the method all work better than shouting. One clear transformation, proven in public, sells the next copy."
        ]
      },
      {
        "heading": "The bottom line",
        "paragraphs": [
          "How to publish a self-help book well comes down to four decisions. Promise one clear transformation to one clear reader. Edit in stages and budget honestly, usually a few thousand dollars for a professional result. Design a cover and interior that make the plan feel doable, and set metadata that states the outcome plainly. Then distribute widely and time the launch for the moments readers are actively looking to change. Do that, and your book stands a real chance of helping readers long after resolution season ends."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      },
      { "label": "How to publish a business book", "href": "/blog/how-to-publish-a-business-book" },
      { "label": "How to publish a devotional book", "href": "/blog/how-to-publish-a-devotional-book" }
    ]
  },
  {
    "slug": "how-to-publish-a-business-book",
    "title": "How to Publish a Business Book: Routes, Real Costs and Keeping Your Rights",
    "keyword": "how to publish a business book",
    "description": "How to publish a business book explained, from positioning and editing to cover, ISBN, distribution, real costs and the rights that matter.",
    "date": "2026-12-19",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a business book starts with a decision most authors skip: what is the book for? A business book can win speaking invitations, support consulting fees, open doors with clients, or simply sell copies. Each goal changes the title, the cover, the price, and the route to market. A book written to impress a boardroom looks different from a book written to top an Amazon category, and both can work when the goal is clear from the start.",
          "You have three broad routes. Traditional publishing means a publisher funds production, controls the title, cover, price and date, and pays you a share of each sale. Self-publishing means you fund production, keep control, and keep a far larger share. Full-service publishing support sits between them, where a team handles editing, design and distribution while you keep your rights. This guide walks through positioning, editing, design, distribution and real costs so you can choose with your eyes open."
        ]
      },
      {
        "heading": "Position the book before you polish it",
        "paragraphs": [
          "Business readers buy outcomes. Your subtitle should state who the book helps and what changes for them, in plain words a busy manager understands in three seconds. Clever titles are fine when the subtitle does the explaining. Vague titles with vague subtitles are how good manuscripts become invisible books.",
          "Define the reader narrowly. A book for owners of service firms who want to stop doing every sales call themselves will find its people faster than a book for everyone in business. Narrow positioning sharpens the cover, the Amazon categories, the reviews and the word of mouth, and it makes speaking and podcast pitches far easier.",
          "Length matters too. Many effective business books run between 40,000 and 60,000 words. Long enough to carry a real framework, short enough for a busy reader to finish and recommend. Padding a thin idea to look substantial usually hurts more than it helps."
        ]
      },
      {
        "heading": "Editing is where business books earn credibility",
        "paragraphs": [
          "Your readers judge your competence by your book. A developmental edit checks the structure, the order of ideas and whether each chapter earns its place. A copyedit fixes grammar, consistency and clarity line by line. A proofread catches the last errors before print. Skipping these stages to save money is the most common reason a business book undermines the authority it was meant to build.",
          "Published 2026 cost guides give a sense of scale. AVELaunch puts a professional book at $2,800 to $7,600 on a do-it-yourself path where you hire and manage freelancers yourself, and $9,300 to $36,500 when working with freelancers more fully, with the spread driven by editing depth, design, distribution and launch support. The same guide cites Reedsy analysis putting comprehensive self-publishing setups at $2,940 to $5,660. Those are market figures from other firms, not a quote, and your manuscript length and condition move the number a lot."
        ]
      },
      {
        "heading": "Cover, interior and the details readers notice",
        "paragraphs": [
          "Business book covers are judged at thumbnail size. Strong type, a clear title hierarchy and one confident visual idea beat busy artwork every time. The back cover should carry the outcome, a short author line with real credentials, and praise only if it is genuine. Never invent endorsements. In business circles, one fabricated quote can end the credibility the book was built to create.",
          "Inside, a clean 6 by 9 inch print interior is the common business standard, with a matching ebook edition. Diagrams and frameworks should be redrawn properly rather than pasted from slides, because readers photograph good frameworks and share them. That sharing is free marketing, and it only happens when the page looks sharp.",
          "Register your own ISBNs if you want full control of the publisher record, and keep retailer accounts in your own name wherever possible. These details sound dull and decide who controls your book for years."
        ]
      },
      {
        "heading": "Distribution and the rights business authors care about",
        "paragraphs": [
          "Amazon KDP reaches most online buyers and is usually the first channel. IngramSpark adds bookshop and library ordering, which matters if speaking venues, companies or bulk buyers order through normal trade channels. Audio can follow once the print and ebook editions are stable, especially if your audience listens while travelling.",
          "Rights deserve a hard look before signing anything. Business authors often want to sell bulk copies to companies directly, reuse chapters in courses and talks, and set their own price for events. Traditional contracts can restrict all three and usually need the publisher agreement for bulk deals. Columbia Publication, in its October 2026 business book guide, notes traditional timelines of two to four years overall and print royalties around 7.5 to 15 percent, against full-service self-publishing in four to nine weeks with rights kept by the author. Read any contract for bulk sales, chapter reuse and pricing control before you sign, not after."
        ]
      },
      {
        "heading": "Launch like a business asset, not a lottery ticket",
        "paragraphs": [
          "A business book launch is a campaign, not a date. Line up podcast and newsletter appearances, give early readers a reason to review honestly, and make the book easy to buy in bulk for teams. Price with your goal in mind. A book meant to win consulting work can price for credibility, while a book meant to spread widely may price for volume.",
          "Finally, keep the asset alive. Update examples, refresh the cover when it dates, and point every talk, profile and proposal at the book. Published well, a business book keeps introducing you to rooms you have not entered yet. If you want help with editing, design, distribution or launch, talk to our team and we will map the route that fits your goal and budget."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      },
      { "label": "How to publish a self-help book", "href": "/blog/how-to-publish-a-self-help-book" }
    ]
  },
  {
    "slug": "how-to-publish-a-graphic-novel",
    "title": "How to Publish a Graphic Novel: Routes, Page Rates and Real Production Costs",
    "keyword": "how to publish a graphic novel",
    "description": "How to publish a graphic novel explained, from script and page rates to lettering, print formats, distribution and the budget a finished book really needs.",
    "date": "2026-12-20",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a graphic novel means accepting one fact early: the art is the budget. A prose novel can be edited, designed and printed for a few thousand dollars. A graphic novel asks an artist to draw every page, and that labour, page by page, decides what the finished book costs and how long it takes. Authors who plan around that reality publish books that look professional. Authors who discover it halfway often stall.",
          "You have three broad routes. Traditional publishers fund production and control the schedule, but they choose very few projects. Self-publishing gives you control and a larger share of each sale, and you fund the art. Serialising online first, chapter by chapter, builds an audience while the book is made, and many successful graphic novels now start that way before a collected print edition."
        ]
      },
      {
        "heading": "Start with the script and the page count",
        "paragraphs": [
          "A graphic novel script is a set of instructions for an artist. Each page is broken into panels, with dialogue, captions and visual direction kept tight enough that the page can actually be drawn. Page count is money, so decide it before anyone draws. A tight 120 page story that is finished beats a sprawling 300 page plan that runs out of budget at page 90.",
          "Test the story in thumbnail form first. Rough page sketches, even stick figures, reveal pacing problems while they are still cheap to fix. Redrawing finished coloured pages because a scene does not flow is the most expensive mistake in the format."
        ]
      },
      {
        "heading": "What the art really costs",
        "paragraphs": [
          "Published 2026 guides are blunt about the numbers. Novvel, summarising indie page rates, puts line art, colour and lettering at roughly $130 to $350 per finished page, which works out at about $17,100 to $46,000 for a 130 page book before printing. YourBookPress, in its 2026 self-publishing cost guide, puts a single creator comic drawn by the author at $500 to $1,500 all in, while a fully produced graphic novel with separate penciller, inker, colourist and letterer can run $15,000 or more, with freelance art alone at $2,000 to $10,000 or more depending on length and style.",
          "Those ranges are wide because style and speed vary enormously. Black and white art costs less than full colour, because colour is a separate pass on every page. A single artist who pencils, inks and colours in a consistent style is usually simpler to manage than a four person team, and consistency is what readers notice.",
          "Whatever the arrangement, use a written contract. Agree the page rate, the schedule, how many revision rounds are included, who owns the artwork and characters, how the artist is credited, and what happens if either side stops. Friendships have ended over unwritten graphic novel agreements. Paper prevents that."
        ]
      },
      {
        "heading": "Lettering, editing and design are not optional extras",
        "paragraphs": [
          "Lettering is a craft of its own. Balloon placement guides the eye across the page, and amateur lettering makes professional art look amateur. Budget for a letterer, or learn the tools properly and allow the time.",
          "Editing matters too. A graphic novel editor checks story clarity, page turns, dialogue length and whether a reader who cannot see inside your head can follow every scene. Cover design follows the same rules as any book cover, with one extra job: it must promise the art style inside, honestly, at thumbnail size."
        ]
      },
      {
        "heading": "Print, digital and distribution choices",
        "paragraphs": [
          "Print on demand suits most self-published graphic novels. Amazon KDP supports fixed layout graphic novels and reaches the largest storefront. IngramSpark offers wider bookstore and library distribution and hardcover options. Direct sales through your own website keep more margin and build a reader list you own.",
          "Colour printing costs more per copy than black and white, so price the book from the print cost outward, not from hope inward. Order a physical proof and check colour, margins, page order and whether dark panels print as mud. Screens lie about print. Proofs do not.",
          "Digital editions and serialisation deserve a place in the plan. Publishing chapters online as they are finished builds an audience that is ready to buy the collected edition, and reader feedback arrives while later chapters can still improve. Treat the online run as marketing you control, not as giving the book away."
        ]
      },
      {
        "heading": "A realistic budget and timeline",
        "paragraphs": [
          "A solo creator who writes and draws can publish for the cost of editing, design, ISBN and proofs, paid mostly in time. Hiring the art for a full length colour book means a five figure production budget in most cases, and a schedule measured in many months, because good pages take days, not hours.",
          "Build the budget in this order: page count, art rate, lettering, editing, cover and design, ISBN and setup, proofs, then marketing. Keep a contingency, because one redrawn chapter or one delayed artist will test any plan without one.",
          "Graphic novels reward patience and punish shortcuts visibly, on every page. Plan the page count, contract the art properly, letter and edit with care, and proof in print. Do that, and the finished book can sit on a shelf beside traditionally published work and hold its own."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      }
    ]
  },
  {
    "slug": "how-much-does-it-cost-to-print-a-book",
    "title": "How Much Does It Cost to Print a Book? Per Copy Prices for 2026",
    "keyword": "how much does it cost to print a book",
    "description": "How much does it cost to print a book in 2026, from print on demand paperbacks to offset runs, colour interiors, hardcovers and the costs authors forget.",
    "date": "2026-12-20",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Authors asking how much does it cost to print a book usually want one number, and the honest answer is that print is priced per copy, per page and per decision. Page count, trim size, colour or black ink, paperback or hardcover, and how many copies you order at once move the figure more than the printer you choose. The good news for 2026 is that the main routes publish their maths, so you can work out your own number before you commit to anything.",
          "There are three routes. Print on demand makes one copy when a reader orders, with no stock and no upfront bill. Digital short runs print tens or hundreds of copies for you to hold. Offset printing makes hundreds or thousands at the lowest cost per copy, paid upfront, stored by you. Each suits a different kind of book and a different appetite for risk."
        ]
      },
      {
        "heading": "Print on demand prices in 2026",
        "paragraphs": [
          "Print on demand is where most self published authors start, and the formula is public. MT Print USA, checking published prices in November 2026, worked the same example across printers: a 6 by 9 inch black and white paperback of 200 pages costs about $3.40 a copy on Amazon KDP, about $4.25 on IngramSpark for small quantities, and about $5.54 on Lulu, before shipping and tax. BookSpace, comparing published rates in September 2026, found a 250 page black and white paperback at $3.95 to $8.24 a copy depending on the printer, with Amazon KDP at $4.00.",
          "Colour changes everything. The same 200 page book in standard colour on KDP comes to about $6.10 a copy, and premium colour to about $14.00, because colour ink and heavier paper cost several times more per page than black ink. A black ink hardcover of 200 pages sits near $8.05 a copy on KDP, and a premium colour hardcover near $18.65.",
          "Those figures are print cost only. They are taken from your royalty when a reader buys, or charged to you when you order author copies for events, press or direct sales."
        ]
      },
      {
        "heading": "Short runs and offset printing",
        "paragraphs": [
          "Holding stock buys a lower cost per copy and a new set of bills. Book Publishing Cost, in its 2026 printing guide, puts a standard black and white paperback at roughly $2.50 to $8 a copy on offset at 500 copies or more, digital short runs of 50 to 500 copies at $5 to $15 a copy, and print on demand at $8 to $20 or more for the larger formats and finishes. Their quantity table puts 500 paperbacks of 200 pages at about $1,800 to $3,500 in total, and 1,000 copies at about $2,500 to $6,000, with hardcovers well above that.",
          "The trap is total cost, not unit cost. An offset run adds freight to your door, storage, packaging, postage on every copy you sell yourself, and the risk of unsold boxes. Authors with a speaking diary, a course, a shop or a loyal mailing list can move stock and keep the margin. Authors without a route to readers often print cheaper copies that cost more in the end.",
          "Split runs deserve a warning too. Offset plates are paid for on each run, so printing 500 now and 500 later usually costs more overall than one run of 1,000."
        ]
      },
      {
        "heading": "What moves your price most",
        "paragraphs": [
          "Page count is the first lever, because most printers charge per page. Trim size is the second: larger pages cost more per page, so an 8 by 11 inch book is dearer than the same text at 6 by 9. Colour is the third and largest, which is why illustrated books, cookbooks and children's books need their print maths done before the design is fixed, not after.",
          "Paper, binding and finish come next. Heavier stock, a hardcover case, foil, embossing and sprayed edges all add cost, and each should earn its place by helping the book sell at its price. A beautiful object that loses money on every copy is a hobby, not a publishing plan.",
          "Price the book from the print cost outward. Work out what one copy costs landed in your hands or deducted from a sale, add the retailer discount where shops are involved, and only then set the cover price. Authors who price from hope inward discover the margin problem after the boxes arrive."
        ]
      },
      {
        "heading": "The costs authors forget",
        "paragraphs": [
          "Proof copies come first, and more than one round is normal. Freight on author copies and bulk orders is real money, especially across borders. Storage, packaging materials, postage, payment fees on direct sales and returns all sit between the print price and your profit.",
          "File preparation belongs in the budget too. A print ready interior and cover, set up to the printer specification with the right bleed, margins and spine width, prevent the most common and most avoidable reprint. Order a physical proof and check it in daylight: screens lie about colour, margins and paper, and a proof never does."
        ]
      },
      {
        "heading": "Choosing your route",
        "paragraphs": [
          "Choose print on demand if you are testing demand, selling mainly online, or publishing a long list where stock would tie up cash. Choose a short digital run if you sell at events and talks and want signed copies in hand. Choose offset when you have proven demand in the hundreds, a place to store books, and a plan to move them.",
          "Many authors combine routes: print on demand for online sales, a modest stock for events, and offset only when a title earns it. That order keeps cash free for editing, cover design and marketing, the spending that actually decides whether the book sells.",
          "Before you print anything, run your exact page count, trim and colour through the calculators of the printers you are considering, and compare landed cost per copy, not headline price. Printing is the most predictable bill in publishing. With the 2026 figures in the open, there is no reason for it to surprise you."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Book publishing packages and prices",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "how-to-publish-a-coloring-book",
    "title": "How to Publish a Coloring Book on Amazon KDP in 2026",
    "keyword": "how to publish a coloring book",
    "description": "How to publish a coloring book on Amazon KDP, from niche and page count to print costs, pricing, proof copies and the mistakes that delay approval.",
    "date": "2026-12-21",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a coloring book is one of the gentler ways into self publishing, because the product is simple and print on demand removes the stock risk. Amazon prints a copy when a reader orders, deducts the print cost from your royalty, and you never hold boxes of books in a spare room. The catch is that simple does not mean careless. Coloring books live or die on niche choice, clean line art, correct file setup and a price that leaves a sensible royalty. Get those four things right and a small book can sell steadily to parents, teachers and adults who color to unwind.",
          "January is a kind month for this category. Families look for screen free activities after the holidays, and adults start calm evening routines. A focused book that matches a clear search has a fair chance of being found."
        ]
      },
      {
        "heading": "Pick one buyer and one theme",
        "paragraphs": [
          "Start with the search a buyer would type. Coloring books for ages four to eight, bold and easy designs for adults, dinosaurs, flowers, animals or seasonal pictures each serve a different reader. A book that tries to please everyone usually pleases no one, because the cover and title cannot speak clearly to any of them.",
          "Check the niche on Amazon before you draw a page. Look for several paperbacks with strong sales rank, including recent books from small publishers. That tells you demand exists and the door is not closed. Then match the page count and style buyers already expect, and make your book a little better rather than a little stranger."
        ]
      },
      {
        "heading": "How many pictures and what size",
        "paragraphs": [
          "Most coloring books use a large trim such as 8.5 by 11 inches, which gives pictures room and matches the size families expect. Thirty to fifty pictures is a practical first book. Print one picture per page with a blank back behind it, so markers do not bleed through and ruin the next design. Readers notice this detail and mention it in reviews.",
          "File quality matters. Line art should be crisp at 300 DPI, with bold closed lines that are easy to color inside. Faint grey lines, broken outlines and muddy scanned art are the fastest route to poor reviews. If any image was made with AI tools, Amazon KDP asks you to disclose that when you publish, and you should answer honestly. You also need the rights to every picture, whether you drew it, commissioned it or licensed it for commercial use."
        ]
      },
      {
        "heading": "What it costs to publish",
        "paragraphs": [
          "Publishing on KDP itself is free. There is no fee to open an account, upload files or list a paperback, and Amazon can supply a free ISBN for the paperback edition. Your real costs are the art, cover design and any layout help you hire, plus proof copies you order to check the physical book.",
          "Print cost is taken from each sale. Guides checked in late 2026 put a black ink large trim book of up to 110 pages at a flat $2.84 to print on Amazon.com. A fifty picture book printed one sided comes to about 104 pages, so it stays inside that flat band. At a $9.99 list price, the royalty works out at about $3.15 a copy, because KDP pays sixty percent at $9.99 and above on the United States store, and fifty percent at $9.98 or less. That one cent step is worth knowing before you price. A much thicker book costs more to print, so a hundred pictures one sided needs a higher price to earn the same royalty."
        ]
      },
      {
        "heading": "Build the files in the right order",
        "paragraphs": [
          "Settle trim size, margins and page count before final art, because changing size later means redoing every page. Build the interior as a single PDF at exact trim size, with title and copyright pages at the front and each design placed with safe margins. Build the cover as one wrap file covering back, spine and front, sized from the final page count. Spine text is only allowed once a book is thick enough, so a slim book should keep the spine plain.",
          "Upload the interior and cover, then walk through the KDP previewer page by page. It flags images too close to the edge and other file problems. Fixing those warnings in the previewer is free. Fixing them after readers complain is not."
        ]
      },
      {
        "heading": "Order a proof and color a page",
        "paragraphs": [
          "Always order a physical proof before you promote the book. Check that lines are dark, pages are in order, the cover is centred and the paper feels right. Color one page with the markers or pencils your buyer will use. If ink bleeds through onto a design, your layout is wrong, however good it looked on screen.",
          "Allow time for review as well. KDP review often takes a few days, and activity books can take longer. Build that wait into any launch date you announce, especially for seasonal books where missing the season means waiting a year."
        ]
      },
      {
        "heading": "Sell the book after it goes live",
        "paragraphs": [
          "Your title and subtitle should carry the words buyers search for, including the theme and the age or audience. Choose categories that match the book honestly and use the keyword fields for phrases your title does not already cover. A clear cover that reads at thumbnail size will outsell a busy cover every time.",
          "If you would like help with art direction, layout, cover design or a full publishing route, contact NextGen Book Publishers through the website and tell us about your theme and timeline. We can help you turn a folder of designs into a book that prints cleanly and earns its place on the shelf."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "BookTok author marketing",
        "href": "/booktok-author-marketing"
      }
    ]
  },
  {
    "slug": "how-to-publish-a-planner",
    "title": "How to Publish a Planner on Amazon KDP Without Wasting Money",
    "keyword": "how to publish a planner",
    "description": "How to publish a planner on Amazon KDP, with low content rules, trim sizes, printing costs and royalty maths explained in plain language for new authors.",
    "date": "2026-12-21",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a planner is one of the simplest ways to put a first book on Amazon, and one of the easiest ways to waste money on the wrong size, colour and price. A planner is a low content book, which means Amazon applies special rules to it. Get those rules right and publishing is free, with each copy printed when a reader orders it. Get them wrong and the book can be rejected, or priced so low that every sale earns almost nothing.",
          "January is planner season. Readers buy fresh planners, journals and trackers for the new year, and coaches, teachers and small business owners often want a planner that matches the system they already teach. A focused planner for one clear audience stands a far better chance than a generic diary for everyone."
        ]
      },
      {
        "heading": "Start with one planner for one kind of user",
        "paragraphs": [
          "Pick the person and the job before you design a single page. A weekly planner for night shift nurses, a lesson planner for home school parents and a content planner for small business owners are three different products. Write down who it serves, how often they will open it and what they need to see at a glance. That one decision guides your page layout, your title and your keywords later.",
          "Decide early whether the planner is dated or undated. A dated planner suits a new year launch but ages quickly. An undated planner can sell all year and suits readers who start mid year. Neither is better in general. The right choice is the one your audience will actually finish."
        ]
      },
      {
        "heading": "Size, pages and interior layout",
        "paragraphs": [
          "Greenlit Pages, in its 2026 planner guide, suggests 6 by 9 inches for a planner that fits in a bag, or 8.5 by 11 inches for a desk planner with more writing room. Every paperback needs at least 24 pages, and Amazon rounds odd page counts up to an even number. Inkario, writing in December 2026, notes the same pattern, with 6 by 9 as the journal standard and 8.5 by 11 as the planner standard, and warns that large trim sizes raise the per page printing cost.",
          "Design the interior as a print ready PDF with safe margins, room for handwriting and page numbers where they help. Test the layout by printing a few pages at home and writing in them. If the boxes feel cramped on paper, they will feel cramped to your reader too. Keep the design clean and consistent, and make sure any text you use is your own or properly licensed."
        ]
      },
      {
        "heading": "The low content rules you must follow",
        "paragraphs": [
          "Planners, journals and log books count as low content books on Amazon KDP. Greenlit Pages and Sidecrafts, both checked in December 2026, agree on the key points. You must tick the low content box during setup or the book can be rejected. Low content books cannot use the free KDP ISBN, so you either publish without an ISBN or bring your own, and that choice cannot be changed after publishing. They are print only, with no Expanded Distribution and no series page.",
          "None of this makes a planner a bad product. It simply means you should plan the ISBN choice and the listing before you upload, rather than discovering the limits afterwards."
        ]
      },
      {
        "heading": "Pricing and royalty maths in plain language",
        "paragraphs": [
          "Publishing on KDP is free. Amazon prints each copy on order and pays you a royalty. On Amazon.com, a paperback priced at $9.99 or more earns 60 percent of the list price minus printing cost, while a paperback below that earns 50 percent minus printing cost. For black ink on regular trim sizes, printing is a flat $2.30 up to 110 pages, then $1.00 plus 1.2 cents a page above that, based on KDP help pages read in December 2026.",
          "Sidecrafts gives a clear example. A 120 page black ink journal at $9.99 costs $2.44 to print and earns about $3.55 a copy. The same book at $12.99 earns about $5.35 a copy. Colour interiors cost more to print, so a colour planner needs a higher price to earn the same royalty. Price from the printing cost upward, and check the royalty preview before you publish rather than guessing."
        ]
      },
      {
        "heading": "Cover, listing and launch checks",
        "paragraphs": [
          "Your cover is a full wrap file covering front, spine and back, with the barcode area left clear. The title on the cover must match the title in your listing, and it should say who the planner is for. Choose three categories and up to seven keywords that match how your reader actually searches, and answer the AI content questions honestly during setup.",
          "Order a proof copy before you announce the book. Check margins, binding, paper feel and whether a pen writes comfortably on the page. Fixing a layout problem after readers complain costs far more in reviews than a proof copy costs in money. Then share the planner with the audience it was built for, showing real interior pages so buyers know exactly what they are getting.",
          "If you want help turning a planner idea into a finished book, talk to NextGen Book Publishers about your audience, your page design and your launch timing. We can help with formatting, cover design and publishing, so your planner reaches readers looking like the product you imagined."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      },
      { "label": "How to publish a workbook", "href": "/blog/how-to-publish-a-workbook" }
    ]
  },
  {
    "slug": "how-to-publish-a-workbook",
    "title": "How to Publish a Workbook That Readers Actually Write In",
    "keyword": "how to publish a workbook",
    "description": "How to publish a workbook on Amazon KDP, with page size, writing space, paper choice, proofing and royalty maths explained in plain language.",
    "date": "2026-12-22",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a workbook is a practical route for coaches, therapists, teachers and authors whose readers need to do the work, not just read about it. A workbook sits between a book and a course. It teaches a method in short sections, then gives the reader space to answer questions, complete exercises and track progress. January suits workbooks well, because readers start the year with goals about health, money, habits, study and business, and a guided workbook feels like a plan they can hold."
        ]
      },
      {
        "heading": "Start with one outcome for one kind of reader",
        "paragraphs": [
          "Decide who the workbook serves and what changes by the final page before you design anything. A workbook that helps a new manager prepare for difficult conversations is a different product from one that helps a parent plan family meals, and both are stronger than a general self improvement workbook for everyone. Write down the reader, the outcome and the steps between them. That outline becomes your contents page, and it keeps every exercise tied to a purpose.",
          "Sequence matters. Introduce one idea, let the reader apply it, then move on. Long chapters with a single question at the end feel like homework, while short sections with regular writing space keep momentum. If your workbook supports a course, a podcast or a coaching programme, say so in the listing and design the pages to match the order you teach in, so readers can follow along without hunting."
        ]
      },
      {
        "heading": "Page size, margins and honest writing space",
        "paragraphs": [
          "Andromeda GFX, writing in July 2026, notes that workbooks and journals commonly use an 8.5 by 11 inch trim size, because readers need room to write. The same guide warns that large trim sizes cost more to print per page, and that margins need care so text and answer lines stay clear of the binding. A smaller trim can work for a reflective workbook with short prompts, but cramped answer boxes are the fastest way to earn a disappointed review.",
          "Test your layout on paper before you upload anything. Print sample pages at full size and complete them with an ordinary pen, in ordinary handwriting, at a normal speed. If you run out of room, your readers will too. Give lined areas generous height, leave white space around exercises, and avoid pale grey lines that disappear in print. Page numbers, clear headings and a contents page help readers return to an exercise later, which matters for a book they may use over several weeks."
        ]
      },
      {
        "heading": "Paper choice and print quality",
        "paragraphs": [
          "Paper is part of the product in a workbook. Readers write with pens, pencils and sometimes markers, and thin paper that shows heavy bleed through makes the book feel cheap. Amazon KDP offers paper options that vary by trim size and ink choice, so check what is available for your chosen size during setup rather than assuming. Black ink interiors usually keep printing costs lower, while colour interiors suit workbooks where diagrams, charts or colour coding genuinely help the reader.",
          "Think about binding as well. A workbook that will not lie reasonably flat on a desk is awkward to write in, especially near the spine. Wide inner margins help, and so does avoiding important text close to the centre fold. These are small decisions on screen and large ones in the hands of a reader, which is why the proof copy stage below is not optional for this kind of book."
        ]
      },
      {
        "heading": "How to publish a workbook on KDP and the royalty maths",
        "paragraphs": [
          "Publishing on Amazon KDP is free, and each copy is printed when a reader orders it, so there is no warehouse and no stock to manage. Groweventure and DraftReady, both writing about KDP in 2026, agree on the headline royalty structure. On Amazon.com, a paperback priced at $9.99 or more earns 60 percent of the list price minus printing cost, while a paperback below that level earns 50 percent minus printing cost. Ebooks earn 70 percent at prices from $2.99 to $12.99, although a workbook is usually strongest in print, where readers can write in it.",
          "Printing cost depends on page count, trim size, ink and paper, so use the royalty preview during setup rather than guessing. A large trim workbook with many pages costs more to print than a slim novel, and the price needs to reflect that. Price from the printing cost upward, leave room for the royalty you want per copy, and check how the figures look in each marketplace you plan to sell in. Our guide to how to publish a planner covers a related format, and KDP royalties explained goes deeper on the maths."
        ]
      },
      {
        "heading": "Cover, listing and honest positioning",
        "paragraphs": [
          "Your cover is a full wrap file covering front, spine and back, with the barcode area left clear. The title on the cover must match the title in your listing, and it should name the reader or the outcome plainly. Choose categories and keywords that match how your reader searches, and answer the AI content questions honestly during setup. If the workbook contains exercises adapted from your own course or practice, describe that accurately rather than presenting it as something it is not.",
          "Set expectations in the product description. Say how many pages the workbook has, what size it is, whether it is print only, and how it is meant to be used. Readers who know they are buying a write in workbook, rather than a reading book, are far more likely to be pleased with it. Showing sample interior pages in your marketing helps for the same reason. People want to see the exercises before they commit."
        ]
      },
      {
        "heading": "Proof by hand before you launch",
        "paragraphs": [
          "Order a proof copy and complete the workbook yourself, by hand, from the first page to the last. Check margins, binding, paper feel, line spacing and whether your pen writes comfortably without bleeding through. Look for exercises that repeat, instructions that assume knowledge you never gave, and answer spaces that are too small for a real answer. Fixing these problems after readers complain costs far more in reviews than a proof copy costs in money.",
          "Then share the workbook with the audience it was built for. Coaches can offer it to clients, teachers to students, and authors to readers of a related book. A workbook that genuinely helps someone finish a piece of work earns recommendations that advertising rarely buys. If you want help turning your method into a finished workbook, talk to NextGen Book Publishers about your audience, your page design and your launch timing. We can help with formatting, cover design and publishing, so your workbook reaches readers ready to be written in, not just looked at."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Author website design",
        "href": "/author-website-design"
      },
      { "label": "How to publish a planner", "href": "/blog/how-to-publish-a-planner" }
    ]
  },
  {
    "slug": "how-to-publish-a-devotional-book",
    "title": "How to Publish a Devotional Book Readers Open Every Morning",
    "keyword": "how to publish a devotional book",
    "description": "How to publish a devotional book for January readers, with daily structure, Bible translation permissions, trim size, KDP setup and royalty maths.",
    "date": "2026-12-23",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Learning how to publish a devotional book starts with a simple promise: a short, steady moment each day that helps the reader pray, reflect and begin again. January is a natural season for that promise. Many people start the new year wanting a calmer morning routine, a closer walk with God, or a reading habit they can actually keep. A warm, clear devotional can meet that moment well, whether you write for new believers, busy parents, students or a small group."
        ]
      },
      {
        "heading": "Choose a format readers can finish",
        "paragraphs": [
          "InkfluenceAI, writing on 13 October 2026, points to the formats readers already recognise: 30 day and 40 day devotionals, a 52 week journey, and a full 365 day book. Each makes a different promise. A 30 day devotional suits a focused season, such as gratitude, anxiety or new beginnings, and feels achievable in January. A 40 day devotional carries a sense of preparation and discipline. A 52 week book gives one reading for each week, which suits families and groups that meet weekly. A 365 day devotional is the classic daily companion, but also the largest writing task.",
          "Do not choose the longest format just because it sounds impressive. Readers value a devotional they finish. If your theme is narrow, a shorter book with depth serves them better. A year of sermons or journal entries may support a longer format."
        ]
      },
      {
        "heading": "Decide one daily structure and keep it",
        "paragraphs": [
          "Enduo Media, writing in November and December 2026, advises authors to decide the daily structure early, before drafting drifts in different directions. Consistency is part of the comfort. Readers should know what to expect each morning. A common pattern is a short Bible passage, a reflection in your own voice, a practical thought for the day, and a closing prayer or question. Some devotionals add note space, a verse to remember, or a small action step.",
          "Keep each reading to a similar length, so the habit stays easy to keep. Write like a person, not a lecture, and test readings aloud. Sentences that sound natural aloud usually read well too."
        ]
      },
      {
        "heading": "Check Bible translation permission before you publish",
        "paragraphs": [
          "This step is easy to overlook and important to get right. Enduo Media also advises choosing one Bible translation and reading its permission notice carefully. Do not assume that because a translation is widely available, you can quote it freely in a commercial book. Each translation has its own copyright notice and conditions for quotation. Read that notice, follow its limits, include the credit line it requires, and ask for written permission where the notice says you must.",
          "Use a translation you have rights or permission to use, and keep a record of what you checked. If permission is unclear, choose another translation or seek advice. Check hymns, lyrics and quotations too."
        ]
      },
      {
        "heading": "Trim size, interior and a cover that feels calm",
        "paragraphs": [
          "Hundredfold Books, writing in October 2026, notes that a 5.5 by 8.5 inch trim size suits devotionals well. It is comfortable to hold, easy to carry, and familiar to readers who keep a book by the bed or in a bag. A larger size can help if your readers prefer bigger print or you include writing space, but larger books can cost more to print. Older readers may value clear type and generous line spacing more than a compact size.",
          "Enduo Media notes that a black and white interior is usually cheapest, helping keep the price friendly. Colour raises printing cost, so use it only where it adds meaning. Choose readable fonts, leave breathing room, and make day numbers easy to find. Your cover should name the theme and length clearly."
        ]
      },
      {
        "heading": "How to publish a devotional book on KDP",
        "paragraphs": [
          "Amazon KDP lets you publish paperback and ebook editions without printing stock in advance, because each paperback is printed when a reader orders it. During setup you add your title, description, categories, keywords, manuscript and cover, then set your price and check the preview. Hundredfold Books suggests categories such as Christian Devotionals, which helps the right readers find the book. Choose keywords matching your theme, audience and format, and write a description explaining who the book is for and how each day is structured.",
          "Enduo Media also explains the choice between a free KDP ISBN and your own ISBN. A free KDP ISBN is simple for selling through Amazon, while your own ISBN gives more control if you plan to sell through other retailers or under your own publishing name. Our guide to how to publish a workbook covers another guided format, and how to publish a book on Amazon KDP walks through the wider setup."
        ]
      },
      {
        "heading": "Royalty maths in plain language",
        "paragraphs": [
          "Hundredfold Books, in October 2026, sets out the headline KDP figures clearly. A paperback priced at $9.99 and up earns 60 percent of the list price before printing cost is taken off, while ebooks earn 70 percent at prices from $2.99 to $12.99. Printing cost depends on page count, trim size and interior choice, so a 365 day devotional costs more to print than a slim 30 day book. Use the royalty preview in KDP and price from the printing cost upward, leaving a fair amount per copy.",
          "Many readers still prefer print for a morning routine, and print makes a thoughtful gift. An ebook helps travellers and phone readers, so consider offering both."
        ]
      },
      {
        "heading": "Proof copy first, then a gentle church launch",
        "paragraphs": [
          "Order a proof copy and read it over several mornings. Check type size, spacing, page breaks, headings and cover colours. Ask a trusted reader to try a week and say where they felt encouraged or confused.",
          "For launch, start close to home. Share the devotional with your church, small group, ministry team or existing readers, and invite them to begin together in January or at the start of a new month. A shared start date turns a private habit into a group journey, and members often recommend the book to friends. Keep the invitation warm and pressure free.",
          "If you would like help shaping your readings into a finished book, talk to NextGen Book Publishers about your theme, format and launch timing. We can help with formatting, cover design and publishing, so your devotional reaches readers as a calm, well made companion they will want to open every morning."
        ]
      },
    ],
    "serviceLinks": [
      {
        "label": "Publishing and distribution services",
        "href": "/publishing-distribution"
      },
      {
        "label": "Cover design and typesetting",
        "href": "/cover-design-typesetting"
      },
      {
        "label": "Book marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Audiobook production services",
        "href": "/audiobook-production"
      }
    ]
  },
  {
    "slug": "audiobook-production-cost-2027",
    "title": "Audiobook Production Cost in 2027: What Authors Should Budget Before Recording",
    "keyword": "audiobook production cost",
    "description": "See what drives audiobook production cost in 2027, what to budget for narration and mastering, and how to get a clear quote before you record.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are planning an audio edition in 2027, the first question is usually a practical one: what will audiobook production cost, and what exactly are you paying for? The honest answer is that cost follows length, casting, and finish. A short non-fiction title read by one narrator is a very different project from a long novel with several voices, music, and detailed sound design. Understanding those drivers before you ask for a quote helps you compare proposals fairly, avoid surprise extras, and choose a production route that suits your book and your readers in the United States and the United Kingdom."
        ]
      },
      {
        "heading": "Why finished length drives the budget",
        "paragraphs": [
          "Audiobooks are usually planned around finished hours, not word count alone. A finished hour is one hour of edited, mastered audio that a listener can play, after mistakes, long pauses, breaths, and retakes have been removed. Two books with the same page count can produce different running times because dialogue, pacing, and narrator style all change how long the recording takes.",
          "That is why a sensible quote starts with an estimate of running time. Once that estimate is clear, narration, editing, proofing, and mastering can be priced in proportion to the work involved. If a quote does not explain how length was estimated, ask for that detail before you commit. It protects you from a low opening figure that rises later when the manuscript turns out to be longer than expected."
        ]
      },
      {
        "heading": "The main cost drivers authors should expect",
        "paragraphs": [
          "Narration is often the largest part of the budget. You are paying for performance, preparation, pronunciation checks, consistent character voices, and the time needed to record clean takes. Experienced narrators usually charge more than newcomers, and that difference can show in pacing, clarity, and how well listeners stay with the book to the end.",
          "Editing and proofing come next. An editor removes errors and tightens the recording, while proofing compares the audio against the manuscript so missing lines, repeated phrases, and wrong names are caught before release. Mastering then prepares the files to meet retailer technical standards for loudness, spacing, and file quality. Skipping these stages may look cheaper at the start, but rejected files and listener complaints can cost more in time and reputation.",
          "Other drivers include extra narrators, directed sessions, music licensing, sound effects, cover adaptation, and project management. None is automatically required. Ask whether each item serves the listening experience for your genre."
        ]
      },
      {
        "heading": "Typical ways audiobook pricing is structured",
        "paragraphs": [
          "Across the market, authors often see per finished hour pricing for narration and production, a flat project fee, or a royalty share arrangement where the narrator accepts lower upfront payment in return for a share of later earnings. Each structure has trade-offs. Per finished hour pricing can be transparent when the estimated length is realistic. A flat fee can be easier to budget if the scope is fixed in writing. Royalty share can reduce upfront cost, but it also means sharing income and it may narrow your choice of narrators, because experienced performers often prefer paid work.",
          "Avoid comparing headline figures without checking what is included. Ask whether editing, proofing, mastering, retakes for errors, file delivery, and retailer submission support are part of the price. Also ask who owns the final audio files and what rights you receive. A cheaper quote that leaves you without clear ownership or usable master files is not a saving."
        ]
      },
      {
        "heading": "How to keep quality high without overspending",
        "paragraphs": [
          "Start with a clean, final manuscript. Changes after recording begins are expensive because new lines must be recorded, edited, and matched to the original sound. If your print or ebook text is still moving, finish that work first or agree a firm freeze date.",
          "Prepare a short pronunciation guide for names, places, and specialist terms. It saves studio time and reduces correction rounds. Decide early whether you need one narrator, dual narration, or a fuller cast, because casting changes both cost and scheduling. Keep music and effects purposeful rather than decorative, especially where they might distract from the words or complicate licensing.",
          "It also helps to think about formats together. If you are publishing print, ebook, and audio, planning cover files, metadata, descriptions, and launch timing as one project can reduce duplicated work. NextGen publishing packages start from $2,499 on the pricing page, and audiobook production can be discussed as part of a wider publishing plan, so you can see the full picture rather than buying each piece in isolation."
        ]
      },
      {
        "heading": "Questions to ask before you accept a quote",
        "paragraphs": [
          "Ask how the running time was estimated and what happens if the final recording is longer. Ask who will narrate, whether you can hear a sample in your genre, and how corrections are handled. Ask what technical standards the files will meet and which retailers or distributors they will be prepared for. Ask about schedule, payment stages, ownership of masters, and what happens if you need a corrected file after release.",
          "Clear answers matter more than a confident sales line. A good production partner should explain the process in plain language, set expectations about timelines, and tell you where your decisions are needed. That clarity is part of what you are buying, because an audiobook is both a creative performance and a technical product."
        ]
      },
      {
        "heading": "Budget for value, not only for the lowest figure",
        "paragraphs": [
          "Listeners judge an audiobook quickly. Poor sound, uneven volume, misread names, or a flat performance can lead to returns and weak reviews, even when the underlying book is strong. On the other hand, the most expensive route is not always necessary. Many authors do well with one skilled narrator, careful editing, and clean mastering, without elaborate effects.",
          "The best budget is one that matches the promise of the book. If your readers expect a polished professional listen, fund the stages that create that polish. If your title is a short guide with a clear niche audience, a focused production may serve you better than a large cast. Either way, get the scope in writing and keep a small contingency for genuine extras, such as added chapters or late text changes."
        ]
      },
      {
        "heading": "Get a clear audiobook quote for your book",
        "paragraphs": [
          "If you want a realistic figure for your title, start with the audiobook production page, review publishing packages and pricing, and then contact NextGen with your manuscript length, genre, and preferred launch timing. You will get a clearer conversation about narration, production stages, distribution, and total cost, without guessing from a generic rate. That is the safest way to plan your 2027 audio edition and launch it with confidence."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Audiobook Production",
        "href": "/audiobook-production"
      },
      {
        "label": "Publishing Packages and Pricing",
        "href": "/pricing"
      },
      {
        "label": "Contact NextGen",
        "href": "/contact"
      },
      {
        "label": "Publishing and Distribution",
        "href": "/publishing-distribution"
      }
    ]
  },
  {
    "slug": "hire-audiobook-narrator-2027",
    "title": "Hire an Audiobook Narrator in 2027: How to Choose a Voice Readers Will Finish",
    "keyword": "hire an audiobook narrator",
    "description": "Planning to hire an audiobook narrator in 2027? Learn how to cast, audition, brief and contract a voice that fits your book and your readers.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "When you hire an audiobook narrator, you are not only buying a pleasant voice. You are choosing the person who will carry your story, argument, or expertise into a listener's car, kitchen, gym, and daily walk. In 2027, readers in the United States and the United Kingdom have plenty of choice, so casting well matters for completion rates, reviews, and whether listeners go on to buy your next book. A careful hiring process, from audition to contract, gives your audio edition the best chance to sound professional and feel right for the genre."
        ]
      },
      {
        "heading": "Start with the listener, not only with your taste",
        "paragraphs": [
          "Before you listen to samples, describe the audience for the book. A leadership title needs authority and clarity. A cosy mystery needs warmth and character distinction without caricature. A memoir may need intimacy and restraint, while a thriller needs tension that can be sustained over many hours.",
          "Write a short casting brief covering genre, tone, narrator age range as heard rather than as a strict rule, accent preferences, pace, and any content the narrator must be comfortable performing. Note whether the book includes multiple points of view, dialogue in another language, technical terms, or scenes that require particular sensitivity. This brief helps narrators decide whether they are right for the project and helps you judge auditions against the same criteria."
        ]
      },
      {
        "heading": "What a good audition should show you",
        "paragraphs": [
          "Ask shortlisted narrators to record the same short extract, ideally one passage of narration and one passage with dialogue. Using the same text makes comparison fair. Listen for clean recording quality, natural pacing, clear pronunciation, and character voices that are distinct but easy to follow. Pay attention to emotional control as well as energy. A performance that sounds exciting for two minutes may become tiring over ten hours if every line is pushed too hard.",
          "Check consistency too. Can the narrator return to the same character voice after a scene change? Do they handle pauses in a way that builds meaning rather than slowing the book down? Are names pronounced as you intended, and if not, are they open to guidance? A strong audition is not a final master, but it should show professional habits and a genuine fit for the material."
        ]
      },
      {
        "heading": "One narrator, dual narration, or a fuller cast",
        "paragraphs": [
          "Many books work beautifully with one narrator. It keeps cost and scheduling simpler and gives listeners a steady point of view. Dual narration can suit romance and some fiction with alternating perspectives, where two voices help the listener track who is speaking. A fuller cast can create a dramatic effect, but it adds casting, direction, editing, and continuity work, so it should be chosen for a clear creative reason rather than novelty alone.",
          "Think about series potential as well. If readers bond with a narrator in book one, changing voice in book two can feel like recasting a lead actor. Ask about availability for future titles and whether rates or terms would be revisited. You cannot guarantee every future plan, but early honesty helps both sides."
        ]
      },
      {
        "heading": "Briefing the narrator so recording runs smoothly",
        "paragraphs": [
          "Once you have chosen a narrator, provide the final manuscript, a pronunciation guide, character notes, and guidance on tone. Flag words or names that are often misread, places with local pronunciation, and any passages where meaning depends on emphasis. If your book includes charts, lists, footnotes, or web addresses, agree how those will be handled in audio, because not every print element translates directly.",
          "Agree a sample chapter or opening section for approval before full recording proceeds. That checkpoint lets you confirm pace, character choices, and sound quality while changes are still manageable. Feedback should be specific and kind. Point to moments, explain the effect you want, and avoid asking for a completely different performance after casting unless something is genuinely wrong."
        ]
      },
      {
        "heading": "Contract points to settle before recording",
        "paragraphs": [
          "A clear agreement protects the author and the narrator. Cover the fee or royalty arrangement, payment stages, estimated finished length, schedule, correction process, and what counts as a narrator error versus an author text change. Confirm who provides editing, proofing, and mastering, and what file standards will be delivered.",
          "Rights and ownership need particular care. State who owns the master recordings, where the audiobook may be sold, how long the agreement lasts, and whether the narrator may use short extracts in a portfolio. If royalty share is involved, define how earnings are calculated and reported. If you are working through a publisher or production service, ask how these points are handled on your behalf so there are no gaps between narrator, producer, and distributor."
        ]
      },
      {
        "heading": "Cost, quality, and the value of experience",
        "paragraphs": [
          "Experienced narrators often cost more because they bring preparation, stamina, home studio quality, and fewer correction rounds. That does not mean every book needs the most famous voice available. It means you should weigh fee against reliability and listener experience. A low fee with poor audio, missed deadlines, or weak proofing can damage launch plans and reviews.",
          "If budget is tight, consider a shorter title first, a single narrator rather than a cast, or a publishing package that bundles production with other formats. NextGen publishing packages start from $2,499 on the pricing page, and audiobook production can be planned alongside print and ebook work so casting decisions support the whole launch rather than sitting apart from it."
        ]
      },
      {
        "heading": "Marketing starts with the voice you choose",
        "paragraphs": [
          "Your narrator can also support discovery. A short audio sample, a behind the scenes post, or a launch interview can give readers a reason to press play. That works best when agreed respectfully in advance, not assumed after recording. Book marketing and PR planning should include where the sample will appear, which retailers will feature it, and how print and ebook readers will be told that an audio edition exists.",
          "Listeners often discover a series in audio and then buy in other formats, or the reverse. Consistent metadata, cover presentation, and series ordering help that journey. Casting is therefore both a creative and commercial decision, and it deserves time before recording begins."
        ]
      },
      {
        "heading": "Hire with confidence for your 2027 audio edition",
        "paragraphs": [
          "If you are ready to hire an audiobook narrator, explore NextGen audiobook production, review pricing, and contact the team with your genre, manuscript length, and casting preferences. You can discuss audition extracts, production stages, marketing support, and a schedule that fits your launch. Choosing the right voice early will make every later step, from recording to reviews, easier for you and more enjoyable for your listeners."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Audiobook Production",
        "href": "/audiobook-production"
      },
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Contact NextGen",
        "href": "/contact"
      },
      {
        "label": "Publishing Packages and Pricing",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "publish-print-ebook-and-audiobook-together-2027",
    "title": "Publish Print, Ebook and Audiobook Together in 2027: One Launch, Three Ways to Read",
    "keyword": "publish print ebook and audiobook together",
    "description": "Want to publish print, ebook and audiobook together in 2027? Plan one coordinated launch that gives every reader a format they will love.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Many authors now ask whether they should publish print, ebook and audiobook together, rather than releasing one format and hoping to add the others later. For a 2027 launch, a coordinated approach can make real sense. Readers in the United States and the United Kingdom move between formats depending on the moment: print at home, ebook on a phone or tablet, and audio while driving, walking, or doing chores. Offering all three from the start gives each reader a natural way in, and it gives your marketing one clear launch story instead of three separate pushes."
        ]
      },
      {
        "heading": "Why one coordinated launch can work better",
        "paragraphs": [
          "A single launch concentrates attention. Reviews, interviews, social posts, email announcements, and retailer pages can all point to the same release window, with readers choosing the format they prefer. That is especially helpful for non-fiction, memoir, and series fiction, where early momentum matters and word of mouth needs somewhere to land.",
          "It also prevents the audio edition arriving months after interest has cooled, with inconsistent cover, description, or series order. Planning together keeps title, categories, keywords, and branding aligned, helping retailers and readers recognise that the editions belong together."
        ]
      },
      {
        "heading": "Start with a final manuscript and a format plan",
        "paragraphs": [
          "The foundation is a finished, edited manuscript. Print layout, ebook conversion, and audio narration all depend on stable text. If chapters are still being rewritten, audio recording should wait, because late changes are costly to re-record and can delay every format.",
          "Once the text is firm, map the work for each edition. Print needs interior design, cover files for the chosen trim size, and proof copies. Ebook needs clean conversion, a clickable contents page where appropriate, and checks on different reading apps. Audio needs casting, recording, editing, proofing, mastering, and retailer ready files. A shared schedule should show dependencies clearly, so the longest task, usually audio production, starts early enough to meet the launch date."
        ]
      },
      {
        "heading": "Covers, metadata, and descriptions across formats",
        "paragraphs": [
          "Your cover should work as a family. The print cover, ebook thumbnail, and square audio cover will not be identical in shape, but they should clearly belong to the same book. Test the design at small size, because many readers first meet your title as a tiny image in a search result or recommendation row.",
          "Metadata deserves the same care. Write a strong book description that can be adapted for each retailer, choose categories and keywords with buyer intent in mind, and keep author biography and series information consistent. If the audio edition has a narrator credit, present it clearly. Good metadata does not guarantee sales, but poor metadata can hide a good book from the readers most likely to enjoy it."
        ]
      },
      {
        "heading": "Distribution choices for print, ebook, and audio",
        "paragraphs": [
          "Print and ebook distribution may include Amazon KDP and wider distribution routes, depending on your goals for bookshops, libraries, and international availability. Audio distribution has its own retailers and library channels, with technical standards for files and cover art. Decide early whether exclusivity in any format suits your strategy or whether wide availability matters more.",
          "Think about pricing as a family too. Print, ebook, and audio have different production costs and reader expectations, so prices will differ, but they should feel coherent. A reader who finds the ebook first should understand the value of the print edition, and an audio listener should see why the listening experience is priced as it is. Clear pricing and format links on your author website or landing page help readers move between editions without friction.",
          "NextGen publishing packages start from $2,499 on the pricing page. If you are comparing routes, ask what is included for each format, what distribution support is provided, and where audiobook production sits within the plan, so you can budget for the whole launch rather than discovering gaps later."
        ]
      },
      {
        "heading": "Marketing one book in three formats",
        "paragraphs": [
          "A three format launch gives you more marketing assets. You can share a print proof photo, an ebook sample chapter, and a short audio clip in the same campaign, each speaking to a different habit. BookTok and short video can show the physical book, while audio samples suit podcasts, author interviews, and social posts where voice creates connection.",
          "Email remains valuable because you control the list. Announce the launch with clear format choices and follow up with reviews or a narrator interview. For series authors, make earlier titles easy to find in every format.",
          "Focus on making the book easy to discover, sample, and buy in the format each reader prefers. That clarity often matters more than a loud launch claim."
        ]
      },
      {
        "heading": "Timing, budget, and avoiding bottlenecks",
        "paragraphs": [
          "Audio usually sets the critical path. Casting, recording, and proofing take longer than ebook conversion, and print proofs need shipping time if physical copies are checked. Build buffer into the schedule, especially if you are aiming for a seasonal moment, a speaking engagement, or a series release date.",
          "Budget should be viewed as a whole. Editing, design, production, distribution setup, and marketing assets all compete for the same funds. Spending everything on one format and leaving nothing for the others can weaken the launch. A phased plan is still possible: for example, announce all three formats, release print and ebook on the main date, and set a firm audio date shortly after if production needs more time. The key is honesty with readers and a schedule you can meet."
        ]
      },
      {
        "heading": "Is publishing all three together right for every book",
        "paragraphs": [
          "Not always. A very short book, a highly visual title, or a work that depends on tables and diagrams may need careful thought about audio adaptation. Some authors prefer to test demand in ebook before investing in audio. Others know their audience listens first and would lose sales by delaying audio.",
          "Ask where your readers already spend time, what comparable titles offer, and whether you can fund quality in each format. A strong print and ebook launch with a well planned audio edition can be better than three rushed editions. The aim is not to do everything at once for its own sake, but to serve readers well from day one where the book and budget allow."
        ]
      },
      {
        "heading": "Plan your three format launch with NextGen",
        "paragraphs": [
          "If you want to publish print, ebook and audiobook together in 2027, start with audiobook production, publishing and distribution, and Amazon KDP publishing services, then review pricing to see how a package could fit your goals. Contact NextGen with your manuscript status, genre, and ideal launch window for a clear plan covering casting, design, distribution, and marketing. One coordinated launch gives every reader a way to say yes."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Audiobook Production",
        "href": "/audiobook-production"
      },
      {
        "label": "Publishing and Distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Amazon KDP Publishing Services",
        "href": "/amazon-kdp-publishing-services"
      },
      {
        "label": "Publishing Packages and Pricing",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "booktok-marketing-services-cost-2027",
    "title": "BookTok Marketing Services Cost in 2027: What Authors Actually Pay For",
    "keyword": "booktok marketing services cost",
    "description": "BookTok marketing services cost in 2027: what you pay for, what drives price up or down, and how to choose support that fits your book and budget.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "If you are searching for booktok marketing services cost, you are probably asking a sensible question before you spend anything: what would you actually be paying for, and how do you know whether the price makes sense for your book? BookTok can help the right title reach readers who already love your genre, but it is not a vending machine where a set fee buys a set number of sales. The cost depends on the work involved, the timeline, the assets you already have, and how much of the process you want handled for you. This guide explains the main cost drivers in plain language, so authors in the USA and UK can compare options in 2027 without guesswork or pressure."
        ]
      },
      {
        "heading": "What BookTok marketing services usually include",
        "paragraphs": [
          "A proper service is more than posting a few videos and hoping one travels. It normally starts with positioning: who the book is for, which reader conversations it belongs in, what hook will make a busy scroller stop, and which scenes, tropes, themes or questions can carry short videos. From there, the work may include content planning, scripts or talking points, filming guidance, editing, captions, cover and trope graphics, posting schedules, comment prompts, and review of which posts earned saves, shares and profile visits. Some providers also help with creator outreach, reader groups, launch timing and linking every post back to a clear buying path.",
          "That last point matters. Attention without a path is wasted. If a reader loves a video but cannot quickly find the format, price, sample or buy link, the moment passes. Good BookTok support therefore connects content to your author page, retailer links, email sign-up and launch offers. You can see how that joined-up approach is structured on our [BookTok author marketing](/booktok-author-marketing) page, and how it can sit alongside wider [book marketing and PR](/book-marketing-pr) when a launch needs more than social video alone."
        ]
      },
      {
        "heading": "The main factors that change the price",
        "paragraphs": [
          "The first factor is scope. A one-off content plan costs less than a managed campaign over several weeks because the labour is different. Planning gives you ideas and direction. Management includes production, posting, monitoring and adjustment. Neither is automatically better. If you enjoy being on camera and have time each week, a plan plus coaching may be enough. If you are writing the next book, working full time or launching to a deadline, done-for-you support may be worth more because it protects your time.",
          "The second factor is creative production. Simple author-to-camera videos can be effective, especially for nonfiction, memoir and genre fiction where readers connect with a voice. Polished edits, motion graphics, multiple hooks per chapter and several versions for testing take longer. The third factor is research. Finding the right reader language for romance, fantasy, thriller, self-help or business books is not generic work. The provider needs to understand what readers in that niche save, quote and recommend.",
          "The fourth factor is outreach. Sending review copies, coordinating reader creators, preparing briefs and following up politely all take time, and any paid creator fees would be separate from the service fee. The fifth factor is reporting. A short summary is one thing. A clear report that shows which hooks worked, which audiences responded and what to make next is more valuable, because it turns one campaign into learning you can reuse for the next title."
        ]
      },
      {
        "heading": "Why cheap packages can become expensive",
        "paragraphs": [
          "A low price is not a problem by itself. A vague price is. If a package does not say how many concepts, videos, revisions, posting days or reports are included, you cannot compare it with anything else. Be careful with offers that promise viral reach, bestseller status or a fixed number of sales. No honest provider can guarantee how a platform or a reader community will respond. What a provider can control is the quality of the strategy, the consistency of the content, the clarity of the call to action and the speed of learning from results."
        ]
      },
      {
        "heading": "How to set a sensible budget for your stage",
        "paragraphs": [
          "Start with your goal. If your book is not published yet, BookTok work should build anticipation and an email list, not chase immediate sales that cannot happen. If your book is live but has few reviews, content should focus on discovery, samples and reader trust. If you already have steady sales and a backlist, the aim may be to lift the whole catalogue, because one strong video can send readers to book one and then through a series.",
          "A useful test is to ask what success would look like without promising miracles. More profile visits from the right readers, more sample reads, more email sign-ups, stronger click-through to retailers and a library of content you can reuse are all measurable signs of progress. Sales matter, of course, but they sit at the end of a chain. If the early links in that chain are weak, spending more on videos alone will not fix them."
        ]
      },
      {
        "heading": "Questions to ask before you hire",
        "paragraphs": [
          "Ask what genres the provider knows well and how they research reader language. Ask how many content ideas are included, who films, who edits, how revisions work and how often you will see results. Ask how the campaign links to your book page, author website and email list. Ask what happens if a video performs well: will they help you make follow-up content quickly while interest is warm? Ask what is not included, especially paid creator fees, advertising spend and retailer page changes.",
          "Finally, ask for the total cost in writing, with payment timing and cancellation terms. A trustworthy provider will explain the work, not hide behind excitement. BookTok rewards authenticity, consistency and a clear reader promise. The right service helps you show those things more often and more clearly.",
          "If you want help planning a BookTok campaign that fits your book, timeline and budget, start with our [BookTok author marketing](/booktok-author-marketing) service, compare it with [book marketing and PR](/book-marketing-pr), check [pricing](/pricing), or [contact us](/contact) with your genre, publication date and goal. We will help you choose the level of support that makes sense, without invented promises and without spending on work your book does not need."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      },
      {
        "label": "Contact",
        "href": "/contact"
      }
    ]
  },
  {
    "slug": "build-author-email-list-before-book-launch-2027",
    "title": "How to Build an Author Email List Before Your Book Launch in 2027",
    "keyword": "build an author email list",
    "description": "Build an author email list before launch: simple reader magnet ideas, sign-up pages and welcome emails that turn interest into launch day sales.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Social platforms can introduce you to readers, but they do not give you a reliable way to reach those readers on launch day. Algorithms change, accounts get restricted, and a post that reaches thousands one week may reach very few people the next. That is why learning how to build an author email list before your book launch is one of the most practical moves you can make in 2027. An email list is a direct line to people who asked to hear from you. Used well, it supports pre-orders, reviews, launch week sales and every book you publish after the first one."
        ]
      },
      {
        "heading": "Start with a clear reader promise",
        "paragraphs": [
          "People do not join a list because an author asks nicely. They join because the offer is clear and relevant. Your sign-up page should say who the emails are for, what subscribers will receive, how often you will write and what they get straight away. For fiction, that might be a free prequel scene, a bonus chapter, a character guide or the first chapters before publication. For nonfiction, it might be a checklist, a short workbook, a template or a useful summary of one idea from the book.",
          "Keep the promise close to the book you are launching. A generic freebie may collect addresses, but it will not collect the right readers. If your novel is a cosy mystery, a bonus scene with the same detective will attract mystery readers. If your business book helps freelancers price their work, a simple pricing worksheet will attract people with that exact problem. Relevance beats size, especially for a first launch, because a small list of interested readers is worth more than a large list that never opens an email."
        ]
      },
      {
        "heading": "Make the sign-up page easy to find and easy to use",
        "paragraphs": [
          "Your author website should carry the sign-up form in obvious places: the homepage, the book page, the about page and the end of blog posts. The form itself should ask for as little as possible, usually an email address and perhaps a first name. Every extra field reduces sign-ups. The button should say what happens next, such as Send my free chapter, rather than a vague Submit. Readers in the USA and UK are used to clear privacy language, so explain that they can unsubscribe at any time and that you will not sell their details.",
          "If your website is slow, confusing or hard to update, fix that before you drive traffic to it. A simple, professional site with a strong book page and a working form will convert better than a busy site with no clear next step. Our [author website design](/author-website-design) service is built around that idea: help readers discover the book, trust the author and join the list without friction. Once the page works, every interview, podcast, social post and reader event can point to the same place."
        ]
      },
      {
        "heading": "Use BookTok and social content to feed the list",
        "paragraphs": [
          "BookTok is useful for discovery, but discovery is only the first step. A video that earns saves and comments should also give viewers a reason to take the next step. Mention the free chapter, bonus scene or checklist in the video, pin a comment with the sign-up direction and make sure your profile link leads to a page that matches the promise. Do not send readers to a general homepage and hope they find the form. Send them to the exact offer they just heard about.",
          "Consistency matters more than one lucky post. Plan a small set of content themes you can repeat: a trope readers love, a question your book answers, a behind-the-scenes moment, a short reading, a reader problem and a reminder of the free resource. Our [BookTok author marketing](/booktok-author-marketing) support helps authors connect that content to a buying and sign-up path, so attention turns into an audience you own rather than views you rent from a platform."
        ]
      },
      {
        "heading": "Write a welcome sequence before launch week",
        "paragraphs": [
          "The first email should deliver the promised resource immediately and thank the reader for joining. The second email can introduce you and the book in a warm, specific way: why you wrote it, who it is for and what readers can expect. The third can share a sample, a story behind a chapter or a useful idea that proves the book has value. After that, a short sequence can build towards launch with cover reveals, early reader reactions where you have permission to share them, pre-order details and a clear launch date.",
          "Write these emails before the busy launch period. Launch week is the wrong time to stare at a blank screen. Keep each email focused on one idea and one action. Read the sample. Reply with your favourite trope. Pre-order from your preferred retailer. Leave an honest review after reading. Readers respond better to a clear, friendly ask than to a long list of links with no guidance."
        ]
      },
      {
        "heading": "Grow the list with partnerships and reader events",
        "paragraphs": [
          "You do not need a huge advertising budget to grow. Guest posts, podcast interviews, library talks, book clubs, reader newsletters in your genre and collaborations with authors at a similar stage can all bring the right people to your sign-up page. Offer something useful to the host audience, not just a sales pitch. A short talk, a discussion guide or a free resource gives people a reason to visit your site and join.",
          "Wider [book marketing and PR](/book-marketing-pr) can support this work by aligning your message across interviews, social content, your website and launch emails. The key is repetition with variety: the same clear promise, shown in different places, until the right readers recognise it and act."
        ]
      },
      {
        "heading": "What to avoid",
        "paragraphs": [
          "Do not buy email addresses. Those people did not ask to hear from you, and sending to them can damage deliverability and trust. Do not add friends, colleagues or event attendees without permission. Do not email only when you want a sale, because subscribers will forget why they joined. A steady rhythm, even once or twice a month before launch, keeps the relationship warm. Share progress, useful ideas and reader-focused updates, then increase frequency carefully around launch.",
          "If you are preparing a launch and want the pieces to work together, start with [author website design](/author-website-design) for the sign-up path, add [BookTok author marketing](/booktok-author-marketing) for discovery, and use [book marketing and PR](/book-marketing-pr) to keep the message consistent. Or [contact us](/contact) with your launch date and genre, and we will help you plan a list-building approach that fits your book and your schedule."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Author Website Design",
        "href": "/author-website-design"
      },
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Contact",
        "href": "/contact"
      }
    ]
  },
  {
    "slug": "best-book-publishing-company-for-first-time-authors-2027",
    "title": "Choosing a Book Publishing Company for First-Time Authors in 2027",
    "keyword": "book publishing company for first-time authors",
    "description": "Choosing a book publishing company for first-time authors: honest criteria, questions to ask and costs to check before you sign in 2027.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Choosing a book publishing company for first-time authors can feel overwhelming, especially when every website uses confident language and every package seems to include a long list of features. The honest truth is that there is no single best choice for every writer. The right company depends on your genre, your budget, how much control you want, how finished your manuscript is and what kind of support you need after publication. This guide gives you clear criteria and questions to ask in 2027, so you can compare providers calmly and avoid paying for services your book does not need."
        ]
      },
      {
        "heading": "Start by deciding what kind of publishing help you want",
        "paragraphs": [
          "First-time authors usually need some mix of editing, cover design, interior formatting, ISBN guidance, distribution setup, author website support and marketing. Some writers want a guided package where one team coordinates the process. Others prefer to hire freelancers separately and manage the project themselves. Neither route is automatically better. A package can save time and reduce confusion, while a do-it-yourself route can cost less if you already know how to brief editors and designers.",
          "Be clear about your own gaps. If your manuscript has not been edited, design alone will not make it ready. If your cover looks homemade, strong writing may still struggle to earn clicks. If you have no plan for reaching readers, publication day may feel quiet. A good provider will ask about the whole journey, not just sell the first service you mention. You can see the range of support on our [publishing services](/services) page and use it as a checklist when comparing any company."
        ]
      },
      {
        "heading": "Check editorial quality before anything else",
        "paragraphs": [
          "Editing is where many first books succeed or fail. Ask what type of editing is included. Developmental editing looks at structure, pacing, argument and character. Copyediting focuses on grammar, consistency and clarity. Proofreading is the final check for errors. These are different jobs, and a package that simply says editing without detail is hard to judge.",
          "Ask who will edit your book, what experience they have in your genre and whether you will see a sample edit or editorial notes. Ask how many revision rounds are included and what happens if you disagree with a suggestion. You should keep creative control over your voice, but you also want an editor who will tell you the truth kindly and clearly. If a company promises to publish any manuscript quickly with no editorial discussion, treat that as a warning sign rather than a benefit."
        ]
      },
      {
        "heading": "Look closely at cover design and formatting",
        "paragraphs": [
          "Readers judge a book in seconds. Your cover needs to signal genre, audience and quality at thumbnail size, because that is how most online shoppers first see it. Ask to see recent covers in your category, not only the most polished examples on a homepage. Ask how many concepts are included, how revisions work, whether print and ebook covers are both supplied and whether you receive the final files.",
          "Formatting matters just as much. A clean interior with consistent chapter headings, page numbers, contents links for ebook and sensible spacing helps readers trust the book. Ask whether print, ebook and audiobook files are handled separately, because each format has different requirements. If audio matters to your readers, ask early rather than after print files are finished, so the launch can be planned as one joined-up release."
        ]
      },
      {
        "heading": "Understand distribution, rights and royalties",
        "paragraphs": [
          "Distribution is often described in broad terms, so ask for specifics. Which retailers and wholesalers will list your book? Will it be available in print, ebook or both? Who owns the ISBN, and whose name appears as publisher? How are royalties calculated, how often are they reported and what percentage does the company keep, if any? What happens if you want to leave, update the book or publish a second edition?",
          "You should also ask about rights. A service provider should not need to take ownership of your copyright to edit, design or distribute your book. Read the agreement slowly, especially sections on term length, termination, file ownership and marketing obligations. If anything is unclear, ask for a plain explanation in writing before you sign. Our [publishing and distribution](/publishing-distribution) page explains how we approach this part of the process, and the same questions are worth asking any provider you consider."
        ]
      },
      {
        "heading": "Compare total cost, not just the headline price",
        "paragraphs": [
          "A low headline price may exclude editing, cover revisions, distribution setup, author copies or marketing. A higher package may include more of the work you actually need. Compare the total cost of getting a finished, saleable book into readers hands, including the services you would otherwise buy separately. At NextGen Book Publishers, packages start from $2,499, and you can review the current starting point on our [pricing](/pricing) page. That figure is a starting point, not a promise that every book needs the same level of support.",
          "Ask what is optional, what is essential and what can wait until after launch. For example, a strong edit and cover are usually essential. A large marketing campaign before the book page is ready may be premature. Honest sequencing saves money: finish the book properly, prepare the sales page and author platform, then promote with a clear message."
        ]
      },
      {
        "heading": "Ask about marketing support and realistic expectations",
        "paragraphs": [
          "Marketing is where vague promises do the most damage. No company can guarantee reviews, bestseller status, media coverage or a fixed number of sales. What a good partner can do is help you define your reader, prepare launch assets, build an email list, plan social content, approach relevant communities and present the book professionally. Ask what marketing tasks are included, what you must do yourself and how results will be reported."
        ]
      },
      {
        "heading": "A simple checklist before you decide",
        "paragraphs": [
          "Before signing, confirm the editorial process, cover and formatting deliverables, distribution channels, royalty terms, file ownership, total cost, payment schedule, timeline and marketing responsibilities. Ask what happens if the project runs late and who your main contact will be. If answers are clear and written down, you are in a stronger position. If answers stay vague, keep looking.",
          "If you would like a guided conversation about your manuscript, start with our [publishing services](/services), check [pricing](/pricing), read about [publishing and distribution](/publishing-distribution), then complete the [questionnaire](/questionnaire) with your genre, word count and goals. We will help you understand the next step for your book, without pressure and without promises no publisher can honestly make."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Publishing Services",
        "href": "/services"
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      },
      {
        "label": "Publishing and Distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Questionnaire",
        "href": "/questionnaire"
      }
    ]
  },
  {
    "slug": "book-marketing-services-for-authors-cost-2027",
    "title": "Book Marketing Services Cost for Authors 2027",
    "keyword": "book marketing services for authors cost",
    "description": "Compare book marketing services for authors in 2027, see what drives cost, and plan a launch budget that supports sales without wasted spend.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Many authors finish a book, publish it, and only then ask what book marketing services for authors cost. By that point the launch window is already closing, reviews are thin, and there is no audience waiting. A better approach in 2027 is to treat marketing as part of publishing, not an afterthought. That does not mean buying every service on offer. It means understanding what each service does, what it should cost in effort and budget, and which pieces matter most for your genre, your format, and your readers in the United States and the United Kingdom."
        ]
      },
      {
        "heading": "What book marketing services usually include",
        "paragraphs": [
          "Book marketing is a bundle, not one task. It can include positioning and comparable titles, a launch plan, review outreach, social content, BookTok and short video, email list building, author website updates, retailer page optimisation, advertising setup, and publicity outreach to podcasts, newsletters, and book clubs. Each piece has a different purpose. Review outreach builds trust. Social content builds discovery. Email gives you an audience you control. Retailer optimisation helps a visitor who has already found the book decide to buy.",
          "When you compare quotes, ask for that bundle to be broken down. A single vague promise of promotion is hard to judge. A clear list with dates, deliverables, and who does the work lets you see whether you are paying for strategy, production, outreach, or simply reports. It also stops you paying twice for work your publishing package already covers."
        ]
      },
      {
        "heading": "What drives the cost in 2027",
        "paragraphs": [
          "Cost usually follows time, specialism, and duration. A short launch sprint costs less than a three-month campaign because fewer people are working for fewer weeks. Video-led marketing costs more when scripts, filming guidance, editing, captions, and posting are included, rather than advice alone. Publicity outreach costs more when lists are researched for your niche instead of sent to a generic database.",
          "Advertising is separate again. Management time and advertising spend are not the same thing, and any honest quote should separate them. If a provider will not explain where money goes, what audience will be targeted, and how results will be reported, pause before you commit. No marketing service can guarantee sales or bestseller status, and a guarantee of that kind is a warning sign, not a benefit.",
          "Your starting point also matters. An author with an email list, an active social account, and early reviews needs less foundation work than an author starting from zero. A series with several books can justify more spend per reader than a single standalone title, because one new reader may buy more than one book."
        ]
      },
      {
        "heading": "How to choose services that can actually sell books",
        "paragraphs": [
          "Start with the reader, not the channel. Romance, fantasy, and young adult readers often discover books through BookTok and short video, so consistent, honest video content can matter more than a press release. Business and self-help readers may respond better to podcasts, newsletters, and search. Children's books depend heavily on parents, teachers, librarians, and gift buyers, so trust and clear age positioning matter.",
          "Next, fix the buying page before you drive traffic to it. Cover, blurb, categories, keywords, sample pages, author bio, and review count all affect whether a click becomes a purchase. Sending paid or earned traffic to a weak page wastes the very budget you are trying to protect. NextGen book marketing and PR support can be planned alongside publishing, and BookTok author marketing can sit inside that wider plan rather than replacing it.",
          "Finally, build one owned channel. Social reach can change overnight. An email list, even a small one, lets you announce a launch, a price promotion, or a sequel without paying to reach your own readers again."
        ]
      },
      {
        "heading": "A sensible budget order for most authors",
        "paragraphs": [
          "For most first-time and independent authors, a practical order is: first, retailer page and cover clarity; second, early reader reviews; third, one discovery channel done consistently; fourth, email capture on an author website; and only then paid advertising tests. That order protects cash because each step makes the next step work harder.",
          "If your budget is limited, buy clarity before volume. One well-planned launch calendar with named tasks is worth more than a month of random posts. If your budget is larger, buy duration. Book discovery is rarely instant, and a campaign that runs before, during, and after launch gives reviews, content, and word of mouth time to build.",
          "NextGen publishing packages start from $2,499 on the pricing page. Marketing needs vary too much by genre and timeline for one honest figure to fit every author, so use the pricing page to understand the publishing base, then ask for a marketing scope in writing before you decide."
        ]
      },
      {
        "heading": "Questions to ask before you hire",
        "paragraphs": [
          "Ask what will be delivered each week, who will do the work, and what you must supply. Ask how comparable titles were chosen and which readers the campaign targets by country, genre, and buying habit. Ask how reviews will be sought without breaking retailer rules. Ask what reports you will receive and which numbers matter: clicks, conversion, email sign-ups, and sales by format are more useful than impressions alone.",
          "Ask also what happens after launch week. Many books sell slowly at first and grow as reviews and recommendations accumulate. A provider who plans only for publication day is planning for the smallest part of a book's life."
        ]
      },
      {
        "heading": "Plan marketing before you publish",
        "paragraphs": [
          "The cheapest time to plan marketing is before the book is live, while cover, blurb, categories, and launch date can still be shaped around the reader. If you are publishing in 2027, bring your manuscript stage, genre, format plans, and launch window to a conversation early. Contact NextGen through the contact page, compare the publishing packages, and ask for a marketing plan that names deliverables, dates, and costs clearly. A clear plan will not promise the moon, but it will give your book a fair chance to be found, trusted, and bought."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Publishing Packages and Pricing",
        "href": "/pricing"
      },
      {
        "label": "Contact NextGen",
        "href": "/contact"
      }
    ]
  },
  {
    "slug": "author-website-design-cost-2027",
    "title": "Author Website Design Cost 2027: Pages That Sell",
    "keyword": "author website design cost",
    "description": "See what author website design cost covers in 2027, which pages sell books and capture emails, and how to budget before your launch.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "An author website is not a digital business card. In 2027 it is the one place you control where a reader can find every book, join your email list, book you for an event, and buy without depending on a social platform or a retailer algorithm. That is why author website design cost should be judged by what the site does for sales, not by how many decorative pages it contains. A small, clear site that captures emails and sells the next book is worth more than a large site nobody can navigate."
        ]
      },
      {
        "heading": "The pages most authors actually need",
        "paragraphs": [
          "Most authors need a home page that says who they write for, a books page for each title or series, an about page that builds trust, a newsletter sign-up with a clear reason to join, a contact or speaking page, and links to buy in print, ebook, and audio where those formats exist. Blog or news pages help search discovery when they answer real reader questions, but only if they will be maintained.",
          "Each book page should work like a sales page: cover image, a short hook, who the book is for, review quotes you have permission to use, format options, and clear buy buttons. If a visitor must hunt for the purchase link, many will simply leave. Series pages should show reading order clearly, because confusion about where to start is a quiet sales killer."
        ]
      },
      {
        "heading": "What drives website design cost",
        "paragraphs": [
          "Cost follows scope, content, and commerce. A simple brochure site with supplied text and images costs less than a site where copy, photography direction, and book page writing are included. Selling direct from your own site adds payment setup, tax and delivery questions, download delivery for ebooks or audio, and customer support duties. That can be worthwhile for some authors, but it should be a deliberate business decision, not a default extra.",
          "Design customisation also matters. A clean template adapted to your book covers and author brand is often faster and easier to maintain than a fully bespoke build. What matters is speed on mobile, readable type, accessible contrast, and a layout that puts the book and the email sign-up in front of the visitor without clutter. Readers in the United States and the United Kingdom will mostly arrive on phones from social links, so mobile clarity is not optional.",
          "Ongoing costs are easy to forget. Domain renewal, hosting, security updates, backups, and small content changes continue after launch. Ask who handles those tasks and what happens if you need a new book added quickly before a launch or a promotion."
        ]
      },
      {
        "heading": "How a website supports BookTok and launch marketing",
        "paragraphs": [
          "BookTok, Instagram, and podcast interviews can create a spike of interest, but spikes fade. A website turns that interest into something durable when every profile link points to a page with a book, a sample chapter, or an email sign-up. A free prequel, bonus chapter, or reading guide can give a new reader a reason to join your list, provided you deliver what you promise and respect privacy rules.",
          "That is why website planning belongs inside launch planning. NextGen author website design can be considered alongside BookTok author marketing, so the traffic you earn has somewhere useful to land. Before a campaign begins, check that buy links work, the email form sends a welcome message, and the newest book is the easiest one to find."
        ]
      },
      {
        "heading": "Mistakes that waste money",
        "paragraphs": [
          "The most common waste is paying for pages nobody visits while the book pages stay thin. Another is hiding the newsletter form in a footer with no reason to subscribe. A third is using large, slow images that make the home page crawl on mobile data. A fourth is forgetting search basics: clear page titles, descriptions, headings, and internal links between books, blog posts, and service or contact pages.",
          "Authors also waste money when they rebuild too often. Choose a structure that can grow from one book to a series, from one format to print, ebook, and audio, and from a simple sign-up to events or courses later. Growth planned early is cheaper than a rebuild every launch.",
          "Be careful with claims as well. Do not publish review quotes you cannot source, sales figures you cannot support, or bestseller labels you have not earned. Trust is part of the design, and honest pages convert better over time than inflated ones."
        ]
      },
      {
        "heading": "How to budget sensibly in 2027",
        "paragraphs": [
          "Start by listing what the site must do in the first ninety days: sell the current book, capture emails, support a launch, or attract speaking enquiries. Then separate must-have pages from nice-to-have pages. Ask for a quote that names design, copy, images, email integration, buy links, basic search setup, training, and aftercare, so you can compare like with like.",
          "NextGen publishing packages start from $2,499 on the pricing page, and an author website can be discussed as part of a wider publishing and marketing plan. That wider view matters, because cover, blurb, retailer pages, social content, and website pages should all tell the same story to the same reader."
        ]
      },
      {
        "heading": "Build the home your readers can return to",
        "paragraphs": [
          "Social platforms rent you attention. Retailers own the checkout. Your website is the home you own. If you are launching or relaunching in 2027, plan the site before the campaign, keep the book pages sharp, and make email sign-up easy. Contact NextGen to talk through author website design, compare publishing packages, and agree a scope in writing. A clear, fast, honest site will not sell books by itself, but it will stop good marketing from leaking away."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Author Website Design",
        "href": "/author-website-design"
      },
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Publishing Packages and Pricing",
        "href": "/pricing"
      },
      {
        "label": "Contact NextGen",
        "href": "/contact"
      }
    ]
  },
  {
    "slug": "audiobook-marketing-services-for-authors-2027",
    "title": "Audiobook Marketing Services for Authors 2027",
    "keyword": "audiobook marketing services for authors",
    "description": "Learn how audiobook marketing services for authors work in 2027, from samples and reviews to BookTok clips that turn listeners into buyers.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Producing an audiobook is only half the job. Listeners cannot buy an edition they never hear about, and audio discovery works differently from print discovery. Audiobook marketing services for authors exist to close that gap: getting samples heard, reviews gathered, and the right listeners pointed to the right retailer page. In 2027, with more authors releasing print, ebook, and audio together, the authors who plan listening marketing early give their audio edition a fair chance instead of hoping the retailer will do everything."
        ]
      },
      {
        "heading": "Why audio needs its own marketing plan",
        "paragraphs": [
          "A print reader judges a cover and a blurb. A listener judges a voice. The sample is therefore your shop window, and the first minutes matter enormously. Narration quality, pacing, character clarity, and clean mastering all affect whether a listener continues, reviews kindly, or asks for a refund. Marketing cannot rescue a weak sample, which is why production and marketing should be planned together through proper audiobook production.",
          "Audio buyers also behave differently. Many listen while commuting, exercising, cooking, or working, and they often choose by length, narrator, series completeness, and reviews mentioning narration. A marketing plan should speak to those habits: how long the book is, who narrates it, whether the series is complete in audio, and where it can be heard."
        ]
      },
      {
        "heading": "What audiobook marketing services can include",
        "paragraphs": [
          "Useful services may include sample clip selection, short video clips with captions for social platforms, review outreach to audio listeners, newsletter features, podcast outreach, retailer page checks, launch announcements to your email list, and cross-promotion inside your ebook and print editions. Each activity should point to one clear action: listen to the sample, add the book to a wishlist, or buy the audio edition.",
          "Short clips work particularly well when they are honest. A strong scene, a memorable line, or a narrator moment can travel on BookTok and other video platforms, but clips must respect copyright, narrator agreements, and platform rules. Captions help because many viewers watch without sound at first. BookTok author marketing can support audio discovery when the clip, the caption, and the buy link all tell the same story.",
          "Review outreach needs care. Ask for honest reviews, never pay for positive ratings, and follow retailer and advertising rules in the United States and the United Kingdom. A small number of genuine listener reviews that mention narration quality is worth more than a pile of vague praise."
        ]
      },
      {
        "heading": "Timing: market before, during, and after release",
        "paragraphs": [
          "Before release, announce the narrator, share the cover, and let your email list hear a short sample. Readers who loved the print edition are your warmest first listeners, and some will happily experience the story again in audio. During launch week, make the audio edition impossible to miss on your website, social profiles, and retailer author page. After launch, keep going: series read-through, price promotions where available, and new clips can revive an audio edition months later.",
          "If print, ebook, and audio launch together, plan one message with three format choices rather than three competing campaigns. If audio follows later, treat it as a genuine second launch, with fresh reviews and fresh content, not a quiet upload."
        ]
      },
      {
        "heading": "Cost drivers and honest expectations",
        "paragraphs": [
          "Cost follows production of assets, outreach time, and campaign length. Editing captioned clips, researching reviewers and podcasts, writing email sequences, and managing a multi-week campaign all take skilled time. Advertising, where used, should separate management from media spend, and targeting should be explained in plain language.",
          "No service can guarantee chart positions, sales, or reviews. Audio markets are competitive, and results depend on genre, narration, series strength, price, and existing audience. A trustworthy provider will talk about deliverables, timelines, and reporting instead of promising outcomes nobody controls. Reports should show clicks, sample plays where available, email sign-ups, and sales by format, not impressions alone.",
          "NextGen publishing packages start from $2,499 on the pricing page. Audiobook production and marketing scope depend on length, casting, and launch plans, so ask for those items in writing and check what is included before you compare quotes."
        ]
      },
      {
        "heading": "Questions to ask a provider",
        "paragraphs": [
          "Ask which clips will be made, who owns the edited files, and whether narrator permission covers promotional use. Ask how reviewers will be found and how retailer rules will be followed. Ask which countries and retailers the campaign targets, and whether your website and email list are part of the plan. Ask what happens after launch week, because audiobooks often grow through series listening and word of mouth rather than a single spike.",
          "Also ask how success will be measured if retailer data is limited. Some platforms share less data than authors would like, so agree the available numbers in advance and judge the campaign on the full picture: reviews, wishlist adds, email growth, and sales across formats."
        ]
      },
      {
        "heading": "Give listeners a reason to press play",
        "paragraphs": [
          "Your audiobook deserves more than a silent listing. Plan the sample, the clips, the reviews, and the launch message as one campaign, and connect it to your wider book marketing and PR. Talk to NextGen about audiobook production and marketing together, compare publishing packages, and agree a clear scope before release. Listeners are ready to press play in 2027; marketing simply helps the right listeners find your voice first."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Audiobook Production",
        "href": "/audiobook-production"
      },
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "amazon-kdp-publishing-services-cost-2027",
    "title": "Amazon KDP Publishing Services Cost 2027",
    "keyword": "amazon kdp publishing services cost",
    "description": "Compare Amazon KDP publishing services cost in 2027, see which tasks authors can do free and which professional help protects sales and royalties.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "Amazon Kindle Direct Publishing lets an author upload a book without paying Amazon a publishing fee, so why do Amazon KDP publishing services cost anything at all? Because uploading is the easy part. Editing, cover design, formatting, metadata, categories, pricing, and launch planning decide whether the book looks professional, gets found, and converts browsers into buyers. In 2027 the sensible question is not whether KDP is free. It is which tasks you can do well yourself, and where professional help protects your royalties and reputation."
        ]
      },
      {
        "heading": "What KDP gives you for free",
        "paragraphs": [
          "KDP provides the publishing dashboard, an ebook and print-on-demand route, retailer listing, royalty reporting, and tools such as previewers and basic cover creation. You keep control of your rights and pricing within Amazon rules, and print copies are made when ordered rather than stored in a warehouse. For a confident author with a finished, edited manuscript and design skills, that free route can work.",
          "Free access does not mean free publishing. A book still needs editing, proofreading, a cover that reads at thumbnail size, interior formatting, an ISBN decision for print, a blurb, categories, keywords, and marketing. Skipping those stages does not remove their cost; it often moves the cost into poor reviews, low conversion, and a relaunch later."
        ]
      },
      {
        "heading": "Where professional KDP services add value",
        "paragraphs": [
          "Professional help usually covers manuscript assessment, editing, cover design, ebook and print formatting, metadata and category selection, pricing guidance, author page setup, and launch support. Each task affects a different part of the sale. Editing protects reviews. Cover design earns the click. Formatting protects the reading experience. Metadata helps the right readers find the book. Pricing affects both conversion and royalty per sale.",
          "Distribution beyond Amazon is another decision. Some authors stay exclusive to Amazon for ebook lending benefits, while others publish wide through other retailers and libraries. Print distribution to bookstores usually needs a route beyond KDP alone. NextGen publishing and distribution support can help you weigh those choices before you lock in exclusivity or print settings that are awkward to change later.",
          "Audio is a third decision. An ebook-only launch may be right for some titles, but many readers now expect audio, especially in fiction, memoir, business, and self-help. Planning audiobook production alongside KDP publication lets cover, blurb, and launch messages cover every format from the start."
        ]
      },
      {
        "heading": "What drives the cost of KDP services",
        "paragraphs": [
          "Cost follows manuscript length, editorial depth, design complexity, and number of formats. A short ebook with light formatting is a different project from a long illustrated print book with ebook, hardback, and audio editions. Children's books, cookbooks, workbooks, and graphic novels need specialist layout because images, tables, and page design carry the content.",
          "Be wary of any quote that bundles everything without naming deliverables. Ask whether editing means developmental editing, copy-editing, proofreading, or all three. Ask whether cover files include print wrap and audio square versions. Ask who owns final files, who controls the KDP account, and whose bank and tax details receive royalties. Your account and royalties should remain yours, with access arrangements explained clearly and securely.",
          "NextGen publishing packages start from $2,499 on the pricing page. That figure is a starting point for a defined package, not a promise that every book costs the same. Length, illustrations, formats, and marketing scope change the work involved, so a written scope matters more than a headline number."
        ]
      },
      {
        "heading": "Royalties, pricing, and the maths authors should check",
        "paragraphs": [
          "KDP royalties depend on format, price, territory, delivery costs for ebooks, and print costs for paperbacks and hardbacks. A higher price is not always better if it kills conversion, and a low price is not always smart if it leaves no room for advertising. Authors in the United States and the United Kingdom should check pricing in each major territory rather than assuming one converted figure suits every market.",
          "Before launch, model a few prices honestly. What do you earn per sale? How many sales cover your publishing investment? What happens if you run a price promotion or advertising test? That simple maths turns hope into a plan and shows whether a series, a box set, or an audio edition changes the picture.",
          "Never let anyone promise guaranteed bestseller status, guaranteed reviews, or guaranteed income. Amazon rules and reader behaviour cannot be controlled that way, and breaking review or ranking rules can put your account at risk."
        ]
      },
      {
        "heading": "A practical checklist before you upload",
        "paragraphs": [
          "Confirm the manuscript is final and edited, the cover works at thumbnail size, formatting has been previewed on real devices, categories and keywords match reader searches, the blurb sells benefits and story rather than summarising every chapter, pricing has been checked by territory, and your author page and website point to the book. Prepare review outreach and launch content before publication day, not after.",
          "If that list feels heavy, that is exactly where Amazon KDP publishing services earn their fee: turning a file upload into a professional launch. Compare NextGen packages, ask what is included in writing, and keep control of your account and rights. KDP may be free to enter, but a book that looks trusted, reads cleanly, and can be found is the one with a real chance to sell in 2027."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Amazon KDP Publishing Services",
        "href": "/amazon-kdp-publishing-services"
      },
      {
        "label": "Publishing and Distribution",
        "href": "/publishing-distribution"
      },
      {
        "label": "Audiobook Production",
        "href": "/audiobook-production"
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "book-launch-marketing-services-cost-2027",
    "title": "Book Launch Marketing Services Cost 2027",
    "keyword": "book launch marketing services cost",
    "description": "Plan book launch marketing services cost for 2027 with a 90-day pre-launch, launch week and post-launch system built for reviews and sales.",
    "date": "2026-12-30",
    "sections": [
      {
        "heading": "",
        "paragraphs": [
          "A book launch is not publication day. It is the ninety days around publication day, when readers first hear about the book, early reviewers read it, retailers learn who it is for, and your email list either grows or stays silent. Book launch marketing services cost money because that window takes planning, content, outreach, and follow-through. In 2027, authors who treat launch as a season rather than a single announcement give their books more chances to be discovered, reviewed, and bought in the United States, the United Kingdom, and beyond."
        ]
      },
      {
        "heading": "The 90 days before launch",
        "paragraphs": [
          "Pre-launch is where most sales are quietly prepared. Positioning comes first: genre, comparable titles, target reader, and the promise your cover and blurb must make in seconds. Then come early reader copies for honest reviews, a cover reveal, sample chapters, email list building, and content that introduces the world, problem, or story without giving everything away.",
          "This is also when format decisions should be settled. Print, ebook, and audio each need files, metadata, pricing, and links ready. A launch message that says available everywhere should be true everywhere. If audio follows later, say so clearly and capture interest for that second launch instead of disappointing listeners.",
          "Your author website should be ready before traffic arrives, with the new book prominent, buy links working, and an email sign-up that offers a genuine reason to join. Social profiles should point to that page. BookTok author marketing works best when a viewer who loves a clip can reach a sample, a buy link, or a mailing list in one tap."
        ]
      },
      {
        "heading": "Launch week: make buying easy",
        "paragraphs": [
          "Launch week is about clarity and momentum. Announce once clearly, then support that announcement with reviews as they arrive, reader reactions you have permission to share, a sample chapter, a question-and-answer session, and reminders aimed at people who showed interest earlier. Every post should have one job and one link. Confused posts with five competing calls to action usually achieve none of them.",
          "Check retailer pages daily during launch week. Prices, categories, series order, author page links, and format connections can all need attention. A broken link or wrong series number during your busiest week is expensive, and it is also fixable when someone is watching.",
          "Email deserves priority in launch week because it reaches people who already asked to hear from you. A warm list, even a small one, often buys faster than cold social reach. That is why list building before launch is not a vanity task; it is launch insurance."
        ]
      },
      {
        "heading": "The 90 days after launch",
        "paragraphs": [
          "Many authors stop marketing just as reviews and recommendations begin to work. Post-launch is when a book can find book clubs, podcasts, newsletters, libraries, and readers searching for comparable titles. Fresh clips, a price promotion where appropriate, a sequel announcement, or an audio release can each restart discovery.",
          "This period also produces the data that improves the next book. Which posts brought clicks? Which email subject lines were opened? Which retailers and territories sold? Which format earned most? A good launch service reports those answers plainly and helps you decide what to repeat, what to stop, and what to test next.",
          "Series authors should think beyond one title. A launch that sells book one cheaply but leads readers into a full series can be healthier than a launch chasing one expensive sale. Standalone authors may focus more on reviews, speaking, courses, or client enquiries that the book supports. The right goal depends on the business behind the book."
        ]
      },
      {
        "heading": "What launch services cost and why",
        "paragraphs": [
          "Cost follows timeline, content volume, outreach depth, and formats. A launch plan with templates costs less than a managed campaign with video editing, reviewer research, podcast outreach, email writing, and weekly reporting. Advertising management and advertising spend should always be separated, with targeting and budgets explained before money is committed.",
          "No honest provider can guarantee sales, reviews, chart places, or bestseller status. Anyone who does is selling certainty they do not control, and some tactics used to fake momentum can break retailer rules and endanger your account. Pay for named deliverables, dates, and reporting instead.",
          "NextGen publishing packages start from $2,499 on the pricing page, and launch marketing can be scoped alongside book marketing and PR according to genre, timeline, and existing audience. Ask for that scope in writing, including what you must supply and when, so launch week does not become a scramble for missing files."
        ]
      },
      {
        "heading": "Questions to ask before you book launch help",
        "paragraphs": [
          "Ask when work starts relative to publication day, and be cautious if the answer is launch week itself. Ask how early readers will be found and how honest-review rules will be followed. Ask which channels suit your genre and why. Ask what reports you will receive and which numbers will be judged. Ask what happens if publication slips, because print, audio, and retailer timelines sometimes move.",
          "Also ask who owns the assets created: email copy, video clips, graphics, and contact lists researched for your campaign. Those assets should support your next launch, not disappear when the contract ends."
        ]
      },
      {
        "heading": "Launch like a season, not a day",
        "paragraphs": [
          "Your book took months or years to write. Give it a launch that respects that work: ninety days of preparation, a clear launch week, and ninety days of follow-through. Contact NextGen early, bring your publication date and genre, and agree a launch plan with named tasks and honest costs. In 2027, the authors who sell are rarely the loudest on one day; they are the clearest, most consistent, and easiest to buy from across the whole season."
        ]
      }
    ],
    "serviceLinks": [
      {
        "label": "Book Marketing and PR",
        "href": "/book-marketing-pr"
      },
      {
        "label": "BookTok Author Marketing",
        "href": "/booktok-author-marketing"
      },
      {
        "label": "Author Website Design",
        "href": "/author-website-design"
      },
      {
        "label": "Contact NextGen",
        "href": "/contact"
      }
    ]
  },
];
