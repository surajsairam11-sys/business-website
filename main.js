/**
 * NexaScale Studio — Main Interactive Script
 * Handles navigation, theme persistence, carousels, filters, estimator, FAQ, and contact form validation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initBackToTop();
  initCurrentYear();
  initStatCounters();
  initTestimonialsCarousel();
  initServiceFilter();
  initProjectEstimator();
  initFaqInteractions();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Dark / Light Theme Toggle (persisted in localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("nexascale-theme");

  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
    if (toggleBtn) toggleBtn.innerHTML = '<span aria-hidden="true">☀️</span>';
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) {
      root.removeAttribute("data-theme");
      localStorage.setItem("nexascale-theme", "light");
      toggleBtn.innerHTML = '<span aria-hidden="true">🌙</span>';
    } else {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("nexascale-theme", "dark");
      toggleBtn.innerHTML = '<span aria-hidden="true">☀️</span>';
    }
  });
}

/* --------------------------------------------------------------------------
   2. Responsive Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("primary-nav");
  const backdrop = document.getElementById("mobile-nav-backdrop");

  if (!menuBtn || !navLinks || !backdrop) return;

  const setMenuState = (isOpen) => {
    navLinks.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen
      ? '<span aria-hidden="true">✕</span>'
      : '<span aria-hidden="true">☰</span>';
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  menuBtn.addEventListener("click", () => {
    const currentlyOpen = navLinks.classList.contains("open");
    setMenuState(!currentlyOpen);
  });

  backdrop.addEventListener("click", () => setMenuState(false));

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Back to Top & Current Year
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 360);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   4. Animated Stat Counters (Home Page)
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(progress * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   5. Testimonials Carousel (Home Page)
   -------------------------------------------------------------------------- */
function initTestimonialsCarousel() {
  const quoteEl = document.getElementById("testimonial-quote");
  const authorEl = document.getElementById("testimonial-author");
  const roleEl = document.getElementById("testimonial-role");
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");
  const dots = document.querySelectorAll("#testimonial-dots .carousel-dot");

  if (!quoteEl || !authorEl || !roleEl) return;

  const testimonials = [
    {
      quote: '"NexaScale rebuilt our entire marketing site in three weeks. Our demo requests jumped by 54% in the very first month after launch."',
      author: "Priya Sharma",
      role: "VP of Marketing, CloudPulse"
    },
    {
      quote: '"Their attention to mobile responsiveness and page speed is unmatched. Our Lighthouse score went from 58 to 99 overnight."',
      author: "Rohan Mehta",
      role: "Founder, FinBridge Labs"
    },
    {
      quote: '"Transparent milestones, clean code we can actually maintain, and a team that genuinely cares about business outcomes."',
      author: "Elena Rostova",
      role: "Head of Digital, NorthStar Retail"
    }
  ];

  let activeIndex = 0;

  const renderTestimonial = (index) => {
    activeIndex = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeIndex];
    quoteEl.textContent = item.quote;
    authorEl.textContent = item.author;
    roleEl.textContent = item.role;

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeIndex);
    });
  };

  prevBtn?.addEventListener("click", () => renderTestimonial(activeIndex - 1));
  nextBtn?.addEventListener("click", () => renderTestimonial(activeIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      renderTestimonial(Number(dot.dataset.index));
    });
  });

  setInterval(() => renderTestimonial(activeIndex + 1), 6500);
}

/* --------------------------------------------------------------------------
   6. Services Category Filter & Project Estimator (Services Page)
   -------------------------------------------------------------------------- */
function initServiceFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll(".service-card");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });
}

function initProjectEstimator() {
  const form = document.getElementById("project-estimator");
  const typeSelect = document.getElementById("est-type");
  const pagesRange = document.getElementById("est-pages");
  const pagesVal = document.getElementById("est-pages-val");
  const addons = document.querySelectorAll(".est-addon");
  const totalEl = document.getElementById("estimate-total");
  const timelineEl = document.getElementById("estimate-timeline");

  if (!form || !typeSelect || !pagesRange || !totalEl || !timelineEl) return;

  const calculateEstimate = () => {
    const selectedOption = typeSelect.options[typeSelect.selectedIndex];
    const basePrice = Number(selectedOption.value);
    let weeks = Number(selectedOption.dataset.weeks || 2);

    const pages = Number(pagesRange.value);
    if (pagesVal) pagesVal.textContent = String(pages);
    const extraPagesCost = Math.max(0, pages - 3) * 200;

    let addonCost = 0;
    addons.forEach((checkbox) => {
      if (checkbox.checked) {
        addonCost += Number(checkbox.value);
        weeks += Number(checkbox.dataset.weeks || 0);
      }
    });

    const total = basePrice + extraPagesCost + addonCost;
    totalEl.textContent = `$${total.toLocaleString()}`;
    timelineEl.textContent = `${weeks}–${weeks + 1} weeks`;
  };

  form.addEventListener("input", calculateEstimate);
  form.addEventListener("change", calculateEstimate);
  calculateEstimate();
}

