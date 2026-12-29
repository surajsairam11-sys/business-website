# NexaScale Studio — Multi-Page Business Website

A clean, responsive, multi-page business website built from scratch using **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Pages Included

- **`index.html` (Home):** Hero section with performance snapshot, featured services, animated company stats, interactive client testimonials carousel, and CTA banner.
- **`about.html` (About):** Company story, milestone timeline, core values, and leadership team profiles.
- **`services.html` (Services):** Filterable services catalog (`All`, `Engineering`, `Design`, `Growth`) and an interactive **Project Scope & Cost Estimator**.
- **`faq.html` (FAQ):** Searchable, topic-filterable FAQ accordion with an **Expand All / Collapse All** toggle.
- **`contact.html` (Contact):** Functional contact form with client-side validation, live character counter, inline error states, and submission confirmation summary.

## Folder Structure

```text
business-website/
├── index.html
├── about.html
├── services.html
├── faq.html
├── contact.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── main.js
```

## Key Features

- **Responsive Navigation & Mobile Drawer:** Sticky glassmorphic header with mobile slide-out drawer, backdrop, and keyboard (`Escape`) support.
- **Dark / Light Theme Toggle:** Persisted in `localStorage`.
- **Accessibility:** Semantic HTML5 landmarks, skip-to-content link, ARIA attributes, and `prefers-reduced-motion` support.
- **Zero Build Dependencies:** Opens directly in any browser or via VS Code Live Server, and deploys cleanly to static hosts.

## Deploying to GitHub & Hosting Platforms

### 1. Push to GitHub
```bash
cd business-website
git init
git add .
git commit -m "Initial commit: NexaScale Studio multi-page business website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 2. Deploy
- **GitHub Pages:** In your GitHub repository, go to **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
- **Netlify / Vercel:** Connect your GitHub repository (leave the build command empty and set publish directory to `.`) or drag-and-drop the `business-website` folder into Netlify Drop.
