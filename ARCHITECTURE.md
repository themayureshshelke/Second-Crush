# The Second Crush Architecture Foundation

This phase defines the static multi-page architecture only. Final page copy, final visual design, verified location content, production photography, and business claims are intentionally left for later approval.

## 1. Final Directory Structure

```text
scripts/
  build.js
src/
  assets/
    images/
      hero/
      services/
      menu/
      gallery/
      locations/
      social/
  css/
    tokens.css
    base.css
    components.css
    layout.css
    responsive.css
  data/
    site.js
  js/
    analytics.js
    site.js
  pages/
    index.js
  partials/
    components.js
dist/              Generated static output
```

## 2. Page Inventory

- `/`
- `/wedding-catering/`
- `/corporate-catering/`
- `/birthday-party-catering/`
- `/house-function-catering/`
- `/jain-catering/`
- `/mumbai-catering/`
- `/nagpur-catering/`
- `/akola-catering/`
- `/menu/`
- `/packages/`
- `/gallery/`
- `/about/`
- `/faq/`
- `/contact/`
- `/404.html`
- `/robots.txt`
- `/sitemap.xml`

## 3. Shared Component Inventory

Implemented in `src/partials/components.js`:

- layout shell
- header
- desktop navigation
- mobile drawer navigation
- footer
- breadcrumb
- quote form foundation
- page skeleton
- Organization schema
- WebSite schema
- BreadcrumbList schema

Planned component slots:

- CTA section
- section heading
- service cards
- package cards
- testimonial cards
- gallery items
- FAQ items
- sticky CTA

## 4. Design Token File Structure

- `tokens.css`: colors, typefaces, spacing scale, radius scale, container widths, focus ring
- `base.css`: resets, document defaults, typography defaults, focus-visible, reduced motion
- `components.css`: buttons, form controls, badges, cards, breadcrumb, FAQ, gallery, sticky CTA
- `layout.css`: containers, header/footer grids, navigation, drawer
- `responsive.css`: mobile/tablet/desktop structural breakpoints

## 5. SEO Metadata Structure

SEO metadata is centralized in `src/data/site.js` under `seo`.

Each page supports:

- unique title
- unique meta description placeholder
- canonical
- robots index/follow
- Open Graph type/url/title/description
- Twitter card/title/description
- `lang="en-IN"`
- one H1
- breadcrumb on inner pages
- JSON-LD:
  - homepage: Organization and WebSite
  - inner pages: BreadcrumbList

`LocalBusiness` is not used until location/business model details are verified.

## 6. Internal Linking Plan

Home links to:

- Wedding
- Corporate
- Birthday
- House Function
- Jain
- Mumbai
- Nagpur
- Akola
- Menu
- Packages
- Gallery
- Contact

Service pages link to:

- Mumbai
- Nagpur
- Akola

Location pages link to:

- Wedding
- Corporate
- Birthday
- House Function
- Jain

Packages link to:

- Contact / quote

Menu links to:

- Packages
- Contact / quote

FAQ links to:

- Contact / quote

Footer links to all major service, location, menu, package, gallery, about, FAQ, and contact pages.

## 7. Image / Asset Structure

Production image architecture:

```text
src/assets/images/
  hero/
  services/
  menu/
  gallery/
  locations/
  social/
```

Requirements for production images:

- AVIF where supported
- WebP fallback
- responsive widths
- width/height or aspect-ratio
- lazy loading below fold
- descriptive alt text where image is meaningful

The current four large PNG files are not treated as final production image architecture.

## 8. Data / Source Structure

`src/data/site.js` centralizes:

- business constants
- page inventory
- desktop navigation
- mobile navigation
- SEO metadata
- service page inventory
- location page inventory
- location verification placeholders
- internal linking plan
- form field inventory

Location page data includes explicit empty verification fields and TODOs for:

- verified service areas
- verified operating information
- real event examples
- real photos
- real testimonials

## 9. Build Strategy

`npm run build` runs `scripts/build.js`.

The build process:

- clears `dist/`
- copies existing image assets into `dist/assets/images/`
- copies CSS into `dist/css/`
- copies JS into `dist/js/`
- generates ordinary static HTML pages
- generates `robots.txt`
- generates `sitemap.xml`

Important SEO content is generated into HTML at build time. Production browsers do not fetch JSON to create headings, paragraphs, internal links, or structured data.

## 10. Business Information Requiring Owner Verification

- exact Mumbai service areas
- Mumbai operating details
- real Mumbai event examples
- real Mumbai event photos
- real Mumbai testimonials
- exact Nagpur service areas
- Nagpur operating details
- real Nagpur event examples
- real Nagpur event photos
- real Nagpur testimonials
- exact Akola service areas
- Akola operating details
- real Akola event examples
- real Akola event photos
- real Akola testimonials
- Formspree endpoint
- privacy/consent copy
- final form field options
- production social sharing image
- production gallery photography
- whether LocalBusiness schema is appropriate
