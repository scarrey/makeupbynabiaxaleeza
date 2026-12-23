/* ============================================================
   MAKEUP BY NABIA x ALEEZA — site behaviour
   Depends on js/config.js (the SITE object).
   ============================================================ */
(function () {
  "use strict";

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));

  const waLink = (text) =>
    "https://wa.me/" + SITE.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

  /* ---- shared links ------------------------------------- */
  function wireLinks() {
    $$("[data-wa]").forEach((el) => {
      el.href = waLink(el.dataset.wa || "Hi! I'd like to enquire about a booking.");
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-ig]").forEach((el) => {
      el.href = "https://instagram.com/" + SITE.instagram;
      el.target = "_blank";
      el.rel = "noopener";
    });
    $$("[data-city]").forEach((el) => { el.textContent = SITE.city; });
    $$("[data-ig-handle]").forEach((el) => { el.textContent = "@" + SITE.instagram; });
    $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

    const mail = $$("[data-email]");
    if (SITE.email) {
      mail.forEach((el) => { el.href = "mailto:" + SITE.email; el.textContent = SITE.email; });
    } else {
      mail.forEach((el) => el.remove());
    }
  }

  /* ---- nav ----------------------------------------------- */
  function initNav() {
    const nav = $(".nav");
    if (!nav) return;
    const toggle = $(".nav__toggle", nav);

    const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        document.body.classList.toggle("is-locked", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $$(".nav__link, .nav__cta", nav).forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          document.body.classList.remove("is-locked");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }
  }

  /* ---- floating whatsapp --------------------------------- */
  function initFloat() {
    const f = $(".wa-float");
    if (!f) return;
    const onScroll = () => f.classList.toggle("is-vis", window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- pricing ------------------------------------------- */
  function renderPricing() {
    const host = $("[data-pricing]");
    if (!host) return;

    const rows = SITE.bridal.items.map((it) => `
      <li class="price-row">
        <span class="price-row__name">${esc(it.name)}</span>
        <span class="price-row__dots" aria-hidden="true"></span>
        <span class="price-row__amt">${esc(it.price)}</span>
      </li>`).join("");

    const addons = SITE.additional.map((a) => `
      <div class="addon">
        <span class="addon__n">${esc(a.name)}</span>
        <span class="addon__p">${esc(a.price)}</span>
      </div>`).join("");

    host.innerHTML = `
      <div class="price-card reveal">
        <div class="price-card__head">
          <h3 class="price-card__title">${esc(SITE.party.name)}</h3>
          <span class="price-card__amount">${esc(SITE.party.price)}</span>
        </div>
        <div class="included">
          <span class="included__label">Included</span>
          <p class="included__text">${esc(SITE.party.included)}</p>
        </div>
      </div>

      <div class="price-card reveal" data-d="1">
        <div class="price-card__head">
          <h3 class="price-card__title">Bridals</h3>
        </div>
        <ul class="price-rows">${rows}</ul>
        <div class="included">
          <span class="included__label">Included</span>
          <p class="included__text">${esc(SITE.bridal.included)}</p>
        </div>
      </div>

      <div class="reveal" data-d="2">
        <div class="addons">${addons}</div>
        <p class="price-note">All prices in ${esc(SITE.currency)}. Bookings confirm on 50% advance.</p>
      </div>`;
  }

  /* ---- policies ------------------------------------------ */
  function renderPolicies() {
    const host = $("[data-policies]");
    if (!host) return;

    host.innerHTML = SITE.policies.map((p, i) => {
      const n = String(i + 1).padStart(2, "0");
      const head = p.title || p.text;
      return `
        <div class="pol${p.open ? " is-open" : ""}">
          <button class="pol__btn" type="button" aria-expanded="${p.open ? "true" : "false"}">
            <span class="pol__n">${n}</span>
            <span class="pol__t">${esc(head)}</span>
            <span class="pol__i" aria-hidden="true"></span>
          </button>
          <div class="pol__body"><div><p>${esc(p.text)}</p></div></div>
        </div>`;
    }).join("");

    $$(".pol__btn", host).forEach((btn) => {
      btn.addEventListener("click", () => {
        const pol = btn.closest(".pol");
        const open = pol.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  /* ---- portfolio + lightbox ------------------------------ */
  function renderPortfolio() {
    const host = $("[data-portfolio]");
    if (!host) return;

    const limit = parseInt(host.dataset.portfolio, 10);
    const items = limit > 0 ? SITE.portfolio.slice(0, limit) : SITE.portfolio;

    host.innerHTML = items.map((p, i) => `
      <figure class="tile" data-tag="${esc(p.tag)}" data-i="${i}" tabindex="0" role="button"
              aria-label="View ${esc(p.alt)}">
        <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" decoding="async">
        <figcaption class="tile__tag">${esc(p.tag)}</figcaption>
      </figure>`).join("");

    /* filters */
    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.dataset.filter;
        $$("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
        $$(".tile", host).forEach((t) => {
          t.classList.toggle("is-hidden", tag !== "all" && t.dataset.tag !== tag);
        });
      });
    });

    /* lightbox */
    const lb = $(".lb");
    if (!lb) return;
    const img = $(".lb__img", lb);
    let cur = 0;

    const visible = () => $$(".tile:not(.is-hidden)", host);

    const show = (i) => {
      const tiles = visible();
      if (!tiles.length) return;
      cur = (i + tiles.length) % tiles.length;
      const src = $("img", tiles[cur]);
      img.src = src.src;
      img.alt = src.alt;
    };

    const open = (tile) => {
      show(visible().indexOf(tile));
      lb.classList.add("is-open");
      document.body.classList.add("is-locked");
      $(".lb__close", lb).focus();
    };
    const close = () => {
      lb.classList.remove("is-open");
      document.body.classList.remove("is-locked");
    };

    host.addEventListener("click", (e) => {
      const tile = e.target.closest(".tile");
      if (tile) open(tile);
    });
    host.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const tile = e.target.closest(".tile");
      if (tile) { e.preventDefault(); open(tile); }
    });

    $(".lb__close", lb).addEventListener("click", close);
    $(".lb__btn--prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lb__btn--next", lb).addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---- booking form -------------------------------------- */
  function initForm() {
    const form = $("[data-booking]");
    if (!form) return;

    /* package options from config */
    const sel = $("#f-package", form);
    if (sel) {
      sel.innerHTML = '<option value="" disabled selected>Select a package</option>' +
        SITE.packages.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join("");
    }

    /* no past dates */
    const date = $("#f-date", form);
    if (date) date.min = new Date().toISOString().split("T")[0];

    const errBox = $(".form-error", form);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errBox.textContent = "";

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (!$("#f-consent", form).checked) {
        errBox.textContent = "Please confirm you have read and agree to the policies.";
        return;
      }

      const v = (id) => {
        const el = $("#f-" + id, form);
        return el && el.value ? el.value.trim() : "";
      };

      let dayName = "";
      if (v("date")) {
        const d = new Date(v("date") + "T12:00:00");
        if (!isNaN(d)) {
          dayName = d.toLocaleDateString("en-GB", { weekday: "long" });
        }
      }

      const lines = [
        "*NEW BOOKING ENQUIRY*",
        "",
        "Name: " + v("name"),
        "Date: " + v("date"),
        "Day: " + dayName,
        "Package: " + v("package"),
        "Event: " + v("event"),
        "Number of people: " + v("people"),
        "WhatsApp contact: " + v("phone"),
        "Ready time: " + v("ready"),
        "Location: " + (v("location") || "—")
      ];
      if (v("notes")) lines.push("", "Notes: " + v("notes"));
      lines.push("", "I have read and agree to all policies.");

      window.open(waLink(lines.join("\n")), "_blank", "noopener");
      $(".form-note", form).textContent = "WhatsApp should have opened — press send to finish.";
    });
  }

  /* ---- reveal on scroll ---------------------------------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    els.forEach((el) => io.observe(el));
  }

  /* ---- hero / about imagery ------------------------------ */
  function setImages() {
    const hero = $("[data-hero-img]");
    if (hero) hero.src = SITE.hero;
    const about = $("[data-about-img]");
    if (about) about.src = SITE.about;
  }

  /* ---- boot ---------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    wireLinks();
    setImages();
    initNav();
    initFloat();
    renderPricing();
    renderPolicies();
    renderPortfolio();
    initForm();
    initReveal();
  });
})();
