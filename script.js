/* Diego Balke Kuhn — portfolio interactions */
(function () {
  "use strict";

  var root = document.documentElement;
  var TITLES = {
    pt: "Diego Balke Kuhn — Desenvolvedor Front-end",
    en: "Diego Balke Kuhn — Front-end Developer"
  };
  var LANG_ATTR = { pt: "pt-BR", en: "en" };

  function setLang(lang) {
    var next = lang === "en" ? "en" : "pt";

    root.setAttribute("data-lang", next);
    root.setAttribute("lang", LANG_ATTR[next]);
    document.title = TITLES[next];

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var isActive = btn.getAttribute("data-set-lang") === next;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem("dbk-lang", next);
    } catch (err) {
      /* storage can be blocked — language still applies for this page view */
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });

  var stored = null;
  try {
    stored = localStorage.getItem("dbk-lang");
  } catch (err) {
    stored = null;
  }

  if (stored === "en" || stored === "pt") {
    setLang(stored);
  } else if (!/^pt/i.test(navigator.language || "")) {
    setLang("en");
  }

  /* scroll reveal */
  var items = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(
          el.parentElement ? el.parentElement.children : []
        );
        var index = siblings.indexOf(el);
        el.style.transitionDelay = Math.min(index, 5) * 70 + "ms";
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
