const fs = require("fs");
const path = require("path");
const { buildPages } = require("../src/pages");
const { business, pages: pageInventory } = require("../src/data/site");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

function rmDir(target) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

function ensureDir(target) {
  fs.mkdirSync(target, { recursive: true });
}

function copyDir(source, target) {
  if (!fs.existsSync(source)) return;
  ensureDir(target);

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

function outputPath(pagePath) {
  if (pagePath === "/") return path.join(dist, "index.html");
  if (pagePath.endsWith(".html")) return path.join(dist, pagePath);
  return path.join(dist, pagePath, "index.html");
}

function writePage(page) {
  const target = outputPath(page.path);
  ensureDir(path.dirname(target));
  fs.writeFileSync(target, page.html);
}

function writeRobots() {
  fs.writeFileSync(
    path.join(dist, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${business.website}/sitemap.xml\n`
  );
}

function writeSitemap(pages) {
  // CRITICAL SEO REQUIREMENT: Only include production-ready pages without TODO/placeholder content in sitemap.xml
  const productionPages = pages.filter((page) => {
    if (page.path === "/404.html") return false;
    const invItem = pageInventory.find((p) => p.path === page.path);
    return invItem ? invItem.isProductionReady === true : false;
  });

  const urls = productionPages
    .map((page) => {
      const loc = `${business.website}${page.path}`;
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${page.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`;
    })
    .join("\n");

  fs.writeFileSync(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );

  return productionPages.length;
}

function applyPagesBasePath() {
  const basePath = (process.env.SITE_BASE_PATH || "").replace(/^\/+|\/+$/g, "");
  if (!basePath) return;

  const rewrite = (value) => {
    if (!value || value.startsWith("//") || value.startsWith("#") || /^[a-z][a-z\d+.-]*:/i.test(value)) return value;
    return `/${basePath}${value.startsWith("/") ? value : `/${value}`}`;
  };
  const rewriteAttributes = (html) => html.replace(/\b(href|src|srcset|data-full-src)="([^"]*)"/g, (match, name, value) => {
    if (name === "srcset") {
      return `${name}="${value.split(",").map((candidate) => {
        const [url, ...descriptor] = candidate.trim().split(/\s+/);
        return [rewrite(url), ...descriptor].join(" ");
      }).join(", ")}"`;
    }
    return `${name}="${rewrite(value)}"`;
  });

  function visit(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.name.endsWith(".html")) fs.writeFileSync(file, rewriteAttributes(fs.readFileSync(file, "utf8")));
    }
  }
  visit(dist);
}

/**
 * Validation Suite - Runs strict audit checks on generated static output
 */
