# Project Recreation Prompts for Avance Website

This document contains step-by-step prompts to help you (or anyone) recreate this entire project/website from scratch in Windsurf or a similar AI coding environment.

---

## 1. Project Initialization & Stack

**Prompt:**
> Create a new Next.js project with the `app` directory structure (Next.js 13+). Add Tailwind CSS for styling and PostCSS for processing. Set up ESLint with recommended settings for Next.js and React. Initialize the project with a `README.md`, `.gitignore`, and a starter `.env.local` file. Use npm as the package manager.

---

## 2. Core Configuration

**Prompt:**
> Configure the project with the following files:
> - `next.config.js` and/or `next.config.mjs` for custom Next.js settings (e.g., image domains, experimental features).
> - `tailwind.config.js` with custom theme settings, colors, and plugins as needed.
> - `postcss.config.mjs` for Tailwind/PostCSS integration.
> - `jsconfig.json` for module path aliases if used.
> - `eslint.config.mjs` for linting rules.

---

## 3. Directory & File Structure

**Prompt:**
> Set up the following directory structure inside `src`:
> - `app/` for Next.js app pages and layouts.
> - `components/` for reusable React components.
> - `context/` for React context providers.
> - `data/` for static data files.
> - `hooks/` for custom React hooks.
> - `styles/` for global and module CSS.
> - `utils/` for utility/helper functions.

---

## 4. Pages & Routing

**Prompt:**
> In the `src/app` directory, create:
> - `layout.js` as the root layout for the app.
> - `page.js` as the homepage, including any animated backgrounds or hero sections.
> - Subdirectories for each route (e.g., `about/`, `login/`, `services/`), each with its own `page.js` and `metadata.js` if needed.
> - An `api/` folder for custom API endpoints (e.g., `api/inquiries/route.js`).
> - `globals.css` for global styles.
> - `metadata.config.js` and `metadata.js` for SEO/meta tags.

---

## 5. Components & Features

**Prompt:**
> In the `components/` directory, create all reusable UI components (e.g., Navigation, Footer, Forms, AnimatedBackground, etc.). Ensure components use Tailwind CSS classes for styling. Use Framer Motion for animations where needed (e.g., animated blurred gradient blob backgrounds).

---

## 6. Static & Public Assets

**Prompt:**
> Place all static assets in the `public/` directory:
> - Images (e.g., hero images, logos, SVGs)
> - Videos (e.g., hero-video.mp4)
> - HTML verification files (e.g., `googleab02cabcfba702e2.html`)
> - SEO files (e.g., `robots.txt`, `sitemap.xml`)
> - Subfolders for grouped assets (e.g., `about/`, `team/`, `images/`)

---

## 7. Special Features & Fixes

**Prompt:**
> Implement the following special features and fixes:
> - An animated blurred gradient blob background on the homepage using a fixed div sized to the viewport, with a resize handler and a fullscreenchange event listener to ensure it fills the screen in fullscreen mode.
> - A mobile navbar with a solid black background that avoids z-index stacking issues (ensure the nav’s parent and itself have correct z-index values relative to overlays and main backgrounds).
> - Custom form handling for inquiries, using the API route in `src/app/api/inquiries/route.js`.

---

## 8. Deployment & Environment

**Prompt:**
> Prepare the project for deployment:
> - Add a production-ready `.env.local` template.
> - Ensure all environment variables are used securely.
> - Add a `README.md` with setup and deployment instructions.
> - Configure deployment for Vercel, Netlify, or your preferred provider.

---

## 9. Package Management

**Prompt:**
> Install all required dependencies:
> - Next.js, React, React DOM
> - Tailwind CSS, PostCSS, autoprefixer
> - Framer Motion (for animations)
> - Other utilities as needed (e.g., react-hook-form, zod, sharp for image optimization, etc.)

---

## 10. Linting & Formatting

**Prompt:**
> Set up ESLint and Prettier for code quality and formatting. Add lint and format scripts to `package.json`.

---

### How to Use These Prompts

- Input each prompt in order into Windsurf (or similar AI dev environment).
- For custom business logic, copy-paste or describe the code from your existing components, pages, and API routes as needed.
- For assets, upload or describe the required files.

---

If you want more granular prompts for each component, page, or feature, let me know!
