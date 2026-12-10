#!/usr/bin/env node
// Builds index.html from src/content.mjs, src/styles.css and src/page.js. No dependencies.
// Run: node src/build.mjs && node src/check.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { content as c } from "./content.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const css = readFileSync(join(here, "styles.css"), "utf8");
const js = readFileSync(join(here, "page.js"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Copy strings may use **bold**; everything else is escaped.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const icon = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L9 10.5a16 16 0 0 0 4.5 4.5l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6a2 2 0 0 1 1.7 2z"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>',
};
const stars = `<span class="stars" role="img" aria-label="5 out of 5 stars">${icon.star.repeat(5)}</span>`;

const browser = (url, img, alt, { eager = false, sizes = "(min-width: 700px) 340px, 80vw" } = {}) => `
<div class="browser">
  <div class="browser__bar" aria-hidden="true"><span class="browser__dots"><i></i><i></i><i></i></span><span class="browser__url">${esc(url)}</span></div>
  <img src="/assets/img/sites/${img}-800.webp" srcset="/assets/img/sites/${img}-480.webp 480w, /assets/img/sites/${img}-800.webp 800w" sizes="${sizes}" width="800" height="500" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>
</div>`;

const phone = (img, alt, { eager = false } = {}) => `
<div class="phone"><img src="/assets/img/app/${img}.webp" width="600" height="1298" alt="${esc(alt)}"${eager ? "" : ' loading="lazy" decoding="async"'}></div>`;

// Primary and secondary action. `on` picks the button colours for the band they sit on.
const actions = (cls = "", on = "dark") => `
<div class="${cls}">
  <a class="btn ${on === "yellow" ? "btn--ink" : "btn--primary"}" href="${c.contact.bookingUrl}" data-cta="book">${icon.cal}${esc(c.actions.book)}</a>
  <a class="btn ${on === "yellow" ? "btn--line" : "btn--ghost"}" href="${c.contact.smsHref}" data-cta="text">${icon.text}${esc(c.actions.text)}</a>
</div>`;

const head = (id, h2, intro) => `<div class="band__head"><h2 id="${id}-h">${rich(h2)}</h2>${intro ? `<p>${rich(intro)}</p>` : ""}</div>`;
const group = (g) => `<details class="inc"${g.open ? " open" : ""}><summary><span>${esc(g.title)}<small>${esc(g.benefit)}</small></span></summary><div class="details__body"><ul>${g.items.map((i) => `<li><b>${esc(i.title)}</b><span>${rich(i.text)}</span></li>`).join("")}</ul></div></details>`;
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const trades = [...new Set(c.sites.items.map((s) => s.group))];
const radarText = rich(c.after.radar.text).replace("{radar}", `<b data-live="radar">${esc(c.after.radar.fallback)}</b>`);

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.meta.title)}</title>
<meta name="description" content="${esc(c.meta.description)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#101819">
<meta property="og:title" content="${esc(c.meta.title)}">
<meta property="og:description" content="${esc(c.meta.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://delivery101.uktradeleads.com/">
<meta property="og:image" content="https://delivery101.uktradeleads.com/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/barlow-condensed-700-latin.e3e520cb7468.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-sans-variable-latin.468d56b6b25b.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="top">
  <div class="wrap top__in">
    <a class="top__logo" href="https://uktradeleads.com/" aria-label="UK Trade Leads home"><img src="/assets/img/uktl-logo.webp" width="150" height="45" alt="UK Trade Leads"></a>
    <a class="btn btn--ghost top__call" href="${c.contact.phoneHref}" data-cta="call">${icon.phone}<span><span class="wide">Call free </span><b>${esc(c.contact.phone)}</b></span></a>
  </div>
</header>

