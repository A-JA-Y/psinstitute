/* PS Institute — shared interactions (vanilla, lightweight) */
(function () {
  "use strict";

  /* ---- Mobile menu ---- */
  var toggle = document.querySelector(".nav__toggle");
  var backdrop = document.querySelector(".menu-backdrop");
  var menuLinks = document.querySelector(".nav__links");
  function closeMenu() { document.body.classList.remove("menu-open"); }
  function isMenuOpen() { return document.body.classList.contains("menu-open"); }
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("menu-open");
      if (isMenuOpen()) menuLinks && menuLinks.focus();
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  document.querySelectorAll(".nav__links a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (a.getAttribute("href") === "tel:" || a.href.startsWith("tel:") || a.href.startsWith("https:")) {
        closeMenu();
      } else {
        closeMenu();
      }
    });
  });
  /* Close menu on Escape key */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isMenuOpen()) closeMenu();
  });
  /* Prevent body scroll when menu is open */
  function updateBodyScroll() {
    if (isMenuOpen()) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }
  updateBodyScroll();
  var obs = new MutationObserver(updateBodyScroll);
  obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });

  /* ---- Header scroll state ---- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Scroll reveal + markers ---- */
  var revealEls = document.querySelectorAll(".reveal, .marker");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Count-up stats ---- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = (target % 1 !== 0) ? 1 : 0;
    var dur = 1500, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (eased * target).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---- Contact form (demo handler) ---- */
  var form = document.querySelector("#enquiryForm");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ok = form.querySelector(".form-success");
      if (ok) ok.classList.add("show");
      form.reset();
      setTimeout(function () { if (ok) ok.classList.remove("show"); }, 6000);
    });
  }

  /* ---- Footer year ---- */
  var yr = document.querySelector("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
