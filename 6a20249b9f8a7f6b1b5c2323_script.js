(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Header elevate on scroll
  const header = document.querySelector("[data-elevate]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (e) => {
      if (e.target instanceof HTMLAnchorElement) setOpen(false);
    });
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
  }

  // Tabs
  const tabsRoot = document.querySelector("[data-tabs]");
  if (tabsRoot) {
    const tabs = Array.from(tabsRoot.querySelectorAll("[data-tab]"));
    const panels = Array.from(tabsRoot.querySelectorAll(".panel"));

    const activate = (tabId) => {
      tabs.forEach((t) => {
        const active = t.getAttribute("data-tab") === tabId;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach((p) => p.classList.toggle("is-active", p.id === tabId));
    };

    tabs.forEach((t) => t.addEventListener("click", () => activate(t.getAttribute("data-tab"))));
  }

  // Toast demo on "submit"
  const toastBtn = document.querySelector("[data-toast]");
  const toast = document.querySelector(".toast");
  if (toastBtn && toast) {
    let t;
    toastBtn.addEventListener("click", () => {
      toast.hidden = false;
      window.clearTimeout(t);
      t = window.setTimeout(() => (toast.hidden = true), 2600);
    });
  }
})();

