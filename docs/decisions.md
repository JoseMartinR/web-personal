# Decisions

Record of project decisions and the reason behind each one. Add new entries at the top.

## 2026-12-17: companies-show

- **Content.** Heading is a placeholder until the owner supplies the final copy. Logos are WebP files in `/assets/images/logos/`, in this order: BBVA, RIU, Hiperdino, Vodafone, Endesa, Logitravel, Bankinter, Hotelbeds, HomeServe, UNED, Viajes El Corte Inglés, Bahía Príncipe.
- **Scroll row.** One horizontal row that scrolls inside the component, never the page. The native scrollbar is hidden on mobile and, on desktop, only while the buttons are active. The scroller has `tabindex="0"`, `role="group"` and `aria-labelledby` pointing to the heading.
- **Mobile.** No buttons below `64em`. The next logo stays partly visible to show that the row scrolls. Edge fades sit on `.companies-show-viewport`, not on the scroller, so the focus outline is not masked.
- **Desktop.** From `64em`, two circular buttons sit outside the logo area. The section uses `padding-inline: var(--space-48)`, and the viewport uses `margin-inline: var(--space-16)` so the buttons never sit over a logo. Edge fades show only while the buttons are shown.
- **Looping.** Next on the last logo goes to the first, and previous on the first goes to the last. The controls never show a disabled state, because the owner wants the list to feel endless.
- **JavaScript.** `companies-show.js` is needed to scroll one logo per click and to wrap at both ends. HTML and CSS cannot do either. Without JavaScript the buttons stay hidden and the row remains usable by touch and keyboard. Reduced motion uses `behavior: "auto"`.
- **Logo size.** `--size-logo-height` (2.5rem) on mobile and `--size-logo-height-lg` (3rem) from `64em`, both in `tokens.css`. Width follows the aspect ratio. The `width` and `height` attributes match each WebP's intrinsic size, to avoid layout shift.
- **Review.** Two UX/UI passes. Findings CS-01 to CS-19 and their resolution are in the review report. Open items: the owner's final heading copy, and the manual checks (keyboard, zoom, NVDA, no JavaScript, reduced motion, script behavior).
- **Accepted risks.** VoiceOver on Safari is unverified, the same accepted risk as `site-header`. Owner decision pending on the global `role="list"` exception described below.

## 2026-12-17: role "list" exception in html-validate

- **Global exception to `no-redundant-role`.** `.htmlvalidate.json` sets `exclude: ["list"]`, so `role="list"` is allowed on any element in the site. All other redundant roles still produce errors.
- **Reason.** Safari removes list semantics from a `ul` with `list-style: none`, so VoiceOver would not announce the list in `companies-show`. A single-line `htmlvalidate-disable-next` directive did not take effect with the installed `html-validate` version, so the configuration exclusion is the option that works here.
- **Decision pending.** The owner must accept this global scope, or remove `role="list"` instead. The alternative keeps the rule fully active and accepts the loss of list semantics in Safari.

## 2026-12-15: home-banner layout

- **Owner decision, mobile layout.** The portrait is hidden below 64em (`display: none`). The name and the summary stack at full width. Reason: at 200% text size, the name and the portrait cannot share a row at 320 CSS px without horizontal scroll (WCAG 1.4.10), and a smaller portrait still leaves the name too narrow.
- **Owner decision, desktop layout.** From 64em, the name spans the full width in the first row. Below it, the summary takes two thirds on the left and the portrait one third on the right. The DOM order (heading, summary, portrait) is kept on purpose and matches the visual order. The 64em breakpoint avoids a large empty area on big screens.
- **Owner decision, portrait is decorative.** The portrait is a personal photo shown only on desktop. It conveys no information that is not already in the heading, so it has `alt=""` and is hidden on mobile. The owner accepts that screen reader users do not hear it.
- **Owner decision, portrait shape.** Square on desktop (`border-radius: 0`). This replaces the earlier decision of a circle at every size.
- **Portrait file.** WebP, served from `/assets/images/portrait-placeholder.webp`. `object-fit: cover`, with `width` and `height` declared. No `loading="lazy"`, because the image is above the fold on desktop.
- **Portrait size token.** `--size-portrait-lg` (12rem) is in `tokens.css`.
- **Heading and summary copy.** Option A: The heading "José Manuel Martín" and the summary are owner copy, allowed by the amendment to `docs/briefs/home.md` of 2026-12-15.
- **Known review findings.** UX-01 (reading order) complies with WCAG 1.3.2: the DOM order matches the visual order on desktop, and the portrait is hidden on mobile. UX-02 (alt text on a hidden image) was resolved by making the image decorative. Both are recorded here because the component is escalated after two review passes.
- **Open items.** Provide the final photo. Check that the summary fits in 4 to 5 lines on mobile at 320 CSS px.

