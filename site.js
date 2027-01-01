(function () {
  var STORAGE_KEY = "hs-gp-theme";

  function applyTheme(theme) {
    var root = document.documentElement;
    root.classList.add("no-transitions");
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    window.setTimeout(function () {
      root.classList.remove("no-transitions");
    }, 0);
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

  function initCopyEmail() {
    var buttons = document.querySelectorAll("[data-copy-email]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-copy-email") || "";
        if (!email || !navigator.clipboard) return;
        navigator.clipboard.writeText(email).then(function () {
          var original = btn.textContent;
          btn.textContent = "copied";
          window.setTimeout(function () {
            btn.textContent = original;
          }, 1800);
        });
      });
    });
  }

  function initAnimate() {
    var items = document.querySelectorAll(".animate");
    items.forEach(function (el, idx) {
      window.setTimeout(function () {
        el.classList.add("show");
      }, idx * 90);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initScrollAndTop();
    initCopyEmail();
    initAnimate();
  });
})();
