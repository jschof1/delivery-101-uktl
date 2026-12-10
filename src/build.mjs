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
icon.google = '<svg class="gpill__g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.13h6.61c3.87-3.56 6.08-8.8 6.08-14.8Z"/><path fill="#34A853" d="M24 44c5.5 0 10.11-1.82 13.48-4.94l-6.61-5.13c-1.83 1.23-4.17 1.97-6.87 1.97-5.31 0-9.82-3.58-11.43-8.4H5.74v5.29A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.57 27.5a12 12 0 0 1 0-7V15.2H5.74a20 20 0 0 0 0 17.59l6.83-5.29Z"/><path fill="#EA4335" d="M24 12.1c3 0 5.69 1.03 7.81 3.05l5.86-5.86C34.1 5.96 29.5 4 24 4A20 20 0 0 0 5.74 15.21l6.83 5.29C14.18 15.68 18.69 12.1 24 12.1Z"/></svg>';
icon.pause = '<svg class="i-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
icon.play = '<svg class="i-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2Z"/></svg>';
// The Google review pill from uktradeleads.com. The link text is the visible label, so voice control can find it.
const gpill = (cls = "") => `<a class="gpill${cls ? " " + cls : ""}" href="${c.contact.googleProfile}" target="_blank" rel="noopener"><span class="gpill__in">${icon.google}<span class="stars" aria-hidden="true">${icon.star.repeat(5)}</span><span>${esc(c.reviews.pill)}</span></span><span class="vh"> reviews (opens in a new tab)</span></a>`;
const logo = (s) => {
  const [w, h] = c.logos.size[s.id];
  const mark = c.logos.mark.includes(s.id);
  return `<li${mark ? ' class="logos__mark"' : ""}><img src="/assets/img/logos/${s.id}.webp" width="${w}" height="${h}" alt="${esc(s.name)} logo" loading="lazy" decoding="async">${mark ? `<span aria-hidden="true">${esc(s.name)}</span>` : ""}</li>`;
};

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
      ${gpill("hero__pill")}
      <h1 id="hero-h">${esc(c.hero.h1a)} <span class="y">${esc(c.hero.h1b)}</span></h1>
      <p class="hero__sub">${rich(c.hero.sub)}</p>
      <p class="hero__price">${rich(c.hero.price)}</p>
    </div>
    <div class="collage">
      ${browser(c.hero.site.url, c.hero.site.img, c.hero.site.alt, { eager: true, sizes: "(min-width: 940px) 500px, 80vw" })}
      ${phone(c.hero.app.img, c.hero.app.alt, { eager: true })}
    </div>
    <div class="hero__act">
      ${actions("hero__cta")}
      <ul class="ticks">${c.hero.ticks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>
  </div>
</section>

<section class="logos" aria-label="${esc(c.logos.label)}" data-logos>
  <div class="logos__win" tabindex="0" role="group" aria-label="${c.sites.items.length} logos. Scroll sideways to see them all.">
    <div class="logos__track" style="--logos-time: ${c.sites.items.length * 6}s">
      <ul class="logos__set" role="list">
        ${c.sites.items.map(logo).join("\n        ")}
      </ul>
    </div>
  </div>
  <button type="button" class="logos__pause" aria-pressed="false" aria-label="${esc(c.logos.pause)}" hidden>${icon.pause}${icon.play}</button>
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
    <ul class="sites" id="sites-list">
      ${c.sites.items.map((s) => `<li class="site-li"><a class="site" href="${s.url}" target="_blank" rel="noopener">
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
      ${c.results.items.map((r) => `<li class="result"><span class="result__trade">${esc(r.who ? r.who + (r.where ? ", " + r.where : "") : r.trade)}</span><span class="result__n">${esc(r.figure)}</span><span class="result__l">${rich(r.label)}</span><span class="result__more">${rich(r.more)}</span>${r.quote ? `<blockquote class="result__said"><p>${esc(r.quote)}</p><footer>${esc(r.quoteBy)}</footer></blockquote>` : ""}${r.url ? `<a class="link result__site" href="${r.url}" target="_blank" rel="noopener">${esc(host(r.url))}<span class="vh"> (opens in a new tab)</span></a>` : ""}</li>`).join("\n      ")}
    </ul>
    <div class="method">
      <details><summary>${esc(c.results.method.q)}</summary><div class="details__body">${c.results.method.a.map((p) => `<p>${rich(p)}</p>`).join("")}</div></details>
    </div>
    <p class="note band__foot">${rich(c.results.note)}</p>
  </div>
</section>

<section class="band band--join" id="reviews" aria-labelledby="reviews-h">
  <div class="wrap">
    <div class="said">
      <h2 id="reviews-h">${esc(c.reviews.h2)}</h2>
      <ul class="quotes" role="list" tabindex="0" aria-label="${esc(c.reviews.h2)}">
        ${c.reviews.items.map((q) => `<li class="quote"><blockquote><p>${esc(q.quote)}</p></blockquote><p class="quote__by"><b>${esc(q.name)}</b> ${esc(q.trade)}</p></li>`).join("\n        ")}
      </ul>
      <p class="said__rate">${gpill()}<span class="note">${esc(c.reviews.count)}</span></p>${c.reviews.google.items.length ? `
      <ul class="quotes quotes--google" role="list" tabindex="0" aria-label="${esc(c.reviews.google.label)}">
        ${c.reviews.google.items.map((q) => `<li class="quote"><blockquote><p>${esc(q.quote)}</p></blockquote><p class="quote__by"><b>${esc(q.name)}</b> Google review</p></li>`).join("\n        ")}
      </ul>` : ""}
    </div>
  </div>
</section>

<section class="band band--paper" id="video" aria-labelledby="video-h">
  <div class="wrap vid">
    ${head("video", c.video.h2, c.video.intro)}
    <div class="vid__frame">
      <a class="vsl" href="https://fast.wistia.net/embed/iframe/${c.video.id}" target="_blank" rel="noopener" data-vsl="${c.video.id}" data-title="${esc(c.video.title)}">
        <img src="/assets/img/${c.video.poster}-960.webp" srcset="/assets/img/${c.video.poster}-640.webp 640w, /assets/img/${c.video.poster}-960.webp 960w" sizes="(min-width: 900px) 600px, 92vw" width="960" height="540" alt="${esc(c.video.alt)}" loading="lazy" decoding="async">
        <span class="vsl__play">${icon.play}<span>${esc(c.video.play)}<span class="vh">, </span><small>${esc(c.video.length)}</small></span><span class="vh"> (opens in a new tab)</span></span>
      </a>
      <p class="note vid__cap">${rich(c.video.caption)}</p>
    </div>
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
    <details class="dfy">
      <summary><span>${esc(c.after.dfy.h3)}<small>${esc(c.after.dfy.sub)}</small></span></summary>
      <div class="dfy__body">
        <div>
          <p>${rich(c.after.dfy.intro)}</p>
          <ul class="dfy__list">${c.after.dfy.items.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>
        </div>
        <figure class="dfy__shot"><img src="/assets/img/app/${c.after.dfy.img}.webp" width="720" height="1032" alt="${esc(c.after.dfy.alt)}" loading="lazy" decoding="async"><figcaption class="note cap">${rich(c.after.dfy.caption)}</figcaption></figure>
      </div>
    </details>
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
      <li class="terms__more"><a class="link" href="${c.contact.termsUrl}">${esc(c.price.termsLink)}</a></li>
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
        <li><a href="${c.contact.termsUrl}">Terms</a></li>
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
console.log(`Built index.html (${(html.length / 1024).toFixed(1)} KB), ${c.sites.items.length} sites, ${c.results.items.length} results, ${c.reviews.items.length} quotes, ${Object.keys(c.logos.size).length} logos.`);
