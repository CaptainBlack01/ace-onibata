const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const SOURCE = path.resolve(ROOT, "..", "Assets");
const BRAND = path.join(ROOT, "assets", "brand");
const PRODUCTS = path.join(ROOT, "assets", "products");
const PROOF = path.join(ROOT, "assets", "proof");

const LOGO_FILE = "photo_2026-11-30_09-22-19.jpg";
const LOGO_CROP = { left: 132, top: 249, width: 465, height: 221 };
const AMBER = [197, 123, 12];

function files() {
  return fs.readdirSync(SOURCE).filter((name) => /\.jpe?g$/i.test(name)).sort();
}

function assertInsideCrop(width, height, crop) {
  if (crop.left < 0 || crop.top < 0 || crop.left + crop.width > width || crop.top + crop.height > height) {
    throw new Error(`Crop outside ${width}x${height}: ${JSON.stringify(crop)}`);
  }
}

function productCrop(width, height) {
  if (width / height < 0.7) {
    const cropWidth = width;
    const cropHeight = Math.round(width * 5 / 4);
    return { left: 0, top: Math.round((height - cropHeight) * 0.42), width: cropWidth, height: cropHeight };
  }
  const cropHeight = Math.min(height, Math.round(width * 5 / 4));
  const cropWidth = Math.min(width, Math.round(cropHeight * 4 / 5));
  return { left: Math.round((width - cropWidth) / 2), top: Math.round((height - cropHeight) / 2), width: cropWidth, height: cropHeight };
}

function wideCrop(width, height) {
  let cropWidth = Math.min(width, Math.round(height * 9 / 16));
  let cropHeight = Math.round(cropWidth * 16 / 9);
  if (cropHeight > height) {
    cropHeight = height;
    cropWidth = Math.round(cropHeight * 9 / 16);
  }
  return { left: Math.round((width - cropWidth) / 2), top: Math.round((height - cropHeight) / 2), width: cropWidth, height: cropHeight };
}

async function logoMask() {
  const { data, info } = await sharp(path.join(SOURCE, LOGO_FILE))
    .extract(LOGO_CROP)
    .resize(930)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const alpha = Buffer.alloc(info.width * info.height);
  for (let pixel = 0, offset = 0; offset < data.length; offset += info.channels, pixel += 1) {
    const rgb = [data[offset], data[offset + 1], data[offset + 2]];
    let value = 0;
    for (let channel = 0; channel < 3; channel += 1) {
      if (AMBER[channel] < 255) {
        value = Math.max(value, (255 - rgb[channel]) / (255 - AMBER[channel]));
      }
    }
    value = Math.min(1, Math.max(0, value));
    alpha[pixel] = value < 0.04 ? 0 : Math.round(value * 255);
  }
  return { alpha, width: info.width, height: info.height };
}

async function writeLogoVariants() {
  const { alpha, width, height } = await logoMask();
  const variants = [
    { color: AMBER, file: "logo-amber.png" },
    { color: [20, 20, 19], file: "logo-black.png" },
    { color: [255, 255, 255], file: "logo-white.png" }
  ];

  for (const variant of variants) {
    const raw = Buffer.alloc(width * height * 4);
    for (let pixel = 0; pixel < width * height; pixel += 1) {
      const offset = pixel * 4;
      raw[offset] = variant.color[0];
      raw[offset + 1] = variant.color[1];
      raw[offset + 2] = variant.color[2];
      raw[offset + 3] = alpha[pixel];
    }
    await sharp(raw, { raw: { width, height, channels: 4 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(BRAND, variant.file));
  }
  return path.join(BRAND, "logo-amber.png");
}

async function productImages() {
  const list = files().filter((name) => name !== LOGO_FILE);
  const outputs = [];
  for (let index = 0; index < list.length; index += 1) {
    const name = list[index];
    const input = path.join(SOURCE, name);
    const meta = await sharp(input).metadata();
    const crop = productCrop(meta.width, meta.height);
    assertInsideCrop(meta.width, meta.height, crop);
    const output = path.join(PRODUCTS, `source-${String(index + 1).padStart(2, "0")}.webp`);
    const smallOutput = path.join(PRODUCTS, `source-${String(index + 1).padStart(2, "0")}-sm.webp`);
    await sharp(input).extract(crop).resize(576, 720).webp({ quality: 80, effort: 5 }).toFile(output);
    await sharp(input).extract(crop).resize(288, 360).webp({ quality: 78, effort: 5 }).toFile(smallOutput);
    outputs.push({ source: name, output: path.basename(output), smallOutput: path.basename(smallOutput) });
  }
  fs.writeFileSync(path.join(ROOT, "tools", "asset-map.json"), `${JSON.stringify(outputs, null, 2)}\n`);
  return outputs;
}

async function heroImages() {
  const mobileSource = path.join(SOURCE, "photo_2026-11-30_09-22-16.jpg");
  const meta = await sharp(mobileSource).metadata();
  const crop = wideCrop(meta.width, meta.height);
  assertInsideCrop(meta.width, meta.height, crop);
  await sharp(mobileSource)
    .extract(crop)
    .resize(576, 1024)
    .webp({ quality: 78, effort: 5 })
    .toFile(path.join(BRAND, "hero-mobile.webp"));

  const desktopMeta = await sharp(mobileSource).metadata();
  const desktopCrop = productCrop(desktopMeta.width, desktopMeta.height);
  assertInsideCrop(desktopMeta.width, desktopMeta.height, desktopCrop);
  await sharp(mobileSource)
    .extract(desktopCrop)
    .resize(1200, 1500)
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(BRAND, "hero-poster.webp"));
}

async function proofImages() {
  const map = {
    "worn-streetwear.webp": "photo_2026-11-30_09-22-14.jpg",
    "worn-native.webp": "photo_2026-11-30_09-22-16.jpg",
    "box-packaging.webp": "photo_2026-11-30_09-22-17.jpg"
  };
  for (const [output, source] of Object.entries(map)) {
    const meta = await sharp(path.join(SOURCE, source)).metadata();
    const crop = productCrop(meta.width, meta.height);
    assertInsideCrop(meta.width, meta.height, crop);
    await sharp(path.join(SOURCE, source))
      .extract(crop)
      .resize(576, 720)
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(PROOF, output));
  }
}

async function ogImage(logoPath) {
  const svg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#0F0F0E"/>
<rect x="60" y="60" width="520" height="510" rx="28" fill="#F7F5F0"/>
<text x="660" y="214" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700" fill="#F7F5F0">ACE ÓNIBÁTÀ</text>
<text x="660" y="286" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" fill="#C57B0C">Step in STYLE</text>
<text x="660" y="354" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#F7F5F0">Streetwear + Native Attire</text>
<text x="660" y="410" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#C57B0C">aceonibata.com</text>
</svg>`);
  const logo = await sharp(logoPath).resize(440).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0F0F0E" } })
    .composite([{ input: svg, left: 0, top: 0 }, { input: logo, left: 100, top: 195 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(BRAND, "og-preview.jpg"));
}

async function main() {
  for (const dir of [BRAND, PRODUCTS, PROOF]) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const logoPath = await writeLogoVariants();
  const products = await productImages();
  await heroImages();
  await proofImages();
  await ogImage(logoPath);
  console.log(`Prepared ${products.length} product crops, 3 logo variants, hero assets, proof placeholders, and OG preview.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
