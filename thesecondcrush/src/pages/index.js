const { pages, seo } = require("../data/site");
const {
  breadcrumb,
  breadcrumbSchema,
  layout,
  organizationSchema,
  pageSkeleton,
  quoteFormFoundation,
  websiteSchema
} = require("../partials/components");

function schemaFor(page) {
  if (page.path === "/") {
    return [organizationSchema(), websiteSchema()];
  }

  const crumbs = breadcrumbSchema(page);
  return crumbs ? [crumbs] : [];
}

function bodyFor(page) {
  const crumbs = page.path === "/" ? "" : breadcrumb([{ label: page.title, href: page.path }]);
  const skeleton = pageSkeleton(page);

  if (page.key === "contact") {
    return `${crumbs}
${skeleton}
<section class="container">
  <h2>Quote form foundation</h2>
  <p>TODO: Verify form endpoint, consent copy, field options, and lead handling before final implementation.</p>
  ${quoteFormFoundation()}
</section>`;
  }

  return `${crumbs}
${skeleton}`;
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
        bodyFor(page)
      )
    })),
    {
      path: "/404.html",
      html: layout(
        {
          path: "/404.html",
          title: "Page not found",
          h1: "Page not found",
          seo: {
            title: "Page not found | The Second Crush",
            description: "The requested page was not found.",
            robots: "noindex, follow",
            ogType: "website",
            twitterCard: "summary"
          },
          schema: []
        },
        `<section class="container"><h1>Page not found</h1><p><a href="/">Return home</a></p></section>`
      )
    }
  ];
}

module.exports = { buildPages };
