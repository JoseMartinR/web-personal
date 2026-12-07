# Page brief: contact

Parent: docs/site-brief.md

## Purpose
Let visitors contact the owner. This is the main action of the site.

## Sections
- Short introductory text (owner writes it).
- Contact form.

## Form
- Minimum fields: name, email and message. Each with a visible label.
- Native HTML validation first (required, type="email"). JavaScript only if it is justified.
- A consent line before sending, linking to the legal page.

## Specific constraints
- Errors appear as text and are announced to assistive technology, never shown by color alone.
- Buttons at least 2.75rem high.

## Open questions
- Submission method. A third-party form service would process personal data and must be listed on the legal page. A plain email link needs no service.
- Fields beyond name, email and message.
- Confirmation: a separate page or a message on the same page.
