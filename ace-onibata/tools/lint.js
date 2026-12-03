const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");
const products = fs.readFileSync(path.join(root, "js", "products.js"), "utf8");

function jsFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return jsFiles(full);
    }
    return entry.isFile() && entry.name.endsWith(".js") ? [full] : [];
  });
}

const scripts = jsFiles(path.join(root, "js")).concat(jsFiles(path.join(root, "tools")));
scripts.forEach((file) => {
  execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
});

assert.ok(!html.includes("07031451186"), "old WhatsApp display found in index.html");
assert.ok(!css.includes("07031451186"), "old WhatsApp display found in styles.css");
assert.ok(!products.includes("07031451186"), "old WhatsApp display found in products.js");
assert.ok(!html.includes("privacy.html"), "legacy privacy.html link found");
assert.ok(!html.includes("terms.html"), "legacy terms.html link found");
assert.ok(products.includes('whatsappDisplay: "+2347031451186"'), "WhatsApp display config missing");
assert.ok(html.includes('href="https://wa.me/2347031451186"'), "WhatsApp digits URL missing");
assert.ok(!html.includes("hero-poster.webp"), "multi-image hero still referenced");
assert.ok(!html.includes("assets/brand/hero-mobile.webp"), "old product hero still referenced");
assert.ok(html.includes("assets/proof/worn-streetwear.webp"), "lifestyle hero preview missing");
assert.ok(html.includes('rel="preload" as="image" href="assets/proof/worn-streetwear.webp"'), "lifestyle hero preload missing");
assert.ok(css.includes("hero-atmosphere-weave"), "hero background texture missing");
assert.ok(css.includes("plus-jakarta-sans-latin.woff2"), "latin font face missing");
assert.ok(css.includes("plus-jakarta-sans-latin-ext.woff2"), "latin-ext font face missing");
assert.ok(css.includes("plus-jakarta-sans-vietnamese.woff2"), "vietnamese font face missing");
assert.ok(css.includes("prefers-reduced-motion"), "reduced motion support missing");

const scriptSources = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/g)).map((match) => match[1]);
scriptSources.forEach((source) => {
  assert.ok(fs.existsSync(path.join(root, source)), `missing script: ${source}`);
});

const localRefs = Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g))
  .map((match) => match[1])
  .filter((value) => !value.startsWith("http") && !value.startsWith("#") && !value.startsWith("data:"));
localRefs.forEach((ref) => {
  assert.ok(fs.existsSync(path.join(root, ref)), `missing local asset: ${ref}`);
});

console.log(`Lint passed: ${scripts.length} JavaScript files checked and single-page rules verified.`);
