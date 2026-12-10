# Delivery 101

The page UK Trade Leads sends to a lead who is not sure yet: <https://delivery101.uktradeleads.com>.
It shows live client websites, verified results, the phone app, what happens after launch, and the real price and terms.

It is one static file, `index.html`, built from `src/` with no dependencies.

## Change something

1. Edit the words or proof in `src/content.mjs`. Layout is `src/build.mjs`, styling is `src/styles.css`, the small script is `src/page.js`.
2. Build and check:

   ```sh
   node src/build.mjs && node src/check.mjs
   ```

3. Commit `index.html` together with the `src/` change. Cloudflare Pages serves the repository root, with no build step.

Any branch pushed to GitHub gets its own preview at `https://<branch>.delivery-101-uktl.pages.dev`.
Whatever is on `main` is the live page. To undo a release, roll back to the previous deployment in Cloudflare Pages or revert the commit.

## Rules for what goes on the page

- **Price and terms match the pricing page.** This page sells Business-in-a-Box at £197 a month. Done For You (£297) is only described as the step up. The launch bundle stays on the pricing page.
- **A result card names a client only when their consent is recorded in Work OS** (a `context note` of kind `decision` on that client). On 10 December 2026 that covered three clients, by phone as reported by Jack. Any other card stays anonymous (trade only) and its business stays on the private held-names list, out of the gallery and the logo line.
- **The gallery shows sites we built**, as examples of site design: current clients, plus two past builds Jack chose to keep on 10 December 2026. Do not add another past client without Jack saying so, and never describe the gallery as all current clients.
- **Only promise what every £197 client gets.** Reply times and the results call are targets ("we aim to"). If a feature needs switching on or connecting (quote chasing, review replies, phone alerts), say so.
- **Google rating and quotes:** the Google pill (hero and reviews section) shows our rating and links to the profile. The quotes in `reviews.items` are ones Jack supplied for uktradeleads.com and cleared for this page on 10 December 2026: copy wording, first name and trade exactly from `config/testimonials.json` in that repo, and show them as customer quotes, never as Google reviews. A Google review excerpt or a named client's words go on only when Jack has cleared that person (the three Google reviewers and three named clients were cleared on 10 December 2026).
- **Jack's video** stays on the page at his request. It dates from November 2025 and quotes £297 a month, so its caption must keep stating today's price. Parts of it describe the service as it was then. If it is re-recorded, swap the id in `video` and drop the caption.
- **Logo line:** one moving row under the hero with the same businesses as the gallery, nothing else (`logos.size` in `src/content.mjs`, files in `assets/img/logos` at twice the display size). It must keep its pause button, and it stays a still, scrollable row when the visitor asks for reduced motion or the script does not run.
- **Every number has a checked date.** Refresh them within 14 days (`recheckBy` in `content.mjs`); the checker warns when it is overdue.
- **No promises of jobs, leads or rankings**, no urgency lines, and no labels such as "illustrative".
- App screens come from the demo account at <https://portal-demo.uktradeleads.com> and are described that way.

`src/check.mjs` enforces most of this. It also reads a private list of names and domains that must never appear on the page,
from `~/.config/uktl/delivery101-held-names.txt` (or the path in `DELIVERY101_HELD_FILE`). That list is private on purpose:
this repository is public. If the file is missing the checker says so and skips that one check.

## Refreshing the proof

The figures come from the private proof pack and Client Pulse, not from this repository.
When refreshing: re-read the numbers, re-open every gallery site, confirm each gallery client is still current (a client who leaves comes out of the gallery and the logo line together),
then update the figures and the `proofChecked`, `sitesChecked` and `recheckBy` dates in `src/content.mjs`.

## Images

- `assets/img/sites/<id>-800.webp` and `-480.webp`: the top of each client home page, captured at 1280x800.
- `assets/img/app/*.webp`: demo app screens captured at 390x844, saved 600 wide.
- `assets/img/og.png`: the link preview, a 1200x630 capture of `src/og.html`.
