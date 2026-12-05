# Decisions

Record of project decisions and the reason behind each one. Add new entries at the top.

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
