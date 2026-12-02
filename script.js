(() => {
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const nav = document.getElementById("primary-nav");
  const toastEl = document.getElementById("toast");
  const inquiryForm = document.getElementById("inquiry-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Copied to clipboard!");
      } catch {
        showToast("Copy unavailable — please select text manually.");
      }
    });
  });

  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("inquirer-name")?.value.trim() || "";
      const phone = document.getElementById("inquirer-phone")?.value.trim() || "";
      const topic = document.getElementById("inquiry-topic")?.value || "Academic Inquiry";
      const message = document.getElementById("inquiry-message")?.value.trim() || "";
      const consent = document.getElementById("privacy-consent")?.checked || false;

      if (!name || !phone || !message) {
        formStatus.textContent = "Please fill in your name, phone number, and message before continuing.";
        formStatus.classList.add("visible");
        return;
      }

      if (!consent) {
        formStatus.textContent = "Please confirm that you agree to the Privacy Policy before sending your inquiry.";
        formStatus.classList.add("visible");
        return;
      }

      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nTopic: ${topic}\n\nMessage:\n${message}\n\n---\nSent via SHRI HEM RAJ EDUCATION SOCIETY website`
      );

      formStatus.textContent =
        "Your email client is opening to send this inquiry to KAMALGARG86@GMAIL.COM. You can also call +91 9356200786 directly.";
      formStatus.classList.add("visible");
      showToast("Prepared email inquiry to KAMALGARG86@GMAIL.COM");

      window.location.href = `mailto:KAMALGARG86@GMAIL.COM?subject=${subject}&body=${body}`;
    });
  }
})();
