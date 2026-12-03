const fs = require("fs");
const path = require("path");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const kb = 1024;
const budgets = [
  ["assets/brand/hero-mobile.webp", 40 * kb],
  ["assets/brand/hero-poster.webp", 80 * kb],
  ["assets/brand/og-preview.jpg", 80 * kb],
  ["assets/brand/logo-amber.png", 160 * kb],
  ["assets/brand/logo-black.png", 160 * kb],
  ["assets/brand/logo-white.png", 160 * kb],
  ["assets/brand/favicon-16x16.png", 20 * kb],
  ["assets/brand/favicon-32x32.png", 20 * kb],
  ["assets/brand/apple-touch-icon.png", 60 * kb],
  ["assets/brand/icon-512.png", 120 * kb],
  ["assets/fonts/plus-jakarta-sans-latin.woff2", 40 * kb],
  ["assets/fonts/plus-jakarta-sans-latin-ext.woff2", 40 * kb],
  ["assets/fonts/plus-jakarta-sans-vietnamese.woff2", 20 * kb]
];

for (let index = 1; index <= 36; index += 1) {
  const name = `source-${String(index).padStart(2, "0")}`;
  budgets.push([`assets/products/${name}.webp`, 60 * kb]);
  budgets.push([`assets/products/${name}-sm.webp`, 30 * kb]);
}

["worn-streetwear.webp", "worn-native.webp", "box-packaging.webp"].forEach((name) => {
  budgets.push([`assets/proof/${name}`, 60 * kb]);
});

budgets.forEach(([relative, limit]) => {
  const full = path.join(root, relative);
  assert.ok(fs.existsSync(full), `missing asset: ${relative}`);
  const size = fs.statSync(full).size;
  assert.ok(size <= limit, `asset over budget: ${relative} is ${size} bytes`);
});

const productsSource = fs.readFileSync(path.join(root, "js", "products.js"), "utf8");
const imagePaths = Array.from(productsSource.matchAll(/assets\/products\/source-\d+\.webp/g)).map((match) => match[0]);
assert.strictEqual(imagePaths.length, 44, "expected 44 product image references");
imagePaths.forEach((relative) => {
  assert.ok(fs.existsSync(path.join(root, relative)), `missing product image: ${relative}`);
});

console.log(`Asset check passed: ${budgets.length} files within budget and product image paths resolve.`);
