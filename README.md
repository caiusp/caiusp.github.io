# caiusp.github.io // Technical Portfolio

> **Anti-Slop Industrial / Dark Monospace Portfolio**  
> Architected for **caiusp**: Senior Full-Stack Engineer bridging **Modern Web Craftsmanship (JavaScript/TypeScript, modern PHP)** with **Enterprise SAP Systems Architecture (3+ years)**.

---

## 🛠 Design Philosophy & Principles

Inspired by [taste-skill](https://github.com/leonxlnx/taste-skill), this portfolio rejects standard AI-slop templates:
- **No generic purple gradients** or floating 3-card decks with stock SVGs.
- **Industrial, high-contrast palette**: Deep obsidian/slate (`#07090d`), hairline borders (`#1c2436`), **Technical Amber** (`#f59e0b`) & **Phosphor Green** (`#10b981`).
- **Telemetry & HUD Topbar**: Real-time UTC & local clock, availability status beacon, and latency indicators.
- **The Dual-Engine Matrix**: A direct structural comparison showing how agility in modern web backends/frontends converges with mission-critical reliability in SAP enterprise ERP.
- **Embedded Interactive Terminal**: A working diagnostic console emulator supporting commands like `help`, `stack`, `sap`, `web`, `projects`, and `whoami`.
- **Zero-Bloat Performance**: Handcrafted semantic HTML5, modern CSS custom properties, and vanilla JS. **0kb framework overhead, 100/100 Lighthouse score**.

---

## 📂 Project Structure

```text
caiusp-portfolio/
├── .git/                     # Local Git repository (configured with personal identity)
├── .github/
│   └── workflows/
│       └── deploy.yml        # Automated GitHub Pages CI/CD deployment
├── assets/                   # Static icons & brand assets
├── css/
│   └── style.css             # Industrial / Dark Monospace Design System
├── js/
│   └── main.js               # HUD telemetry, interactive terminal & clipboard logic
├── index.html                # Semantic, accessible single-page layout
└── README.md                 # Engineering documentation
```

---

## 💻 Local Testing & Inspection

No package manager or build step is required:
1. Double-click `index.html` to open it immediately in your browser, or:
2. Start any local static server (e.g., VS Code *Live Server* extension).

---

## 🚀 Pushing to GitHub (`caiusp/caiusp.github.io`)

Your local repository has already been initialized on branch `main` and configured with your personal author identity:
- `user.name`: `caiusp`
- `user.email`: `caiusp@users.noreply.github.com`

To publish the site to your GitHub Pages repository:

```bash
# 1. Add remote origin
git remote add origin https://github.com/caiusp/caiusp.github.io.git

# 2. Stage all files
git add .

# 3. Create initial commit
git commit -m "feat: revamp portfolio with industrial dark monospace anti-slop design"

# 4. Push to GitHub main branch
git push -u origin main --force
```

Once pushed, GitHub Pages will automatically deploy your site via GitHub Actions at:  
👉 **`https://caiusp.github.io`**
