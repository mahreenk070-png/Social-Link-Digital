/* =========================================================
   SOCIAL LINK DIGITAL — SITE SCRIPT
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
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
      el.classList.add("is-visible");
    });
  }

  /* ---------- Portfolio filters ---------- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      var filter = btn.getAttribute("data-filter");

      projectCards.forEach(function (card) {
        var cats = (card.getAttribute("data-categories") || "").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Case study data ---------- */
  var caseStudies = {
    realty: {
      title: "Nexus Realty",
      industry: "Real Estate",
      services: "Web Design / Development",
      objective:
        "Give a real estate business a professional website that presents listings clearly and builds buyer trust.",
      challenge:
        "Property businesses often rely on social posts alone, with no central place for buyers, sellers and investors to browse listings, compare options or reach out with confidence.",
      approach:
        "Structured the site around how visitors actually search and decide — hero search, core services, hot listings, city browsing, a featured property and a leadership team — with a consultation form as the final step.",
      design:
        "A confident navy-and-gold palette, large property photography and visible contact points throughout, so no section is a dead end.",
      goal: "A website that works as a 24/7 lead-generation tool for the business.",
      liveUrl: "https://mahreenk070-png.github.io/project-1/"
    },
    electronics: {
      title: "Nexus Mobiles & Laptops",
      industry: "E-commerce / Technology",
      services: "Web Design / Development",
      objective: "Build a modern e-commerce storefront for a mobiles-and-laptops product line.",
      challenge:
        "Tech shoppers compare specs and prices quickly, so the site needs clear categorisation between mobiles and laptops, and prominent pricing, without feeling cluttered.",
      approach:
        "Organised products into featured, mobiles and laptops sections with consistent card layouts and ratings, plus a flash-sale section with a countdown to add urgency.",
      design:
        "A high-contrast dark theme with a bold accent colour, product-photography-led cards, and a trust strip covering delivery, warranty, support and returns.",
      goal: "A storefront that makes browsing and adding to cart feel effortless.",
      liveUrl: "https://mahreenk070-png.github.io/Mobile-laptop/"
    },
    wordsearch: {
      title: "Word Search Game",
      industry: "Web App / Entertainment",
      services: "Web Design / Development (Interactive)",
      objective: "Build a playable, level-based word search game with progress tracking.",
      challenge:
        "Browser games need to feel instantly playable, with the rules and current progress obvious within seconds of landing on the page.",
      approach:
        "Centred the experience on one clear action — Play Now — with stage count, completions and best score visible immediately, plus a level-select option for returning players.",
      design:
        "A soft gradient background, a bold two-tone headline and the letter-tile motif used as the visual anchor for the whole page.",
      goal: "A simple, replayable browser game that keeps players coming back to beat their best score.",
      liveUrl: "https://mahreenk070-png.github.io/Word-search-game/"
    },
    salon: {
      title: "StyleIn Beauty Salon",
      industry: "Beauty & Salons",
      services: "Web Design / Branding",
      objective:
        "Present a salon's services and brand in a way that builds trust before a client ever visits in person.",
      challenge:
        "Beauty businesses compete heavily on visual trust — clients decide based on look and feel, and on how easy it is to book, before they ever call.",
      approach:
        "Built the site around a services showcase, a beauty gallery, client testimonials and a quick-booking form, so browsing can turn into a booked appointment on the spot.",
      design:
        "A soft pink-and-charcoal palette suited to a premium beauty brand, with an elegant type pairing and a gallery-first presentation of the work.",
      goal: "A site that turns browsing visitors into booked appointments.",
      liveUrl: "https://mahreenk070-png.github.io/Beaute-selon/"
    },
    bakery: {
      title: "Make & Bake Treats",
      industry: "Bakery / Food",
      services: "Social Media Design / Branding / Content",
      objective:
        "Create attractive promotional content that encourages customers to order through social media.",
      challenge:
        "The bakery's posts were visually inconsistent and followed no real content plan, which made it hard for followers to recognize the brand at a glance and made ordering feel like an afterthought rather than an easy next step.",
      approach:
        "Built a consistent visual system for product posts, offers and everyday content, paired with a simple content calendar so the feed always has a clear next post ready to go.",
      design:
        "Warm, appetite-driven colors, consistent typography and templated formats for offers, new items and daily specials, so every post is instantly recognizable as the bakery's own.",
      goal:
        "A recognizable, scroll-stopping feed that gives customers a clear reason to order directly from social media.",
      liveUrl: "https://instagram.com/SocialLinkDigital195"
    },
    socialsamples: {
      title: "Social Media Design Samples",
      industry: "Multiple Industries",
      services: "Graphic Design / Social Media Creatives",
      objective:
        "Create scroll-stopping promotional graphics tailored to different brands and industries.",
      challenge:
        "Small businesses across different industries need eye-catching social content, but each brand needs its own colors, tone and message — a one-size-fits-all template doesn't work.",
      approach:
        "Built each design around the brand it was for — a beauty salon promotion, a real estate listing ad and a product-launch visual — adjusting palette, typography and layout to fit the industry while keeping the offer or message instantly clear.",
      design:
        "Warm tones for the beauty salon, bold blue-and-gold contrast for the real estate listing, and a soft premium palette for the product shot — each built to stop the scroll in its own category.",
      goal: "Ready-to-post creatives that give each business a professional presence on social media."
    }
  };

  /* ---------- Case study modal ---------- */
  var modal = document.getElementById("caseModal");
  var modalContent = document.getElementById("modalContent");
  var modalClose = document.getElementById("modalClose");
  var lastFocused = null;

  function renderCase(key) {
    var c = caseStudies[key];
    if (!c) return;

    var linkLabel = key === "bakery" ? "View on Instagram" : "Visit Live Site";
    var linkHtml = c.liveUrl
      ? '<a class="btn btn-primary btn-sm modal-live-link" href="' +
        c.liveUrl +
        '" target="_blank" rel="noopener">' +
        linkLabel +
        " ↗</a>"
      : "";

    modalContent.innerHTML =
      '<p class="modal-eyebrow">CASE STUDY</p>' +
      '<h2 id="modalTitle">' + c.title + "</h2>" +
      '<div class="modal-meta">' +
      "<div><span>Industry</span><strong>" + c.industry + "</strong></div>" +
      "<div><span>Services</span><strong>" + c.services + "</strong></div>" +
      "</div>" +
      '<div class="modal-block"><h4>OBJECTIVE</h4><p>' + c.objective + "</p></div>" +
      '<div class="modal-block"><h4>CHALLENGE</h4><p>' + c.challenge + "</p></div>" +
      '<div class="modal-block"><h4>CREATIVE APPROACH</h4><p>' + c.approach + "</p></div>" +
      '<div class="modal-block"><h4>DESIGN</h4><p>' + c.design + "</p></div>" +
      '<div class="modal-block"><h4>PROJECT GOAL</h4><p>' + c.goal + "</p></div>" +
      linkHtml;
  }

  function openModal(key) {
    lastFocused = document.activeElement;
    renderCase(key);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll("[data-open-case]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-open-case"));
    });
  });

  // Allow opening a case study by pressing Enter/Space on the whole card
  document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.getAttribute("data-project"));
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  /* ---------- Service card CTA prefill ---------- */
  document.querySelectorAll(".service-link").forEach(function (link) {
    link.addEventListener("click", function () {
      var service = link.getAttribute("data-service");
      var select = document.getElementById("fServices");
      if (select && service) {
        Array.prototype.forEach.call(select.options, function (opt) {
          if (opt.value === service || opt.textContent === service) {
            select.value = opt.value;
          }
        });
      }
    });
  });

  /* ---------- Contact form ---------- */
  var leadForm = document.getElementById("leadForm");
  var formNote = document.getElementById("formNote");

  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // No backend is connected yet. Replace this handler with a real
      // endpoint (e.g. Formspree, a Google Sheet webhook, or your own API)
      // to receive submissions by email or WhatsApp.
      formNote.textContent =
        "Thanks — this form isn't connected to an inbox yet. In the meantime, reach out directly via WhatsApp or email above.";
      leadForm.reset();
    });
  }

  /* ---------- Nav shadow on scroll ---------- */
  var nav = document.getElementById("nav");
  var lastScroll = 0;
  window.addEventListener(
    "scroll",
    function () {
      var y = window.scrollY;
      if (nav) {
        nav.style.boxShadow = y > 8 ? "0 8px 30px rgba(0,0,0,.25)" : "none";
      }
      lastScroll = y;
    },
    { passive: true }
  );
})();