function validateBuild(generatedPages, sitemapUrlCount) {
  console.log("\n=========================================");
  console.log("       RUNNING BUILD VALIDATION          ");
  console.log("=========================================\n");

  const warnings = [];
  const errors = [];
  const canonicalsSeen = new Set();
  const pathsSeen = new Set();
  const validPaths = new Set(pageInventory.map((p) => p.path).concat(["/404.html"]));

  let draftPageCount = 0;
  let productionPageCount = 0;
  let noindexPageCount = 0;

  generatedPages.forEach((page) => {
    const pageHtml = page.html;

    // 1. Check duplicate URLs
    if (pathsSeen.has(page.path)) {
      errors.push(`Duplicate route path found: ${page.path}`);
    }
    pathsSeen.add(page.path);

    // 2. Check title tag
    const titleMatch = pageHtml.match(/<title>(.*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`Missing or empty <title> tag in page: ${page.path}`);
    }

    // 3. Check meta description
    const descMatch = pageHtml.match(/<meta\s+name="description"\s+content="(.*?)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`Missing or empty meta description in page: ${page.path}`);
    }

    // 4. Check H1 heading
    const h1Match = pageHtml.match(/<h1[^>]*>(.*?)<\/h1>/i);
    if (!h1Match || !h1Match[1].trim()) {
      errors.push(`Missing or empty <h1> heading in page: ${page.path}`);
    }

    // 5. Check duplicate canonicals
    const canonicalMatch = pageHtml.match(/<link\s+rel="canonical"\s+href="(.*?)"/i);
    if (canonicalMatch) {
      const canonicalUrl = canonicalMatch[1];
      if (canonicalsSeen.has(canonicalUrl)) {
        errors.push(`Duplicate canonical URL detected: ${canonicalUrl} on page ${page.path}`);
      }
      canonicalsSeen.add(canonicalUrl);
    } else {
      errors.push(`Missing canonical tag in page: ${page.path}`);
    }

    // 6. Check robots directive & draft status consistency
    const robotsMatch = pageHtml.match(/<meta\s+name="robots"\s+content="(.*?)"/i);
    const robotsVal = robotsMatch ? robotsMatch[1] : "";
    if (robotsVal.includes("noindex")) {
      noindexPageCount++;
    }

    const invItem = pageInventory.find((p) => p.path === page.path);
    if (page.path === "/404.html") {
      draftPageCount++;
    } else if (invItem && invItem.isProductionReady === true) {
      productionPageCount++;
    } else {
      draftPageCount++;
      warnings.push(`[Draft Page Excluded from Sitemap] ${page.path} contains TODO/placeholder content and is marked noindex.`);
    }

    // 7. Check internal link references
    const linkMatches = [...pageHtml.matchAll(/href="(\/[^"]*)"/g)];
    linkMatches.forEach((m) => {
      const href = m[1].split("#")[0];
      if (href && !validPaths.has(href) && !href.startsWith("/css/") && !href.startsWith("/js/") && !href.startsWith("/assets/")) {
        warnings.push(`Internal link references unmapped route "${href}" on page ${page.path}`);
      }
    });

    // 8. Check referenced local image assets exist in dist/assets
    const imgMatches = [...pageHtml.matchAll(/src="(\/assets\/[^"]*)"/g)];
    imgMatches.forEach((m) => {
      const imgRelativePath = m[1].replace(/^\//, "");
      const fullImgPath = path.join(dist, imgRelativePath);
      if (!fs.existsSync(fullImgPath)) {
        errors.push(`Missing referenced asset file "${m[1]}" on page ${page.path}`);
      }
    });
  });

  console.log(`FINAL BUILD SUMMARY:`);
  console.log(`-----------------------------------------`);
  console.log(`${generatedPages.length} generated`);
  console.log(`${productionPageCount} production-ready`);
  console.log(`${draftPageCount} draft`);
  console.log(`${noindexPageCount} noindex pages`);
  console.log(`${sitemapUrlCount} sitemap URLs\n`);

  if (warnings.length > 0) {
    console.log("--- Validation Warnings (Audit Notes) ---");
    warnings.forEach((w) => console.log(` [WARN] ${w}`));
    console.log("");
  }

  if (errors.length > 0) {
    console.error("--- Validation Errors ---");
    errors.forEach((e) => console.error(` [ERROR] ${e}`));
    console.log("");
    throw new Error(`Build failed with ${errors.length} validation errors.`);
  } else {
    console.log("SUCCESS: All build validation checks passed cleanly!\n");
  }
}

// Build execution
rmDir(dist);
ensureDir(dist);

// Copy optimized assets from src/assets to dist/assets (Legacy raw PNGs from /images are NOT copied into dist)
copyDir(path.join(root, "src", "assets"), path.join(dist, "assets"));
copyDir(path.join(root, "src", "css"), path.join(dist, "css"));
copyDir(path.join(root, "src", "js"), path.join(dist, "js"));

const pages = buildPages();
pages.forEach(writePage);
writeRobots();
const sitemapCount = writeSitemap(pages);
applyPagesBasePath();
console.log(`Generated ${pages.length} HTML pages in dist/ (${sitemapCount} in sitemap.xml)`);

validateBuild(pages, sitemapCount);
