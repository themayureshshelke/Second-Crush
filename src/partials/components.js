const {
  business,
  desktopNav,
  locationPages,
  mobileNav,
  pages,
  servicePages
} = require("../data/site");

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function layout(page, content) {
  const canonical = `${business.website}${page.path}`;
  const schema = page.schema || [];

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.seo.title)}</title>
  <meta name="description" content="${escapeHtml(page.seo.description)}">
  <meta name="robots" content="${escapeHtml(page.seo.robots)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${escapeHtml(page.seo.ogType)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escapeHtml(page.seo.title)}">
  <meta property="og:description" content="${escapeHtml(page.seo.description)}">
  ${business.socialImage ? `<meta property="og:image" content="${business.website}${business.socialImage}">` : ""}
  <meta name="twitter:card" content="${escapeHtml(page.seo.twitterCard)}">
  <meta name="twitter:title" content="${escapeHtml(page.seo.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.seo.description)}">
  <link rel="icon" type="image/jpeg" href="${business.logo}">
  <link rel="apple-touch-icon" href="${business.logo}">
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/base.css">
  <link rel="stylesheet" href="/css/components.css">
  <link rel="stylesheet" href="/css/layout.css">
  <link rel="stylesheet" href="/css/responsive.css">
  ${schema.length ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(page.path)}
  <main id="main">
    ${content}
  </main>
  ${footer()}
  <script src="/js/analytics.js" defer></script>
  <script src="/js/site.js" defer></script>
</body>
</html>`;
}

function header(currentPath) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${business.name} home">
      <img src="${business.logo}" alt="${business.name} logo" width="42" height="42">
      <span>${business.name}</span>
    </a>
    <nav class="site-nav" aria-label="Main navigation">
      <ul>
        ${desktopNav.map((item) => navLink(item, currentPath)).join("")}
      </ul>
    </nav>
    <div class="header-actions">
      <a class="button button-whatsapp" data-track="whatsapp_click" href="https://wa.me/${business.whatsappNumber}">WhatsApp</a>
      <a class="button button-primary" href="/contact/">Get Quote</a>
    </div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer">Menu</button>
  </div>
  ${mobileDrawer(currentPath)}
</header>`;
}

function mobileDrawer(currentPath) {
  return `<div class="drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation" hidden>
  <button class="drawer-close" type="button">Close</button>
  <nav class="drawer-nav" aria-label="Mobile navigation">
    <ul>
      ${mobileNav.map((item) => navLink(item, currentPath)).join("")}
      <li><a data-track="whatsapp_click" href="https://wa.me/${business.whatsappNumber}">WhatsApp</a></li>
      <li><a href="/contact/">Get Quote</a></li>
    </ul>
  </nav>
</div>`;
}

function navLink(item, currentPath) {
  return `<li><a href="${item.href}"${item.href === currentPath ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a></li>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <section>
      <h2>${business.name}</h2>
      <p>${business.tagline}</p>
      <p>Service cities: ${business.serviceCities.join(", ")}</p>
    </section>
    <section>
      <h2>Services</h2>
      <ul class="footer-links">${servicePages.map((page) => `<li><a href="${page.path}">${page.title}</a></li>`).join("")}</ul>
    </section>
    <section>
      <h2>Locations</h2>
      <ul class="footer-links">${locationPages.map((page) => `<li><a href="${page.path}">${page.title}</a></li>`).join("")}</ul>
    </section>
    <section>
      <h2>Contact</h2>
      <p><a data-track="phone_click" href="tel:${business.phoneHref}">${business.phoneDisplay}</a></p>
      <p><a href="mailto:${business.email}">${business.email}</a></p>
      <p><a href="${business.instagramUrl}" rel="noopener" target="_blank">${business.instagramHandle}</a></p>
    </section>
  </div>
</footer>`;
}

function breadcrumb(items) {
  return `<nav class="breadcrumb container" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    ${items.map((item, index) => `<li>${index === items.length - 1 ? escapeHtml(item.label) : `<a href="${item.href}">${escapeHtml(item.label)}</a>`}</li>`).join("")}
  </ol>
</nav>`;
}

function pageSkeleton(page) {
  return `<section class="container">
  <p class="badge">Architecture foundation</p>
  <h1>${escapeHtml(page.h1)}</h1>
  <p>TODO: Add verified page content during the approved content implementation phase.</p>
</section>`;
}

function quoteFormFoundation() {
  return `<form class="quote-form" id="quote-form" action="${business.formAction}" method="POST">
  <div><label for="name">Full Name *</label><input id="name" name="name" type="text" required></div>
  <div><label for="phone">Mobile / WhatsApp *</label><input id="phone" name="phone" type="tel" required></div>
  <div><label for="email">Email Address</label><input id="email" name="email" type="email"></div>
  <div><label for="city">Event City *</label><select id="city" name="city" required><option value="">Select City</option></select></div>
  <div><label for="event_type">Event Type *</label><select id="event_type" name="event_type" required><option value="">Select Event Type</option></select></div>
  <div><label for="event_date">Event Date *</label><input id="event_date" name="event_date" type="date" required></div>
  <div><label for="guest_count">Estimated Guests *</label><input id="guest_count" name="guest_count" type="number" min="20" required></div>
  <div><label for="food_pref">Food Preference *</label><select id="food_pref" name="food_pref" required><option value="">Select Food Preference</option></select></div>
  <div><label for="package">Preferred Package</label><select id="package" name="package"><option value="">Select Package</option></select></div>
  <div><label for="special_req">Special Requirements / Dish Requests</label><textarea id="special_req" name="special_req" rows="4"></textarea></div>
  <button class="button button-primary" type="submit">Get My Catering Quote</button>
  <p id="form-status" aria-live="polite"></p>
</form>`;
}

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: `${business.website}/`,
    email: business.email,
    telephone: business.phoneHref,
    sameAs: [business.instagramUrl]
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    url: `${business.website}/`
  };
}

function breadcrumbSchema(page) {
  if (page.path === "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${business.website}/`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.title,
        item: `${business.website}${page.path}`
      }
    ]
  };
}

module.exports = {
  breadcrumb,
  breadcrumbSchema,
  layout,
  organizationSchema,
  pageSkeleton,
  quoteFormFoundation,
  websiteSchema
};
