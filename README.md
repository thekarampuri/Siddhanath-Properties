# Siddhanath Properties — React Website

A minimalist, high-end, responsive website built with **React**, **Vite**, **Framer Motion**, and **Glassmorphism design tokens** for **Siddhanath Properties** (Builders & Developers, Solapur, Maharashtra).

---

## 🚀 Quick Start

To run the development server locally:

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite dev server
npm run dev
```

Or on Windows, simply double-click **`start.bat`**.

---

## 📂 React Architecture

```
/
├── index.html                      ← Vite HTML root with Cormorant Garamond & DM Sans typography
├── vite.config.js                  ← Vite configuration
├── package.json                    ← React 18, Framer Motion, Vite dependencies
├── start.bat                       ← One-click development server launcher
├── public/                         ← Public assets (images, logo)
│   ├── logo.jpeg                   ← Siddhanath Properties logo
│   ├── 3d plot.jpg                 ← Yuvaraj Premium 3D plot visual (Hero bg & cards)
│   └── file.png                    ← Yuvaraj Premium entrance gate visual
└── src/
    ├── main.jsx                    ← Application bootstrap
    ├── App.jsx                     ← Main assembly of all sections & floating widgets
    ├── config.js                   ← Central configuration (company, directors, projects, WhatsApp)
    ├── animations.js               ← Shared Framer Motion animation variants & easing
    ├── hooks.js                    ← Custom hooks (useScrolled, useScrollDir, useInView)
    ├── styles/
    │   └── index.css               ← Design tokens, reset, typography, and glassmorphic utilities
    └── components/
        ├── Icons.jsx               ← Handcrafted SVG icons
        ├── Navbar.jsx              ← Glassmorphism navbar with scroll-hide & mobile overlay
        ├── Hero.jsx                ← Hero section with parallax background, stat bar & scroll prompt
        ├── About.jsx               ← Two-column editorial about section with floating glass tag
        ├── Projects.jsx            ← Plotting projects showcase with hover zoom & status tags
        ├── Journey.jsx             ← Milestone timeline with sticky visual and glass highlight
        ├── Services.jsx            ← Plotting, Bond Writing & Land Advisory with glassmorphism cards
        ├── Trust.jsx               ← Deep-green contrast section with translucent glass cards
        ├── FAQ.jsx                 ← Smooth interactive Framer Motion accordion
        ├── Contact.jsx             ← Director direct contact cards & WhatsApp enquiry form
        ├── Footer.jsx              ← Luxury footer with brand info, quick links & back-to-top
        └── FAB.jsx                 ← Pulsing Floating WhatsApp Action Button
```

---

## 🎨 Aesthetics & Glassmorphism

- **Quiet Confidence Palette**: Deep forest green (`#102C24`), warm ivory (`#F5F2EA`), and brushed gold accents (`#B99A60`).
- **Glassmorphism**: Backdrop blur with translucent borders (`.glass` and `.glass-light` utilities).
- **Framer Motion**: Smooth cubic-bezier transitions (`[0.22, 1, 0.36, 1]`), scroll-triggered fades, parallax hero background, and micro-hover interactions.

---

## ⚙️ Customization & Updating Content

All editable content is centralized in **`src/config.js`**:
- **Company Info**: Name, tagline, address, email.
- **Directors**: Names, phone numbers, and WhatsApp numbers.
- **Projects**: Names, locations, status (`sold-out` / `coming-soon`), and features.
- **WhatsApp Messages**: Pre-configured messages for instant enquiries.
