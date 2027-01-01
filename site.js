(function () {
  var THEME_KEY = "hs-gp-theme";

  function syncThemeUI(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#f7f7f5" : "#121316");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var label =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function applyTheme(theme) {
    syncThemeUI(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function initThemeToggle() {
    var current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    syncThemeUI(current);

    var btn = document.getElementById("theme-toggle");
    if (!btn || btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", function () {
      var active =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
      applyTheme(active === "dark" ? "light" : "dark");
    });
  }

  function initScrollAndTop() {
    var topBtn = document.getElementById("back-to-top");

    var onScroll = function () {
      var scrolled = window.scrollY > 40;
      document.documentElement.classList.toggle("scrolled", scrolled);
      if (topBtn) {
        topBtn.tabIndex = scrolled ? 0 : -1;
        topBtn.setAttribute("aria-hidden", scrolled ? "false" : "true");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", function () {
        var reduced =
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initScrollAndTop();
  });
})();
