# CaiusOS // Portfolio Personale Desktop Web

> Sistema Operativo Web personale per **Caius**: Sviluppatore Software Senior (Web JS/PHP + Enterprise SAP), maestro di beach volley, maker e appassionato di finanza/AI.

---

## 🖥️ Caratteristiche del Design (Desktop OS)

- **Finestre Desktop Operative**: Finestre trascinabili con barra del titolo e **pulsanti di controllo in alto a destra** (Riduci a icona `_`, Ingrandisci `□`, Chiudi `✕`).
- **Icone Desktop & Menu Start**: Accesso rapido alle sezioni cliccando sulle icone del desktop o dal menu *CaiusOS* nella taskbar in basso.
- **Taskbar Interattiva**: Mostra le app aperte, sincronizza lo stato (minimizzato/attivo), indicatore di disponibilità e orologio di sistema.
- **Contenuti Autentici & Umani**:
  - `Chi_Sono.txt`: Presentazione da dev senior, approccio concreto e pragmatico.
  - `Percorso_e_Lavoro`: Il connubio tra web full-stack (JS/PHP) e sistemi critici enterprise SAP.
  - `Progetto_Zunarelli.app`: Caso studio reale con link live, sviluppo da zero e posizionamento SEO locale.
  - `Oltre_il_Codice`: Passione per il beach volley da maestro, cultura DIY/Maker, crypto/finanza e AI trends.
  - `Due_Chiacchiere.msg`: Modulo di contatto amichevole e immediato (copia email con feedback, mailto, GitHub).
  - `Cestino`: Easter egg che mostra i file AI-slop eliminati.
- **Reattività Mobile**: Su schermi piccoli (< 768px), le finestre si adattano fluidamente a schermo intero mantenendo i pulsanti di controllo.

---

## 📂 Struttura del Repository

```text
caiusp-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml    # Pipeline CI/CD automatica su GitHub Pages
├── css/
│   └── style.css         # Stile grafico desktop OS moderno e scuro
├── js/
│   └── main.js           # Window manager (drag, minimizza, massimizza, taskbar)
├── index.html            # Ambiente desktop e finestre
└── README.md
```

---

## 🚀 Pubblicazione su GitHub Pages

Per pubblicare sul tuo repository `caiusp.github.io`:

```bash
git add .
git commit -m "feat: desktop os style con finestre e pulsanti di chiusura in alto a destra"
git push -u origin main
```
