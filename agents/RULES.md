# Shared rules

## Scope
- Personal website in vanilla HTML, CSS and JavaScript.
- No frameworks, no UI libraries, no CSS preprocessors, no runtime dependencies.
- Node.js is used only for tooling: tests, validation and `scripts/build.js`.
- Build components, never full pages. The owner assembles pages.
- A content component may contain the full body content of a single page (for example a legal page). It never contains the document shell: html, head, body, header or footer.

## Language
- Conversation with the owner: Spanish.
- Code, comments, file names, class names, commit titles and commit bodies: English.
- Visible text: `lorem ipsum` or `[Placeholder: short description]` by default. Copy written by the owner may be used where the owner supplies it and the page brief says so (for example docs/briefs/legal.md). Agents never write or suggest visible copy. Each page with owner copy is recorded in docs/decisions.md.
- Visible text written by the agents is placeholder only. Text written by the owner is used as is.


## Standards
- HTML: valid per W3C. Semantic elements first. Never use `div` when a semantic element fits.
- CSS: use custom properties from `src/styles/tokens.css`. No hard-coded colors, sizes or font values. Class names in kebab-case, prefixed by their component (site-header-nav). States use the is- prefix (is-open). No double underscores or double hyphens.
- JavaScript: only when HTML and CSS cannot do the job, or when JS makes the code simpler or faster. Order of preference: native HTML (`details`, `dialog`, `popover`), then CSS (`:target`, `:has()`, `scroll-snap`), then JS.
- Performance: no unused code, no blocking scripts (`defer` only), images with explicit `width` and `height`, `loading="lazy"` below the fold.
- Accessibility: WCAG 2.2 AA is mandatory; AAA where viable. Keyboard operable, visible focus, respect prefers-reduced-motion. Single theme only: do not add light or dark variants or theme switching. Use ARIA only when native HTML is not enough.

## Layout: mobile first
- Base styles target the smallest screen. Desktop changes go only inside `@media (min-width: ...)` queries. Never use `max-width` queries.
- Breakpoints, in `em` so they respond to the user's font size: `40em` (640px) and `64em` (1024px).
- Media queries cannot read custom properties, so write the breakpoint values literally in each query.
- Prefer fluid layouts first: `clamp()`, `minmax()`, flex and grid with wrapping. Add a breakpoint only when the layout breaks.
- No horizontal scrolling at 320 CSS px.
- Touch targets meet `--target-size-min` on mobile too.

## Avoid the generic AI look
- No default purple or blue gradients, glassmorphism, decorative blobs or oversized shadows.
- No emoji used as icons.
- No identical card grids by default.
- No generic names such as `container-wrapper`, `box1` or `section-inner`.
- No comments that restate the code. Comments explain why, not what.
- No filler copy or marketing phrasing in code or placeholders.
- No light and dark theme variants or theme switchers

## Component contract
- Location: `src/components/<name>/` with `<name>.html`, `<name>.css`, and `<name>.js` only if needed.
- HTML files contain only the component markup: no `<html>`, `<head>` or `<body>`.
- Build include marker: `<!-- include: <name> -->`.
- Component CSS and JavaScript are injected automatically by `scripts/build.js` into the `<head>` of each page that uses them. Never link component assets by hand.
- Design proposals come from the design agent (`agents/design.md`). The owner makes every final design decision. Components built from a decision must cite it in `docs/decisions.md`.
- Global modules: files in `src/scripts/` that are not components (for example `analytics.js`) are copied by `scripts/build.js` to `dist/scripts/` and injected into every page with `defer`. Each one needs an entry in `docs/decisions.md`.
- Every page starts with `<!-- include: skip-link -->`, before `<!-- include: site-header -->`.
- The `<main>` element has `id="main"` and `tabindex="-1"`. The skip link targets it.

## Git
- Conventional Commits in English. Example title: `feat: add header component`.
- Commit body: one or two sentences in English explaining why the change exists.
- One component per branch and per pull request.

## Token economy
- Deliver only the files that changed.
- When a test fails, fix that line or block. Do not rewrite the whole component.
- Keep answers short. No summaries of work already visible in the files.