## 2026-12-10: Cookie links name their category

- **Content change, not design.** The two links "Más información" in the cookie banner were replaced by placeholders that name the category: necessary cookies and analytics cookies. Reason: Lighthouse link-text fails on generic link text, and each link must describe its destination.
- **Owner decision.** The owner writes the final wording. The placeholders describe the target, not the copy.
- **Render-blocking warnings accepted.** Lighthouse reports four render-blocking CSS requests on index and legal, as a warning. Reason: the stylesheets are needed for the first render; combining them is a separate build change, not yet decided.

## 2026-12-10: legal-info approved

- **Approved.** Agent versions: constructor 1.0, UX/UI reviewer 1.0, supervisor 1.0. Branch: feat/legal-page.
- **Base.** docs/briefs/legal.md, with the structure approved on 2026-12-07. The owner wrote the text on 2026-12-08 and it lives in `legal-info.html`. The cookie data was checked against Microsoft documentation on 2026-12-08.
- **Owner copy.** Allowed by the RULES.md amendment of 2026-12-08. The provisional notice is removed in the same change as the professional review, not before.
- **Single content component.** It contains the h1 and all the content of `legal.html`, with no html, head, body, header or footer. Splitting it into several components was rejected because it is used on one page only.
- **UX-03 (WCAG 1.4.8, AAA).** Resolved with the prose measure, see "2026-12-08: prose text measure". Value: 80ch.
- **Anchors.** `#cookies` (section 7), `#cookies-necessary` and `#cookies-analytics` (linked from the banner), and `#legal-controller`, `#legal-data`, `#legal-basis`, `#legal-recipients`, `#legal-retention` and `#legal-rights` (summary and internal links).
- **Verification.** Lighthouse CI audits `index.html` and `legal.html` and passes. Accessibility score of `legal.html` is 100 on mobile and desktop. Owner checks: keyboard, zoom 200 % and 400 %, 320 CSS px, NVDA heading navigation, scroll-margin against the header. NVDA on `details`: the title and content are announced; the expanded and collapsed state announcement was confirmed. VoiceOver on Safari: accepted risk, as in site-header.


## 2026-12-08: prose text measure

- **New token** --measure-prose: 80ch in tokens.css. --measure (65ch) is kept for other uses.
- Global application. The rule is in base.css, at the end, inside min-width: 40em, targeting p, ul, ol, and dl. It also affects index.html.
- No effect on mobile. At 320 px, the text is already narrower than the limit.
- Reason. UX-03 (WCAG 1.4.8, AAA), which RULES.md requires wherever feasible. It is feasible, so it was not accepted as an exception.

## 2026-12-07: analytics-module approved

- **Approved after second supervisor review.** Agent versions: supervisor 1.0. Constructor and UX/UI do not apply, because this is a global module, not a component. Branch: feat/analytics-module.
- **Global module, not a component.** `src/scripts/analytics.js` has no markup and no visible UI. `scripts/build.js` copies it to `dist/scripts/` and injects it with `defer` into every page. Reason: it loads third-party tags once per site and does not belong to any single page or component.
- **Consent source.** Reads `cookie-consent` (`{ analytics: boolean }`) from localStorage on load and listens to `cookie-consent-change`, which the cookie banner dispatches after saving. Reason: the stored value covers the case where the event fires before the listener is registered.
- **GTM always loads.** It loads on every visit with analytics denied by default. The user's choice is applied afterwards with `consent update`. Reason: Consent Mode v2.
- **Clarity loads only after analytics consent.** It uses `consentv2` with `ad_Storage` and `analytics_Storage`. Reason: Clarity does not send data without explicit consent.
- **Bot detection is a heuristic.** It is not a security measure.
- **page_type is provisional.** It defaults to `unknown` until the pages define `data-page-type` and the measurement plan and tagging guide exist.
- **Legal basis approved by the owner,** as described in docs/briefs/legal.md. Professional review of the final text is pending, as stated in that brief. This is not legal advice.
- **CSP pending.** The GTM, GA4 and Clarity domains are added when the security headers work is done.

## 2026-12-07: cookie-banner approved

