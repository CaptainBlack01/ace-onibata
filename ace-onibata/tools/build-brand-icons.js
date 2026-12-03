const path = require("path");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const BRAND = path.join(ROOT, "assets", "brand");
const LOGO_AMBER = path.join(BRAND, "logo-amber.png");

async function buildFavicons() {
  // Isolate the left footprint-inside-"A" emblem (x: 0..344) cleanly.
  const emblemTrimmed = await sharp(LOGO_AMBER)
    .extract({ left: 0, top: 0, width: 344, height: 442 })
    .trim()
    .toBuffer({ resolveWithObject: true });

  // Transparent square favicons (16x16 and 32x32) on dark-rounded badge for crisp visibility on both light & dark browser tabs.
  const targets = [
    { name: "favicon-16x16.png", size: 16, padding: 2, radius: 4, bg: "#0F0F0E" },
    { name: "favicon-32x32.png", size: 32, padding: 5, radius: 8, bg: "#0F0F0E" },
    { name: "apple-touch-icon.png", size: 180, padding: 28, radius: 0, bg: "#0F0F0E" },
    { name: "icon-512.png", size: 512, padding: 80, radius: 96, bg: "#0F0F0E" }
  ];

  for (const target of targets) {
    const inner = target.size - target.padding * 2;
    const mark = await sharp(emblemTrimmed.data)
      .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();

    const bgSvg = Buffer.from(
      `<svg width="${target.size}" height="${target.size}" xmlns="http://www.w3.org/2000/svg">` +
      `<rect width="${target.size}" height="${target.size}" rx="${target.radius}" fill="${target.bg}"/>` +
      `</svg>`
    );

    await sharp({
      create: {
        width: target.size,
        height: target.size,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      }
    })
      .composite([
        { input: bgSvg, left: 0, top: 0 },
        { input: mark, left: target.padding, top: target.padding }
      ])
      .png({ compressionLevel: 9 })
      .toFile(path.join(BRAND, target.name));
  }
}

async function buildOpenGraph() {
  // Build a crisp 1200x630 Open Graph preview centered on the official brand logo.
  const logoBuf = await sharp(LOGO_AMBER)
    .resize(520, 260, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  const svg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0F0F0E"/>
  <rect x="48" y="48" width="1104" height="534" rx="32" fill="#161614" stroke="#C57B0C" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="84" y="88" width="560" height="454" rx="26" fill="#F7F5F0"/>
  <text x="690" y="218" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#C57B0C">SIGNATURE FOOTWEAR</text>
  <text x="690" y="290" font-family="Arial, Helvetica, sans-serif" font-size="56" font-weight="800" fill="#F7F5F0">ACE ÓNIBÁTÀ</text>
  <text x="690" y="348" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#C57B0C">Step in STYLE</text>
  <text x="690" y="410" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#D8D3C9">Streetwear &amp; Native Attire Slides</text>
  <text x="690" y="452" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#B8B3AA">EU 36–46 · His &amp; Hers Sets · aceonibata.com</text>
</svg>`);

  await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 3,
      background: "#0F0F0E"
    }
  })
    .composite([
      { input: svg, left: 0, top: 0 },
      { input: logoBuf, left: 104, top: 185 }
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(BRAND, "og-preview.jpg"));
}

async function main() {
  await buildFavicons();
  await buildOpenGraph();
  console.log("Generated favicons and Open Graph logo preview.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
