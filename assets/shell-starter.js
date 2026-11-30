// Shared Navbar + Footer injector (keeps multi-page sites 100% in sync)
export function mountShell({
  brandName = "Brand",
  logoSrc = "/assets/logo-icon.svg",
  navLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} = {}) {
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  if (header) {
    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Primary navigation");

    const brand = document.createElement("a");
    brand.href = "/";
    brand.className = "nav-brand";

    const img = document.createElement("img");
    img.src = logoSrc;
    img.alt = brandName + " logo";
    img.width = 28;
    img.height = 28;

    const span = document.createElement("span");
    span.textContent = brandName;
    brand.append(img, span);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Toggle navigation menu");
    toggle.textContent = "Menu";

    const list = document.createElement("ul");
    list.className = "nav-links";

    for (const item of navLinks) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.href === currentPath) {
        a.setAttribute("aria-current", "page");
        a.classList.add("is-active");
      }
      li.appendChild(a);
      list.appendChild(li);
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      list.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-locked", !open);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && list.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        list.classList.remove("is-open");
        document.body.classList.remove("nav-locked");
        toggle.focus();
      }
    });

    nav.append(brand, toggle, list);
    header.replaceChildren(nav);
  }

  if (footer) {
    const p = document.createElement("p");
    p.textContent = brandName + " © " + new Date().getFullYear();
    footer.replaceChildren(p);
  }
}
