const { pages, seo } = require("../data/site");
const {
  aboutPageBody,
  birthdayPageBody,
  breadcrumb,
  breadcrumbSchema,
  contactPageBody,
  corporatePageBody,
  eventTypesSection,
  faqPageBody,
  faqPreviewSection,
  finalCtaSection,
  foodShowcaseSection,
  footer,
  galleryPageBody,
  galleryPreviewSection,
  header,
  heroSection,
  housePageBody,
  howItWorksSection,
  jainPageBody,
  jainSection,
  layout,
  lightboxModal,
  locationsSection,
  menuPageBody,
  organizationSchema,
  packageCard,
  packagesPageBody,
  packagesSection,
  pageSkeleton,
  quoteFormFoundation,
  responsiveImage,
  responsivePicture,
  serviceCard,
  serviceCta,
  serviceFaq,
  serviceHero,
  trustStrip,
  websiteSchema,
  weddingPageBody,
  whyUsSection
} = require("../partials/components");

function schemaFor(page) {
  if (page.path === "/") {
    return [organizationSchema(), websiteSchema()];
  }

  const crumbs = breadcrumbSchema(page);
  return crumbs ? [crumbs] : [];
}

function homepageBody() {
  return `${heroSection()}
${trustStrip()}
${whyUsSection()}
${eventTypesSection()}
${foodShowcaseSection()}
${packagesSection()}
${jainSection()}
${galleryPreviewSection()}
${howItWorksSection()}
${locationsSection()}
${faqPreviewSection()}
${finalCtaSection()}`;
}

function pageBodyFor(page) {
  if (page.path === "/") return homepageBody();
  if (page.key === "wedding") return weddingPageBody();
  if (page.key === "corporate") return corporatePageBody();
  if (page.key === "birthday") return birthdayPageBody();
  if (page.key === "house") return housePageBody();
  if (page.key === "jain") return jainPageBody();
  if (page.key === "menu") return menuPageBody();
  if (page.key === "packages") return packagesPageBody();
  if (page.key === "gallery") return galleryPageBody();
  if (page.key === "about") return aboutPageBody();
  if (page.key === "faq") return faqPageBody();
  if (page.key === "contact") return contactPageBody();

  const crumbs = breadcrumb([{ label: page.title, href: page.path }]);
  const skeleton = pageSkeleton(page);
  return `${crumbs}\n${skeleton}`;
}

function buildPages() {
  return [
    ...pages.map((page) => ({
      path: page.path,
      html: layout(
        {
          ...page,
          seo: seo[page.key],
          schema: schemaFor(page)
        },
        pageBodyFor(page)
      )
    })),
    {
      path: "/404.html",
      html: layout(
        {
          path: "/404.html",
          title: "Page Not Found",
          h1: "Page Not Found",
          seo: {
            title: "Page Not Found | The Second Crush",
            description: "The requested page was not found.",
            robots: "noindex, follow",
            ogType: "website",
            twitterCard: "summary"
          },
          schema: []
        },
        `<section class="container section text-center"><h1>404 - Page Not Found</h1><p><a href="/" class="button button-primary">Return to Home</a></p></section>`
      )
    }
  ];
}

module.exports = { buildPages };
