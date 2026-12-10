// All the words and proof on the page live here. Edit this file, then run:
//   node src/build.mjs && node src/check.mjs
//
// Rules for anything on this page (see README.md):
// - Terms and prices must match uktradeleads.com/pricing. This page sells Business-in-a-Box (£197 a month).
// - Result cards stay anonymous (trade only) until the client has agreed in writing to be named.
// - The gallery only shows current clients. Leave out any site whose trade matches an anonymous result card
//   one-to-one, or the card stops being anonymous.
// - Every number carries the date it was checked. Re-check before `proofChecked + 14 days`.
// - **bold** is the only markup allowed in strings.

export const proofChecked = "9 December 2026"; // Numbers: billing, enquiry and Google records.
export const sitesChecked = "10 December 2026"; // Gallery sites opened and confirmed live.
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
    sub: "We build your website, set up your Google profile, text back missed calls and put every enquiry in one app on your phone. See the live sites, try the app and read the terms.",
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
    note: `Counted on ${proofChecked} from our billing, enquiry and Google records.`,
    items: [
      { n: "55", l: "websites we built that are live today", href: "#websites" },
      { n: "70", l: "confirmed enquiries logged for current clients in the last 30 days", href: "#results" },
      { n: "38", l: "more Google reviews across 13 client profiles in 27 days", href: "#results" },
      { n: "14", l: "trades and services, across 8 UK regions", href: "#websites" },
    ],
  },

  jump: [
    { id: "websites", label: "Websites" },
    { id: "results", label: "Results" },
    { id: "reviews", label: "Reviews" },
    { id: "app", label: "The app" },
    { id: "after", label: "After launch" },
    { id: "price", label: "Price" },
    { id: "included", label: "What's included" },
    { id: "answers", label: "Questions" },
  ],

  sites: {
    h2: "Live websites we built for trades",
    intro: "Every business here is a current client. Tap one to open the real site in a new tab.",
    note: `12 of the 55 sites we have built that are live today. Checked on ${sitesChecked}.`,
    items: [
      { id: "ar-roofing", name: "A.R Roofing", trade: "Roofing", area: "Leeds & Yorkshire", group: "Building & roofing", url: "https://arroofingltd.co.uk/" },
      { id: "premier-heating", name: "Premier Heating", trade: "Boilers & heating", area: "Salford & Manchester", group: "Plumbing & heating", url: "https://premierheatingmanchester.co.uk/" },
      { id: "kingsway-paving", name: "Kingsway Paving", trade: "Paving & landscaping", area: "Telford & Shropshire", group: "Outdoor & specialist", url: "https://kwpaving.co.uk/" },
      { id: "iq-plumbing", name: "IQ Plumbing", trade: "Plumbing", area: "South London", group: "Plumbing & heating", url: "https://iqplumbing.co.uk/" },
      { id: "ba-construction", name: "B & A Construction", trade: "Extensions & renovations", area: "Thatcham & Newbury", group: "Building & roofing", url: "https://baconstructionltd.com/" },
      { id: "total-wraps", name: "Total Wraps", trade: "Kitchen wrapping", area: "Glasgow", group: "Outdoor & specialist", url: "https://total-wraps.com/" },
      { id: "gastech", name: "Gastech", trade: "Heating & plumbing", area: "Westcliff-on-Sea, Essex", group: "Plumbing & heating", url: "https://gastechessex.co.uk/" },
      { id: "rs-concept-build", name: "RS Concept Build", trade: "Extensions & lofts", area: "St Albans & Hertfordshire", group: "Building & roofing", url: "https://rsconceptbuild.co.uk/" },
      { id: "mucina-external-works", name: "Mucina External Works", trade: "Wall insulation & rendering", area: "South London, Surrey & Kent", group: "Outdoor & specialist", url: "https://mucinaexternalworks.co.uk/" },
      { id: "ultimate-painters", name: "Ultimate Painters and Renovations", trade: "Renovations & decorating", area: "London", group: "Building & roofing", url: "https://ultimatepaintersrenovations.co.uk/" },
      { id: "neatify", name: "Neatify", trade: "Carpet & sofa cleaning", area: "Liverpool", group: "Outdoor & specialist", url: "https://neatifycarpetandsofa.co.uk/" },
      { id: "all-aspects-home", name: "All Aspects Home Improvements", trade: "Kitchens & home improvements", area: "Manchester", group: "Building & roofing", url: "https://allaspectshomeimprovement.co.uk/" },
    ],
  },

  results: {
    h2: "What it is doing for clients right now",
    intro: "Four current clients, measured from Google Search Console, website analytics, Google Maps scans and logged enquiries. We keep them anonymous until a client agrees in writing to be named.",
    note: `Checked on ${proofChecked}. Results vary by trade, area, reviews and how fast you reply. We do not promise a set number of jobs or a Google ranking.`,
    items: [
      {
        trade: "Plumbing",
        figure: "20",
        label: "confirmed enquiries in 30 days",
        more: "The same business gained 22 more five-star Google reviews in 27 days.",
      },
      {
        trade: "Damp proofing",
        figure: "+55.6%",
        label: "more clicks from Google search in 28 days",
        more: "With 22 taps on the website's phone number and 16 enquiries sent through the site in the same 28 days.",
      },
      {
        trade: "Pest control",
        figure: "38 of 49",
        label: "points across their area where they show in Google Maps' top 10",
        more: "Scanned for the search \"pest control\". Clicks from Google search rose 31.8% in 28 days.",
      },
      {
        trade: "Heating",
        figure: "14",
        label: "confirmed enquiries in 30 days",
        more: "In October the owner told us enquiries were turning into jobs.",
      },
    ],
    method: {
      q: "How we count these",
      a: [
        "**Confirmed enquiries** are forms, calls and messages matched to a real person, counted once per person, over 30 days.",
        "**Search clicks** come from Google Search Console and compare the latest 28 days with the 28 days before.",
        "**Phone taps and website enquiries** come from the site's own analytics over 28 days. A tap on the phone number is not the same as a completed call.",
        "**Maps positions** come from a scan of 49 points spread across the client's area.",
        "**Review counts** compare the same Google profiles on two dates.",
      ],
    },
  },

  // Public reviews on the UK Trade Leads Google profile, quoted as written there.
  reviews: {
    h2: "What clients say on Google",
    rating: "5.0",
    count: "from 3 reviews",
    link: "Read them on Google",
    note: `Read on ${proofChecked}. Quoted as written on our Google profile.`,
    items: [
      {
        quote: "Such an amazing company, not the like corporates, honest, family run and open, always there to help and will highly recommend especially for traders. Thanks Rich and Jack.",
        name: "The Secret Chords of David",
      },
      {
        quote: "Jack has been responsive, patient and collaborative throughout, and he has been willing to take feedback on board and keep refining the work until we get to the right outcome.",
        name: "Pedro N.",
      },
      {
        quote: "Ive been using Jack's services for my company and its been great. Highly recommend",
        name: "Fouad B.",
      },
    ],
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
        text: "A website enquiry arrives with the job details and gets an automatic first reply in your name. Call, book a visit or send a quote from the same screen.",
        alt: "An enquiry from a customer with no hot water, the automatic first reply sent in the business name, and buttons to call, book a visit, quote or mark the job done.",
      },
      {
        img: "autopilot",
        title: "Quiet quotes get chased",
        text: "When a quote goes quiet, the customer gets a nudge on day 2, 5 and 10, in your name. You see the wording first and can stop any text.",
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
        text: "Enquiries, website visitors, how fast you reply and what has been paid, in one place.",
        alt: "Results screen on the demo account: 17 enquiries, 1,284 website visitors, an 11 minute typical reply time and a chart of enquiries each week.",
      },
    ],
    demoUrl: "https://portal-demo.uktradeleads.com",
    demoLabel: "Try the demo app",
    note: "Opens our demo account. No sign-up.",
  },

  after: {
    h2: "We don't build it and disappear",
    intro: "The build is week one. After that we keep checking your site, your enquiry routes and your account, and you can see what we have done in the app.",
    shot: {
      img: "service",
      alt: "Your service screen on the demo account: a named contact, Richard, with message and call buttons, the next check-in date and a list including Is everything working, Your requests and What we've done for you.",
      caption: "From the demo account. Your named contact, your next check-in and a log of what we have done.",
    },
    rows: [
      { when: "Week one", title: "We build and connect it all", text: "Website, Google profile, quote forms, business number and your app, once your details and access are in. Our target is 7 days." },
      { when: "Every 5 minutes", title: "The app checks for you", text: "A new enquiry, missed call or customer reply sends an alert to your phone." },
      { when: "Every hour", title: "We check your site is up", text: "If your website stops loading, we get an alert the same day." },
      { when: "Every week", title: "We review your account", text: "Each Monday we check your enquiry routes still work, and we scan where you show on Google Maps across 49 points in your area." },
      { when: "When you message", title: "A person replies", text: "Within 2 working days, for questions and updates to your site." },
      { when: "Before payment three", title: "We go through your results with you", text: "A call to look at your real enquiries together before your third payment." },
    ],
    dfy: {
      h3: "Want us to run the marketing too?",
      intro: "Done For You is £297 a month. You get everything in Business-in-a-Box, and we do the regular work for you:",
      items: [
        "Posts about your jobs on Google and social media, three a week, with the month's plan sent to you first",
        "Ongoing SEO work on your website",
        "A review push, so your Google reviews keep growing",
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
      text: "Every 30 minutes our own radar checks official UK public registers: planning applications, food hygiene ratings, public maintenance tenders, house sales and flood alerts. Our team uses it to spot local opportunities for clients. It is tracking {radar} open signals right now.",
      // Shown until the live count loads from radar.uktradeleads.com (19,789 when checked on 10 December 2026).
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
      { title: "30-day money-back guarantee", text: "Not happy in the first 30 days? We refund your plan payments. A refunded account does not get the website files or a domain transfer, and the site comes down." },
      { title: "The website becomes yours", text: "After 3 full monthly payments with nothing owed and no refund. Ask and we send the files within 14 days, and a domain we bought for you transfers free if you ask within 30 days of leaving." },
      { title: "Cards and leaflets included", text: "Starter business cards and leaflets once your second monthly payment clears." },
      { title: "Calls and texts are extra", text: "Calls and texts on your business number are charged on top at provider rates. Paid ads are a separate service." },
    ],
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
        ],
      },
      {
        title: "Capture enquiries",
        benefit: "Give missed callers a way back in.",
        items: [
          { title: "Quote forms for your trade", text: "Forms that ask what the job is, where it is and how to reach the customer, before you ring back." },
          { title: "One inbox", text: "Texts, emails and website enquiries together in the app instead of spread across your phone." },
          { title: "A business phone number", text: "A separate UK mobile number for work calls and texts, run from your own phone." },
          { title: "Missed-call text-back", text: "Miss a call on a job and the caller gets a text with your quote form, so they can leave the details." },
          { title: "Automatic follow-up", text: "Messages that keep an enquiry moving while you are on the tools, so callbacks do not slip." },
        ],
      },
      {
        title: "Keep jobs moving",
        benefit: "Know who needs a reply, a quote or a date.",
        items: [
          { title: "Customer records", text: "Contact details, messages, quotes, jobs and follow-ups kept together, so you know the customer before you call." },
          { title: "Job pipeline", text: "Every enquiry tracked from first contact to quoted, booked and done, with the next step clear." },
          { title: "Diary and reminders", text: "Reminders for quotes to chase, jobs coming up and customers to ring." },
          { title: "Phone alerts", text: "New enquiries, customer replies and waiting tasks sent to your phone." },
        ],
      },
      {
        title: "Look professional",
        benefit: "Reply from a proper business address.",
        items: [
          { title: "Business email", text: "An address on your own domain, such as info@yourbusiness.co.uk, set up for you with a simple mail app for your phone." },
        ],
      },
      {
        title: "Build your reputation",
        benefit: "Finish the job and keep the customer coming back.",
        items: [
          { title: "Google review requests", text: "Ask customers for an honest Google review after a job. Every customer gets the same chance to leave a public review, with a private route for concerns." },
          { title: "Review replies", text: "Switch on automatic replies to 4 and 5 star Google reviews in wording you agree. Lower ratings are held for you to answer yourself." },
          { title: "Starter business cards and leaflets", text: "Included once your second monthly payment clears, with QR codes to your website or review page." },
        ],
      },
    ],
  },

  faq: {
    h2: "Straight answers",
    intro: "What most trades ask us on the first call.",
    items: [
      {
        q: "What if I try it and it's not for me?",
        a: [
          "There is no minimum term. Cancel anytime by email before your next payment date.",
          "Tell us within 30 days of your first payment and we refund your plan payments. A refunded account does not get the website files or a domain transfer, and the site comes down when the refund goes through.",
        ],
      },
      {
        q: "What do you do after the website is live?",
        a: [
          "On Business-in-a-Box we check your site is up every hour, check your enquiry routes every Monday, scan your Google Maps positions each week, reply to you within 2 working days and go through your results with you before your third payment.",
          "If you also want regular posting, ongoing SEO, a review push, past-customer texts and invoicing done for you, that is Done For You at £297 a month.",
        ],
      },
      {
        q: "I'm on the tools all day. Is the app hard to use?",
        a: [
          "No. We build and connect it for you. Enquiries, missed calls, quotes and review requests sit on one screen and you reply with a tap. If you can send a text, you can use it.",
          "The demo is open, so try it on your phone before we speak.",
        ],
      },
      {
        q: "Do I keep the website if I leave?",
        a: [
          "Yes, once you have made 3 full monthly payments with nothing owed and no refund. Ask and we send you the files within 14 days, and a domain we bought for you transfers free if you ask within 30 days of leaving.",
          "If you leave before 3 payments, the site goes offline. Your own text, photos and logo are always yours. The app, automations and business number stop when the service ends.",
        ],
      },
      {
        q: "How quickly will it bring in enquiries?",
        a: [
          "Your website and enquiry capture go live when the build is done. Our target is 7 days from when your details and access are ready.",
          "Reviews usually build over weeks and Google visibility over months. We do not promise a set number of jobs or a Google ranking, and paid ads are a separate service.",
        ],
      },
      {
        q: "I already have a website. Can you work with that?",
        a: [
          "Yes. We build a new site around your trade and the areas you cover. You check it on a private link first, then we point your domain at it. Your own text, photos and logo stay yours.",
        ],
      },
      {
        q: "What do you need from me?",
        a: [
          "One short form: your trade, the areas you cover, your logo and a few real job photos. If you have a domain or a Google Business Profile, we will ask for access. Then we do the setup.",
        ],
      },
      {
        q: "Who will I be dealing with?",
        a: [
          "Jack Schofield runs UK Trade Leads from London, and Richard looks after clients day to day. Your named contact is in the app with a message button, and a person replies within 2 working days.",
        ],
      },
    ],
  },

  close: {
    h2: "Talk it through with Jack",
    text: "Fifteen minutes on the phone. Tell us your trade and area, and we will show you what we would build.",
    alt: `Or call free on **${contact.phone}**, or email **${contact.email}**.`,
  },

  foot: {
    note: `Figures on this page were checked on ${proofChecked}. App screens show our demo account.`,
  },
};
