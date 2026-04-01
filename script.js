const qs = (sel) => document.querySelector(sel);

function setupPageLoader() {
  const loader = qs("#pageLoader");
  if (!loader) return;

  document.body.classList.add("is-loading");

  const hideLoader = () => {
    loader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => {
      loader.setAttribute("aria-hidden", "true");
    }, 420);
  };

  window.setTimeout(hideLoader, 850);
  window.addEventListener("load", hideLoader, { once: true });
}

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function setTheme(theme) {
  if (theme === "hc") {
    document.documentElement.setAttribute("data-theme", "hc");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // no-op
  }
}

function getStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function setBaseFontPercent(percent) {
  const p = clamp(percent, 90, 200);
  document.documentElement.style.setProperty("--base", `${p}%`);
  try {
    localStorage.setItem("baseFont", String(p));
  } catch {
    // no-op
  }
}

function getStoredBaseFont() {
  try {
    const raw = localStorage.getItem("baseFont");
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

function setupNavMenu() {
  const toggle = qs("#navToggle");
  const list = qs("#menu-nav");
  if (!toggle || !list) return;

  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    list.removeAttribute("data-open");
  };

  const open = () => {
    toggle.setAttribute("aria-expanded", "true");
    list.setAttribute("data-open", "true");
  };

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  toggle.addEventListener("click", () => {
    if (isOpen()) close();
    else open();
  });

  document.addEventListener("click", (e) => {
    if (!isOpen()) return;
    if (e.target instanceof Node && (toggle.contains(e.target) || list.contains(e.target))) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!isOpen()) return;
    close();
    toggle.focus();
  });

  list.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest("a") : null;
    if (a) close();
  });
}

function setupActiveSection() {
  const links = Array.from(document.querySelectorAll('#menu-nav a[href^="#"]'));
  if (!links.length) return;

  const map = new Map();
  for (const link of links) {
    const id = link.getAttribute("href")?.slice(1);
    if (!id) continue;
    const section = document.getElementById(id);
    if (section) map.set(section, link);
  }
  if (!map.size) return;

  const setActive = (id) => {
    for (const link of links) {
      const active = link.getAttribute("href") === `#${id}`;
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = visible.target.id;
      if (id) setActive(id);
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.4, 0.6] }
  );

  for (const section of map.keys()) observer.observe(section);
}

function setupReadingControls() {
  const range = qs("#textSize");
  const reset = qs("#resetTextSize");
  const themeBtn = qs("#toggleTheme");

  if (range instanceof HTMLInputElement) {
    const stored = getStoredBaseFont();
    const initial = stored ?? 100;
    range.value = String(initial);
    setBaseFontPercent(initial);

    range.addEventListener("input", () => {
      setBaseFontPercent(Number(range.value));
    });
  }

  reset?.addEventListener("click", () => {
    if (range instanceof HTMLInputElement) range.value = "100";
    setBaseFontPercent(100);
  });

  const storedTheme = getStoredTheme();
  if (storedTheme === "hc") setTheme("hc");

  themeBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "hc" ? "hc" : "default";
    setTheme(current === "hc" ? "default" : "hc");
  });
}

setupNavMenu();
setupReadingControls();
setupActiveSection();
setupPageLoader();