- **Approved after second supervisor pass.** Agent versions: constructor 1.0, UX/UI reviewer 1.0, supervisor 1.0. Branch: feat/cookie-banner.
- **Closing conditions.** `defer` on the injected script is verified in `scripts/build.js`. The footer link is replaced with a real target before publishing (see the entry below).
- **Desktop width from 40em.** The banner is 75% wide from `40em`, not `64em`, as an owner decision. Reason: the owner wants the centered panel on small laptops.
- **Categories.** Necessary (fixed) and analytics (optional). The "functional" category was renamed to "necessary". Reason: the owner's decision; there is only one optional category.
- **Analytics loading outside this component.** The banner only emits `cookie-consent-change`. GTM, GA4, Clarity and Consent Mode v2 belong to a separate analytics-injection component, which will include bot exclusion rules. Reason: separation of concerns and bot filtering.
- **Footer history entries accepted.** Each open of the settings layer from the footer adds one history entry. Back closes the layer but not the banner. Reason: the least JavaScript that moves focus and keeps the layer reachable.
- **Settings layer at 320 CSS px.** Verified without internal scroll. Reason: owner requirement from the memory file.
- **No JavaScript, no banner.** Without JavaScript the banner does not open and no consent is stored or analytics loaded. Footer and inline links go to legal.html#cookies. Reason: D-03; analytics without consent is not allowed.
- **Progressive layers with `:has()`.** The settings layer is shown only when `#cookie-settings` is the target. Browsers without `:has()` show both layers. Reason: D-05; the minimum supported versions follow from this.
- **Escape does not close without a decision.** Reason: D-06; an accidental Escape must not record or hide the choice.
- **Measured reserve space.** JavaScript measures the covered viewport and sets `--cookie-banner-height`, which reserves padding while the banner is open. Reason: V3-03; a CSS-only estimate cannot match the real viewport on mobile.
- **Legal anchors resolved.** The banner links to `legal.html#cookies-necessary` and `legal.html#cookies-analytics`, which exist in legal-info (2026-12-08). The earlier names `#cookies-necesarias` and `#cookies-analitica` are obsolete. Reason: D-04.- **Global selectors exception.** `body:has(.cookie-banner[open])` and `html:has(.cookie-banner[open])` reserve space for the open banner, so they are global. Reason: the page must reserve space, which an element-scoped selector cannot do.
- **State without `is-` prefix.** States use native attributes and selectors: `hidden`, `open` and `:target`. Reason: RULES.md prefers native HTML states; the banner has no class-based states to convert.
- **Event contract.** `cookie-consent-change` is dispatched on document with `detail.analytics`. Reason: the analytics component listens to it instead of importing banner code.
- **Storage.** Consent is stored under `localStorage` key `cookie-consent` as `{ analytics }`. Reason: the banner needs the choice on later page loads, and it is strictly necessary.
- **Legal anchors set.** The banner links to `legal.html#cookies-necessary` and `legal.html#cookies-analytics`, defined in legal-info (2026-12-08). Pending: update the banner links in the component.

## 2026-12-05: site-footer approved

- **Approved after final supervisor verification.** Agent versions: constructor 1.0, UX/UI reviewer 1.0, supervisor 1.0. Branch: feat/site-footer.
- **Mobile first, single column.** Brand, social links and legal links stack by default. Copyright and legal links share a row from 40em. Reason: RULES.md requires mobile-first layout with `min-width` queries only.
- **No JavaScript.** Social and legal links are native anchors. Hover is limited to fine pointers, and `:active` gives feedback on touch. Reason: RULES.md allows JavaScript only when HTML and CSS cannot do the job.
- **Inline SVG icons, hidden from assistive technology.** Each link carries its accessible name in `aria-label`. Reason: RULES.md forbids emoji icons, and screen readers announce the link names.
- **Touch targets.** Social and legal links use `--target-size-min`. Reason: UX/UI checklist.
- **Automated checks.** `npm test` passed: build, html-validate, Stylelint, ESLint, Prettier, Playwright accessibility (3 of 3) and Lighthouse CI.
- **Placeholder links.** Deferred by owner decision, see the entry below. Replace `#cookie-settings` before publishing.

## 2026-12-05: Placeholder links in site-footer deferred

- **Owner decision, deferred (UX-03).** `href="#"` on the social and privacy links, and `href="#cookie-settings"`, remain as placeholders. Reason: the real destinations depend on pages that are not built yet and on a cookie consent modal that is not a component yet.
- **Condition before publishing.** `#cookie-settings` must point to a real target. The remaining placeholders must be replaced when the other pages are built or the consent modal exists.
- **Risk accepted by owner.** Until replaced, these links lead nowhere, which is a visible dead end for users.

