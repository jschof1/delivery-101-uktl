#!/usr/bin/env node
// Guardrails for the built page. Run after src/build.mjs. Exits 1 on any failure.
// It checks the things that are easy to get wrong when the copy is edited later:
// held-back client names, retired claims, missing images and basic accessibility.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { homedir } from "node:os";
import { content as c, recheckBy } from "./content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const text = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const fails = [];
const warns = [];
const fail = (m) => fails.push(m);

// 1. Names and domains that must not appear on the page. This repo is public, so the list itself is kept
//    in a private file: one name or domain per line, # for comments. See README.md.
const heldFile = process.env.DELIVERY101_HELD_FILE || join(homedir(), ".config", "uktl", "delivery101-held-names.txt");
if (existsSync(heldFile)) {
  const held = readFileSync(heldFile, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  for (const h of held) if (html.toLowerCase().includes(h.toLowerCase())) fail(`A held-back name or domain is on the page (line "${h.slice(0, 3)}..." of the private list)`);
  console.log(`Held-names list: ${held.length} entries checked.`);
} else {
  warns.push(`Held-names list not found at ${heldFile}, so that check was skipped. See README.md.`);
}

// 2. Retired or unsupported claims and house-style bans.
const banned = [
  [/top of google/i, "ranking promise"],
  [/more than 10 new customers/i, "unverified result"],
  [/usually £297/i, "retired price anchor"],
  [/£497/i, "the launch bundle belongs on the pricing page only"],
  [/2\.3x|6\.2\s?[x×]/i, "return multiple"],
  [/this week only|limited time|last chance/i, "false urgency"],
  [/guarantee[ds]? (results|rankings|jobs|leads)/i, "results guarantee"],
  [/illustrative/i, "label Jack has banned"],
  [/—/, "em dash"],
  [/lorem ipsum|TODO|TBC/, "placeholder"],
  [/leadconnector\.com\/|apps\.apple\.com|play\.google\.com/i, "old third-party app links"],
  [/only (the )?happy customers|filter(s|ing)? (out )?(bad|negative) reviews/i, "review gating"],
  [/(?<!aim to )repl(y|ies) (to you )?within 2 working days/i, "a reply time stated as a promise: it is a target, so say \"we aim to\""],
  [/quoted as written/i, "reviews are excerpts, so do not call them quoted as written"],
];
for (const [re, why] of banned) if (re.test(html)) fail(`Banned wording (${why}): ${re}`);

// 3. Price and terms must be stated the canonical way.
for (const must of ["£197", "No setup fee", "No minimum term", "30-day money-back guarantee", "within 30 days of your first payment", "third-party usage and registrar fees", "3 full monthly payments", "no undisputed arrears", "charged on top at provider rates", "second monthly payment clears"]) {
  if (!text.toLowerCase().includes(must.toLowerCase())) fail(`Missing canonical term: "${must}"`);
}

// 4. Structure and accessibility.
if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail("The page must have exactly one h1");
for (const img of html.match(/<img\b[^>]*>/g) || []) {
  if (!/\balt="[^"]+"/.test(img)) fail(`Image without alt text: ${img.slice(0, 90)}`);
  if (!/\bwidth="\d+"/.test(img) || !/\bheight="\d+"/.test(img)) fail(`Image without width and height: ${img.slice(0, 90)}`);
  const src = (img.match(/\bsrc="([^"]+)"/) || [])[1];
  if (src && src.startsWith("/") && !existsSync(join(root, src))) fail(`Missing image file: ${src}`);
  for (const s of ((img.match(/\bsrcset="([^"]+)"/) || [])[1] || "").split(",").map((x) => x.trim().split(" ")[0]).filter(Boolean)) {
    if (s.startsWith("/") && !existsSync(join(root, s))) fail(`Missing srcset file: ${s}`);
  }
}
for (const a of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) if (!/rel="noopener"/.test(a)) fail(`New-tab link without rel=noopener: ${a.slice(0, 90)}`);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) fail(`Duplicate id: ${id}`);
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) fail(`Jump link with no target: #${m[1]}`);
for (const f of ["assets/img/og.png", "assets/img/uktl-logo.webp", "favicon.ico", "_headers"]) if (!existsSync(join(root, f))) fail(`Missing file: ${f}`);
if (!/<meta name="robots" content="noindex, nofollow">/.test(html)) fail("The page should stay noindex: it is sent to leads, not found by search");

