# Ankit Kumar Das — Portfolio Website

Personal portfolio website for **Ankit Kumar Das** (Engineer & Developer), built as a fast, zero-dependency static site with a cosmic noir dark theme, a matching warm light theme, self-hosted typography, interactive project modals, and a direct PDF resume download.

**Live Site:** [https://ankitkumardas.antideploy.app](https://ankitkumardas.antideploy.app)

---

## Features

- **Dark & Light Themes** — Default cosmic noir dark palette (`#050507`, Velvet Purple `#B86A82`, Mellow Ochre `#DFBE82`) with a matching light sibling (`#FFF9FA`, Deep Velvet Purple `#5A2334`, Deep Mellow Ochre `#7F5F27`), persisted in `localStorage`.
- **Animated Space Background** — Lightweight `<canvas>` starfield rendered with pure circular dots and soft halos, respecting `prefers-reduced-motion` and hidden during print.
- **Floating Pill Navbar & Footer** — Responsive pill navigation with monogram, custom signature typography, section links, theme toggle, direct PDF resume download (`AnkitKumarDas.pdf`), and a mobile drawer menu.
- **Hero Section** — Custom stylized portrait matching each theme, glowing **Ethnocentric** name display, separate `Engineer` and `Developer` solid mellow ochre badges, tagline, and social icon links (X, LinkedIn, GitHub, Email).
- **Expandable Experience Section** — Clean accordion card layout (most recent first) ready for future roles with zero JavaScript changes needed.
- **Categorized Skills Grid** — 40 monochrome glowing SVG technology logos across 6 categories (`Programming Languages`, `Frontend`, `AI & ML`, `Backend & APIs`, `Data & Databases`, `Tools & Cloud`), sized to fit neatly on a desktop screen.
- **Interactive Projects Showcase** — 2×2 card grid with mini UI previews and split detail modals (also available on `projects.html`):
  - **[IncidentIQ](https://github.com/ankkiiittt/IncidentIQ)** — Enterprise AI incident intelligence platform (Java 21, Spring Boot, React, TypeScript, PostgreSQL + `pgvector`, Kafka, Redis, Keycloak).
  - **[StatementIQ](https://github.com/ankkiiittt/StatementIQ)** — Bank statement analyzer for Indian PDF formats with balance reconciliation and typed chat ([Live Demo](https://statementiq.streamlit.app/)).
  - **[StockMarketPredictorHCLA](https://github.com/ankkiiittt/StockMarketPredictorHCLA)** — Hybrid CNN-LSTM-Attention stock & volatility predictor with VMD denoising and live news sentiment ([Live Demo](https://hcla-stock-predictor.streamlit.app)).
  - **[SortingVisualizerUpdated](https://github.com/ankkiiittt/SortingVisualizerUpdated)** — Real-time sorting algorithm visualizer built with React 19, TypeScript, and Vite ([Live Demo](https://sorting-visualiizerr.netlify.app)).
- **Self-Hosted Typography** — All fonts are bundled locally in `assets/` (`Ethnocentric`, `Jadyn Maria`, `Playfair Display`, `DM Sans`, `IBM Plex Mono`, `Dancing Script`, `Hanken Grotesk`, `Michroma`, `Allura`).
- **Responsive Across Devices** — Tested and tuned for desktop, tablet, and mobile viewports.

---

## Project Structure

```text
.
├── index.html                 # Main portfolio page
├── projects.html              # Dedicated projects page
├── styles.css                 # Base utility & layout stylesheet
├── compat.css                 # Cross-browser & responsive compatibility rules
├── redesign.css               # Custom theme, pill navbar/footer, skills, cards & modal styles
├── script.js                  # Theme toggle, mobile drawer, space canvas, accordions & modals
├── .antideploy.json           # Antideploy application ID
├── AGENTS.md                  # Deployment instructions for AI coding agents
└── assets/
    ├── AnkitKumarDas.pdf      # Downloadable resume PDF
    ├── apple-touch-icon.png   # Touch / company logo icon
    ├── favicon.ico            # Multi-size favicon
    ├── portrait-dark.png      # Stylized hero portrait (dark theme)
    ├── portrait-light.png     # Stylized hero portrait (light theme)
    └── *.woff2 / *.otf / *.ttf # Self-hosted font files
```

---

## Run Locally

No build step or package installation is required. Serve the directory with any static HTTP server:

```bash
# Python 3
python -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser.

---

## Deployment

This project is hosted as a static site on **Antideploy**:

- **Live URL:** [https://ankitkumardas.antideploy.app](https://ankitkumardas.antideploy.app)
- **App config:** Application ID is stored in [`.antideploy.json`](.antideploy.json) (no secrets are stored in this repository).
- **Redeploying:** Follow [`AGENTS.md`](AGENTS.md) or [antideploy.com/agent.md](https://antideploy.com/agent.md).

---

## Adding New Experience Entries

To add a new role in `index.html`, duplicate the `<li class="exp-card">` block inside `<ul class="exp-list">` at the **top** of the list (most recent first), give it a unique `id` / `aria-controls` pair, and update the logo, company, role, dates, location, bullets, and tech stack tags. `script.js` wires new accordion cards automatically.

---

## Connect

- **GitHub:** [github.com/ankkiiittt](https://github.com/ankkiiittt)
- **LinkedIn:** [linkedin.com/in/ankkiiittt](https://www.linkedin.com/in/ankkiiittt)
- **X:** [x.com/ankkiiittt](https://www.x.com/ankkiiittt)
- **Book a call:** [cal.com/ankkiiittt](https://cal.com/ankkiiittt)
- **Email:** [ankittkudas@gmail.com](mailto:ankittkudas@gmail.com)

---

© 2026 Ankit Kumar Das. All rights reserved.
