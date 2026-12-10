# Page brief: legal (privacy and cookies)

Parent: docs/site-brief.md

## Purpose
Explain how personal data and cookies are handled, in plain language that is easy to scan.

## Status
Structure approved by the owner on 2026-12-07. Content written by the owner on 2026-12-08 and checked against Microsoft documentation. Pending professional review; the provisional notice is removed when the review is done.

## Structure
Grouped sections. Each has a title, a one-line description, and short points underneath:
1. Data controller: who is responsible.
2. Data collected and why.
3. Legal basis for each purpose. Analytics runs only after the visitor accepts, so consent is the legal basis for it.
4. Recipients and third-party services: Google Tag Manager and Microsoft Clarity, with their purpose and where they process data. Any contact form service goes here too.
5. Retention periods.
6. Rights and how to exercise them.
7. Cookies. Its own section with the anchor #cookies, linked from the cookie banner. Lists the cookies in use and how to change the choice.

## Design
- Sober: fewer decorative elements than the rest of the site.
- Easy to scan: clear headings, short paragraphs, consistent spacing.
- The cookie banner links to legal.html#cookies.
- The cookies list may be a table with a header row and a caption.
- Show a visible note that the content is provisional until a professional reviews it. The note is part of the design: it must be clear and must not be hidden.
- `--measure-prose: 80ch` en `tokens.css`. `--measure` (65ch) is maintained for other purposes.

## Content
The owner writes the text, or a professional reviews it. The design agent proposes structure and layout only. It never writes or suggests legal wording.

## Applicable framework (to verify with a professional)
GDPR (RGPD), the Spanish LOPDGDD and the LSSI-CE. This is not legal advice.

## Open questions
- Professional review of the final text before publishing. Pending.
- Contact form: none on the site. Not applicable to the text.
- GA4: not active on the site. The text currently describes it (summary, section 4, cookie list). Remove those mentions before publishing, unless activation is confirmed.
- Verify the durations of CLID, MR, ANONCHK and SM if the provider documentation changes.
