/**
 * ==========================================================================
 * CAIUSP // SYSTEM LOGIC & TERMINAL INTERACTION (VANILLA JS)
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initSystemClocks();
  initTerminal();
  initClipboardActions();
  initScrollNav();
});

/* --------------------------------------------------------------------------
 * 1. REAL-TIME TELEMETRY & CLOCKS
 * -------------------------------------------------------------------------- */
function initSystemClocks() {
  const elLocal = document.getElementById("clock-local");
  const elUtc = document.getElementById("clock-utc");

  function update() {
    const now = new Date();
    
    // Format Local Time (24h)
    const localStr = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    
    // Format UTC Time
    const utcHours = String(now.getUTCHours()).padStart(2, "0");
    const utcMins = String(now.getUTCMinutes()).padStart(2, "0");
    const utcSecs = String(now.getUTCSeconds()).padStart(2, "0");
    const utcStr = `${utcHours}:${utcMins}:${utcSecs} UTC`;

    if (elLocal) elLocal.textContent = `LOC: ${localStr}`;
    if (elUtc) elUtc.textContent = utcStr;
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
 * 2. INTERACTIVE TECHNICAL TERMINAL EMULATOR
 * -------------------------------------------------------------------------- */
function initTerminal() {
  const terminalInput = document.getElementById("terminal-cmd-input");
  const terminalOutput = document.getElementById("terminal-output");
  const terminalBody = document.querySelector(".terminal-body");

  if (!terminalInput || !terminalOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
Available system diagnostics:
  [whoami]      - Developer summary & engineering profile
  [stack]       - Complete technology & language breakdown
  [sap]         - Enterprise SAP track record & architecture
  [web]         - Modern Web (JS/TS + PHP) background
  [projects]    - High-density project catalog
  [status]      - Current availability & operational metrics
  [contact]     - Direct transmission channels & links
  [clear]       - Clear diagnostic output buffer
`,
    whoami: () => `
[ENGINEER PROFILE: CAIUSP]
* Title: Senior Full-Stack & Enterprise Systems Engineer
* Core: Modern Web Craft (JS/TS, PHP) + Enterprise Core (SAP Ecosystem, 3 yrs)
* Philosophy: Anti-bloat, high reliability, deterministic systems, sub-second latency.
* Focus: High-performance business applications & enterprise integration bridges.
`,
    stack: () => `
[TECHNICAL CAPABILITIES MATRIX]
- Backend:      PHP 8.x (OOP, Modern Frameworks, REST APIs), Node.js, ABAP, Python
- Frontend:     JavaScript (ESNext), TypeScript, OpenUI5 / SAP Fiori, Modern CSS/HTML
- Enterprise:   SAP BTP, SAP S/4HANA integrations, CAP (Cloud Application Programming)
- Databases:    PostgreSQL, MySQL, SAP HANA, Redis
- Tooling:      Git, Linux, Docker, CI/CD Pipelines, Microservices
`,
    sap: () => `
[ENTERPRISE SAP ECOSYSTEM - 3+ YEARS DEPLOYMENT]
* Specialized in bridging custom web architectures with SAP enterprise backends.
* S/4HANA & ECC custom extensions, ABAP object-oriented development.
* SAP BTP (Business Technology Platform) & Cloud Application Programming (CAP).
* SAP Fiori & OpenUI5 custom components with reactive frontend state.
* OData services design, enterprise RFC integrations, transactional data consistency.
`,
    web: () => `
[MODERN WEB CRAFTSMANSHIP]
* Full-stack JS/TS & PHP ecosystem mastery.
* High-throughput REST & GraphQL API design with security & audit logging.
* Pure performance: sub-100ms response times, zero-waste client bundles.
* Resilient architecture: event queues, cache invalidation strategies, database indexing.
`,
    projects: () => `
[SELECTED CASE STUDIES]
#01 [SAP-BTP-GW]   Enterprise SAP BTP & Web Integration Gateway
#02 [PHP-TS-API]   High-Throughput PHP & TypeScript Micro-Service Engine
#03 [UI5-REACT]    Industrial OpenUI5 Enterprise Component Framework
(Scroll down to the [03 // PROJECTS] section for technical specifications).
`,
    status: () => `
[TELEMETRY STATUS]
- Core State:    OPERATIONAL
- Deploy Target: GitHub Pages (Pristine Static, 0ms overhead)
- Bandwidth:     Lighthouse 100/100, zero-slop layout
- Availability:  Open for selective technical roles & enterprise integration contracts.
`,
    contact: () => `
[TRANSMISSION CHANNELS]
- GitHub:    https://github.com/caiusp
- Email:     caiusp@users.noreply.github.com
- Terminal:  Use the buttons in the footer to copy direct details.
`,
    clear: () => {
      terminalOutput.innerHTML = "";
      return "";
    }
  };

  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const raw = terminalInput.value.trim();
      if (!raw) return;

      commandHistory.push(raw);
      historyIndex = commandHistory.length;

      const [cmd, ...args] = raw.toLowerCase().split(" ");

      // Echo command
      appendOutput(`caiusp@dev:~$ ${raw}`, "text-amber");

      if (commands[cmd]) {
        const response = commands[cmd](args);
        if (response) appendOutput(response);
      } else {
        appendOutput(`bash: command not found: ${raw}. Type [help] for diagnostic commands.`, "text-muted");
      }

      terminalInput.value = "";
      terminalBody.scrollTop = terminalBody.scrollHeight;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex] || "";
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex] || "";
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = "";
      }
    }
  });

  function appendOutput(text, customClass = "") {
    const div = document.createElement("div");
    div.className = `terminal-output ${customClass}`;
    div.textContent = text;
    terminalOutput.appendChild(div);
  }

  // Hook for external buttons to trigger terminal inspection
  window.triggerTerminalCommand = (cmdStr) => {
    const terminalSection = document.getElementById("terminal");
    if (terminalSection) {
      terminalSection.scrollIntoView({ behavior: "smooth" });
    }
    terminalInput.value = cmdStr;
    terminalInput.focus();
    setTimeout(() => {
      terminalInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    }, 400);
  };
}

/* --------------------------------------------------------------------------
 * 3. CLIPBOARD & TOAST SYSTEM
 * -------------------------------------------------------------------------- */
function initClipboardActions() {
  const toast = document.getElementById("toast-feedback");
  const copyBtns = document.querySelectorAll("[data-copy]");

  copyBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`[CLIPBOARD] Copied: ${textToCopy}`);
      }).catch(() => {
        showToast(`[CLIPBOARD] Direct address: ${textToCopy}`);
      });
    });
  });

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }
}

/* --------------------------------------------------------------------------
 * 4. SCROLL SPY NAVIGATION
 * -------------------------------------------------------------------------- */
function initScrollNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}
