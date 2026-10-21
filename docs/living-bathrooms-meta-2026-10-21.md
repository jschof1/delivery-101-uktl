# Living Bathrooms Meta proposal

The 21 October 2026 revision gives Richard a proposal to review with Sid. It focuses on Facebook and Instagram enquiries for premium bathroom projects around £15,000. It retains the existing UK Trade Leads charcoal and yellow design.

## Scope and commercial basis

The current Richard brief was read from the live business WhatsApp conversation. The public business identity, showroom, design/supply offering and installation wording were checked at https://livingbathrooms.co.uk/ on 21 October.

- Jack confirmed on 21 October that management is £300/month, separate from Meta spend. This replaces the earlier provisional “from £300” wording. Sid's acceptance is not claimed.
- Proposed Meta spend is separate at £20/day, equivalent to £600 over a 30-day planning period.
- The combined 30-day planning figure is £900: £300 monthly management plus £600 Meta spend.
- The form screens self-reported answers. Sid's team owns personal qualification, consultations, quotes and sales follow-up.
- A new website, full CRM implementation and automated messaging are not implied by the Meta management fee.
- There are no lead-volume, cost-per-lead, customer or return forecasts. The 30/60/90-day plan describes review points, not a minimum contract.

The old approximate £600 management figure and speculative enquiry forecasts were removed. Website photography is attributed to the Living Bathrooms site and is not represented as evidence of completed installations. The six portfolio examples show website work rather than advertising results.

## Release target

The provider resolves this release to the existing `codex/living-bathrooms-proposal` preview branch of Cloudflare Pages project `delivery-101-uktl`. Its stable share URL is https://codex-living-bathrooms-propo.delivery-101-uktl.pages.dev/living-bathrooms/. Keep the `living-bathrooms/` directory in the published root so both Git builds and direct uploads serve the same path. Do not overwrite the project's production branch.

The historical `living-bathrooms-proposal.pages.dev` page remains reachable but its project is absent from the connected Cloudflare account. An explicit attempt to create a new `living-bathrooms-meta` preview address returned the existing source branch alias instead; the new address returned 404. The proposal metadata therefore uses the actual provider-confirmed branch address. This revision therefore has a distinct share URL. `noindex, nofollow` is retained in HTML, HTTP headers and robots policy; it is not access control.

Source is owned by the existing `codex/living-bathrooms-proposal` branch of `jschof1/delivery-101-uktl`. A source push also creates the repository's normal branch preview; the intended client link above points directly to the proposal directory.

## Verification

The parent checked the actual page with Playwright using local Chrome at 320, 390, 768 and 1440 pixels. Checks covered overflow, image decoding, internal anchors, six FAQ toggles, pricing text, JavaScript errors and content visibility without JavaScript. Desktop and mobile hero, campaign and investment screenshots were inspected. All six portfolio destinations and the UKTL booking route returned HTTP 200 in a browser.

The updated 1200×630 share image was rendered from HTML using the existing local bathroom photograph and client logo. No new client results or installations were fabricated.

Final live deployment receipt and parity verification are recorded in the task handoff after publication.

## Next owner and action

Jack can share the finished link with Richard. Richard reviews the proposed scope and pricing with Sid. Before a campaign launches, agree the launch terms at the stated £300 monthly management fee, area/capacity, exact installation offer, approved imagery/copy, Meta access, enquiry delivery and named lead owner. No message has been sent, no advertising has launched, and no client acceptance or commercial result is claimed.
