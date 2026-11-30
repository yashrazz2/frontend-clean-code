# frontend-clean-code

An AI agent skill, starter utility kit, and CLI linter that enforces modular, memory-safe, fast frontend engineering across HTML, CSS, JavaScript, TypeScript, React, and Next.js.

## Install

    npx skills add yashrazz2/frontend-clean-code

Or copy `SKILL.md`, `references/`, `assets/`, and `scripts/` into your local `.claude/skills/frontend-clean-code/` directory.

## What This Skill Enforces ("Never X -> Instead Y")

| Area | Rule |
| :--- | :--- |
| **Architecture** | Modular `css/`, `js/services/`, `js/components/`, `js/utils/`, `pages/` + surgical edits |
| **Shared Shell & Logos** | Single `shell.js` navbar/footer + crisp **SVG** `logo.svg` / `logo-icon.svg` (never PNG/JPG logos) |
| **DOM & Types** | Event delegation (`e.target.closest`), DOM null guards, `useEffect` cleanup, zero `any`/`@ts-ignore` |
| **Async & Search** | `AbortController` timeouts, double-submit locking, `280ms` debounced search & `LIMIT 20–25` pagination |
| **Perf & Microcopy** | `IntersectionObserver`, WebP photos with `aspect-ratio`, `Intl` dates/currency, offline retry & action verbs |

## Run the Frontend Code Check

    node scripts/check-frontend.mjs ./public

## Structure

    frontend-clean-code/
    ├── SKILL.md
    ├── README.md
    ├── LICENSE
    ├── .gitignore
    ├── assets/
    │   ├── shell-starter.js
    │   └── utils-starter.js
    ├── references/
    │   ├── architecture-and-dom.md
    │   └── async-search-and-perf.md
    └── scripts/
        └── check-frontend.mjs

## License

MIT — built by [@yashrazz.dev](https://yashrazz-dev.web.app)