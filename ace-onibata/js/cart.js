(function () {
  "use strict";

  var STORAGE_KEY = "ace-onibata-cart-v2";
  var memory = {};

  function config() {
    return window.ACE_CATALOG.config;
  }

  function naira(value) {
    var symbol = config().currencySymbol;
    return symbol + Number(value || 0).toLocaleString("en-NG");
  }

  function load() {
    var raw = memory[STORAGE_KEY];
    try {
      raw = localStorage.getItem(STORAGE_KEY) || raw;
    } catch (error) {
      void error;
    }
    try {
      var parsed = JSON.parse(raw || "[]");
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(function (item) {
        return item && typeof item.id === "string" && Number.isFinite(Number(item.price));
      }).map(function (item) {
        var normalized = Object.assign({}, item, {
          qty: Math.max(1, Math.floor(Number(item.qty) || 1)),
          price: Number(item.price) || 0,
          note: item.note || ""
        });
        normalized.lineId = normalized.lineId || keyFor(normalized);
        return normalized;
      });
    } catch (error) {
      return [];
    }
  }

  function save(items) {
    memory[STORAGE_KEY] = JSON.stringify(items);
    try {
      localStorage.setItem(STORAGE_KEY, memory[STORAGE_KEY]);
    } catch (error) {
      void error;
    }
    return items;
  }

  function colorwayText(product) {
    var parts = [product.colorway.upper, product.colorway.footbed];
    if (product.colorway.detail) {
      parts.push(product.colorway.detail);
    }
    return parts.join(" / ");
  }

  function sizeText(product, options) {
    if (product.isCoupleBundle) {
      return "His EU " + options.hisSize + " (Rounded) + Hers EU " + options.hersSize + " (Square)";
    }
    return "EU " + options.size;
  }

  function keyFor(item) {
    return [item.id, item.sizeLabel, item.colorway, item.note || ""].join("|");
  }

  function add(product, options) {
    var items = load();
    var quantity = Math.max(1, Number(options.qty) || 1);
    var item = {
      id: product.id,
      name: product.name,
      status: product.status,
      isCoupleBundle: Boolean(product.isCoupleBundle),
      price: product.price,
      sizeLabel: sizeText(product, options),
      colorway: options.colorway || colorwayText(product),
      note: options.note || "",
      image: product.images.main,
      qty: quantity
    };
    item.lineId = keyFor(item);
    var existing = items.find(function (entry) {
      return entry.lineId === item.lineId;
    });
    if (existing) {
      existing.qty += quantity;
    } else {
      items.push(item);
    }
    return save(items);
  }

  function update(lineId, quantity) {
    var items = load();
    var item = items.find(function (entry) {
      return entry.lineId === lineId;
    });
    if (!item) {
      return items;
    }
    var value = Number(quantity);
    if (!Number.isFinite(value) || value <= 0) {
      return remove(lineId);
    }
    item.qty = Math.floor(value);
    return save(items);
  }

  function remove(lineId) {
    var items = load().filter(function (entry) {
      return entry.lineId !== lineId;
    });
    return save(items);
  }

  function clear() {
    return save([]);
  }

  function subtotal(items) {
    return items.reduce(function (sum, item) {
      return sum + (Number(item.price) || 0) * (Number(item.qty) || 0);
    }, 0);
  }

  function orderReference() {
    var now = new Date();
    var date = String(now.getFullYear()).slice(2) +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0");
    var suffix = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
    return "ACE-" + date + "-" + suffix;
  }

  function buildTicket(items, customer) {
    var store = config();
    var reference = orderReference();
    var lines = [
      "Hello " + store.brandName + ", I would like to place an order:",
      "Order Ref: " + reference,
      ""
    ];

    items.forEach(function (item, index) {
      lines.push((index + 1) + ". " + item.name + " (" + item.status + ")");
      lines.push("   - " + (item.isCoupleBundle ? "Bundle Sizes" : "Size") + ": " + item.sizeLabel);
      lines.push("   - Colorway: " + item.colorway);
      lines.push("   - Qty: " + item.qty + (item.isCoupleBundle ? " Set" : " Pair") + " | Subtotal: " + naira(item.price * item.qty));
      if (item.note) {
        lines.push("   - Custom Note: " + item.note);
      }
    });

    lines.push("");
    lines.push("Estimated Subtotal: " + naira(subtotal(items)) + " (excluding delivery fee)");
    lines.push("Delivery: " + store.deliveryBands.local + " | " + store.deliveryBands.interstate + " | " + store.deliveryBands.diaspora);
    lines.push("Payment: " + store.paymentNote);
    lines.push("");
    lines.push("Customer Details:");
    lines.push("- Name: " + customer.name.trim());
    lines.push("- Delivery Location: " + customer.location.trim());
    if (customer.note && customer.note.trim()) {
      lines.push("- Order Note: " + customer.note.trim());
    }

    var text = lines.join("\n");
    var url = "https://wa.me/" + store.whatsappNumber + "?text=" + encodeURIComponent(text);
    return { reference: reference, text: text, url: url };
  }

  function send(items, customer) {
    var ticket = buildTicket(items, customer);
    var win = window.open(ticket.url, "_blank");
    if (win) {
      try {
        win.opener = null;
      } catch (error) {
        void error;
      }
    }
    return ticket;
  }

  window.AceCart = {
    add: add,
    update: update,
    remove: remove,
    clear: clear,
    load: load,
    subtotal: subtotal,
    naira: naira,
    buildTicket: buildTicket,
    send: send
  };
})();
