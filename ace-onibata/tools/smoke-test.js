global.window = {};
const assert = require("assert");
const store = {};
global.localStorage = {
  getItem: function (key) {
    return store[key] || null;
  },
  setItem: function (key, value) {
    store[key] = value;
  }
};

require("../js/products.js");
require("../js/size-finder.js");
require("../js/cart.js");

const finder = window.AceSizeFinder;
const catalog = window.ACE_CATALOG;
const cart = window.AceCart;

const cases = [22.4, 22.5, 23.05, 26.4, 29.2, 29.3, 30.5, 30.6];
console.log("size cases:", cases.map(function (value) {
  return value + "cm=" + finder.measure(value, "standard").size;
}).join(" | "));
console.log("wide 29.3:", finder.measure(29.3, "wide"));

let items = cart.add(catalog.products[10], { size: 43, note: "gift", qty: 1 });
items = cart.add(catalog.products[0], { hisSize: 43, hersSize: 39, note: "anniversary", qty: 1 });
const ticket = cart.buildTicket(items, { name: "Ada Okafor", location: "Lagos, Lagos", note: "Call on arrival" });

assert.strictEqual(catalog.config.whatsappDisplay, "+2347031451186");
assert.strictEqual(ticket.url.indexOf("wa.me/2347031451186") > -1, true);
assert.strictEqual(ticket.url.indexOf(encodeURIComponent("₦")) > -1, true);
assert.strictEqual(items.length, 2);
assert.ok(items.every(function (item) {
  return typeof item.lineId === "string" && item.lineId.length > 0;
}));
assert.strictEqual(items[1].sizeLabel, "His EU 43 (Rounded) + Hers EU 39 (Square)");

const firstId = items[0].lineId;
items = cart.update(firstId, 2);
assert.strictEqual(items[0].qty, 2);

console.log("cart items:", items.length);
console.log("subtotal:", cart.naira(cart.subtotal(items)));
console.log("reference:", ticket.reference);
console.log("whatsapp display:", catalog.config.whatsappDisplay);
console.log("whatsapp url ok:", ticket.url.indexOf("wa.me/2347031451186") > -1);
console.log("encoded naira ok:", ticket.url.indexOf(encodeURIComponent("₦")) > -1);
console.log("bundle size label:", items[1].sizeLabel);
