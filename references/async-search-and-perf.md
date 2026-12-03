# Async Resilience, Step-by-Step Search & Browser Performance

## 1. Resilient Fetch, Race Conditions & Offline Handling (`assets/utils-starter.js`)
- Never call bare `fetch()` without `AbortController` timeouts, `if (!res.ok)` status checks, and `try / catch / finally`.
- **Prevent Race Conditions:** Cancel previous in-flight requests with `AbortController` so slow older responses never overwrite newer ones.
- **Optimistic Rollback:** If an optimistic UI update fails on the server, roll back to the previous state and show a clear error—never show a success toast on failure.
- Never swallow errors in empty `catch {}` blocks—surface a clear retry state (`"Couldn't load items — Retry"`) and handle `navigator.onLine === false` offline states.
- Always lock async form submit buttons (`disabled = true` + `data-loading="true"`) until `finally` runs.
- Wrap `localStorage` and `JSON.parse()` in `try / catch` so strict browser privacy modes or corrupted storage never crash the page.

## 2. Debounced Search & Step-by-Step Pagination
- **Debouncing:** Wait `250–300ms` after typing stops (and require `>= 2` characters for text search) before querying the API.
- **Pagination (`LIMIT 20–25`):** Never fetch or render an entire database table in one shot. Fetch in steps (`offset` or `cursor` pagination) with Page controls or a "Load More" button.
- **URL-Synced State:** Store active query, filter, and page in `URLSearchParams` (`?q=...&category=...&page=2`) so browser Back/Refresh preserves the user's exact view.

## 3. Media, Scroll, Bundles & `Intl` Formatting
- **Photos (WebP + Zero CLS):** Compress photos to WebP, declare explicit `width`/`height` or `aspect-ratio`, use `loading="eager"` on hero images and `loading="lazy"` below the fold.
- **Scroll & Animations:** Use `IntersectionObserver` or `requestAnimationFrame` instead of DOM writes inside raw `scroll`/`resize` listeners, and animate only `transform` and `opacity` (never `width`, `top`, or `margin`).
- **Lean Bundles & Fonts:** Never import an entire library (like `lodash` or `moment`) for one helper, and load only required font weights with `display=swap`.
- **Dates, Currency & Plurals:** Always format with `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.PluralRules`, and test layouts with long strings and non-Latin/emoji input.