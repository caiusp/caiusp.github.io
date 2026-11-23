/**
 * ==========================================================================
 * CAIUS_OS // WINDOW MANAGER & DESKTOP LOGIC
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initWindowManager();
  initTaskbarClock();
  initStartMenu();
  initClipboardActions();
  initAIVaultAuth();
});

let highestZIndex = 100;

function initWindowManager() {
  const windows = document.querySelectorAll(".os-window");
  const taskbarAppsContainer = document.getElementById("taskbar-apps");
  const desktopIcons = document.querySelectorAll(".desktop-icon");

  // Inizializza stato e trascina finestre
  windows.forEach((win) => {
    setupWindowDrag(win);
    setupWindowControls(win);

    win.addEventListener("mousedown", () => {
      bringToFront(win);
    });
  });

  // Desktop Icons Click
  desktopIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
      // Seleziona visivamente l'icona
      desktopIcons.forEach(i => i.classList.remove("selected"));
      icon.classList.add("selected");

      const targetId = icon.getAttribute("data-window-target");
      if (targetId) {
        openWindow(targetId);
      }
    });
  });

  // Inline buttons con data-open-target
  document.querySelectorAll("[data-open-target]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetId = btn.getAttribute("data-open-target");
      if (targetId) {
        openWindow(targetId);
      }
    });
  });

  // Deseleziona icone cliccando sullo sfondo del desktop
  const desktop = document.getElementById("desktop");
  if (desktop) {
    desktop.addEventListener("click", (e) => {
      if (e.target === desktop) {
        desktopIcons.forEach(i => i.classList.remove("selected"));
      }
    });
  }

  // Aggiorna la taskbar all'avvio
  updateTaskbar();

  // Porta la finestra bio in primo piano
  const bioWin = document.getElementById("win-bio");
  if (bioWin) bringToFront(bioWin);
}

/* --------------------------------------------------------------------------
 * 1. TRASCINAMENTO FINESTRA (DRAG)
 * -------------------------------------------------------------------------- */
