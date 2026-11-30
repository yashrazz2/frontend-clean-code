# Async Resilience, Step-by-Step Search & Browser Performance

## 1. Resilient Fetch & Offline Handling (`assets/utils-starter.js`)
- Never call bare `fetch()` without `AbortController` timeouts, `if (!res.ok)` status checks, and `try / catch / finally`.
- Never swallow errors in empty `catch {}` blocks—surface a clear retry state (`"Couldn't load items — Retry"`) and handle `navigator.onLine === false` offline states.
- Always lock async form submit buttons (`disabled = true` + `data-loading="true"`) until `finally` runs.
- Wrap `localStorage` and `JSON.parse()` in `try / catch` so strict browser privacy modes or corrupted storage never crash the page.

## 2. Debounced Search & Step-by-Step Pagination
- **Debouncing:** Wait `250–300ms` after typing stops (and require `>= 2` characters for text search) before querying the API.
- **Pagination (`LIMIT 20–25`):** Never fetch or render an entire database table in one shot. Fetch in steps (`offset` or `cursor` pagination) with Page controls or a "Load More" button.
- **URL-Synced State:** Store active query, filter, and page in `URLSearchParams` (`?q=...&category=...&page=2`) so browser Back/Refresh preserves the user's exact view.

## 3. Media, Scroll, Fonts & `Intl` Formatting
- **Photos (WebP + Zero CLS):** Compress photos to WebP, declare explicit `width`/`height` or `aspect-ratio`, use `loading="eager"` on hero images and `loading="lazy"` below the fold.
- **Scroll Performance:** Use `IntersectionObserver` or `requestAnimationFrame` instead of running DOM writes inside raw `scroll` or `resize` listeners.
- **Fonts:** Load only required font weights with `display=swap` and clean system fallbacks.
- **Dates & Currency:** Always format with `Intl.DateTimeFormat` and `Intl.NumberFormat` instead of fragile string slicing or timezone guesswork.