# Frontend Architecture, Shared Shell & DOM Craft

## 1. Modular Directory Layout & Surgical Edits
- Never mix markup, styling, and API calls in one giant file. Keep CSS in `css/`, API clients in `js/services/`, reusable UI in `js/components/`, helpers in `js/utils/`, and page scripts in `js/pages/`.
- Use root-relative paths (`/css/...`, `/js/...`, `/assets/...`) so nested routes never break relative links.
- Never regenerate a working 300-line file for a 3-line tweak—make surgical edits so existing listeners and edge-case fixes stay intact.

## 2. Shared Navbar, Footer & SVG Branding
- Never duplicate navbar or footer HTML across multiple `.html` files. Use one `js/components/shell.js` (`assets/shell-starter.js`) or a React `<Layout />` wrapper that highlights the active link automatically and wires the mobile drawer.
- Always use **SVG** for `logo.svg`, `logo-icon.svg`, UI icons, and `<link rel="icon" type="image/svg+xml" href="/assets/logo-icon.svg">` so logos never tear or blur when zoomed.

## 3. Memory-Safe DOM & React Hygiene
- **Event Delegation:** Attach one listener to a stable parent (`list.addEventListener("click", (e) => { const btn = e.target.closest("[data-action]"); ... })`) instead of adding listeners to every rendered item.
- **DOM Null Guards:** Always check `const el = document.querySelector("#target"); if (!el) return;` before mutating elements.
- **React / Next.js:** Never use array index `key={i}` on mutable/sortable lists, always return cleanup functions in `useEffect` (clearing timers, listeners, and `AbortController`), and avoid `any` or `@ts-ignore` in `.tsx`.