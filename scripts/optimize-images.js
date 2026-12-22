const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const imagesDir = path.join(root, "images");
const assetsDir = path.join(root, "src", "assets", "images");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function processImages() {
  console.log("=========================================");
  console.log("       STARTING IMAGE OPTIMIZATION       ");
  console.log("=========================================\n");

  const targets = [
    { src: "marriage.png", name: "hero_marriage", targetSubdir: "hero" },
    { src: "marriage.png", name: "service_wedding", targetSubdir: "services" },
    { src: "corporate.png", name: "service_corporate", targetSubdir: "services" },
    { src: "birthday.png", name: "service_birthday", targetSubdir: "services" },
    { src: "events.png", name: "service_events", targetSubdir: "services" }
  ];

  const report = [];

  for (const item of targets) {
    const srcPath = path.join(imagesDir, item.src);
    if (!fs.existsSync(srcPath)) continue;

    const originalStats = fs.statSync(srcPath);
    const meta = await sharp(srcPath).metadata();
    const outSubdir = path.join(assetsDir, item.targetSubdir);
    ensureDir(outSubdir);

    // Calculate height preserving intrinsic aspect ratio (1408x768 -> ~1.833)
    const targetHeight800 = Math.round(800 * (meta.height / meta.width)); // 436
    const targetHeight1200 = Math.round(1200 * (meta.height / meta.width)); // 655

    // Generate WebP 800w
    const webp800Path = path.join(outSubdir, `${item.name}_800w.webp`);
    await sharp(srcPath)
      .resize(800, targetHeight800, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(webp800Path);

    // Generate AVIF 800w
    const avif800Path = path.join(outSubdir, `${item.name}_800w.avif`);
    await sharp(srcPath)
      .resize(800, targetHeight800, { fit: "cover" })
      .avif({ quality: 75 })
      .toFile(avif800Path);

    // Generate WebP 1200w
    const webp1200Path = path.join(outSubdir, `${item.name}_1200w.webp`);
    await sharp(srcPath)
      .resize(1200, targetHeight1200, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(webp1200Path);

    // Generate AVIF 1200w
    const avif1200Path = path.join(outSubdir, `${item.name}_1200w.avif`);
    await sharp(srcPath)
      .resize(1200, targetHeight1200, { fit: "cover" })
      .avif({ quality: 75 })
      .toFile(avif1200Path);

    const webp800Stats = fs.statSync(webp800Path);
    const avif800Stats = fs.statSync(avif800Path);
    const webp1200Stats = fs.statSync(webp1200Path);
    const avif1200Stats = fs.statSync(avif1200Path);

    report.push({
      file: item.src,
      name: item.name,
      originalSize: (originalStats.size / (1024 * 1024)).toFixed(2) + " MB",
      originalDimensions: `${meta.width}x${meta.height}`,
      target800Dimensions: `800x${targetHeight800}`,
      target1200Dimensions: `1200x${targetHeight1200}`,
      webp800Size: (webp800Stats.size / 1024).toFixed(1) + " KB",
      avif800Size: (avif800Stats.size / 1024).toFixed(1) + " KB",
      webp1200Size: (webp1200Stats.size / 1024).toFixed(1) + " KB",
      avif1200Size: (avif1200Stats.size / 1024).toFixed(1) + " KB"
    });
  }

  console.table(report);
  console.log("\nImage optimization complete!\n");
}

processImages().catch(console.error);
