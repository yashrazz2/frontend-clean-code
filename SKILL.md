---
name: frontend-clean-code
description: Enforce modular, bug-free frontend engineering in HTML, CSS, JavaScript, TypeScript, React, and Next.js—covering shared navbar/footer shells, SVG logos/icons, memory-safe event delegation, surgical edits, AbortController timeouts, debounced search, step-by-step pagination, Intl formatting, WebP zero-CLS performance, and offline handling. Use whenever writing, refactoring, or wiring frontend views, DOM logic, or API clients.
---
# frontend-clean-code

A strict frontend engineering skill that keeps HTML, CSS, JS, and TypeScript modular, fast, memory-safe, and free of vibe-coding spaghetti.

## When to Use

- Implementing or refactoring HTML/CSS/JS or React/Next.js (`.tsx`) pages, components, and API clients.
- Wiring search, filters, pagination, forms, modals, or shared navigation (`navbar` + `footer`).
- Auditing frontend code for memory leaks, race conditions, monolithic files, or performance bottlenecks.

## Core Rules ("Never X -> Instead Y")

1. **Modular Files, Codebase Respect & Surgical Edits:** Never write 1,000-line monolithic files, duplicate existing helpers, switch stacks mid-project, or rewrite entire files for a small change -> Instead split into `services/`, `components/`, `utils/`, and `pages/`, and apply surgical edits (`references/architecture-and-dom.md`).
2. **Shared Shell & SVG Logos:** Never duplicate navbar/footer HTML across 10 pages or use PNG/JPG for brand logos/icons (which blur/tear on zoom) -> Instead inject a shared `shell.js` / `<Layout />` (`assets/shell-starter.js`) and use `logo.svg`, `logo-icon.svg`, and an SVG favicon.
3. **Memory-Safe DOM, Strict Types & Money Math:** Never attach listeners inside render loops, use `var`, leave `console.log()`/`any`/`@ts-ignore`/dead code, forget `useEffect` cleanups, or do float money math -> Instead use event delegation (`e.target.closest("[data-action]")`), guard every `querySelector`, compute money in integer minor units, and type every prop and API response.
4. **Resilient Async, Race Safety, Debounced Search & Pagination:** Never dump entire tables at once, let stale responses overwrite newer ones, or leave `fetch()` without timeouts -> Instead use `fetchWithTimeout()` (`AbortController`, `assets/utils-starter.js`), roll back failed optimistic updates, use **250–300ms debounced search**, **step-by-step pagination (`LIMIT 20–25`)**, and `URLSearchParams` sync (`references/async-search-and-perf.md`).
5. **Performance, Offline & `Intl` Formatting:** Never attach heavy DOM work to raw `scroll`/`resize`, animate layout properties (`width`/`top`), ship unoptimized PNGs without `aspect-ratio`, or show `"No data found"` dead ends -> Instead use `IntersectionObserver`, `transform`/`opacity` animations, **WebP + `aspect-ratio`**, `Intl` date/currency/plural formatting, offline retry banners, and clear action verbs.
6. **Verify Before Shipping:** Run `node scripts/check-frontend.js <target-dir>` to catch `var`, `console.log()`, `any`, `@ts-ignore`, inline `onclick=`, and empty `catch` blocks.