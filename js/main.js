/* =========================================================
   Hikmatilla Habibullayev — Portfolio
   Main application logic: i18n rendering, interactions
   ========================================================= */

(function () {
  "use strict";

  const SUPPORTED_LANGS = ["uz", "ru", "en"];
  const STORAGE_KEY = "portfolio_lang";

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    const browserLang = (navigator.language || "uz").slice(0, 2);
    return SUPPORTED_LANGS.includes(browserLang) ? browserLang : "uz";
  }

  let currentLang = getInitialLang();

  /* ---------- Helpers ---------- */
  function t(path) {
    const parts = path.split(".");
    let node = SITE_DATA[currentLang];
    for (const p of parts) {
      if (node == null) return "";
      node = node[p];
    }
    return node == null ? "" : node;
  }

  function el(tag, className, html) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  /* ---------- Render: static data-i18n text nodes ---------- */
  function renderStaticText() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const value = t(key);
      if (value) node.textContent = value;
    });
  }

  /* ---------- Render: competencies tags ---------- */
  function renderCompetencies() {
    const wrap = document.getElementById("competencies");
    wrap.innerHTML = "";
    (SITE_DATA[currentLang].competencies || []).forEach((c) => {
      wrap.appendChild(el("span", "tag", c));
    });
  }

  /* ---------- Render: languages list ---------- */
  function renderLanguages() {
    const wrap = document.getElementById("langList");
    wrap.innerHTML = "";
    (SITE_DATA[currentLang].languages || []).forEach((l) => {
      const li = el("li", "", `<span>${l.name}</span><b>${l.level}</b>`);
      wrap.appendChild(li);
    });
  }

  /* ---------- Render: skills grid ---------- */
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    grid.innerHTML = "";
    (SITE_DATA[currentLang].skillGroups || []).forEach((group) => {
      const card = el("div", "skill-card reveal");
      const head = el("div", "skill-card-head",
        `<div class="skill-icon">${group.icon}</div><h3>${group.title}</h3>`);
      const tags = el("div", "skill-tags");
      group.items.forEach((item) => tags.appendChild(el("span", "", item)));
      card.appendChild(head);
      card.appendChild(tags);
      grid.appendChild(card);
    });
    observeReveal();
  }

  /* ---------- Render: experience / projects timeline ---------- */
  function renderTimeline() {
    const wrap = document.getElementById("timeline");
    wrap.innerHTML = "";
    const respLabel = t("experience.respLabel");
    const resultLabel = t("experience.resultLabel");

    (SITE_DATA[currentLang].projects || []).forEach((proj) => {
      const item = el("div", "timeline-item reveal");
      const stackHtml = proj.stack.map((s) => `<span>${s}</span>`).join("");
      const respHtml = proj.responsibilities.map((r) => `<li>${r}</li>`).join("");
      const resultHtml = proj.results.map((r) => `<li>${r}</li>`).join("");

      item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-head">
            <h3>${proj.title}</h3>
          </div>
          <div class="timeline-stack">${stackHtml}</div>
          <div class="timeline-cols">
            <div class="responsibilities">
              <h4>${respLabel}</h4>
              <ul>${respHtml}</ul>
            </div>
            <div class="results">
              <h4>${resultLabel}</h4>
              <ul>${resultHtml}</ul>
            </div>
          </div>
        </div>
      `;
      wrap.appendChild(item);
    });
    observeReveal();
  }

  /* ---------- Render: education ---------- */
  function renderEducation() {
    const grid = document.getElementById("educationGrid");
    grid.innerHTML = "";
    (SITE_DATA[currentLang].education_list || []).forEach((edu) => {
      const card = el("div", "edu-card reveal");
      card.innerHTML = `
        <div class="edu-icon">${edu.icon}</div>
        <div>
          <h3>${edu.school}</h3>
          <p>${edu.program}</p>
          <span>${edu.years}</span>
        </div>
      `;
      grid.appendChild(card);
    });
    observeReveal();
  }

  /* ---------- Language switch UI ---------- */
  function updateLangButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    renderAll();
  }

  function renderAll() {
    renderStaticText();
    renderCompetencies();
    renderLanguages();
    renderSkills();
    renderTimeline();
    renderEducation();
    updateLangButtons();
    restartTyped();
  }

  /* ---------- Typed role effect ---------- */
  let typedTimer = null;
  function restartTyped() {
    const node = document.getElementById("typedRole");
    if (!node) return;
    const fullText = t("hero.role");
    clearTimeout(typedTimer);
    node.textContent = "";
    let i = 0;
    function type() {
      if (i <= fullText.length) {
        node.textContent = fullText.slice(0, i);
        i++;
        typedTimer = setTimeout(type, 55);
      }
    }
    type();
  }

  /* ---------- Reveal on scroll ---------- */
  let revealObserver = null;
  function observeReveal() {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    document.querySelectorAll(".reveal:not(.visible)").forEach((n) => revealObserver.observe(n));
  }

  /* ---------- Navbar scroll state + progress bar ---------- */
  function onScroll() {
    const navbar = document.getElementById("navbar");
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle("scrolled", scrolled);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    document.getElementById("scrollProgress").style.width = progress + "%";

    const toTop = document.getElementById("toTop");
    toTop.classList.toggle("visible", window.scrollY > 500);
  }

  /* ---------- Mobile menu ---------- */
  function setupMobileMenu() {
    const burger = document.getElementById("burger");
    const navLinks = document.getElementById("navLinks");
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  /* ---------- Contact form -> mailto ---------- */
  function setupContactForm() {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:hikmatillahabibullayev1999@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ---------- Init ---------- */
  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    document.getElementById("toTop").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    setupMobileMenu();
    setupContactForm();
    renderAll();
    onScroll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
