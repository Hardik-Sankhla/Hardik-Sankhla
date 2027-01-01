(function () {
  var THEME_KEY = "hs-gp-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn || btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", function () {
      var current =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function initScrollAndTop() {
    var onScroll = function () {
      if (window.scrollY > 40) {
        document.documentElement.classList.add("scrolled");
      } else {
        document.documentElement.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var topBtn = document.getElementById("back-to-top");
    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initAnimate() {
    var items = document.querySelectorAll(".animate");
    items.forEach(function (el, idx) {
      window.setTimeout(function () {
        el.classList.add("show");
      }, idx * 75);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initScrollAndTop();
    initAnimate();
  });
})();
