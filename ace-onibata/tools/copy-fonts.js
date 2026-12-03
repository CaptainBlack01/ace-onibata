const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "node_modules", "@fontsource-variable", "plus-jakarta-sans", "files");
const target = path.join(root, "assets", "fonts");
const files = [
  ["plus-jakarta-sans-latin-wght-normal.woff2", "plus-jakarta-sans-latin.woff2"],
  ["plus-jakarta-sans-latin-ext-wght-normal.woff2", "plus-jakarta-sans-latin-ext.woff2"],
  ["plus-jakarta-sans-vietnamese-wght-normal.woff2", "plus-jakarta-sans-vietnamese.woff2"]
];

fs.mkdirSync(target, { recursive: true });
files.forEach(([from, to]) => {
  fs.copyFileSync(path.join(source, from), path.join(target, to));
});
console.log(`Copied ${files.length} font files to assets/fonts.`);
