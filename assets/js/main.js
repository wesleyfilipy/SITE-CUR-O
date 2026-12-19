(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var config = window.LEGIAO_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var brl = new Intl.NumberFormat("pt-BR");

  /* ---------- Checkout: URL configurável + repasse de UTMs ---------- */
  function buildCheckoutUrl() {
    var base = config.checkoutUrl;
    if (!base) return null;
    var url;
    try { url = new URL(base); } catch (e) { return base; }

    if (config.forwardTrackingParams) {
      var params = new URLSearchParams(window.location.search);
      var allowed = /^(utm_\w+|fbclid|gclid|ttclid|src|sck)$/i;
      params.forEach(function (value, key) {
        if (allowed.test(key) && !url.searchParams.has(key)) url.searchParams.set(key, value);
      });
    }
    return url.toString();
  }

  var checkoutUrl = buildCheckoutUrl();
  if (checkoutUrl) {
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      // Mantém parâmetros que o tracker da Cakto já tenha adicionado ao link
      var next;
      try {
        next = new URL(checkoutUrl);
        new URL(a.href).searchParams.forEach(function (value, key) {
          if (!next.searchParams.has(key)) next.searchParams.set(key, value);
        });
        next = next.toString();
      } catch (e) { next = checkoutUrl; }
      a.href = next;
      a.rel = "noopener";
    });
  }

  /* ---------- Dados do produtor ---------- */
  var producer = config.producer || {};
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var value = producer[el.getAttribute("data-config")];
    if (value) el.textContent = value;
  });
  if (producer.email) {
    document.querySelectorAll("[data-config-email]").forEach(function (a) {
      a.href = "mailto:" + producer.email;
    });
  }

  /* ---------- Parcelamento sem juros (opcional) ---------- */
  if (config.showInstallmentNoInterest) {
    var nj = document.getElementById("installments-nojuros");
    if (nj) nj.hidden = false;
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header ao rolar ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Contadores animados ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = brl.format(target); return; }
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = brl.format(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    requestAnimationFrame(step);
  }

  /* ---------- Código "sendo digitado" ---------- */
  function typeCode(ide) {
    ide.classList.add("typing");
    var lines = ide.querySelectorAll(".code-block .ln");
    lines.forEach(function (ln, i) {
      setTimeout(function () { ln.classList.add("on"); }, reduceMotion ? 0 : 120 + i * 90);
    });
  }

  /* ---------- Revelação ao rolar ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("in");
        el.querySelectorAll("[data-count]").forEach(countUp);
        if (el.classList.contains("ide")) typeCode(el);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el, i) {
      // Pequeno escalonamento entre itens irmãos
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(":scope > .reveal") : [];
      var idx = Array.prototype.indexOf.call(siblings, el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 70, 420) + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".ide").forEach(typeCode);
  }

  /* ---------- Simulador de assinaturas ---------- */
  var subs = document.getElementById("sim-subs");
  var price = document.getElementById("sim-price");
  var subsOut = document.getElementById("sim-subs-out");
  var priceOut = document.getElementById("sim-price-out");
  var total = document.getElementById("sim-total");

  function paintRange(input) {
    var p = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty("--p", p + "%");
  }
  function updateSim() {
    if (!subs || !price) return;
    var s = parseInt(subs.value, 10);
    var v = parseInt(price.value, 10);
    subsOut.textContent = brl.format(s);
    priceOut.textContent = "R$" + brl.format(v);
    total.textContent = "R$" + brl.format(s * v);
    paintRange(subs);
    paintRange(price);
  }
  if (subs && price) {
    subs.addEventListener("input", updateSim);
    price.addEventListener("input", updateSim);
    updateSim();
  }

  /* ---------- Galeria de aulas (capa central em destaque) ---------- */
  var gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    var items = Array.prototype.slice.call(gallery.querySelectorAll("li"));
    var dotsWrap = document.querySelector("[data-gallery-dots]");
    var dots = [];
    var current = -1;

    var centerOn = function (idx, smooth) {
      var li = items[Math.max(0, Math.min(items.length - 1, idx))];
      var left = li.offsetLeft - (gallery.clientWidth - li.offsetWidth) / 2;
      gallery.scrollTo({ left: left, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
    };
    var setActive = function () {
      var mid = gallery.scrollLeft + gallery.clientWidth / 2;
      var best = 0, bestDist = Infinity;
      items.forEach(function (li, i) {
        var d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      if (best === current) return;
      current = best;
      items.forEach(function (li, i) { li.classList.toggle("is-active", i === best); });
      dots.forEach(function (d, i) { d.setAttribute("aria-current", i === best ? "true" : "false"); });
    };

    if (dotsWrap) {
      items.forEach(function (li, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Aula " + (i + 1));
        b.addEventListener("click", function () { centerOn(i, true); });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }

    var ticking = false;
    gallery.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { setActive(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", function () { centerOn(current, false); });

    var prev = document.querySelector("[data-gallery-prev]");
    var next = document.querySelector("[data-gallery-next]");
    if (prev) prev.addEventListener("click", function () { centerOn(current - 1, true); });
    if (next) next.addEventListener("click", function () { centerOn(current + 1, true); });

    var start = Math.floor(items.length / 2);
    centerOn(start, false);
    setActive();
    window.addEventListener("load", function () { centerOn(start, false); setActive(); });
  }

  var lightbox = document.getElementById("lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    var lbImg = lightbox.querySelector("img");
    document.querySelectorAll(".lesson[data-full]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var thumb = btn.querySelector("img");
        lbImg.src = btn.getAttribute("data-full");
        lbImg.alt = thumb ? thumb.alt : "";
        lightbox.showModal();
      });
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.hasAttribute("data-lightbox-close")) lightbox.close();
    });
  }

  /* ---------- CTA fixo no celular ---------- */
  var sticky = document.getElementById("sticky-cta");
  var hero = document.querySelector(".hero");
  var offer = document.getElementById("oferta");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      document.body.classList.toggle("past-hero", !e[0].isIntersecting);
    }, { rootMargin: "-35% 0px 0px 0px" }).observe(hero);
  }
  if (sticky && hero && "IntersectionObserver" in window) {
    var heroVisible = true;
    var offerVisible = false;
    var update = function () { sticky.classList.toggle("show", !heroVisible && !offerVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
    if (offer) new IntersectionObserver(function (e) { offerVisible = e[0].isIntersecting; update(); }).observe(offer);
  }
})();
