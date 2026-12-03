const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { JSDOM } = require("jsdom");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");
const dom = new JSDOM(html);
const doc = dom.window.document;

const ids = Array.from(doc.querySelectorAll("[id]")).map((node) => node.id);
assert.strictEqual(new Set(ids).size, ids.length, "duplicate IDs found");
assert.ok(doc.doctype, "document must have a doctype");
assert.strictEqual(doc.documentElement.getAttribute("lang"), "en-NG");
assert.ok(doc.querySelector("title"), "page title missing");
assert.ok(doc.querySelector('meta[name="description"]'), "meta description missing");
assert.ok(doc.querySelector("main"), "main landmark missing");
assert.strictEqual(doc.querySelectorAll("h1").length, 1, "expected exactly one h1");

doc.querySelectorAll("button").forEach((node) => {
  const label = node.textContent.trim() || node.getAttribute("aria-label");
  assert.ok(label, `button without accessible name: ${node.outerHTML.slice(0, 120)}`);
});

doc.querySelectorAll("a").forEach((node) => {
  const label = node.textContent.trim() || node.getAttribute("aria-label");
  assert.ok(label, `link without accessible name: ${node.outerHTML.slice(0, 120)}`);
});

doc.querySelectorAll("img").forEach((node) => {
  assert.ok(node.hasAttribute("alt"), `image missing alt: ${node.getAttribute("src")}`);
});

doc.querySelectorAll("input, select, textarea").forEach((node) => {
  const labelledByFor = node.id && doc.querySelector(`label[for="${node.id}"]`);
  const wrapped = node.closest("label");
  const ariaLabel = node.hasAttribute("aria-label") || node.hasAttribute("aria-labelledby");
  assert.ok(labelledByFor || wrapped || ariaLabel, `form control missing label: ${node.outerHTML.slice(0, 120)}`);
});

doc.querySelectorAll("dialog").forEach((node) => {
  const labelId = node.getAttribute("aria-labelledby");
  assert.ok(labelId, `dialog missing aria-labelledby: ${node.id}`);
  assert.ok(doc.getElementById(labelId), `dialog label missing: ${labelId}`);
  assert.ok(node.querySelector("[data-close]"), `dialog missing close control: ${node.id}`);
});

assert.ok(css.includes(":focus-visible"), "focus-visible styles missing");
assert.ok(css.includes("prefers-reduced-motion"), "reduced motion support missing");
assert.ok(css.includes(".dot-button {\n  width: 44px"), "gallery dots must be 44px targets");
assert.ok(css.includes(".site-footer a {\n  color: #E7E3DB;\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;"), "footer links must be 44px targets");

console.log("Accessibility check passed: labels, landmarks, dialogs, focus, and 44px targets verified.");