<main id="main">
<section class="hero" aria-labelledby="hero-h">
  <div class="wrap hero__in">
    <div class="hero__head">
      <h1 id="hero-h">${esc(c.hero.h1a)} <span class="y">${esc(c.hero.h1b)}</span></h1>
      <p class="hero__sub">${rich(c.hero.sub)}</p>
    </div>
    <div class="collage">
      ${browser(c.hero.site.url, c.hero.site.img, c.hero.site.alt, { eager: true, sizes: "(min-width: 940px) 500px, 80vw" })}
      ${phone(c.hero.app.img, c.hero.app.alt, { eager: true })}
    </div>
    <div class="hero__act">
      <p class="hero__price">${rich(c.hero.price)}</p>
      ${actions("hero__cta")}
      <ul class="ticks">${c.hero.ticks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>
  </div>
</section>

<section class="strip" aria-label="${esc(c.strip.label)}">
  <div class="wrap">
    <ul class="strip__in">
      ${c.strip.items.map((s) => `<li><a class="strip__item" href="${s.href}"><span class="strip__n">${esc(s.n)}</span><span class="strip__l">${esc(s.l)}</span></a></li>`).join("\n      ")}
    </ul>
    <p class="strip__note">${esc(c.strip.note)}</p>
  </div>
</section>

<nav class="jump" aria-label="On this page">
  <div class="wrap jump__in">
    ${c.jump.map((j) => `<a href="#${j.id}">${esc(j.label)}</a>`).join("")}
  </div>
</nav>

<section class="band band--paper" id="websites" aria-labelledby="websites-h">
  <div class="wrap">
    ${head("websites", c.sites.h2, c.sites.intro)}
    <div class="filters" role="group" aria-label="Filter websites by trade">
      <button class="chip" type="button" aria-pressed="true" data-filter="all">All ${c.sites.items.length}</button>
      ${trades.map((t) => `<button class="chip" type="button" aria-pressed="false" data-filter="${esc(t)}">${esc(t)}</button>`).join("")}
    </div>
    <ul class="sites" id="sites-list">
      ${c.sites.items.map((s) => `<li class="site-li" data-group="${esc(s.group)}"><a class="site" href="${s.url}" target="_blank" rel="noopener">
        ${browser(host(s.url), s.id, `Home page of the ${s.name} website`)}
        <span class="site__name">${esc(s.name)}</span>
        <span class="site__trade">${esc(s.trade)}, ${esc(s.area)}</span>
        <span class="site__open">Open the live site ${icon.out}<span class="vh"> (opens in a new tab)</span></span>
      </a></li>`).join("\n      ")}
    </ul>
    <p class="note band__foot">${rich(c.sites.note)}</p>
  </div>
</section>

<section class="band" id="results" aria-labelledby="results-h">
  <div class="wrap">
    ${head("results", c.results.h2, c.results.intro)}
    <ul class="results">
      ${c.results.items.map((r) => `<li class="result"><span class="result__trade">${esc(r.trade)}</span><span class="result__n">${esc(r.figure)}</span><span class="result__l">${rich(r.label)}</span><span class="result__more">${rich(r.more)}</span></li>`).join("\n      ")}
    </ul>
    <div class="method">
      <details><summary>${esc(c.results.method.q)}</summary><div class="details__body">${c.results.method.a.map((p) => `<p>${rich(p)}</p>`).join("")}</div></details>
    </div>
    <p class="note band__foot">${rich(c.results.note)}</p>
  </div>
</section>

<section class="band band--paper band--tight" id="reviews" aria-labelledby="reviews-h">
  <div class="wrap reviews">
    <div class="reviews__head">
      <h2 id="reviews-h">${esc(c.reviews.h2)}</h2>
      <p class="reviews__score">${stars}<b>${esc(c.reviews.rating)}</b> <span>${esc(c.reviews.count)}</span></p>
      <a class="link" href="${c.contact.googleProfile}" target="_blank" rel="noopener">${esc(c.reviews.link)}<span class="vh"> (opens in a new tab)</span></a>
    </div>
    <ul class="quotes">
      ${c.reviews.items.map((q) => `<li class="quote"><blockquote><p>${esc(q.quote)}</p></blockquote><p class="quote__by"><b>${esc(q.name)}</b> Google review</p></li>`).join("\n      ")}
    </ul>
    <p class="note reviews__note">${esc(c.reviews.note)}</p>
  </div>
</section>

<section class="band band--surface" id="app" aria-labelledby="app-h">
  <div class="wrap">
    ${head("app", c.app.h2, c.app.intro)}
    <ol class="rail" tabindex="0" aria-label="Five steps through the app">
      ${c.app.steps.map((s, i) => `<li><figure class="screen">${phone(s.img, s.alt)}<figcaption><h3><span class="step-n" aria-hidden="true">${i + 1}</span>${esc(s.title)}</h3><p>${rich(s.text)}</p></figcaption></figure></li>`).join("\n      ")}
    </ol>
    <div class="band__foot">
      <a class="btn btn--primary" href="${c.app.demoUrl}" target="_blank" rel="noopener" data-cta="demo">${esc(c.app.demoLabel)} ${icon.out}<span class="vh"> (opens in a new tab)</span></a>
      <span class="note">${rich(c.app.note)}</span>
    </div>
  </div>
</section>

<section class="band band--paper" id="after" aria-labelledby="after-h">
  <div class="wrap">
    ${head("after", c.after.h2, c.after.intro)}
    <div class="duo">
      <figure class="duo__shot">${phone(c.after.shot.img, c.after.shot.alt)}<figcaption class="note cap">${rich(c.after.shot.caption)}</figcaption></figure>
      <div>
        <ul class="rhythm">
          ${c.after.rows.map((r) => `<li><span class="when">${esc(r.when)}</span><div><b>${rich(r.title)}</b><span>${rich(r.text)}</span></div></li>`).join("\n          ")}
        </ul>
        <p class="radar"><b>${esc(c.after.radar.title)}</b> ${radarText}</p>
      </div>
    </div>
    <div class="dfy">
      <div>
        <h3>${rich(c.after.dfy.h3)}</h3>
        <p>${rich(c.after.dfy.intro)}</p>
        <ul class="dfy__list">${c.after.dfy.items.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>
      </div>
      <figure class="dfy__shot"><img src="/assets/img/app/${c.after.dfy.img}.webp" width="720" height="1032" alt="${esc(c.after.dfy.alt)}" loading="lazy" decoding="async"><figcaption class="note cap">${rich(c.after.dfy.caption)}</figcaption></figure>
    </div>
  </div>
</section>

<section class="band band--yellow" id="price" aria-labelledby="price-h">
  <div class="wrap price">
    <div>
      <h2 id="price-h" class="vh">${esc(c.price.h2)}</h2>
      <p class="price__name">${esc(c.price.name)}</p>
      <p class="price__fig"><span aria-hidden="true">£197<small> a month</small></span><span class="vh">${esc(c.price.aria)}</span></p>
      <p class="price__line">${rich(c.price.line)}</p>
      ${actions("price__cta", "yellow")}
      <p class="price__step">${rich(c.price.stepup)}</p>
    </div>
    <ul class="terms">
      ${c.price.terms.map((t) => `<li><b>${rich(t.title)}</b><span>${rich(t.text)}</span></li>`).join("\n      ")}
    </ul>
  </div>
</section>

<section class="band band--paper" id="included" aria-labelledby="included-h">
  <div class="wrap">
    ${head("included", c.included.h2, c.included.intro)}
    <div class="included">
      <div class="included__col">${c.included.groups.slice(0, 2).map(group).join("")}</div>
      <div class="included__col">${c.included.groups.slice(2).map(group).join("")}</div>
    </div>
  </div>
</section>

<section class="band band--paper band--join" id="answers" aria-labelledby="answers-h">
  <div class="wrap">
    ${head("answers", c.faq.h2, c.faq.intro)}
    <div class="faq">
      ${c.faq.items.map((f) => `<details><summary>${esc(f.q)}</summary><div class="details__body">${f.a.map((p) => `<p>${rich(p)}</p>`).join("")}</div></details>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="band close" id="talk" aria-labelledby="close-h">
  <div class="wrap">
    <h2 id="close-h">${esc(c.close.h2)}</h2>
    <p>${rich(c.close.text)}</p>
    ${actions("close__cta")}
    <p class="close__alt">${rich(c.close.alt).replace(esc(c.contact.phone), `<a href="${c.contact.phoneHref}">${esc(c.contact.phone)}</a>`).replace(esc(c.contact.email), `<a href="mailto:${c.contact.email}">${esc(c.contact.email)}</a>`)}</p>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap foot__in">
    <img src="/assets/img/uktl-logo.webp" width="128" height="38" alt="UK Trade Leads" loading="lazy">
    <div>
      <p>${esc(c.contact.legalName)}. ${esc(c.contact.address)}.</p>
      <ul class="foot__links">
        <li><a href="${c.contact.phoneHref}">${esc(c.contact.phone)}</a></li>
        <li><a href="mailto:${c.contact.email}">${esc(c.contact.email)}</a></li>
        <li><a href="https://uktradeleads.com/">uktradeleads.com</a></li>
        <li><a href="https://uktradeleads.com/pricing/">Pricing</a></li>
        <li><a href="https://uktradeleads.com/terms/">Terms</a></li>
        <li><a href="https://uktradeleads.com/privacy-policy/">Privacy</a></li>
      </ul>
      <p>${rich(c.foot.note)}</p>
    </div>
  </div>
</footer>

<div class="bar" role="region" aria-label="Get in touch">
  <a class="btn btn--ghost" href="${c.contact.smsHref}" data-cta="text">${icon.text}${esc(c.actions.textShort)}</a>
  <a class="btn btn--primary" href="${c.contact.bookingUrl}" data-cta="book">${icon.cal}${esc(c.actions.bookShort)}</a>
</div>

<script>${js}</script>
</body>
</html>
`;

writeFileSync(join(root, "index.html"), html);
console.log(`Built index.html (${(html.length / 1024).toFixed(1)} KB), ${c.sites.items.length} sites, ${c.results.items.length} results, ${c.reviews.items.length} reviews.`);