function setupWindowDrag(win) {
  const titlebar = win.querySelector(".window-titlebar");
  if (!titlebar) return;

  let isDragging = false;
  let startX, startY, initialLeft, initialTop;

  titlebar.addEventListener("mousedown", (e) => {
    // Non avviare drag se si clicca sui pulsanti di controllo in alto a dx
    if (e.target.closest(".window-controls")) return;
    if (win.classList.contains("maximized")) return;

    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;

    const rect = win.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    bringToFront(win);

    function onMouseMove(moveEvent) {
      if (!isDragging) return;
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      let newLeft = initialLeft + deltaX;
      let newTop = initialTop + deltaY;

      // Limiti desktop
      const desktop = document.getElementById("desktop");
      const maxW = desktop ? desktop.clientWidth - 80 : window.innerWidth - 80;
      const maxH = desktop ? desktop.clientHeight - 40 : window.innerHeight - 80;

      newLeft = Math.max(10, Math.min(newLeft, maxW));
      newTop = Math.max(10, Math.min(newTop, maxH));

      win.style.left = `${newLeft}px`;
      win.style.top = `${newTop}px`;
    }

    function onMouseUp() {
      isDragging = false;
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

/* --------------------------------------------------------------------------
 * 2. PULSANTI CONTROLLO FINESTRA (TOP-RIGHT)
 * -------------------------------------------------------------------------- */
function setupWindowControls(win) {
  const btnClose = win.querySelector(".win-close");
  const btnMin = win.querySelector(".win-min");
  const btnMax = win.querySelector(".win-max");

  if (btnClose) {
    btnClose.addEventListener("click", (e) => {
      e.stopPropagation();
      win.style.display = "none";
      win.classList.remove("active-window");
      updateTaskbar();
    });
  }

  if (btnMin) {
    btnMin.addEventListener("click", (e) => {
      e.stopPropagation();
      win.classList.add("minimized");
      win.classList.remove("active-window");
      updateTaskbar();
    });
  }

  if (btnMax) {
    btnMax.addEventListener("click", (e) => {
      e.stopPropagation();
      win.classList.toggle("maximized");
      btnMax.innerHTML = win.classList.contains("maximized") ? "&#10713;" : "&#9633;";
      bringToFront(win);
    });
  }
}

/* --------------------------------------------------------------------------
 * 3. GESTIONE STATO, FOCUS E APERTURA
 * -------------------------------------------------------------------------- */
function bringToFront(win) {
  highestZIndex++;
  win.style.zIndex = highestZIndex;

  document.querySelectorAll(".os-window").forEach(w => w.classList.remove("active-window"));
  win.classList.add("active-window");

  updateTaskbar();
}

function openWindow(winId) {
  const win = document.getElementById(winId);
  if (!win) return;

  win.style.display = "flex";
  win.classList.remove("minimized");
  bringToFront(win);
  updateTaskbar();
}

/* --------------------------------------------------------------------------
 * 4. SINCRONIZZAZIONE TASKBAR
 * -------------------------------------------------------------------------- */
function updateTaskbar() {
  const taskbarApps = document.getElementById("taskbar-apps");
  if (!taskbarApps) return;

  taskbarApps.innerHTML = "";

  const allWindows = document.querySelectorAll(".os-window");
  allWindows.forEach((win) => {
    // Mostra solo finestre aperte (non display: none)
    if (win.style.display === "none") return;

    const titleText = win.querySelector(".window-title-text")?.textContent || "App";
    const icon = win.querySelector(".window-icon")?.textContent || "📄";
    const isMinimized = win.classList.contains("minimized");
    const isActive = win.classList.contains("active-window") && !isMinimized;

    const tab = document.createElement("button");
    tab.className = `taskbar-tab ${isActive ? "active" : ""}`;
    tab.innerHTML = `<span>${icon}</span> <span>${titleText.split("—")[0].trim()}</span>`;

    tab.addEventListener("click", () => {
      if (isMinimized) {
        win.classList.remove("minimized");
        bringToFront(win);
      } else if (isActive) {
        win.classList.add("minimized");
        win.classList.remove("active-window");
        updateTaskbar();
      } else {
        bringToFront(win);
      }
    });

    taskbarApps.appendChild(tab);
  });
}

/* --------------------------------------------------------------------------
 * 5. OROLOGIO TASKBAR
 * -------------------------------------------------------------------------- */
function initTaskbarClock() {
  const clockEl = document.getElementById("taskbar-clock");
  if (!clockEl) return;

  function tick() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hours}:${minutes}`;
  }

  tick();
  setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
 * 6. MENU START
 * -------------------------------------------------------------------------- */
function initStartMenu() {
  const startBtn = document.getElementById("start-menu-btn");
  const startMenu = document.getElementById("start-menu");

  if (!startBtn || !startMenu) return;

  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.toggle("show");
    startBtn.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) {
      startMenu.classList.remove("show");
      startBtn.classList.remove("active");
    }
  });

  // Start items click
  startMenu.querySelectorAll("[data-window-target]").forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("data-window-target");
      if (targetId) {
        openWindow(targetId);
        startMenu.classList.remove("show");
        startBtn.classList.remove("active");
      }
    });
  });

  // Mostra tutte le finestre
  const btnShowAll = document.getElementById("btn-show-all-windows");
  if (btnShowAll) {
    btnShowAll.addEventListener("click", () => {
      document.querySelectorAll(".os-window").forEach((win, idx) => {
        if (win.id !== "win-trash") {
          win.style.display = "flex";
          win.classList.remove("minimized");
          win.style.top = `${30 + idx * 30}px`;
          win.style.left = `${100 + idx * 40}px`;
        }
      });
      updateTaskbar();
      startMenu.classList.remove("show");
      startBtn.classList.remove("active");
    });
  }
}

/* --------------------------------------------------------------------------
 * 7. COPIA EMAIL & TOAST NOTIFICA
 * -------------------------------------------------------------------------- */
function initClipboardActions() {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  if (!copyBtn) return;

  const email = copyBtn.getAttribute("data-email");
  const btnText = copyBtn.querySelector(".btn-text");

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
      if (btnText) {
        const originalText = btnText.textContent;
        btnText.textContent = "Email copiata!";
        setTimeout(() => {
          btnText.textContent = originalText;
        }, 2200);
      }

      if (toast) {
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 2400);
      }
    }).catch(() => {
      window.location.href = `mailto:${email}`;
    });
  });
}

/* --------------------------------------------------------------------------
 * 8. AUTENTICAZIONE FITTIZIA VAULT PROGETTI AI (NDA)
 * -------------------------------------------------------------------------- */
function initAIVaultAuth() {
  const form = document.getElementById("ai-vault-form");
  const userInput = document.getElementById("ai-user-input");
  const passInput = document.getElementById("ai-pass-input");
  const submitBtn = document.getElementById("btn-submit-ai-auth");
  const feedbackBox = document.getElementById("ai-auth-feedback");
  const feedbackTitle = document.getElementById("auth-feedback-title");
  const feedbackMsg = document.getElementById("auth-feedback-msg");
  const winAIBody = document.querySelector("#win-ai-projects .window-body");

  if (!form || !submitBtn || !feedbackBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const userVal = userInput ? userInput.value.trim().toLowerCase() : "";
    const passVal = passInput ? passInput.value.trim().toLowerCase() : "";

    // Simula caricamento di verifica crittografica
    const labelSpan = submitBtn.querySelector(".auth-btn-label");
    const originalLabel = labelSpan ? labelSpan.textContent : "Autentica Sessione";
    
    submitBtn.disabled = true;
    if (labelSpan) labelSpan.textContent = "Verifica crittografica in corso...";
    feedbackBox.style.display = "none";

    setTimeout(() => {
      submitBtn.disabled = false;
      if (labelSpan) labelSpan.textContent = originalLabel;

      feedbackBox.style.display = "flex";

      // Piccola personalizzazione simpatica su tentativi comuni
      if (userVal.includes("caius") || passVal.includes("caius") || passVal.includes("admin") || passVal.includes("root")) {
        feedbackTitle.textContent = "TENTATIVO DI OVERRIDE RILEVATO // SESSIONE BLOCCATA";
        feedbackMsg.textContent = "Tentativo di bypass amministrativo registrato 😉. Per accedere ai repository e ai benchmark dei progetti AI sviluppati sotto vincolo di riservatezza (NDA), inviami una richiesta formale via email.";
      } else if (userVal.includes("demo") || passVal.includes("demo") || userVal.includes("guest") || passVal.includes("test")) {
        feedbackTitle.textContent = "ID DEMO NON ATTIVO // CLUSTER PROTETTO";
        feedbackMsg.textContent = "La sandbox dimostrativa pubblica è attualmente sospesa per aggiornamenti di sicurezza. Se sei un'azienda o un potenziale partner interessato ai modelli AI proprietari, contattami per una sessione guidata.";
      } else {
        feedbackTitle.textContent = "ACCESSO NEGATO // CODICE ERRORE 403-NDA";
        feedbackMsg.textContent = "Credenziali non autorizzate o token di sessione non valido sul nodo AI-AGENT-NODE-09. I progetti AI proprietari sono soggetti a rigorosi accordi di non divulgazione (NDA). Contatta direttamente Caius per richiedere una chiave temporanea.";
      }

      // Scrolla in basso per rendere visibile il messaggio
      if (winAIBody) {
        winAIBody.scrollTo({
          top: winAIBody.scrollHeight,
          behavior: "smooth"
        });
      }
    }, 750);
  });
}
