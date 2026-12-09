# Violeta Sánchez · Personal Portfolio

Personal portfolio website for **Violeta Sánchez** — Artificial Intelligence Engineering Student at Rey Juan Carlos University (URJC).

Built with clean, semantic HTML5, modern CSS3, and JavaScript with zero external dependencies and full responsiveness. Inspired by the typographic cadence, modular rhythm, and polish of [deckerj.com](https://www.deckerj.com/).

---

## 🚀 Quick Start (Local Preview)

### Option 1: Direct File Preview (Zero Tools Required)
Simply double-click `index.html` or open it in any web browser. Everything (styles, scripts, images) is self-contained.

### Option 2: Run with Node.js
Run the zero-dependency built-in server:
```bash
node server.js
# Or
npm start
```
Then visit: [http://localhost:8080](http://localhost:8080)

---

## ☁️ Deploy to Google Cloud Run

Deploy directly from source to Cloud Run in one command (no Dockerfile or npm build step required):

```bash
gcloud run deploy violeta-portfolio \
  --source . \
  --region europe-west1 \
  --allow-unauthenticated
```

Or deploy interactively:
```bash
gcloud run deploy --source .
```

Google Cloud Run will automatically detect `package.json` with Node.js and run `node server.js` on the assigned `PORT` (8080).

---

## 📁 Project Structure

```
my-Portfolio/
├── assets/
│   └── violeta-sanchez.jpg   # Featured portfolio photo
├── index.html                 # Semantic HTML structure
├── style.css                  # Responsive design, Decker-inspired typography & themes
├── script.js                  # Theme switcher, scrollspy, interactive tilt & copy toast
├── server.js                  # Minimal zero-dependency Node.js HTTP server
├── package.json               # Node start script ("node server.js")
├── .gcloudignore              # Build & upload optimization for Cloud Run
└── README.md                  # Documentation & deployment guide
```

---

## ✨ Features

- **Typography & Layout Rhythm**: Modern typography, dual-tone split headlines, floating glassmorphism navbar, and subtle grid alignment inspired by modern design standards.
- **Hero & Profile Card**: Interactive 3D tilt portrait card with status badges, direct links to LinkedIn, email, and phone.
- **Career & Leadership Journey**: Split layout highlighting international coordination in Canada & the US (Toronto, Vancouver, New York) and STEM teaching/coaching in Spain.
- **Interactive Project Showcase**: Filterable showcase (AI/ML, Algorithms, Systems) with deep-dive modal specifications for CV, NLP, Search, and IoT.
- **Technical Skills Matrix**: Comprehensive categorization covering AI/ML, Algorithms, Languages, Frameworks, and DevOps.
- **Instant Actions**: One-click email copy with instant feedback toast, live Madrid CET time ticker, and theme switcher (Dark/Light mode).
