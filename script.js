(function () {
  "use strict";

  var nav = document.querySelector(".navbar");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  var dropdowns = document.querySelectorAll(".dropdown");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function closeDropdowns() {
    dropdowns.forEach(function (d) {
      d.classList.remove("is-open");
      var btn = d.querySelector(".dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) closeDropdowns();
    });
  }

  dropdowns.forEach(function (drop) {
    var trigger = drop.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isMobile = window.matchMedia("(max-width: 768px)").matches;
      if (!isMobile) return;

      var willOpen = !drop.classList.contains("is-open");
      dropdowns.forEach(function (d) {
        if (d !== drop) {
          d.classList.remove("is-open");
          var b = d.querySelector(".dropdown-trigger");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
      drop.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", function (e) {
    if (nav && !nav.contains(e.target)) {
      closeNav();
      closeDropdowns();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeNav();
      closeDropdowns();
    }
  });

  /* Desktop: hover keeps dropdown usable; optional keyboard */
  dropdowns.forEach(function (drop) {
    var trigger = drop.querySelector(".dropdown-trigger");
    if (!trigger) return;
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        drop.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* Module accordion */
  document.querySelectorAll(".module-header").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mod = btn.closest(".module");
      if (!mod) return;
      var wasOpen = mod.classList.contains("is-open");
      var group = mod.closest(".modules");
      if (group && group.hasAttribute("data-accordion-single")) {
        group.querySelectorAll(".module.is-open").forEach(function (m) {
          if (m !== mod) {
            m.classList.remove("is-open");
            var ob = m.querySelector(".module-header");
            if (ob) ob.setAttribute("aria-expanded", "false");
          }
        });
      }
      mod.classList.toggle("is-open", !wasOpen);
      btn.setAttribute("aria-expanded", !wasOpen ? "true" : "false");
    });
  });

  /* Contact form */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.textContent = "";
      statusEl.classList.remove("is-error");

      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var message = form.querySelector("#message");

      if (!name || !email || !message) return;

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        statusEl.textContent = "Please fill in name, email, and message.";
        statusEl.classList.add("is-error");
        return;
      }

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        statusEl.textContent = "Please enter a valid email address.";
        statusEl.classList.add("is-error");
        return;
      }

      statusEl.textContent = "Thanks! We received your message and will get back to you soon.";
      form.reset();
    });
  }

  /* Intersection Observer — scroll reveal */
  var revealEls = document.querySelectorAll(".scroll-reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      obs.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
