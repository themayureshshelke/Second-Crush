const fs = require("fs");
const path = require("path");
const { buildPages } = require("../src/pages");
const { business } = require("../src/data/site");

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
  const urls = pages
    .filter((page) => page.path !== "/404.html")
    .map((page) => {
      const loc = `${business.website}${page.path}`;
      return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${page.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`;
    })
    .join("\n");

  fs.writeFileSync(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

rmDir(dist);
ensureDir(dist);

copyDir(path.join(root, "src", "assets"), path.join(dist, "assets"));
copyDir(path.join(root, "images"), path.join(dist, "assets", "images"));
copyDir(path.join(root, "src", "css"), path.join(dist, "css"));
copyDir(path.join(root, "src", "js"), path.join(dist, "js"));

const pages = buildPages();
pages.forEach(writePage);
writeRobots();
writeSitemap(pages);

console.log(`Generated ${pages.length} HTML pages in dist/`);
