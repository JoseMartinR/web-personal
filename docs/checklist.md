# Review checklist

Used by the supervisor before approving a component. Automated checks run first. Manual checks are done by the owner at each milestone.

## Automated (must all pass)

- [ ] HTML validates with html-validate
- [ ] CSS passes Stylelint
- [ ] JavaScript passes ESLint, if present
- [ ] axe reports no violations
- [ ] Lighthouse meets the thresholds in the CI configuration
- [ ] Lighthouse CI audits every page in the build (index.html and legal.html)

## Manual (owner)

- [ ] Keyboard only: Tab, Shift+Tab, Enter and Space work, and the focus is always visible. Escape must close any dialog or popup; disclosures (details) do not need it.
- [ ] Zoom to 200% and 400%: no content is lost and no horizontal scroll appears
- [ ] Layout at 320 CSS px wide
- [ ] Screen reader pass: NVDA on Windows or VoiceOver on Mac or iPhone
- [ ] Reduced motion enabled in the operating system: no unnecessary animation
- [ ] No interaction depends only on hover or color
- [ ] Prose line length on desktop is at most 80ch (WCAG 1.4.8, AAA where viable)

## Code and rules

- [ ] Follows agents/RULES.md
- [ ] Mobile layout first, with `min-width` queries for desktop only
- [ ] Only placeholder text in visible content
- [ ] Commit title and body in English
