// Page behaviour: phone menu, road cross-section, bottom action dock.

// Phone menu (full screen panel)
const burger = document.querySelector<HTMLButtonElement>(".hdr__burger");
const menu = document.getElementById("mmenu");
if (burger && menu) {
  const setMenu = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.documentElement.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
}

// Road cross-section: one open layer on wide screens, accordion on phones
const xs = document.querySelector<HTMLElement>("[data-xs]");
if (xs) {
  const wide = window.matchMedia("(min-width: 1024px)");
  const buttons = Array.from(xs.querySelectorAll<HTMLButtonElement>(".xs__btn"));
  const panelOf = (b: HTMLButtonElement) => document.getElementById(b.getAttribute("aria-controls") || "");
  const show = (target: HTMLButtonElement | null) => {
    for (const b of buttons) {
      const on = b === target;
      b.setAttribute("aria-expanded", String(on));
      panelOf(b)?.classList.toggle("is-open", on);
    }
  };
  for (const b of buttons) {
    b.addEventListener("click", () => {
      const isOpen = b.getAttribute("aria-expanded") === "true";
      if (isOpen && !wide.matches) show(null);
      else show(b);
    });
  }
  wide.addEventListener("change", (m) => {
    if (m.matches && !buttons.some((b) => b.getAttribute("aria-expanded") === "true")) show(buttons[0]);
  });
}

// Bottom dock on phones: appears after the first screen
const dock = document.querySelector<HTMLElement>("[data-dock]");
const hero = document.getElementById("hero");
if (dock && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([e]) => {
    dock.classList.toggle("is-on", !e.isIntersecting);
  }, { threshold: 0 });
  io.observe(hero);
}
