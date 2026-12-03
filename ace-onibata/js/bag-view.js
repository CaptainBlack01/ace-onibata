(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};
  var dom = AceUI.dom;
  var elements = {};

  function bagItem(item) {
    var row = dom.create("div", "bag-item");
    row.setAttribute("data-line", item.lineId);

    var image = dom.create("img");
    image.setAttribute("src", item.image);
    image.setAttribute("alt", "");
    image.setAttribute("width", "576");
    image.setAttribute("height", "720");
    image.setAttribute("loading", "lazy");

    var body = dom.create("div", "bag-item-body");
    body.appendChild(dom.create("strong", "", item.name));
    body.appendChild(dom.create("span", "", item.status));
    body.appendChild(dom.create("span", "", item.sizeLabel));
    body.appendChild(dom.create("span", "", item.colorway));
    if (item.note) {
      body.appendChild(dom.create("span", "", "Note: " + item.note));
    }

    var qty = dom.create("div", "qty-row");
    var dec = dom.create("button", "qty-button", "−");
    dec.type = "button";
    dec.setAttribute("data-dec", item.lineId);
    dec.setAttribute("aria-label", "Decrease quantity of " + item.name);
    var count = dom.create("span", "", String(item.qty));
    count.setAttribute("aria-live", "polite");
    var inc = dom.create("button", "qty-button", "+");
    inc.type = "button";
    inc.setAttribute("data-inc", item.lineId);
    inc.setAttribute("aria-label", "Increase quantity of " + item.name);
    var remove = dom.create("button", "remove-button", "Remove");
    remove.type = "button";
    remove.setAttribute("data-remove", item.lineId);
    remove.setAttribute("aria-label", "Remove " + item.name);
    qty.appendChild(dec);
    qty.appendChild(count);
    qty.appendChild(inc);
    qty.appendChild(remove);
    body.appendChild(qty);

    row.appendChild(image);
    row.appendChild(body);
    row.appendChild(dom.create("strong", "", dom.naira(item.price * item.qty)));
    return row;
  }

  function pulseBagButtons() {
    [elements.bagButton, elements.stickyBag].forEach(function (button) {
      if (!button) {
        return;
      }
      button.classList.remove("is-updated");
      void button.offsetWidth;
      button.classList.add("is-updated");
    });
  }

  function render(animate) {
    if (!elements.bagItems) {
      return;
    }
    var items = window.AceCart.load();
    var count = items.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    var hasItems = items.length > 0;

    elements.bagCount.textContent = String(count);
    elements.stickyBagCount.textContent = String(count);
    if (animate) {
      pulseBagButtons();
    }

    elements.bagEmpty.hidden = hasItems;
    if (elements.bagCheckoutPanel) {
      elements.bagCheckoutPanel.hidden = !hasItems;
    }
    if (elements.clearBag) {
      elements.clearBag.hidden = !hasItems;
    }
    if (elements.bagCountLabel) {
      elements.bagCountLabel.hidden = !hasItems;
      elements.bagCountLabel.textContent = hasItems
        ? count + (count === 1 ? " item ready for WhatsApp" : " items ready for WhatsApp")
        : "";
    }

    dom.clear(elements.bagItems);
    if (hasItems) {
      items.forEach(function (item) {
        elements.bagItems.appendChild(bagItem(item));
      });
    }
    elements.bagSubtotal.textContent = dom.naira(window.AceCart.subtotal(items));

    var config = window.ACE_CATALOG.config;
    elements.deliveryNote.textContent = [config.deliveryBands.local, config.deliveryBands.interstate, config.deliveryBands.diaspora].join(" · ");
    elements.paymentNote.textContent = config.paymentNote;

    if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
      AceUI.Router.syncMeta();
    }
  }

  function open(trigger) {
    render(false);
    AceUI.actions.openDialog(elements.bagDialog, trigger);
  }

  function checkout(event) {
    event.preventDefault();
    var items = window.AceCart.load();
    var name = elements.checkoutName.value.trim();
    var location = elements.checkoutLocation.value.trim();
    var note = elements.checkoutNote.value.trim();

    elements.nameError.textContent = name ? "" : "Enter your full name.";
    elements.locationError.textContent = location ? "" : "Enter your delivery city and state.";

    if (!name) {
      elements.checkoutName.focus();
      return;
    }
    if (!location) {
      elements.checkoutLocation.focus();
      return;
    }
    if (!items.length) {
      elements.checkoutStatus.textContent = "Your bag is empty. Add a pair before sending the order.";
      elements.checkoutStatus.className = "form-status";
      return;
    }

    var ticket = window.AceCart.send(items, { name: name, location: location, note: note });
    elements.checkoutStatus.textContent = "Order " + ticket.reference + " prepared. WhatsApp opened in a new tab.";
    elements.checkoutStatus.className = "form-status is-good";
  }

  function bind(boundElements) {
    elements = boundElements;
    elements.bagItems.addEventListener("click", function (event) {
      var target = event.target;
      var lineId = target.closest("[data-line]");
      if (!lineId) {
        return;
      }
      var id = lineId.getAttribute("data-line");
      var current = window.AceCart.load().find(function (item) {
        return item.lineId === id;
      });
      if (!current) {
        return;
      }
      if (target.hasAttribute("data-dec")) {
        window.AceCart.update(id, current.qty - 1);
      } else if (target.hasAttribute("data-inc")) {
        window.AceCart.update(id, current.qty + 1);
      } else if (target.hasAttribute("data-remove")) {
        window.AceCart.remove(id);
      } else {
        return;
      }
      render(false);
    });
    if (elements.clearBag) {
      elements.clearBag.addEventListener("click", function () {
        window.AceCart.clear();
        elements.checkoutStatus.textContent = "";
        render(false);
      });
    }
    if (elements.emptyBrowse) {
      elements.emptyBrowse.addEventListener("click", function () {
        AceUI.actions.closeDialog(elements.bagDialog, false);
        AceUI.Router.navigate("#collection");
      });
    }
    elements.checkoutForm.addEventListener("submit", checkout);
  }

  AceUI.BagView = {
    bind: bind,
    render: render,
    open: open
  };
})();
