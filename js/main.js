/**
 * ==========================================================================
 * CAIUS // INTERAZIONI ESSENZIALI
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  setupCopyEmail();
  setupDynamicYear();
});

function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  if (!copyBtn) return;

  const email = copyBtn.getAttribute("data-email");
  const btnText = copyBtn.querySelector(".btn-text");

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
      // Feedback sul pulsante
      if (btnText) {
        const originalText = btnText.textContent;
        btnText.textContent = "Copiata!";
        setTimeout(() => {
          btnText.textContent = originalText;
        }, 2200);
      }

      // Mostra toast discreto
      if (toast) {
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 2500);
      }
    }).catch(() => {
      // Fallback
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