/* --------------------------------------------------------------------------
   7. FAQ Accordion, Search & Filter (FAQ Page)
   -------------------------------------------------------------------------- */
function initFaqInteractions() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  const items = Array.from(faqList.querySelectorAll(".faq-item"));
  const searchInput = document.getElementById("faq-search");
  const filterBtns = document.querySelectorAll(".filter-btn[data-faq-filter]");
  const toggleAllBtn = document.getElementById("faq-toggle-all");
  const emptyMsg = document.getElementById("faq-empty-msg");

  let activeCategory = "all";

  const setItemOpen = (item, shouldOpen) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    item.classList.toggle("open", shouldOpen);
    btn.setAttribute("aria-expanded", String(shouldOpen));
    answer.style.maxHeight = shouldOpen ? `${answer.scrollHeight}px` : "0px";
  };

  items.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      setItemOpen(item, !isOpen);
    });
  });

  const applyFilters = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    items.forEach((item) => {
      const categoryMatch =
        activeCategory === "all" || item.dataset.faqCategory === activeCategory;
      const text = item.textContent.toLowerCase();
      const searchMatch = !query || text.includes(query);
      const isVisible = categoryMatch && searchMatch;

      item.classList.toggle("hidden", !isVisible);
      if (isVisible) visibleCount += 1;
    });

    if (emptyMsg) {
      emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  };

  searchInput?.addEventListener("input", applyFilters);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.faqFilter || "all";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilters();
    });
  });

  if (toggleAllBtn) {
    let allExpanded = false;
    toggleAllBtn.addEventListener("click", () => {
      allExpanded = !allExpanded;
      items.forEach((item) => {
        if (!item.classList.contains("hidden")) {
          setItemOpen(item, allExpanded);
        }
      });
      toggleAllBtn.textContent = allExpanded ? "Collapse All" : "Expand All";
    });
  }
}

/* --------------------------------------------------------------------------
   8. Functional Contact Form Validation & Submission (Contact Page)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("form-success");
  const successSummary = document.getElementById("success-summary");
  const resetBtn = document.getElementById("reset-form-btn");

  if (!form || !successBox) return;

  const fullName = document.getElementById("full-name");
  const email = document.getElementById("email");
  const service = document.getElementById("service-interest");
  const budget = document.getElementById("budget");
  const message = document.getElementById("message");
  const consent = document.getElementById("consent");
  const charCount = document.getElementById("char-count");
  const submitBtn = document.getElementById("submit-btn");

  const setError = (input, errorId, msg) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = msg;
    if (input && input.type !== "checkbox") {
      input.classList.toggle("is-invalid", Boolean(msg));
    }
    return !msg;
  };

  message?.addEventListener("input", () => {
    if (charCount) {
      charCount.textContent = `${message.value.length} / 500`;
    }
  });

  const validateForm = () => {
    let valid = true;

    if (!fullName.value.trim() || fullName.value.trim().length < 2) {
      valid = setError(fullName, "error-full-name", "Please enter your full name (at least 2 characters).") && valid;
    } else {
      setError(fullName, "error-full-name", "");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      valid = setError(email, "error-email", "Please enter a valid email address.") && valid;
    } else {
      setError(email, "error-email", "");
    }

    if (!service.value) {
      valid = setError(service, "error-service", "Please choose a service.") && valid;
    } else {
      setError(service, "error-service", "");
    }

    if (!message.value.trim() || message.value.trim().length < 15) {
      valid = setError(message, "error-message", "Please share at least 15 characters about your project.") && valid;
    } else {
      setError(message, "error-message", "");
    }

    if (!consent.checked) {
      valid = setError(consent, "error-consent", "Please confirm consent so we can reply to you.") && valid;
    } else {
      setError(consent, "error-consent", "");
    }

    return valid;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    // Simulate clean async submission (ready to connect to Formspree / Web3Forms / backend API)
    setTimeout(() => {
      const inquiry = {
        name: fullName.value.trim(),
        email: email.value.trim(),
        service: service.value,
        budget: budget?.value || "Not specified",
        submittedAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem("nexascale-inquiries") || "[]");
        existing.push(inquiry);
        localStorage.setItem("nexascale-inquiries", JSON.stringify(existing));
      } catch {
        // Ignore storage errors in restricted environments
      }

      if (successSummary) {
        successSummary.textContent = `Thank you, ${inquiry.name}! We received your "${inquiry.service}" request (${inquiry.budget}) and will reply to ${inquiry.email} within 24 hours.`;
      }

      form.style.display = "none";
      successBox.classList.add("visible");
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }, 500);
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    if (charCount) charCount.textContent = "0 / 500";
    successBox.classList.remove("visible");
    form.style.display = "block";
  });
}
