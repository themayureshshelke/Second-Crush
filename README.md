# The Second Crush — Static Multi-Page Catering Website Rebuild

Static commercial catering website for **The Second Crush** (`https://www.thesecondcrush.com/`).

## Website Preview

[Open the live website](https://www.thesecondcrush.com/) · [View the GitHub repository](https://github.com/themayureshshelke/Second-Crush)

[![The Second Crush website preview](https://image.thum.io/get/width/1200/crop/800/noanimate/https://www.thesecondcrush.com/)](https://www.thesecondcrush.com/)

The Second Crush is a multi-page catering website for pure vegetarian weddings, celebrations, and corporate events, with service details, menu and package information, a food gallery, and an enquiry form.

## Website Demonstration

- **Homepage** — introduces the catering service and guides visitors to services, food selections, packages, gallery, and quote requests.
- **About / Services** — `/about/` explains the business; dedicated service pages cover wedding, corporate, birthday, house-function, and Jain catering.
- **Menu or Packages** — `/menu/` presents menu selections and `/packages/` describes catering package options.
- **Gallery** — `/gallery/` showcases event catering images with an interactive lightbox.
- **Contact / Enquiry** — `/contact/` provides contact details and the catering quote form.

The pages use responsive layouts and shared navigation. Visitors can browse on desktop or mobile, view gallery images, and send an enquiry or contact the business directly.

## Technology Stack
- Pure HTML5
- CSS (custom design tokens, components, layout grids, responsive media queries)
- Vanilla JavaScript (ES Modules)
- Node.js build script (`scripts/build.js`)
- No React, Next.js, SPA, or client-side routers

---

## Deployment Instructions

### **IMPORTANT: Deploy `dist/` Directory**

The production build generates static HTML pages, CSS, JS, assets, `robots.txt`, and `sitemap.xml` into the `dist/` directory.

```text
Source Files (src/)
  ↓
Build Command (npm run build)
  ↓
Output Directory (dist/)
  ↓
Hosting Provider serves dist/
```

- **DO NOT** serve the legacy root `index.html`.
- **DO NOT** serve `src/` directly.
- Configure web hosts (Netlify, Vercel, Cloudflare Pages, Nginx, Apache, GitHub Pages) to set publish/root directory to `dist/`.

### GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the existing static output from `thesecondcrush/dist/` to the Pages artifact. It adds the repository path to local site links and assets for project Pages URLs; `owner.github.io` repositories use the root path. The root `npm run build` currently fails because `src/pages/index.js` imports page component functions that `src/partials/components.js` does not export; the workflow therefore deploys the already generated static site that exists in `thesecondcrush/dist/`.

To publish, push this workflow to the repository's `main` or `master` branch, then open **Settings → Pages** on GitHub and set **Build and deployment → Source** to **GitHub Actions**. The workflow deploys on each subsequent push. Check the **Actions** tab for a successful deploy and use the URL shown there. Configure a custom domain in Pages only if you intend to serve this project from that domain.

---

## Build Commands

```bash
# Build the production static site and run build validation suite
npm run build
```

---

## JavaScript Architecture

The client-side JavaScript architecture follows a single ES Module entry point:

1. **`src/js/main.js`** (ES Module loaded with `type="module"` in generated HTML):
   - Initializes `navigation.js` (mobile drawer toggle, focus trapping, Escape key listener).
   - Initializes `gallery.js` (accessible image lightbox modal).
   - Initializes `quote.js` (catering quote form validation, minimum event date setting).
   - Handles data tracking events for CTAs.

2. **`src/js/analytics.js`** (Deferred global analytics tracking wrapper).

3. **`src/js/site.js`** (Legacy single-file script kept as a fallback; protected by `window.__tscMainInitialized` to prevent double event listeners).

---

## SEO & Indexability Policy

- **Draft / Placeholder Pages**: Any page containing unverified `TODO` content or placeholder copy is automatically assigned `<meta name="robots" content="noindex, follow">` and excluded from `sitemap.xml`.
- **Production-Ready Pages**: Setting `isProductionReady: true` in `src/data/site.js` marks the page as `<meta name="robots" content="index, follow">` and includes it in `sitemap.xml`.
