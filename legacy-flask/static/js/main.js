(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var backdrop = document.querySelector("[data-nav-backdrop]");
  var body = document.body;
  var closeTimer = null;

  function isNavOpen() {
    return toggle !== null && toggle.getAttribute("aria-expanded") === "true";
  }

  function openNav() {
    if (!toggle || !nav || !backdrop) return;
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    toggle.setAttribute("aria-expanded", "true");
    nav.classList.add("is-open");
    backdrop.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-visible");
    });
    body.classList.add("nav-open");
    var firstLink = nav.querySelector("a, button");
    if (firstLink) firstLink.focus();
  }

  function closeNav(restoreFocus) {
    if (!toggle || !nav || !backdrop) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    backdrop.classList.remove("is-visible");
    body.classList.remove("nav-open");
    closeTimer = window.setTimeout(function () {
      backdrop.hidden = true;
    }, 300);
    if (restoreFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      if (isNavOpen()) {
        closeNav(true);
      } else {
        openNav();
      }
    });

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        closeNav(true);
      });
    }

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (!isNavOpen()) return;

      if (event.key === "Escape") {
        closeNav(true);
        return;
      }

      if (event.key !== "Tab") return;

      var focusable = Array.prototype.slice.call(
        nav.querySelectorAll('a[href], button:not([disabled]), input, select, textarea')
      );
      if (focusable.length === 0) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 901px)");
    var handleDesktop = function (event) {
      if (event.matches) closeNav(false);
    };

    if (desktop.addEventListener) {
      desktop.addEventListener("change", handleDesktop);
    } else {
      desktop.addListener(handleDesktop);
    }
  }

  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length > 0 && "IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    revealItems.forEach(function (item, index) {
      var rect = item.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.9) {
        item.style.transitionDelay = Math.min(index * 60, 240) + "ms";
        item.classList.add("reveal-pending");
        observer.observe(item);
      }
    });
  }
})();
