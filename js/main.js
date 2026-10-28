/**
 * ==========================================================================
 * CAIUSP // INTERAZIONI ESSENZIALI
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  setupCopyEmail();
  setupDynamicYear();
  setupSmoothScroll();
});

function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  if (!copyBtn) return;

  const email = copyBtn.getAttribute("data-email");
  const btnText = copyBtn.querySelector(".btn-text");

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
      // Feedback immediato sul testo del pulsante
      if (btnText) {
        const originalText = btnText.textContent;
        btnText.textContent = "Email copiata!";
        setTimeout(() => {
          btnText.textContent = originalText;
        }, 2400);
      }

      // Notifica toast
      if (toast) {
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 2600);
      }
    }).catch(() => {
      window.location.href = `mailto:${email}`;
    });
  });
}

function setupDynamicYear() {
  const yearEl = document.getElementById("year-placeholder");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
}
