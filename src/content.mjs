// All the words and proof on the page live here. Edit this file, then run:
//   node src/build.mjs && node src/check.mjs
//
// Rules for anything on this page (see README.md):
// - Terms and prices must match uktradeleads.com/pricing. This page sells Business-in-a-Box (£197 a month).
// - A result card names the client only when their consent is recorded in Work OS (10 December 2026: Fouad,
//   Gareth and Rob, by phone, as reported by Jack). Any other result card stays anonymous, trade only, and
//   its business stays out of the gallery and the logo line.
// - The gallery shows sites we built: current clients, plus two past builds Jack chose to keep.
// - Only promise what every £197 client gets. If something needs switching on or connecting, say so.
// - Every number carries the dates it covers. Re-check before `recheckBy`.
// - **bold** is the only markup allowed in strings.

export const proofChecked = "9 December 2026"; // Client results: billing, enquiry and Google records.
export const sitesChecked = "10 December 2026"; // Websites opened and confirmed live.
export const recheckBy = "2026-12-23";

const contact = {
  bookingUrl: "https://uktradeleads.com/book-a-call",
  smsHref: "sms:+447897037404",
  smsNumber: "07897 037404",
  phoneHref: "tel:+448085022740",
  phone: "0808 502 2740",
  email: "jack@uktradeleads.com",
  legalName: "Jack Schofield trading as UK Trade Leads and Aspect Studio",
  address: "Pioneer Center, London, England, SE15 2EE",
  googleProfile: "https://www.google.com/maps?cid=1074840485644830459",
  termsUrl: "https://uktradeleads.com/terms/",
};

