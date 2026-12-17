# Hafiz Rabi-Us-Saim — Developer Portfolio

Personal portfolio website for **Hafiz Rabi-Us-Saim**, a MERN Stack Developer based in Lahore, Pakistan. Built with React 19, Vite 8, Tailwind CSS 4, and Lucide React.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/postcss`, CSS-first `@theme` configuration)
- **Icons:** Lucide React
- **Linting:** Oxlint

## Features

- **Dark & Light Theme:** Persisted via `localStorage`, respects `prefers-color-scheme` on first visit, and initializes before first paint to prevent theme flash.
- **Responsive Navigation:** Sticky navbar with scroll-spy section highlighting, smooth scrolling, and keyboard-accessible mobile drawer.
- **Interactive Portfolio Sections:** Hero, About, Services, categorized Skills (without arbitrary percentages), filterable Projects with Case Study modals, vertical Education & Training timeline, and Contact form with validation, copy-email, and `mailto:` / endpoint delivery.
- **Resume / CV Preview & Export:** Printable ATS-friendly CV modal (`Print / Save PDF` and standalone HTML download).
- **SEO & Accessibility:** Semantic landmarks, skip-to-content link, Open Graph metadata, Person JSON-LD structured data, and `prefers-reduced-motion` support.

## Project Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── ResumeModal.jsx
│   ├── Services.jsx
│   ├── Skills.jsx
│   └── ThemeToggle.jsx
├── data/
│   └── portfolioData.js
├── hooks/
│   └── useInView.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

```bash
npm ci
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run lint` — Run Oxlint checks
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build locally

## Configuration

Copy `.env.example` to `.env` if you want to configure optional public links or a form endpoint:

- `VITE_GITHUB_URL` — Public GitHub profile URL
- `VITE_LINKEDIN_URL` — Public LinkedIn profile URL
- `VITE_CONTACT_FORM_ENDPOINT` — Optional Formspree/Web3Forms endpoint for direct contact form submission
