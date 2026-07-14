(function () {
  const cfg = window.JET_KLIMA;
  if (!cfg) return;

  const telHref = "tel:" + cfg.phoneTel;
  const waHref =
    "https://wa.me/" +
    cfg.whatsapp +
    "?text=" +
    encodeURIComponent(cfg.whatsappMessage);

  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    el.textContent = cfg.phoneDisplay;
  });

  document.querySelectorAll("[data-phone-href]").forEach(function (el) {
    el.setAttribute("href", telHref);
  });

  document.querySelectorAll("[data-whatsapp-href]").forEach(function (el) {
    el.setAttribute("href", waHref);
  });

  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.setAttribute("href", "mailto:" + cfg.email);
  });

  document.querySelectorAll("[data-hours]").forEach(function (el) {
    el.textContent = cfg.hours;
  });

  document.querySelectorAll("[data-address]").forEach(function (el) {
    el.textContent = cfg.address;
  });

  const areasList = document.querySelector("[data-service-areas]");
  if (areasList) {
    areasList.innerHTML = cfg.serviceAreas
      .map(function (a) {
        return "<li>" + a + "</li>";
      })
      .join("");
  }

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const sticky = document.querySelector(".sticky-cta");
  if (sticky) {
    requestAnimationFrame(function () {
      sticky.classList.add("is-visible");
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]') || {}).value || "";
      const phone = (form.querySelector('[name="phone"]') || {}).value || "";
      const service =
        (form.querySelector('[name="service"]') || {}).value || "";
      const note = (form.querySelector('[name="note"]') || {}).value || "";
      const msg =
        "JET KLİMA keşif talebi\n" +
        "Ad: " +
        name +
        "\nTel: " +
        phone +
        "\nHizmet: " +
        service +
        "\nNot: " +
        note;
      window.open(
        "https://wa.me/" +
          cfg.whatsapp +
          "?text=" +
          encodeURIComponent(msg),
        "_blank",
        "noopener"
      );
    });
  }
})();
