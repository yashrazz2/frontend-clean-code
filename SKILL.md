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

1. **Modular Files & Surgical Edits:** Never write 1,000-line monolithic files or rewrite entire files for a small change -> Instead split into `services/`, `components/`, `utils/`, and `pages/`, and apply surgical edits (`references/architecture-and-dom.md`).
2. **Shared Shell & SVG Logos:** Never duplicate navbar/footer HTML across 10 pages or use PNG/JPG for brand logos/icons (which blur/tear on zoom) -> Instead inject a shared `shell.js` / `<Layout />` (`assets/shell-starter.js`) and use `logo.svg`, `logo-icon.svg`, and an SVG favicon.
3. **Memory-Safe DOM & Strict Types:** Never attach listeners inside render loops, use `var`, leave `console.log()`/`any`/`@ts-ignore`/dead code, or forget `useEffect` cleanups -> Instead use event delegation (`e.target.closest("[data-action]")`), guard every `querySelector`, and type every prop and API response.
4. **Resilient Async, Debounced Search & Pagination:** Never dump entire tables at once, spam APIs on every keystroke, or leave `fetch()` without timeouts -> Instead use `fetchWithTimeout()` (`AbortController`, `assets/utils-starter.js`), **250–300ms debounced search**, **step-by-step pagination (`LIMIT 20–25`)**, and `URLSearchParams` sync (`references/async-search-and-perf.md`).
5. **Performance, Offline & Action Microcopy:** Never attach heavy DOM work to raw `scroll`/`resize`, ship unoptimized PNG photos without `aspect-ratio`, or show `"No data found"` / `"Something went wrong"` dead ends -> Instead use `IntersectionObserver`, **WebP + `aspect-ratio`**, `Intl` date/currency formatting, offline retry banners, and clear action verbs.
6. **Verify Before Shipping:** Run `node scripts/check-frontend.mjs <target-dir>` to catch `var`, `console.log()`, `any`, `@ts-ignore`, inline `onclick=`/`style=`, and unguarded `fetch()` calls.