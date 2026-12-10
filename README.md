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
- **Result cards are anonymous** (trade only) until the client has agreed in writing to be named.
- **The gallery shows current clients only.** Do not add a site whose trade matches a result card one-to-one, or the card stops being anonymous. `check.mjs` fails the build if that happens.
- **Reviews are quoted as written** on the UK Trade Leads Google profile, with the reviewer's first name.
- **Every number has a checked date.** Refresh them within 14 days (`recheckBy` in `content.mjs`); the checker warns when it is overdue.
- **No promises of jobs, leads or rankings**, no urgency lines, and no labels such as "illustrative".
- App screens come from the demo account at <https://portal-demo.uktradeleads.com> and are described that way.

`src/check.mjs` enforces most of this. It also reads a private list of names and domains that must never appear on the page,
from `~/.config/uktl/delivery101-held-names.txt` (or the path in `DELIVERY101_HELD_FILE`). That list is private on purpose:
this repository is public. If the file is missing the checker says so and skips that one check.

## Refreshing the proof

The figures come from the private proof pack and Client Pulse, not from this repository.
When refreshing: re-read the numbers, re-open every gallery site, confirm each gallery client is still current,
then update the figures and the `proofChecked`, `sitesChecked` and `recheckBy` dates in `src/content.mjs`.

## Images

- `assets/img/sites/<id>-800.webp` and `-480.webp`: the top of each client home page, captured at 1280x800.
- `assets/img/app/*.webp`: demo app screens captured at 390x844, saved 600 wide.
- `assets/img/og.png`: the link preview, a 1200x630 capture of `src/og.html`.
