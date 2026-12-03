document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Event category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const eventCards = document.querySelectorAll(".event-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.dataset.filter;
      eventCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Interactive venue readiness checklist
  const checkboxes = document.querySelectorAll(".readiness-box");
  const readinessStatus = document.getElementById("readinessStatus");

  const updateReadiness = () => {
    const total = checkboxes.length;
    const checked = Array.from(checkboxes).filter((box) => box.checked).length;

    if (!readinessStatus) return;

    if (checked === total) {
      readinessStatus.textContent = `All ${total} / ${total} venue requirements confirmed — your venue is ready for 1305.Events!`;
    } else {
      readinessStatus.textContent = `Check off items above to verify your venue is ready (${checked} / ${total} confirmed).`;
    }
  };

  checkboxes.forEach((box) => box.addEventListener("change", updateReadiness));

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : null;
    });
  });

  // Copy Google Form booking link
  const copyBtn = document.getElementById("copyFormBtn");
  const bookingUrl = "https://forms.gle/4QayBuk2xhssu9qUA";

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bookingUrl);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Booking Link Copied!";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2200);
      } catch {
        window.open(bookingUrl, "_blank", "noopener,noreferrer");
      }
    });
  }
});
