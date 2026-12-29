document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initCopyEmail();
  initNdaDialog();
  initCurrentYear();
});

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!toggleBtn || !meta) return;

  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const getStored = () => {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const applyMeta = (stored) => {
    meta.content = stored ?? "light dark";
  };

  toggleBtn.addEventListener("click", () => {
    const systemScheme = systemDarkQuery.matches ? "dark" : "light";
    const renderedScheme = getStored() ?? systemScheme;
    const targetScheme = renderedScheme === "dark" ? "light" : "dark";

    try {
      if (targetScheme === systemScheme) {
        localStorage.removeItem("color-scheme");
        applyMeta(null);
      } else {
        localStorage.setItem("color-scheme", targetScheme);
        applyMeta(targetScheme);
      }
    } catch {
      applyMeta(targetScheme);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyMeta(getStored());
    }
  });
}

function initCopyEmail() {
  const triggers = document.querySelectorAll(".copy-email-trigger");
  const toast = document.getElementById("status-toast");
  let toastTimer = null;

  const announce = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;

      const copied = await copyText(email);
      if (!copied) {
        announce("Impossibile copiare automaticamente: seleziona l'indirizzo email.");
        return;
      }

      const label = btn.querySelector(".copy-label");
      const originalText = label ? label.textContent : "";

      btn.classList.add("is-copied");
      if (label) label.textContent = "Copiata";
      announce("Indirizzo email copiato negli appunti.");

      setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = originalText;
      }, 2200);
    });
  });
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function initNdaDialog() {
  const openBtn = document.getElementById("open-nda-dialog");
  const dialog = document.getElementById("nda-dialog");
  if (!openBtn || !dialog) return;

  openBtn.addEventListener("click", () => {
    dialog.showModal();
  });

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
    });
  }
}

function initCurrentYear() {
  const el = document.getElementById("current-year");
  if (el) {
    el.textContent = String(new Date().getFullYear());
  }
}
