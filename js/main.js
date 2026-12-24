/* ═══════════════════════════════════════════════════════════
   ORIGEN — main.js · interactions
   Búho Labs · zero dependencies · works everywhere
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ─────────── PRELOADER ─────────── */
  const preloader = $("#preloader");
  const preCount  = $("#preCount");
  const heroLetters = $$(".hero-title .lt");

  function runPreloader() {
    if (reduceMotion) {
      preloader.classList.add("done");
      heroLetters.forEach(l => (l.style.animationDelay = "0s"));
      return;
    }
    let n = 0;
    const total = 100;
    const tick = Math.max(14, 1400 / total);
    const timer = setInterval(() => {
      n += Math.ceil(Math.random() * 6);
      if (n >= total) {
        n = total;
        clearInterval(timer);
        setTimeout(() => preloader.classList.add("done"), 320);
      }
      preCount.textContent = n;
    }, tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runPreloader);
  } else {
    runPreloader();
  }

  /* ─────────── CUSTOM CURSOR ─────────── */
  const dot  = $("#cursorDot");
  const ring = $("#cursorRing");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (fine && !reduceMotion) {
    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top  = my + "px";
    });
    (function follow() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + "px";
      ring.style.top  = ry + "px";
      requestAnimationFrame(follow);
    })();
    const hoverables = $$("a, button, .tab, .dish, .g-card, input, select");
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hovered"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hovered"));
    });
  } else {
    dot && (dot.style.display = "none");
    ring && (ring.style.display = "none");
  }

  /* ─────────── MAGNETIC BUTTONS ─────────── */
  if (fine && !reduceMotion) {
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ─────────── NAV: blur + hide on scroll down ─────────── */
  const nav = $("#nav");
  let lastY = scrollY;
  window.addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 40);
    if (y > lastY && y > 320) nav.classList.add("hidden-up");
    else nav.classList.remove("hidden-up");
    lastY = y;
  }, { passive: true });

  /* ─────────── REVEAL ON SCROLL ─────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = reduceMotion ? 0 : Math.min(i * 70, 350);
        setTimeout(() => el.classList.add("in"), delay);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ─────────── STAT COUNTERS ─────────── */
  const counters = $$("[data-count]");
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      cio.unobserve(el);
      if (reduceMotion) { el.textContent = target.toLocaleString("es-UY"); return; }
      const t0 = performance.now();
      const dur = 1600;
      (function step(t) {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("es-UY");
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => cio.observe(el));

  /* ─────────── MENU TABS ─────────── */
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const id = "panel-" + tab.dataset.tab;
      $$(".panel").forEach((p) => p.classList.remove("active"));
      $("#" + id).classList.add("active");
      $$(".panel.active .dish").forEach((d, i) => {
        d.classList.remove("in");
        setTimeout(() => d.classList.add("in"), 40 + i * 80);
      });
    });
  });

  /* ─────────── GALLERY TILT ─────────── */
  if (fine && !reduceMotion) {
    $$(".g-card").forEach((card) => {
      const art = $(".g-art", card);
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        art.style.transform = `scale(1.06) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
        art.style.perspective = "600px";
      });
      card.addEventListener("mouseleave", () => { art.style.transform = ""; });
    });
  }

  /* ─────────── HERO PARALLAX (subtle) ─────────── */
  if (fine && !reduceMotion) {
    const owlStage = $(".owl-stage");
    const heroTitle = $(".hero-title");
    window.addEventListener("scroll", () => {
      const y = scrollY;
      if (y < innerHeight) {
        owlStage.style.transform = `translateY(${y * 0.14}px)`;
        heroTitle.style.transform = `translateY(${y * -0.06}px)`;
      }
    }, { passive: true });
  }

  /* ─────────── RESERVATION FORM ─────────── */
  const form = $("#reserveForm");
  const note = $("#formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const btn = $("button[type=submit]", form);
    const original = btn.textContent;
    btn.textContent = "Enviando…";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Reserva confirmada ✓";
      note.classList.add("ok");
      const fecha = data.fecha ? new Date(data.fecha + "T12:00:00").toLocaleDateString("es-UY", { weekday: "long", day: "numeric", month: "long" }) : "";
      note.textContent = `Listo, ${data.nombre || "amigo"} — ${fecha || "tu día"} a las ${data.hora} h, ${data.personas} ${data.personas === "1" ? "persona" : "personas"}. Búho ya está calibrando la máquina.`;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        form.reset();
      }, 2600);
    }, 900);
  });

  /* ─────────── smooth anchor offset (nav height) ─────────── */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + scrollY - 70;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });
})();
