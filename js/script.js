/* ==========================================================================
   THE URBAN PLATE — Frontend Demonstration Script
   Handles lightweight UI interactions using Bootstrap 5 JavaScript APIs.
   Note: Ordering, table reservations, and contact submissions are client-side
   demonstrations only. No backend requests or real transactions occur.
   ========================================================================== */

(function () {
  "use strict";

  const selectedItems = new Map();

  function formatRupees(amount) {
    return "\u20B9" + Number(amount).toLocaleString("en-IN");
  }

  /* 1. Keep footer year current */
  function initFooterYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* 2. Close mobile navbar drawer after selecting a link */
  function initMobileNavAutoClose() {
    const navCollapseEl = document.getElementById("mainNavbar");
    if (!navCollapseEl || typeof bootstrap === "undefined") {
      return;
    }

    const navLinks = navCollapseEl.querySelectorAll(".nav-link, [data-close-nav]");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        const isShown = navCollapseEl.classList.contains("show");
        if (isShown) {
          const instance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          instance.hide();
        }
      });
    });
  }

  /* 3. Update the demo menu selection summary bar */
  function renderSelectionSummary() {
    const bar = document.getElementById("orderSelectionBar");
    const listText = document.getElementById("orderSelectionText");
    const totalEl = document.getElementById("orderSelectionTotal");
    const countEl = document.getElementById("orderSelectionCount");

    if (!bar || !listText || !totalEl || !countEl) {
      return;
    }

    if (selectedItems.size === 0) {
      bar.classList.add("d-none");
      return;
    }

    let totalQty = 0;
    let totalAmount = 0;
    const parts = [];

    selectedItems.forEach(function (entry, name) {
      totalQty += entry.qty;
      totalAmount += entry.qty * entry.price;
      parts.push(entry.qty > 1 ? name + " \u00d7" + entry.qty : name);
    });

    countEl.textContent = String(totalQty);
    listText.textContent = parts.join(", ");
    totalEl.textContent = formatRupees(totalAmount);
    bar.classList.remove("d-none");
  }

  /* 4. Handle Menu "Order Now" buttons & Bootstrap Toast feedback */
  function initMenuInteractions() {
    const orderButtons = document.querySelectorAll(".js-order-btn");
    const toastEl = document.getElementById("orderToast");
    const toastItemEl = document.getElementById("orderToastItem");
    const clearBtn = document.getElementById("clearSelectionBtn");

    let toastInstance = null;
    if (toastEl && typeof bootstrap !== "undefined") {
      toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, {
        delay: 4000,
      });
    }

    orderButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const itemName = button.getAttribute("data-item") || "Menu item";
        const itemPrice = Number(button.getAttribute("data-price")) || 0;

        const existing = selectedItems.get(itemName);
        if (existing) {
          existing.qty += 1;
        } else {
          selectedItems.set(itemName, { price: itemPrice, qty: 1 });
        }

        renderSelectionSummary();

        if (toastItemEl) {
          toastItemEl.textContent =
            itemName + " (" + formatRupees(itemPrice) + ") added to your demo selection.";
        }

        if (toastInstance) {
          toastInstance.show();
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        selectedItems.clear();
        renderSelectionSummary();
      });
    }
  }

  /* 5. Special Offer CTA pre-fills the contact form subject or reservation note */
  function initOfferShortcuts() {
    const offerButtons = document.querySelectorAll(".js-offer-btn");
    const subjectSelect = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    offerButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const offerName = btn.getAttribute("data-offer");
        if (subjectSelect) {
          subjectSelect.value = "Special Offer Inquiry";
        }
        if (messageInput && offerName) {
          messageInput.value =
            "Hello, I would like to ask about the " + offerName + " (demo inquiry).";
        }
      });
    });
  }

  /* 6. Contact Form validation and frontend-only confirmation */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFormFeedback");
    const emailInput = document.getElementById("contactEmail");

    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Trim whitespace-only values before checking validity
      const trimmedFields = form.querySelectorAll(
        "input[type='text'], input[type='email'], textarea"
      );
      trimmedFields.forEach(function (field) {
        field.value = field.value.trim();
      });

      if (emailInput && emailInput.value !== "") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        emailInput.setCustomValidity(
          emailPattern.test(emailInput.value) ? "" : "Please enter a valid email address."
        );
      } else if (emailInput) {
        emailInput.setCustomValidity("");
      }

      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        if (feedback) {
          feedback.classList.add("d-none");
        }
        return;
      }

      const nameField = document.getElementById("contactName");
      const senderName = nameField ? nameField.value : "Guest";

      form.reset();
      form.classList.remove("was-validated");

      if (feedback) {
        feedback.textContent =
          "Thank you, " +
          senderName +
          "! Your message passed validation. This is a frontend-only demonstration, so no message was actually sent to a restaurant.";
        feedback.classList.remove("d-none");
        feedback.focus();
      }
    });

    if (emailInput) {
      emailInput.addEventListener("input", function () {
        emailInput.setCustomValidity("");
      });
    }
  }

  /* 7. Table Booking Modal form (frontend-only demo) */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    const feedback = document.getElementById("bookingFeedback");
    const dateInput = document.getElementById("bookingDate");

    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.min = yyyy + "-" + mm + "-" + dd;
    }

    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("bookingName");
      const guestsInput = document.getElementById("bookingGuests");
      const timeInput = document.getElementById("bookingTime");

      if (nameInput) {
        nameInput.value = nameInput.value.trim();
      }

      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        if (feedback) {
          feedback.classList.add("d-none");
        }
        return;
      }

      const guestLabel = guestsInput ? guestsInput.value : "2";
      const dateLabel = dateInput && dateInput.value ? dateInput.value : "your chosen date";
      const timeLabel = timeInput && timeInput.value ? timeInput.value : "your chosen time";

      form.reset();
      form.classList.remove("was-validated");

      if (feedback) {
        feedback.textContent =
          "Demo preview recorded for " +
          guestLabel +
          " guest(s) on " +
          dateLabel +
          " at " +
          timeLabel +
          ". No actual table reservation has been created.";
        feedback.classList.remove("d-none");
        feedback.focus();
      }
    });

    const modalEl = document.getElementById("bookingModal");
    if (modalEl) {
      modalEl.addEventListener("hidden.bs.modal", function () {
        if (feedback) {
          feedback.classList.add("d-none");
        }
        form.classList.remove("was-validated");
      });
    }
  }

  /* 8. Active navigation highlighting on scroll */
  function initScrollSpyFallback() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".site-navbar .nav-link[href^='#']");
    if (sections.length === 0 || navLinks.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        if (window.scrollY < 80) {
          navLinks.forEach(function (link) {
            const isHome = link.getAttribute("href") === "#home";
            link.classList.toggle("active", isHome);
            if (isHome) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
          return;
        }

        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const activeId = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute("href") === activeId;
              link.classList.toggle("active", isMatch);
              if (isMatch) {
                link.setAttribute("aria-current", "page");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initFooterYear();
    initMobileNavAutoClose();
    initMenuInteractions();
    initOfferShortcuts();
    initContactForm();
    initBookingForm();
    initScrollSpyFallback();
  });
})();