## 2026-12-05: site-header approved

- **Approved after final supervisor verification.** Agent versions: constructor 1.0, UX/UI reviewer 1.0, supervisor 1.0. Branch: feat/site-header.
- **No JavaScript.** The mobile menu uses native `details` and `summary`. Reason: RULES.md allows JavaScript only when HTML and CSS cannot do the job.
- **Desktop links via `::details-content`.** Links stay visible on desktop when the browser supports it. Without support, the mobile disclosure remains and the links stay reachable by keyboard. Reason: progressive enhancement with an accessible fallback.
- **Hover limited to fine pointers.** Reason: on touch screens, `:hover` stays active after a tap.
- **`:active` state on the summary.** Reason: visible feedback for every interactive state (UX/UI checklist).
- **Tokens only.** Borders use `--border-width-thin` and `--border-width-thick`. The transition uses `--duration-fast`, which becomes 0 under reduced motion.
- **Accessibility evidence.** Lighthouse CLI scores 100 on mobile and desktop against `dist/`, and the CI threshold is 100. The DevTools score of 96 was not reproduced (see the entry above).
- **Manual checks.** Keyboard, 200% and 400% zoom, 320 CSS px, reduced motion, NVDA, and Firefox 160.0 passed.
- **Safari not tested.** Accepted risk by owner decision (see the entry above).

## 2026-12-05: Lighthouse accessibility verification

- **Verified.** Accessibility score is 100 in Lighthouse CLI on the built `dist/` page, in both mobile and desktop presets, with no binary audit failing. The 96 reported earlier in DevTools was not reproduced; the cause was not isolated (possibly an older build or a different run configuration).

## 2026-12-05: Safari not tested for site-header

- **Owner decision, accepted risk.** Safari was not tested because no Apple device is available. Risk: `details` and the `::details-content` fallback may differ in Safari, and VoiceOver was not verified. Revisit when a device is available.

## 2026-12-05: Security headers pending

- **Pending project work.** CSP, HSTS, COOP, X-Frame-Options and Trusted Types are not set. They belong in `vercel.json` and affect the whole site, not `site-header`. Revisit in a separate change.

## 2026-12-04: Escape scope in keyboard checks

- **Escape only for dialogs and popups.** The APG disclosure pattern does not require Escape. Reason: closing a disclosure with Escape would need JavaScript, which RULES.md only allows when HTML and CSS cannot do the job.

## 2026-12-04: Automatic component assets

- **Per-page bundles.** `build.js` generates one CSS and one JS bundle per page, with only the components that page uses, and injects them into the `<head>`. Reason: no manual links to maintain and each page loads only what it needs.

## 2026-12-04: Class naming

- **Kebab-case with component prefix.** Classes such as `site-header-nav`. Reason: readable and common in hand-written CSS, without the rigid BEM syntax.
- **State classes with `is-`.** Reason: a single, predictable pattern for states.

## 2026-12-04: Palette, language and header approach

- **Palette.** Off-white background, soft black text, and three grays with graphite as the middle value. Reason: less harsh than pure white and black, with a deliberate neutral scale.
- **Language.** Spanish for now (`lang="es"`). English is planned for the long term. Reason: the site is for Spanish-speaking visitors first.
- **Header without JavaScript first.** Navigation is built with HTML and CSS. JavaScript is added only if the result is not usable or fails accessibility. Reason: fewer scripts and better performance.

## 2026-12-03: Project foundations

- **Vanilla stack.** HTML, CSS and JavaScript only, with no frameworks. Reason: performance, clarity and fewer dependencies to maintain.
- **Node.js for tooling only.** Used for tests and the build script, never for runtime code. Reason: automated checks without adding code to the site.
- **Accessibility target.** WCAG 2.2 AA is mandatory, AAA where viable. Reason: the site must be usable by everyone.
- **Mobile first.** Base styles target small screens. Desktop adds `min-width` queries. Reason: most visitors arrive from a phone.
- **Single theme.** No light and dark variants and no theme switcher. Reason: a fixed, deliberate look instead of a default AI pattern.
- **Starting palette.** Black, white and two gray scales. Reason: a neutral base that is easy to replace later.
- **English in code.** Code, comments, class names and commits in English. Reason: consistency and tooling compatibility.
- **Agents as files.** The agent instructions live in `agents/` and are used through a Project in claude.ai for now. Reason: the repository stays the single source of truth.
- **Include-based assembly.** Pages are assembled from components with a small build script. Reason: one edit per component, with no runtime JavaScript. Status: planned.
