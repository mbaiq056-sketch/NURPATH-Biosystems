
(() => {
  const body = document.body;
  const langButtons = [...document.querySelectorAll("[data-lang]")];
  const translatable = [...document.querySelectorAll("[data-en][data-id]")];
  const htmlTranslatable = [...document.querySelectorAll("[data-en-html][data-id-html]")];
  function setLanguage(lang) {
    const chosen = lang === "id" ? "id" : "en";
    document.documentElement.lang = chosen;
    translatable.forEach(el => {
      const value = el.getAttribute(`data-${chosen}`);
      if (value !== null) el.innerHTML = value;
    });
    htmlTranslatable.forEach(el => { el.innerHTML = el.getAttribute(`data-${chosen}-html`); });
    langButtons.forEach(btn => {
      const active = btn.dataset.lang === chosen;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    try { localStorage.setItem("nurpath-language", chosen); } catch(e) {}
  }
  let initial = "en";
  try { initial = localStorage.getItem("nurpath-language") || "en"; } catch(e) {}
  setLanguage(initial);
  langButtons.forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

  const toggle = document.getElementById("mobile-menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }
  document.querySelectorAll(".dropdown-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".nav-dropdown");
      const open = parent.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  const page = body.dataset.page;
  document.querySelectorAll("[data-page-link]").forEach(link => {
    if (link.dataset.pageLink === page) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
})();
