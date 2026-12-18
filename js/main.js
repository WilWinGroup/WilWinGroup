/* WilWin Group — site interactions (no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  /* Header state + back-to-top on scroll */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () {
    setNav(!document.body.classList.contains("nav-open"));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setNav(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  /* Reveal-on-scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      // light stagger for siblings in grids
      var parent = el.parentElement;
      var idx = Array.prototype.indexOf.call(parent.children, el);
      el.style.transitionDelay = Math.min(idx, 5) * 80 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Active nav link highlighting */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("is-current", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* Service tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var indicator = document.querySelector(".tab-indicator");

  function moveIndicator(tab) {
    indicator.style.width = tab.offsetWidth + "px";
    indicator.style.transform = "translateX(" + (tab.offsetLeft - 6) + "px)";
  }
  function activate(tab, focus) {
    tabs.forEach(function (t) {
      var active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    moveIndicator(tab);
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activate(tab); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        activate(next, true);
      }
    });
  });
  function syncIndicator() {
    var current = document.querySelector(".tab.is-active");
    if (current) moveIndicator(current);
  }
  window.addEventListener("resize", syncIndicator);
  window.addEventListener("load", syncIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncIndicator);
  syncIndicator();

  /* Contact: copy email */
  var EMAIL = "WilWinGroup.com@gmail.com";
  var copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      function done() {
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy email"; }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(done, fallback);
      } else { fallback(); }
      function fallback() {
        var t = document.createElement("textarea");
        t.value = EMAIL; t.setAttribute("readonly", ""); t.style.position = "absolute"; t.style.left = "-9999px";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } catch (e) { window.prompt("Copy our email address:", EMAIL); }
        document.body.removeChild(t);
      }
    });
  }

  /* Contact: quick form -> pre-filled Gmail compose window */
  var form = document.getElementById("contact-form");
  if (form) {
    var note = document.getElementById("form-note");
    var defaultNote = note.textContent;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, msg = form.elements.message;
      var ok = true;
      [name, msg].forEach(function (f) {
        var bad = !f.value.trim();
        f.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) {
        note.textContent = "Please add your name and a short message.";
        note.classList.add("is-error");
        return;
      }
      note.textContent = defaultNote;
      note.classList.remove("is-error");

      var company = form.elements.company.value.trim();
      var topic = form.elements.topic.value;
      var subject = "Website enquiry: " + topic + " - " + name.value.trim();
      var body =
        "Name: " + name.value.trim() + "\n" +
        (company ? "Company: " + company + "\n" : "") +
        "Interested in: " + topic + "\n\n" +
        msg.value.trim();
      var url = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(EMAIL) +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      var win = window.open(url, "_blank", "noopener");
      if (!win) window.location.href = url;
    });
    form.addEventListener("input", function (e) {
      if (e.target.classList) e.target.classList.remove("is-invalid");
    });
  }

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
