/* ==========================================================================
   PureSmile Dental Studio — Main JavaScript (File 3 of 3)
   Beginner-friendly, modular vanilla JS with zero external dependencies.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. CLINIC CONFIGURATION (Keep sensitive/client details in one place)
     Tip for developers: Encode your client's real WhatsApp number with
     btoa("15550192834") in the browser console and paste it below so the
     raw number is not exposed directly inside index.html.
     ------------------------------------------------------------------------ */
  const CLINIC_CONFIG = {
    clinicName: "PureSmile Dental Studio",
    doctorName: "Dr. Elena Vance",
    // Base64-encoded demo WhatsApp digits ("15550192834")
    waEncoded: "MTU1NTAxOTI4MzQ=",
    // Base64-encoded formatted display phone ("+1 (555) 019-2834")
    phoneEncoded: "KzEgKDU1NSkgMDE5LTI4MzQ="
  };

  const getWhatsAppNumber = () => atob(CLINIC_CONFIG.waEncoded);
  const getDisplayPhone = () => atob(CLINIC_CONFIG.phoneEncoded);

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION & HEADER SCROLL EFFECTS
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTopBtn = document.getElementById("back-to-top");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Sticky header shadow, back-to-top button, and active section highlight
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 20);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 450);
    }

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     3. SCROLL-REVEAL ANIMATIONS (Using IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     4. SERVICE CATEGORY FILTER TABS
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden-card", !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const isCurrentlyOpen = item.classList.contains("open");

      // Close other open FAQ items for a neat experience
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (!isCurrentlyOpen) {
        item.classList.add("open");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. PHONE NUMBER REVEAL (Hides raw phone until user clicks)
     ------------------------------------------------------------------------ */
  const phoneDisplay = document.getElementById("clinic-phone-display");
  const revealPhoneBtn = document.getElementById("reveal-phone-btn");

  if (phoneDisplay && revealPhoneBtn) {
    let isRevealed = false;
    revealPhoneBtn.addEventListener("click", () => {
      isRevealed = !isRevealed;
      phoneDisplay.textContent = isRevealed
        ? getDisplayPhone()
        : "Click to reveal clinic phone";
      revealPhoneBtn.textContent = isRevealed ? "Hide" : "Show Number";
    });
  }

  /* ------------------------------------------------------------------------
     7. APPOINTMENT BOOKING FORM
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById("booking-form");
  const formFeedback = document.getElementById("form-feedback");
  const preferredDateInput = document.getElementById("preferred-date");

  // Prevent selecting past dates
  if (preferredDateInput) {
    const todayISO = new Date().toISOString().split("T")[0];
    preferredDateInput.min = todayISO;
  }

  if (bookingForm && formFeedback) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("patient-name").value.trim();
      const phone = document.getElementById("patient-phone").value.trim();
      const service = document.getElementById("service-select").value;
      const date = preferredDateInput ? preferredDateInput.value : "";

      if (!name || !phone || !service || !date) {
        formFeedback.textContent = "Please fill in your name, phone, service, and preferred date.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent =
        `Thank you, ${name}! Your request for ${service} on ${date} is ready. ` +
        `Our reception desk will confirm shortly.`;
      formFeedback.className = "form-feedback success";
      bookingForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. NON-INSTANT WHATSAPP PRE-CHAT MODAL
     Clicking any WhatsApp icon/button opens a preview dialog first.
     WhatsApp only opens when the user clicks "Continue to WhatsApp".
     ------------------------------------------------------------------------ */
  const waModal = document.getElementById("wa-modal");
  const openWaButtons = document.querySelectorAll(".open-wa-modal-btn");
  const formToWaBtn = document.getElementById("form-to-wa-btn");
  const closeWaBtn = document.getElementById("close-wa-modal");
  const cancelWaBtn = document.getElementById("cancel-wa-modal");
  const confirmWaLaunchBtn = document.getElementById("confirm-wa-launch");

  const waTopic = document.getElementById("wa-topic");
  const waNameInput = document.getElementById("wa-patient-name");
  const waMessagePreview = document.getElementById("wa-message-preview");

  const buildDefaultMessage = (customService = "", customDate = "", customNotes = "") => {
    const name = (waNameInput && waNameInput.value.trim()) || "a new patient";
    const topic = (waTopic && waTopic.value) || "Book an Appointment";

    let message = `Hello ${CLINIC_CONFIG.clinicName}, my name is ${name}. I would like help with: ${topic}.`;
    if (customService) {
      message += ` Service: ${customService}.`;
    }
    if (customDate) {
      message += ` Preferred date: ${customDate}.`;
    }
    if (customNotes) {
      message += ` Notes: ${customNotes}`;
    }
    return message;
  };

  const openWaModal = (prefill = {}) => {
    if (!waModal) return;
    if (prefill.name && waNameInput) waNameInput.value = prefill.name;
    if (prefill.topic && waTopic) waTopic.value = prefill.topic;

    if (waMessagePreview) {
      waMessagePreview.value = buildDefaultMessage(
        prefill.service,
        prefill.date,
        prefill.notes
      );
    }

    waModal.hidden = false;
    if (waNameInput) waNameInput.focus();
  };

  const closeWaModal = () => {
    if (waModal) waModal.hidden = true;
  };

  // Update preview message automatically when topic or name changes
  [waTopic, waNameInput].forEach((el) => {
    if (el && waMessagePreview) {
      el.addEventListener("input", () => {
        waMessagePreview.value = buildDefaultMessage();
      });
    }
  });

  // Wire all WhatsApp buttons to open the confirmation modal (NOT instant launch)
  openWaButtons.forEach((btn) => {
    btn.addEventListener("click", () => openWaModal());
  });

  // Wire the booking form's "Send via WhatsApp Instead" button
  if (formToWaBtn) {
    formToWaBtn.addEventListener("click", () => {
      const name = document.getElementById("patient-name").value.trim();
      const service = document.getElementById("service-select").value;
      const date = preferredDateInput ? preferredDateInput.value : "";
      const notes = document.getElementById("patient-notes").value.trim();

      openWaModal({
        name,
        topic: service === "Dental Emergency" ? "Dental Emergency" : "Book an Appointment",
        service,
        date,
        notes
      });
    });
  }

  if (closeWaBtn) closeWaBtn.addEventListener("click", closeWaModal);
  if (cancelWaBtn) cancelWaBtn.addEventListener("click", closeWaModal);

  if (waModal) {
    waModal.addEventListener("click", (event) => {
      if (event.target === waModal) closeWaModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && waModal && !waModal.hidden) {
      closeWaModal();
    }
  });

  // Final user-confirmed WhatsApp launch
  if (confirmWaLaunchBtn) {
    confirmWaLaunchBtn.addEventListener("click", () => {
      const text = encodeURIComponent(
        (waMessagePreview && waMessagePreview.value.trim()) || buildDefaultMessage()
      );
      const waUrl = `https://wa.me/${getWhatsAppNumber()}?text=${text}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      closeWaModal();
    });
  }

  /* ------------------------------------------------------------------------
     9. FOOTER COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
