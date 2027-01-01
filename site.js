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

  function initPhotoToggle() {
    var img = document.getElementById("hero-portrait");
    var caption = document.getElementById("photo-caption-text");
    var swapBtn = document.getElementById("photo-swap");
    var stage = document.getElementById("photo-stage");
    if (!img || !caption || !swapBtn || !stage) return;

    var mode = "candid";
    var toggle = function () {
      mode = mode === "candid" ? "studio" : "candid";
      img.style.opacity = "0.6";
      window.setTimeout(function () {
        if (mode === "candid") {
          img.src = "./assets/hardik-candid.jpg";
          img.alt = "Hardik Sankhla holding a paintball marker outdoors in warm sunlight";
          img.classList.remove("studio-fit");
          caption.textContent = "jodhpur · off-duty";
          swapBtn.textContent = "studio";
        } else {
          img.src = "./assets/hardik.jpg";
          img.alt = "Hardik Sankhla studio portrait";
          img.classList.add("studio-fit");
          caption.textContent = "studio · portrait";
          swapBtn.textContent = "candid";
        }
        img.style.opacity = "1";
      }, 120);
    };

    swapBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggle();
    });
    stage.addEventListener("click", toggle);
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
          btn.textContent = "copied ✓";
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
      }, idx * 80);
    });
  }

  function initCommandPalette() {
    var actions = [
      { label: "Home", hint: "./index.html", run: function () { window.location.href = "./index.html"; } },
      { label: "Projects & Experience", hint: "./projects.html", run: function () { window.location.href = "./projects.html"; } },
      { label: "Technical Notes", hint: "./notes.html", run: function () { window.location.href = "./notes.html"; } },
      { label: "Note: Tamper-Evident Agent Sandboxes", hint: "read", run: function () { window.location.href = "./note-sandboxes.html"; } },
      { label: "Note: Outbound-Dial Remote Exec", hint: "read", run: function () { window.location.href = "./note-relay.html"; } },
      { label: "Note: Async AI Backends & OTel LGTM", hint: "read", run: function () { window.location.href = "./note-otel.html"; } },
      { label: "Repo: relay-connect", hint: "github ↗", run: function () { window.open("https://github.com/Hardik-Sankhla/relay-connect", "_blank"); } },
      { label: "Repo: sandboxlab", hint: "github ↗", run: function () { window.open("https://github.com/Hardik-Sankhla/sandboxlab", "_blank"); } },
      { label: "Repo: hardik-llm-lab", hint: "github ↗", run: function () { window.open("https://github.com/Hardik-Sankhla/hardik-llm-lab", "_blank"); } },
      { label: "Repo: LGTM Observability Stack", hint: "github ↗", run: function () { window.open("https://github.com/Hardik-Sankhla/LGTM_Microservices_Observability_Stack", "_blank"); } },
      { label: "Full Next.js Portfolio", hint: "vercel ↗", run: function () { window.open("https://hardik-sankhla.vercel.app", "_blank"); } },
      { label: "Toggle Dark / Light Theme", hint: "action", run: function () { var t = document.getElementById("theme-toggle"); if (t) t.click(); } },
      { label: "Copy Email Address", hint: "clipboard", run: function () { if (navigator.clipboard) navigator.clipboard.writeText("datascientist.hardiksankhla@gmail.com"); } }
    ];

    var backdrop = document.createElement("div");
    backdrop.className = "cmd-backdrop";
    backdrop.id = "cmd-palette";
    backdrop.innerHTML =
      '<div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Quick navigation">' +
      '<div class="cmd-input-row">' +
      '<span class="cmd-prompt">&gt;_</span>' +
      '<input class="cmd-input" id="cmd-input" type="text" placeholder="Jump to page, repo, or action..." autocomplete="off" />' +
      '<span class="cmd-esc">esc</span>' +
      "</div>" +
      '<ul class="cmd-list" id="cmd-list"></ul>' +
      "</div>";
    document.body.appendChild(backdrop);

    var input = document.getElementById("cmd-input");
    var list = document.getElementById("cmd-list");
    var openBtn = document.getElementById("cmd-open");
    var selected = 0;
    var filtered = actions.slice();

    function render() {
      list.innerHTML = "";
      filtered.forEach(function (item, idx) {
        var li = document.createElement("li");
        li.className = "cmd-item" + (idx === selected ? " selected" : "");
        li.innerHTML =
          "<span>" + item.label + "</span>" +
          '<span class="cmd-item-hint">' + item.hint + "</span>";
        li.addEventListener("click", function () {
          close();
          item.run();
        });
        list.appendChild(li);
      });
    }

    function open() {
      backdrop.classList.add("open");
      input.value = "";
      filtered = actions.slice();
      selected = 0;
      render();
      input.focus();
    }

    function close() {
      backdrop.classList.remove("open");
    }

    if (openBtn) {
      openBtn.addEventListener("click", open);
    }

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) close();
    });

    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      filtered = actions.filter(function (a) {
        return a.label.toLowerCase().indexOf(q) !== -1 || a.hint.toLowerCase().indexOf(q) !== -1;
      });
      selected = 0;
      render();
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) selected = (selected + 1) % filtered.length;
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) selected = (selected - 1 + filtered.length) % filtered.length;
        render();
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        var item = filtered[selected];
        close();
        item.run();
      } else if (e.key === "Escape") {
        close();
      }
    });

    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      var isTyping = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.key === "/" && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        if (backdrop.classList.contains("open")) close();
        else open();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        close();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initPhotoToggle();
    initScrollAndTop();
    initCopyEmail();
    initAnimate();
    initCommandPalette();
  });
})();