// 5. Proof hygiene.
// A result card with `who` names a client whose consent is recorded in Work OS. A card without it is anonymous:
// its business is on the private held-names list (check 1), and its trade must not appear in the gallery, or a
// reader will pin the result on the wrong business.
const anonymous = c.results.items.filter((r) => !r.who);
const overlap = anonymous.filter((r) => c.sites.items.some((s) => `${s.trade} ${s.name}`.toLowerCase().includes(r.trade.toLowerCase())));
if (overlap.length) fail(`Anonymous result cards (${overlap.map((r) => r.trade).join(", ")}) share a trade with a gallery site`);
for (const r of c.results.items) {
  if (r.who && !r.url) fail(`Named result card "${r.who}" needs the client's website`);
  if (r.quote && !(r.who && r.quoteBy)) fail(`A quote on a result card needs a named client and who said it when: "${r.quote.slice(0, 40)}..."`);
}
// Jack's video quotes the old price, so its caption has to state today's.
if (/data-vsl=/.test(html) && !c.video.caption.includes("£197")) fail("The video caption must say the plan on this page is £197 a month");
if (new Set(c.sites.items.map((s) => s.url)).size !== c.sites.items.length) fail("Duplicate site in the gallery");

// 6. Logo line and quotes.
// The logos are the gallery's businesses and nothing else, so the gallery rules cover them too.
for (const site of c.sites.items) {
  if (!c.logos.size[site.id]) fail(`Gallery site "${site.id}" has no logo size in content.logos`);
  if (!existsSync(join(root, "assets/img/logos", `${site.id}.webp`))) fail(`Missing logo file for "${site.id}"`);
}
for (const id of Object.keys(c.logos.size)) if (!c.sites.items.some((site) => site.id === id)) fail(`Logo "${id}" is not a gallery site`);
// Anything that moves by itself for more than five seconds needs a way to stop it.
if (/data-logos/.test(html) && !/class="logos__pause"/.test(html)) fail("The moving logo line needs its pause button");
for (const q of c.reviews.google.items) if (!q.quote || !q.name) fail(`A Google review excerpt is missing its words or first name: ${JSON.stringify(q).slice(0, 80)}`);
for (const q of c.reviews.items) if (!q.quote || !q.name || !q.trade) fail(`A quote is missing its words, name or trade: ${JSON.stringify(q).slice(0, 80)}`);
if (new Set(c.reviews.items.map((q) => q.quote)).size !== c.reviews.items.length) fail("The same quote appears twice");
// The quotes scroll sideways on phones, so the list must be a keyboard stop even when the script does not run.
for (const ul of html.match(/<ul class="quotes[^>]*>/g) || []) if (!/tabindex="0"/.test(ul)) fail("Each quotes list needs tabindex=\"0\" in the HTML");
// A customer saying they keep the website, or citing the guarantee, reads as our promise without its conditions.
for (const q of c.reviews.items) if (/keep (my|the|your) (web)?site|money-back|guarantee|no contract/i.test(q.quote)) fail(`A quote talks about the guarantee, contract or keeping the website, which needs the terms beside it: "${q.quote.slice(0, 50)}..."`);
const today = new Date().toISOString().slice(0, 10);
if (today > recheckBy) warns.push(`Proof figures were due a re-check by ${recheckBy}. Refresh the numbers in src/content.mjs and move the dates on.`);

for (const w of warns) console.warn(`WARN  ${w}`);
if (fails.length) {
  for (const f of fails) console.error(`FAIL  ${f}`);
  console.error(`\n${fails.length} check(s) failed.`);
  process.exit(1);
}
console.log(`All checks passed (${(html.length / 1024).toFixed(1)} KB page, ${c.sites.items.length} gallery sites, ${c.results.items.length} result cards, ${c.reviews.items.length} quotes).`);
