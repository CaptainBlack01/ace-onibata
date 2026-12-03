const path = require("path");
const assert = require("assert");
const { JSDOM, VirtualConsole } = require("jsdom");

const errors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", function (error) {
  errors.push(error.message);
});
virtualConsole.on("error", function (message) {
  errors.push(String(message));
});

JSDOM.fromFile(path.join(__dirname, "..", "index.html"), {
  runScripts: "dangerously",
  resources: "usable",
  pretendToBeVisual: true,
  virtualConsole: virtualConsole
}).then(async function (dom) {
  await new Promise(function (resolve) {
    if (dom.window.document.readyState === "complete") {
      resolve();
    } else {
      dom.window.addEventListener("load", resolve);
    }
  });

  const doc = dom.window.document;
  assert.strictEqual(doc.querySelectorAll(".product-card").length, 11, "expected 11 product cards");
  assert.strictEqual(doc.querySelectorAll(".chip").length, 6, "expected 6 category chips");
  assert.strictEqual(doc.getElementById("result-count").textContent, "11 styles");
  assert.strictEqual(doc.querySelectorAll(".couple-tile").length, 2, "expected 2 couple tiles");
  assert.strictEqual(doc.querySelector("[data-whatsapp]").textContent, "+2347031451186");
  assert.ok(doc.getElementById("privacy-dialog"), "privacy dialog should live in index.html");
  assert.ok(doc.getElementById("terms-dialog"), "terms dialog should live in index.html");

  const hcut = Array.from(doc.querySelectorAll(".chip")).find(function (node) {
    return node.textContent === "H-Cut Slides";
  });
  hcut.click();
  assert.strictEqual(doc.querySelectorAll(".product-card").length, 3, "expected 3 H-Cut cards");
  assert.ok(!doc.getElementById("filter-status").hidden, "filter status bar should show when filtered");
  assert.ok(doc.title.indexOf("H-Cut Slides") > -1, "document title should update for active filter");

  doc.getElementById("bag-button").click();
  assert.ok(!doc.getElementById("bag-empty").hidden, "empty bag state should show when bag is empty");
  assert.ok(doc.getElementById("bag-checkout-panel").hidden, "checkout panel should hide when bag is empty");
  assert.ok(doc.title.indexOf("Your Bag") > -1, "document title should update when bag is open");
  doc.querySelector("#bag-dialog [data-close]").click();

  doc.querySelector("[data-select]").click();
  assert.ok(doc.getElementById("product-dialog").hasAttribute("open"), "product dialog should open");
  assert.ok(doc.title.indexOf("Noir & Crimson H-Slide") > -1, "document title should reflect open product");
  doc.querySelector("#standard-sizes .size-pill:not([disabled])").click();
  doc.getElementById("modal-add").click();
  assert.strictEqual(doc.getElementById("bag-count").textContent, "1", "bag count should update");
  assert.ok(!doc.getElementById("modal-feedback").hidden, "inline added-to-bag feedback should appear");

  doc.getElementById("modal-view-bag").click();
  assert.ok(doc.getElementById("bag-empty").hidden, "empty bag state should hide when bag has items");
  assert.ok(!doc.getElementById("bag-checkout-panel").hidden, "checkout panel should show when bag has items");
  assert.ok(doc.title.indexOf("Your Bag (1)") > -1, "document title should reflect bag item count");

  doc.querySelector("[data-open-size]").click();
  assert.ok(doc.title.indexOf("Size Finder") > -1, "document title should reflect size finder");
  doc.getElementById("foot-length").value = "26.4";
  doc.getElementById("calculate-size").click();
  assert.ok(doc.getElementById("size-result").textContent.indexOf("EU 42") > -1, "size result should show EU 42");

  assert.deepStrictEqual(errors, [], "no runtime errors expected");
  console.log("DOM smoke test passed: one-page views, cards, filters, modal, bag, phone display, and size finder work.");
  dom.window.close();
}).catch(function (error) {
  console.error(error);
  process.exit(1);
});