export const content = {
  meta: {
    title: "UK Trade Leads: see the sites, the app and the terms",
    description:
      "Live trade websites we built, the phone app you get, what we do after launch and the real terms. Business-in-a-Box is £197 a month with no setup fee and no minimum term.",
  },
  contact,
  actions: {
    book: "Book a quick call",
    text: `Text Jack on ${contact.smsNumber}`,
    bookShort: "Book a call",
    textShort: "Text Jack",
  },

  hero: {
    h1a: "Your trade website and phone app.",
    h1b: "Built for you. Checked every week.",
    sub: "We build your website, set up your Google profile, text back missed calls and put your website enquiries, calls and texts in one app on your phone.",
    price: "**£197 a month.** No setup fee. No minimum term.",
    ticks: ["30-day money-back guarantee", "7-day build target", "Cancel anytime by email"],
    site: {
      url: "arroofingltd.co.uk",
      img: "ar-roofing",
      alt: "Home page of A.R Roofing, a roofing website we built, with a call button and a callback form.",
    },
    app: {
      img: "today",
      alt: "The Today screen of the phone app on our demo account: seven people waiting on a reply, a missed call to return, today's job and a 4.9 Google rating.",
    },
  },

  strip: {
    label: "UK Trade Leads in numbers",
    note: `Counted on 9 and ${sitesChecked} from our billing, enquiry and Google records.`,
    items: [
      { n: "55", l: "websites we built that are live today", href: "#websites" },
      { n: "25", l: "trades and services, across 10 UK regions", href: "#websites" },
      { n: "70", l: "confirmed enquiries for current clients, 9 Nov to 9 Dec", href: "#results" },
      { n: "38", l: "more Google reviews on 13 client profiles, 10 Nov to 7 Dec", href: "#results" },
    ],
  },

  jump: [
    { id: "websites", label: "Websites" },
    { id: "results", label: "Results" },
    { id: "reviews", label: "Reviews" },
    { id: "video", label: "Video" },
    { id: "app", label: "The app" },
    { id: "after", label: "After launch" },
    { id: "price", label: "Price" },
    { id: "included", label: "What's included" },
    { id: "answers", label: "Questions" },
  ],

  sites: {
    h2: "Live websites we built for trades",
    intro: "Real businesses, each on its own domain. Tap one to open the site in a new tab.",
    note: `17 of the 55 sites we have built that are live today. Checked on ${sitesChecked}.`,
    items: [
      { id: "kingsway-paving", name: "Kingsway Paving", trade: "Paving & landscaping", area: "Telford & Shropshire", url: "https://kwpaving.co.uk/" },
      { id: "gastech", name: "Gastech", trade: "Heating & plumbing", area: "Westcliff-on-Sea, Essex", url: "https://gastechessex.co.uk/" },
      { id: "iq-plumbing", name: "IQ Plumbing", trade: "Plumbing", area: "South London", url: "https://iqplumbing.co.uk/" },
      { id: "ba-construction", name: "B & A Construction", trade: "Extensions & renovations", area: "Thatcham & Newbury", url: "https://baconstructionltd.com/" },
      { id: "all-aspects-roofing", name: "All Aspects Roofing", trade: "Roofing", area: "Kent, Surrey & London", url: "https://allaspectsroofingspecialists.com/" },
      { id: "true-damp", name: "True Damp Specialists", trade: "Damp surveys", area: "London & Home Counties", url: "https://truedampspecialists.co.uk/" },
      { id: "total-wraps", name: "Total Wraps", trade: "Kitchen wrapping", area: "Glasgow", url: "https://total-wraps.com/" },
      { id: "rs-concept-build", name: "RS Concept Build", trade: "Extensions & lofts", area: "St Albans & Hertfordshire", url: "https://rsconceptbuild.co.uk/" },
      { id: "premier-heating", name: "Premier Heating", trade: "Boilers & heating", area: "Salford & Manchester", url: "https://premierheatingmanchester.co.uk/" },
      { id: "ar-roofing", name: "A.R Roofing", trade: "Roofing", area: "Leeds & Yorkshire", url: "https://arroofingltd.co.uk/" },
      { id: "kar-klinik", name: "Kar Klinik", trade: "MOTs, servicing & repairs", area: "South East London", url: "https://karklinik.com/" },
      { id: "spray-innovations", name: "Spray Innovations", trade: "Spray painting", area: "Epsom & Surrey", url: "https://sprayinnovations.co.uk/" },
      { id: "mucina-external-works", name: "Mucina External Works", trade: "Wall insulation & rendering", area: "South London, Surrey & Kent", url: "https://mucinaexternalworks.co.uk/" },
      { id: "ultimate-painters", name: "Ultimate Painters and Renovations", trade: "Renovations & decorating", area: "London", url: "https://ultimatepaintersrenovations.co.uk/" },
      { id: "aphex-heating", name: "Aphex Heating", trade: "Boilers & heating", area: "St Albans", url: "https://aphexheating.com/" },
      { id: "neatify", name: "Neatify", trade: "Carpet & sofa cleaning", area: "Liverpool", url: "https://neatifycarpetandsofa.co.uk/" },
      { id: "all-aspects-home", name: "All Aspects Home Improvements", trade: "Kitchens & home improvements", area: "Manchester", url: "https://allaspectshomeimprovement.co.uk/" },
    ],
  },

  results: {
    h2: "Recent results for current clients",
    intro: "Three clients agreed to be named. The fourth we keep anonymous.",
    note: `Checked on ${proofChecked}. Results vary by trade, area, reviews and how fast you reply. We do not promise a set number of jobs or a Google ranking.`,
    // `who` names the client and needs their consent recorded in Work OS first. A card without `who` is
    // anonymous: check.mjs keeps its trade out of the gallery. Quotes are the client's own words from the
    // dated message in the proof pack, trimmed but never reworded.
    items: [
      {
        trade: "Plumbing",
        who: "Fouad at IQ Plumbing",
        where: "South London",
        url: "https://iqplumbing.co.uk/",
        figure: "20",
        label: "confirmed enquiries in 30 days",
        more: "9 Nov to 9 Dec. IQ Plumbing also gained 22 more five-star Google reviews between 10 Nov and 7 Dec.",
      },
      {
        trade: "Damp surveys",
        who: "Rob at True Damp Specialists",
        url: "https://truedampspecialists.co.uk/",
        figure: "+55.6%",
        label: "more clicks from Google search in 28 days",
        more: "9 Nov to 6 Dec, against the 28 days before. From 11 Nov to 8 Dec the website logged 22 taps on its phone number and 16 enquiry forms accepted.",
        quote: "I'm really pleased with how the website is developing and the direction we're taking.",
        quoteBy: "Rob, December 2026",
      },
      {
        trade: "Pest control",
        figure: "38 of 49",
        label: "points in their area where they show in Google Maps' top 10",
        more: "Scanned on 3 December for the search \"pest control\". Clicks from Google search rose 31.8% from 9 Nov to 6 Dec, against the 28 days before.",
      },
      {
        trade: "Heating",
        who: "Gareth at Premier Heating",
        where: "Manchester",
        url: "https://premierheatingmanchester.co.uk/",
        figure: "14",
        label: "confirmed enquiries in 30 days",
        more: "9 Nov to 9 Dec. Forms, calls and messages, each matched to a real contact.",
        quote: "I've had a few jobs come through that I've converted so that's good.",
        quoteBy: "Gareth, October 2026",
      },
    ],
    method: {
      q: "How we count these",
      a: [
        "The figures come from Google Search Console, website analytics, Google Maps scans and our enquiry records.",
        "**Confirmed enquiries** are forms, calls, messages and logged leads matched to a real contact, counted once per contact for each business, from 9 November to 9 December.",
        "**Search clicks** come from Google Search Console and compare 9 November to 6 December with the 28 days before.",
        "**Phone taps and forms** come from the website's own analytics, 11 November to 8 December. A tap on the phone number is not the same as a completed call.",
        "**Maps positions** come from a scan of 49 points spread across the client's area on 3 December.",
        "**Review counts** are the net change on the same Google profiles between 10 November and 7 December.",
        "**Websites live today** counts every site we have built that still loads on its own domain, for current and past clients. Trades and regions are counted across those sites.",
      ],
    },
  },

  // Our own Google profile: the rating and a link, so a lead can read the reviews at the source.
  // One moving line of logos under the hero: the same businesses as the gallery, in the same order.
  // Sizes are the display width and height in CSS pixels; the files in assets/img/logos are twice that.
  // `mark` means the file is a symbol with no name in it, so the name is printed beside it.
  logos: {
    label: "Businesses we have built websites for",
    pause: "Pause the moving logos",
    size: {
      "kingsway-paving": [108, 43],
      gastech: [126, 37],
      "iq-plumbing": [126, 36],
      "true-damp": [23, 44],
      "premier-heating": [91, 44],
      "spray-innovations": [82, 44],
      "aphex-heating": [114, 40],
      "ba-construction": [122, 38],
      "all-aspects-roofing": [156, 29],
      "total-wraps": [155, 30],
      "rs-concept-build": [90, 44],
      "ar-roofing": [78, 44],
      "kar-klinik": [105, 44],
      "mucina-external-works": [64, 44],
      "ultimate-painters": [68, 44],
      neatify: [97, 44],
      "all-aspects-home": [168, 24],
    },
    mark: ["mucina-external-works", "true-damp"],
  },

  reviews: {
    h2: "What tradespeople say about us",
    // The pill is the one on uktradeleads.com. It links to our Google profile.
    pill: "5/5 on Google",
    // Sits beside the pill under the quotes, so the rating never reads as the source of the quotes.
    count: `from 3 reviews, read on ${proofChecked}`,
    // These quotes are on uktradeleads.com (config/testimonials.json in that repo). Jack supplied them and
    // cleared them for this page on 10 December 2026. Keep the wording, first name and trade exactly as they
    // are there, and only add a quote that is published there. A Google review excerpt or a named client's
    // words need Jack's clearance for that person first. Leave out any quote about keeping the website or
    // the guarantee: it would need the handover and refund conditions printed beside it (check.mjs stops it).
    items: [
      {
        quote: "I was a bit sceptical at first because I've dealt with marketing companies before. But they've been brilliant. Really helpful, always explaining things and actually getting stuff done.",
        name: "John",
        trade: "Gas Engineer",
      },
      {
        quote: "The missed-call thing is genius. I'm on roofs all day, so obviously I can't answer every call. Now customers automatically get a text asking what work they need doing. Such a simple idea.",
        name: "Andy",
        trade: "Roofer",
      },
      {
        quote: "Honestly, I thought I was just getting a website. They've basically sorted the whole online side of my business. Website, Google, phone number, reviews, even my business cards. Really impressed with the lot.",
        name: "Gary",
        trade: "Electrician",
      },
      {
        quote: "The best bit is probably having everything in one place. Calls, messages, enquiries and customers. Before, I was trying to remember who'd contacted me on WhatsApp, text or email.",
        name: "Simon",
        trade: "Plumber",
      },
      {
        quote: "I was quoted nearly three grand just for a website by another company. These guys built mine with all the extra systems included and no massive upfront fee.",
        name: "Stuart",
        trade: "Carpenter",
      },
      {
        quote: "I didn't even have to touch a computer. They set everything up, showed me how to use the app on my phone and that was pretty much it.",
        name: "Keith",
        trade: "Chimney Sweep",
      },
    ],
    // Excerpts from the three reviews on our Google profile, read on 9 December 2026, with first names.
    // All three reviewers agreed to be quoted (by phone, as reported by Jack on 10 December 2026).
    google: {
      label: "Our Google reviews",
      items: [
        { quote: "Such an amazing company, not the like corporates, honest, family run and open, always there to help and will highly recommend especially for traders. Thanks Rich and Jack.", name: "David" },
        { quote: "Jack has been responsive, patient and collaborative throughout, and he has been willing to take feedback on board and keep refining the work until we get to the right outcome.", name: "Pedro" },
        { quote: "Ive been using Jack's services for my company and its been great. Highly recommend", name: "Fouad" },
      ],
    },
  },

  // Jack's explainer video (Wistia). Jack asked for it to stay on the page (10 December 2026).
  // It dates from November 2025 and quotes £297 a month, so the caption must keep saying what the price is
  // now (check.mjs looks for it). It plays only when tapped; the poster is a frame from its first second.
  video: {
    id: "0fwrc4v07b",
    h2: "Jack talks you through it",
    intro: "A short walkthrough of the main moving parts: instant replies, missed calls, reviews and follow-up.",
    play: "Play the video",
    length: "4 min 27 s",
    poster: "jack-video",
    alt: "Jack Schofield of UK Trade Leads talking to camera",
    title: "UK Trade Leads explainer video",
    caption: "From November 2025, so it quotes the price at the time, £297 a month. The plan on this page is **£197 a month**.",
  },

  app: {
    h2: "Follow one job through the app",
    intro: "Enquiries, missed calls, texts, your diary, quotes and reviews in one app on your phone. These screens are from our demo account, Brookfold Heating & Plumbing.",
    steps: [
      {
        img: "today",
        title: "See who needs you",
        text: "Open it in the morning: who is waiting on a reply, missed calls to return, today's jobs and your Google rating.",
        alt: "Today screen: seven people waiting, a missed call to return, a power flush at 09:00, £1,420 owed and a 4.9 rating from 61 reviews.",
      },
      {
        img: "lead",
        title: "Reply while you're on site",
        text: "A website enquiry arrives with the job details, and the first reply we set up goes out in your name. Call, book a visit or write a quote from the same screen.",
        alt: "An enquiry from a customer with no hot water, the automatic first reply sent in the business name, and buttons to call, book a visit, quote or mark the job done.",
      },
      {
        img: "autopilot",
        title: "Quiet quotes get chased",
        text: "Switch on quote chasing and mark a job as quoted. If the customer has not replied, they get a nudge on day 2, 5 and 10, in your name. You see the wording first and can stop any text.",
        alt: "Follow-ups on autopilot: quote chasing switched on, with the next texts lined up and a cancel button beside each one.",
      },
      {
        img: "reviews",
        title: "Ask for the review",
        text: "Finished jobs line up ready to ask, by text, link or QR code. Every customer gets the same chance to leave a public review.",
        alt: "Reviews screen: three finished jobs ready to ask, with buttons to ask all three, share a link or show a QR code.",
      },
      {
        img: "results-enquiries",
        title: "See what came in",
        text: "Enquiries, website visitors and how fast you reply, in one place.",
        alt: "Results screen on the demo account: 17 enquiries, 1,284 website visitors, an 11 minute typical reply time and a chart of enquiries each week.",
      },
    ],
    demoUrl: "https://portal-demo.uktradeleads.com",
    demoLabel: "Try the demo app",
    note: "Opens our demo account. No sign-up.",
  },

  after: {
    h2: "We don't build it and disappear",
    intro: "Building it is the start. After launch we keep checking your website and whether enquiries are still coming through, and you can message us from the app.",
    shot: {
      img: "service",
      alt: "Your service screen on the demo account: a named contact, Richard, with message and call buttons, the next check-in date and a list including Is everything working, Your requests and What we've done for you.",
      caption: "From our demo account, which has every feature switched on: your contact, the next check-in and a log of work done.",
    },
    rows: [
      { when: "Week one", title: "We build and connect it all", text: "Website, Google profile, quote forms, business number and your app. Our target is 7 days from when your details and access are in, and it goes live once you have approved the preview." },
      { when: "Every 5 minutes", title: "The app checks for new activity", text: "Turn on notifications to get alerts on your phone for new enquiries, missed calls and customer replies." },
      { when: "Every hour", title: "We check your website loads", text: "If it fails twice in a row, our team gets an alert to look into it." },
      { when: "Every week", title: "We look for enquiries going quiet", text: "We check your website form and messages are still bringing enquiries in, and flag any that go quiet or start failing. Where we track your Google Maps position, we scan that too." },
      { when: "When you message", title: "We answer", text: "Message us from the app, by text or by email. We aim to reply within 2 working days and tell you when any website change will go live." },
      { when: "Before payment three", title: "We go through your results with you", text: "After your second payment we aim to book a call to go through your real enquiries before payment three." },
    ],
    dfy: {
      h3: "Want us to run the marketing too?",
      sub: "Done For You is £297 a month. Open to see what it adds.",
      intro: "You get everything in Business-in-a-Box, and every month we do the regular work for you:",
      items: [
        "Posts about your jobs on Google and social media. On Google we plan three a week once we have access, and you see the month's plan first",
        "Ongoing SEO work on your website",
        "A review push, where we ask your customers for honest Google reviews",
        "Texts to past customers when it goes quiet",
        "Invoicing and payment chasing set up and managed",
        "A short monthly update on what we did and what came in",
      ],
      img: "work-log",
      alt: "The What we've done for you log on the demo account: a job posted to the Google profile, quote form and call buttons checked, a new service page built, two Google reviews replied to and two towns added.",
      caption: "From the demo account: the log of work done that month.",
    },
    radar: {
      title: "Service Leads Radar.",
      text: "Every 30 minutes our own radar checks public UK data: planning applications, house sales, public maintenance tenders and more. It is tracking {radar} records right now, and our team can use it to look for work in a client's area.",
      // Shown until the live count loads from radar.uktradeleads.com (22,681 when checked on 10 December 2026).
      fallback: "thousands of",
    },
  },

  price: {
    h2: "Price and terms",
    name: "Business-in-a-Box",
    aria: "197 pounds a month",
    line: "One monthly price. No setup fee, no website fee and no VAT added at present.",
    stepup: "Done For You, where we run the marketing as well, is £297 a month.",
    terms: [
      { title: "No minimum term", text: "Cancel anytime by email before your next payment date." },
      { title: "30-day money-back guarantee", text: "Tell us within 30 days of your first payment and we refund your plan payments, apart from third-party usage and registrar fees. A refunded account does not get the website files or a domain transfer, and the site comes down." },
      { title: "The website becomes yours", text: "After 3 full monthly payments with no undisputed arrears and no refund. Ask and we send the files within 14 days, and a domain we bought for you transfers free if you ask within 30 days of leaving." },
      { title: "Cards and leaflets included", text: "One starter pack of business cards and leaflets once your second monthly payment clears." },
      { title: "Calls and texts are extra", text: "Calls and texts on your business number are charged on top at provider rates. Paid ads are a separate service. We explain any other provider costs before you start." },
    ],
    termsLink: "Read the full terms",
  },

  included: {
    h2: "Everything in Business-in-a-Box",
    intro: "The 15 parts of the £197 a month plan, built and connected for you. Open a group to see what is in it.",
    groups: [
      {
        title: "Get found",
        benefit: "Look established before you pick up the phone.",
        open: true,
        items: [
          { title: "Your website", text: "A 20 to 30 page website with logo and branding, built around your trade and the towns you cover, with your real job photos and the genuine badges you hold." },
          { title: "Local SEO and Google profile", text: "Your website's local SEO and your Google Business Profile set up around your trade and area." },
          { title: "Business email", text: "We help set up an address on your own domain, such as info@yourbusiness.co.uk, and connect it to the rest of your system. If a mailbox has a cost, we tell you first." },
        ],
      },
      {
        title: "Capture enquiries",
        benefit: "Give missed callers a way back in.",
        items: [
          { title: "Quote forms for your trade", text: "Forms that ask what the job is, where it is and how to reach the customer, before you ring back." },
          { title: "One inbox", text: "Texts, emails and website enquiries together in the app instead of spread across your phone." },
          { title: "A business phone number", text: "A dedicated business number for work calls and texts, run from your own phone." },
          { title: "Missed-call text-back", text: "Miss a call on a job and the caller gets a text with your quote form, so they can leave the details." },
          { title: "Automatic follow-up", text: "Messages that keep an enquiry moving while you are on the tools, so callbacks do not slip." },
        ],
      },
      {
        title: "Keep jobs moving",
        benefit: "Know who needs a reply, a quote or a date.",
        items: [
          { title: "Customer records", text: "Contact details, messages, quotes, jobs and follow-ups kept together, so you know the customer before you call." },
          { title: "Job pipeline", text: "Track each enquiry from first contact to quoted, booked and done, with the next step clear." },
          { title: "Diary and reminders", text: "Reminders for quotes to chase, jobs coming up and customers to ring." },
          { title: "Phone alerts", text: "Turn on notifications to get alerts on your phone for new enquiries and customer replies, plus task reminders." },
        ],
      },
      {
        title: "Build your reputation",
        benefit: "Finish the job and keep the customer coming back.",
        items: [
          { title: "Google review requests", text: "Ask customers for an honest Google review after a job. Every customer gets the same chance to leave a public review, with a private route for concerns." },
          { title: "Review replies", text: "Automatic replies to new 4 and 5 star Google reviews, in wording you agree. It stays off until you switch it on and needs your Google profile connected. Lower ratings are left for you to answer." },
          { title: "Starter business cards and leaflets", text: "One starter pack, included once your second monthly payment clears, or in week one if we agree it on your call. It carries a QR code to your feedback and review page." },
        ],
      },
    ],
  },

  faq: {
    h2: "Straight answers",
    intro: "What trades ask us on the first call.",
    items: [
      {
        q: "What if I try it and it's not for me?",
        a: [
          "There is no minimum term. Cancel anytime by email before your next payment date.",
          "Tell us within 30 days of your first payment and we refund your plan payments, apart from third-party usage and registrar fees. A refunded account does not get the website files or a domain transfer, and the site comes down when the refund goes through.",
        ],
      },
      {
        q: "Who will I be dealing with?",
        a: [
          "Jack Schofield runs UK Trade Leads from London, and Richard looks after clients day to day. Message us from the app, by text or by email. We aim to reply within 2 working days.",
        ],
      },
      {
        q: "What do you do after the website is live?",
        a: [
          "On Business-in-a-Box we check your website loads every hour, and each week we look for enquiry forms and messages that have gone quiet or started failing. We aim to reply to you within 2 working days, and to go through your results with you on a call before your third payment.",
          "If you also want regular posting, ongoing SEO, a review push, past-customer texts and invoicing done for you, that is Done For You at £297 a month.",
        ],
      },
      {
        q: "I'm on the tools all day. Is the app hard to use?",
        a: [
          "No. We build and connect it for you. Enquiries and missed calls come into the app and you reply with a tap. Quotes and review requests are one screen away. If you can send a text, you can use it.",
          "The demo is open, so try it on your phone before we speak.",
        ],
      },
      {
        q: "Do I keep the website if I leave?",
        a: [
          "Yes, once you have made 3 full monthly payments with no undisputed arrears and no refund. Ask and we send you the files within 14 days, and a domain we bought for you transfers free if you ask within 30 days of leaving.",
          "On the monthly plan, if you leave before then, the site goes offline when your service ends. Your own text, photos and logo are always yours. The app, automations and business number stop when the service ends.",
        ],
      },
      {
        q: "How quickly will it bring in enquiries?",
        a: [
          "Our target is to build it in 7 days from when your details and access are ready. Your website and quote forms go live once you have approved the preview and your domain points at it.",
          "Reviews and Google visibility take time to build. We do not promise a set number of jobs or a Google ranking, and paid ads are a separate service.",
        ],
      },
      {
        q: "I already have a website. Can you work with that?",
        a: [
          "Yes. We build a new site around your trade and the areas you cover. You check it on a private link first, and once you are happy we point your domain at it. Your own text, photos and logo stay yours.",
        ],
      },
      {
        q: "What do you need from me?",
        a: [
          "One short form: your trade, the areas you cover, your logo and a few real job photos. If you have a domain or a Google Business Profile, we will ask for access. Then we do the setup.",
        ],
      },
    ],
  },

  close: {
    h2: "Talk it through with Jack",
    text: "Fifteen minutes on the phone. Tell us your trade and area, and we will show you what we would build.",
    alt: `Or call free on **${contact.phone}** or email **${contact.email}**`,
  },

  foot: {
    note: `Client results checked on ${proofChecked}. Websites checked on ${sitesChecked}. App screens show our demo account.`,
  },
};
