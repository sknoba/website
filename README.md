# THE SKNOBA — Official Website

Official digital identity and open-source showcase for **THE SKNOBA** — a technology-driven organization building modular, performant, and developer-friendly open-source software with clarity, creativity, and purpose.

- **Official Website:** [https://tsknoba.com/](https://tsknoba.com/)
- **GitHub Organization:** [https://github.com/the-sknoba/](https://github.com/the-sknoba/)
- **Contact:** [contact@tsknoba.com](mailto:contact@tsknoba.com)

---

## Tech Stack

Built entirely with core web standards — **zero frameworks, zero CSS libraries, and zero build tools required**:

- **HTML5** — Semantic landmarks, SEO/Open Graph metadata, accessible navigation, and inline SVG graphics
- **CSS3** — Dark-first design system with light-theme support, CSS Grid & Flexbox layouts, glassmorphism surfaces, fluid typography (`clamp()`), and `prefers-reduced-motion` support
- **Vanilla JavaScript (ES6+)** — Modular, dependency-free interactivity using `IntersectionObserver`, Fetch API, and safe DOM manipulation

---

## Project Structure

```text
.
├── assets/
│   ├── apple-touch-icon.png     # Apple touch icon (180x180)
│   ├── favicon-16x16.png        # Browser favicon (16x16)
│   ├── favicon-32x32.png        # Browser favicon (32x32)
│   ├── logo-icon-dark.png       # High-res square brand icon (512x512)
│   ├── logo-mark.png            # Transparent swoosh brand symbol
│   ├── logo-wordmark-dark.png   # Primary wordmark for light backgrounds
│   └── logo-wordmark-light.png  # Primary wordmark for dark backgrounds
├── favicon.ico                  # Multi-size favicon (16x16, 32x32, 48x48)
├── index.html                   # Semantic page structure and all nine organization sections
├── style.css                    # Design tokens, dark/light themes, responsive grid, and animations
├── script.js                    # Navigation, theme toggle, scroll reveals, and GitHub API integration
└── README.md                    # Project documentation
```

---

## Key Features

- **Responsive Sticky Navigation:** Transparent header with blur-on-scroll, active section highlighting, accessible mobile drawer menu (`Escape` and outside-click dismissal), and smooth scrolling.
- **Dark-First Theme Toggle:** Deep obsidian/charcoal dark mode with electric blue, violet, and cyan accents, plus an accessible light-mode toggle persisted via `localStorage`.
- **Core Sections:** Hero showcase, About & Core Values (*Modular Architecture*, *Performance First*, *Developer Friendly*, *Open & Accessible*), Capabilities (*What We Build*), Projects & Experiments, GitHub & Open Source, Philosophy statement, Contact channels, and Footer.
- **Live GitHub Repository Sync:** Fetches public repositories from `https://api.github.com/orgs/the-sknoba/repos?sort=updated`, displaying loading skeletons, an empty state, error handling with retry, and animated counters for verified API statistics (repository count, stars, and forks).
- **Verified Offline Fallback:** When the GitHub API is unavailable, displays verified fallback details for [`zhanangbhoomi`](https://github.com/the-sknoba/zhanangbhoomi) without fabricating statistics.
- **Accessibility & Utilities:** Skip-to-content link, visible `:focus-visible` outlines, one-click email copy button, dynamic copyright year, and back-to-top button.

---

## Running Locally

Because the site uses no build step or package manager, you can run it directly in either of two ways:

1. **Direct Browser Open:** Open `index.html` directly in any modern web browser.
2. **Local Static Server (Optional):**
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

---

## Contributing & Contact

Interested in collaborating or contributing to open-source initiatives at **THE SKNOBA**?

- Explore repositories on GitHub: [github.com/the-sknoba](https://github.com/the-sknoba/)
- Reach out via email: [contact@tsknoba.com](mailto:contact@tsknoba.com)
