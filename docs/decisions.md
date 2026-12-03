# Decisions

Record of project decisions and the reason behind each one. Add new entries at the top.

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