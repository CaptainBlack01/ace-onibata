(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};
  var dom = AceUI.dom;
  var state = AceUI.state;
  var elements = {};

  function findProduct(id) {
    return window.ACE_CATALOG.products.find(function (product) {
      return product.id === id;
    }) || null;
  }

  function updateStandardReadout(size) {
    if (!elements.standardSizeReadout) {
      return;
    }
    if (size) {
      elements.standardSizeReadout.textContent = "Selected: EU " + size;
      elements.standardSizeReadout.hidden = false;
    } else {
      elements.standardSizeReadout.textContent = "";
      elements.standardSizeReadout.hidden = true;
    }
  }

  function sizeOptions(container, sizes, selected, onSelect) {
    dom.clear(container);
    sizes.forEach(function (entry) {
      var button = dom.create("button", "size-pill" + (entry.size === selected ? " is-active" : ""), "EU " + entry.size);
      button.type = "button";
      button.setAttribute("data-size", String(entry.size));
      button.setAttribute("aria-pressed", String(entry.size === selected));
      button.disabled = !entry.available;
      if (!entry.available) {
        button.title = "Sold out";
      } else {
        button.addEventListener("click", function () {
          onSelect(entry.size);
        });
      }
      container.appendChild(button);
    });
  }

  function markSelected(container, size) {
    Array.prototype.forEach.call(container.querySelectorAll(".size-pill"), function (button) {
      var active = button.getAttribute("data-size") === String(size);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function stepGallery(delta) {
    var product = state.activeProduct;
    if (!product || !product.images.gallery.length) {
      return;
    }
    var count = product.images.gallery.length;
    state.galleryIndex = (state.galleryIndex + delta + count) % count;
    renderGallery();
  }

  function renderGallery() {
    var product = state.activeProduct;
    if (!product || !elements.modalMain) {
      return;
    }
    var images = product.images.gallery;
    var index = Math.max(0, Math.min(state.galleryIndex, images.length - 1));
    elements.modalMain.setAttribute("src", images[index]);
    elements.modalMain.setAttribute("alt", product.altText + ", view " + (index + 1));
    dom.clear(elements.modalDots);
    images.forEach(function (_, dotIndex) {
      var dot = dom.create("button", "dot-button" + (dotIndex === index ? " is-active" : ""));
      dot.type = "button";
      dot.setAttribute("aria-label", "Show photo " + (dotIndex + 1));
      dot.setAttribute("aria-pressed", String(dotIndex === index));
      dot.addEventListener("click", function () {
        state.galleryIndex = dotIndex;
        renderGallery();
      });
      elements.modalDots.appendChild(dot);
    });
  }

  function hasPurchasableSizes(product) {
    if (product.isCoupleBundle) {
      return product.hisSizes.some(function (s) { return s.available; }) &&
        product.hersSizes.some(function (s) { return s.available; });
    }
    return product.sizes.some(function (s) { return s.available; });
  }

  function render() {
    var product = state.activeProduct;
    if (!product) {
      return;
    }

    elements.modalCategory.textContent = product.category;
    elements.modalName.textContent = product.name;
    elements.modalColorway.textContent = product.colorway.upper + " / " + product.colorway.footbed + (product.colorway.detail ? " / " + product.colorway.detail : "");
    elements.modalStatus.textContent = product.status;
    elements.modalStatus.className = "status " + dom.statusClass(product.status);
    if (elements.modalToe) {
      elements.modalToe.textContent = product.toeProfile;
      elements.modalToe.hidden = !product.toeProfile;
    }
    elements.modalPrice.textContent = dom.naira(product.price);
    if (!product.priceVerified) {
      elements.modalPrice.setAttribute("title", "Preview price awaiting owner confirmation");
    } else {
      elements.modalPrice.removeAttribute("title");
    }
    elements.modalSpec.textContent = "Material: " + product.materialSpec;
    elements.modalFit.textContent = "Toe profile: " + product.toeProfile + ". " + product.fitNote;
    elements.modalNote.value = "";
    elements.modalError.textContent = "";
    if (elements.modalFeedback) {
      elements.modalFeedback.hidden = true;
    }

    dom.clear(elements.modalFinish);
    var asShown = product.colorway.upper + " / " + product.colorway.footbed;
    var finish = dom.create("option", "", "As shown — " + asShown);
    finish.value = asShown;
    var custom = dom.create("option", "", "Ask about a custom finish");
    custom.value = "Custom finish requested in note";
    elements.modalFinish.appendChild(finish);
    elements.modalFinish.appendChild(custom);

    elements.standardSizeBlock.hidden = product.isCoupleBundle;
    elements.coupleSizeBlock.hidden = !product.isCoupleBundle;
    elements.orderNow.textContent = product.isCoupleBundle ? "Send Set Order on WhatsApp" : "Send Order on WhatsApp";

    var purchasable = hasPurchasableSizes(product);
    if (elements.modalSoldout) {
      elements.modalSoldout.hidden = purchasable;
    }
    if (elements.modalActions) {
      elements.modalActions.hidden = !purchasable;
    }

    if (product.isCoupleBundle) {
      state.productSelection = { hisSize: null, hersSize: null };
      updateStandardReadout(null);
      sizeOptions(elements.hisSizes, product.hisSizes, null, function (size) {
        state.productSelection.hisSize = size;
        markSelected(elements.hisSizes, size);
        elements.modalError.textContent = "";
      });
      sizeOptions(elements.hersSizes, product.hersSizes, null, function (size) {
        state.productSelection.hersSize = size;
        markSelected(elements.hersSizes, size);
        elements.modalError.textContent = "";
      });
    } else {
      var preselected = null;
      if (state.recommendedSize && product.sizes.some(function (entry) {
        return entry.size === state.recommendedSize && entry.available;
      })) {
        preselected = state.recommendedSize;
      }
      state.productSelection = { size: preselected };
      updateStandardReadout(preselected);
      sizeOptions(elements.standardSizes, product.sizes, preselected, function (size) {
        state.productSelection.size = size;
        updateStandardReadout(size);
        markSelected(elements.standardSizes, size);
        elements.modalError.textContent = "";
      });
    }

    state.galleryIndex = 0;
    renderGallery();
  }

  function open(id, trigger) {
    var product = findProduct(id);
    if (!product) {
      return false;
    }
    state.activeProduct = product;
    render();
    AceUI.actions.openDialog(elements.productDialog, trigger);
    return true;
  }

  function selectionError() {
    var product = state.activeProduct;
    if (!product) {
      return "Select a product first.";
    }
    if (product.isCoupleBundle) {
      if (!state.productSelection.hisSize || !state.productSelection.hersSize) {
        return "Select both His and Hers sizes.";
      }
      return "";
    }
    if (!state.productSelection.size) {
      return "Select an EU size.";
    }
    return "";
  }

  function addToCart(openBag) {
    var product = state.activeProduct;
    var error = selectionError();
    elements.modalError.textContent = error;
    if (error) {
      return false;
    }

    window.AceCart.add(product, {
      size: state.productSelection.size,
      hisSize: state.productSelection.hisSize,
      hersSize: state.productSelection.hersSize,
      colorway: elements.modalFinish.value,
      note: elements.modalNote.value,
      qty: 1
    });
    AceUI.actions.syncBag(true);

    if (openBag) {
      AceUI.actions.closeDialog(elements.productDialog, false);
      AceUI.Router.navigate("#bag");
    } else if (elements.modalFeedback && elements.modalFeedbackText) {
      var sizeSummary = product.isCoupleBundle
        ? "His EU " + state.productSelection.hisSize + " + Hers EU " + state.productSelection.hersSize
        : "EU " + state.productSelection.size;
      elements.modalFeedbackText.textContent = product.name + " (" + sizeSummary + ") added to your bag.";
      elements.modalFeedback.hidden = false;
    }
    return true;
  }

  function useSuggestedSize(size) {
    var product = state.activeProduct;
    if (!product || !size) {
      return;
    }
    state.recommendedSize = size;
    if (!product.isCoupleBundle) {
      var available = product.sizes.some(function (entry) {
        return entry.size === size && entry.available;
      });
      if (available) {
        state.productSelection.size = size;
        updateStandardReadout(size);
        markSelected(elements.standardSizes, size);
      }
      return;
    }
    if (product.hersSizes.some(function (entry) {
      return entry.size === size && entry.available;
    })) {
      state.productSelection.hersSize = size;
      markSelected(elements.hersSizes, size);
      return;
    }
    if (product.hisSizes.some(function (entry) {
      return entry.size === size && entry.available;
    })) {
      state.productSelection.hisSize = size;
      markSelected(elements.hisSizes, size);
    }
  }

  function measure(trigger) {
    var product = state.activeProduct;
    if (!product) {
      return;
    }
    AceUI.SizeView.open(trigger, function (size) {
      useSuggestedSize(size);
    });
  }

  function bind(boundElements) {
    elements = boundElements;
    elements.modalAdd.addEventListener("click", function () {
      addToCart(false);
    });
    elements.orderNow.addEventListener("click", function () {
      addToCart(true);
    });
    elements.modalMeasure.addEventListener("click", function (event) {
      measure(event.currentTarget);
    });
    if (elements.modalViewBag) {
      elements.modalViewBag.addEventListener("click", function () {
        AceUI.actions.closeDialog(elements.productDialog, false);
        AceUI.Router.navigate("#bag");
      });
    }
    if (elements.modalGallery) {
      var touchStartX = null;
      elements.modalGallery.addEventListener("touchstart", function (event) {
        if (event.changedTouches && event.changedTouches.length) {
          touchStartX = event.changedTouches[0].clientX;
        }
      }, { passive: true });
      elements.modalGallery.addEventListener("touchend", function (event) {
        if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) {
          return;
        }
        var delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 32) {
          stepGallery(delta < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
    if (elements.productDialog) {
      elements.productDialog.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          stepGallery(1);
        } else if (event.key === "ArrowLeft") {
          stepGallery(-1);
        }
      });
    }
  }

  AceUI.ProductView = {
    bind: bind,
    open: open,
    render: render,
    addToCart: addToCart,
    useSuggestedSize: useSuggestedSize
  };
})();
