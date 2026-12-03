# Personal website

Personal website built with vanilla HTML, CSS and JavaScript. No frameworks.

## Stack

- HTML, CSS and JavaScript (vanilla)
- Node.js for tooling only: tests and the build script
- Git and GitHub, deployed on Vercel

## Structure

- `agents/`: instructions for the AI agents that build and review components
- `docs/`: agent registry, decisions log and review checklist
- `scripts/`: build and tooling scripts
- `src/styles/`: design tokens, reset and base styles
- `src/components/`: one folder per component
- `.vscode/`: recommended extensions and editor settings

## Conventions

- Code, comments, file names, class names and commits are in English.
- Conventional Commits, for example `feat: add header component`.
- One component per branch and per pull request.
- Agent rules are in `agents/RULES.md`.