(function () {
  "use strict";

  var AceUI = window.AceUI;
  var state = AceUI.state;
  var dom = AceUI.dom;
  var elements = {};

  function allDialogs() {
    return Array.prototype.slice.call(document.querySelectorAll("dialog"));
  }

  function anyDialogOpen() {
    return allDialogs().some(function (dialog) {
      return Boolean(dialog.open);
    });
  }

  function focusFirst(dialog) {
    var focusables = dialog.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])");
    if (focusables.length) {
      focusables[0].focus();
    }
  }

  function closeNativeDialog(dialog) {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function closeAllDialogs(except) {
    allDialogs().forEach(function (dialog) {
      if (dialog !== except && dialog.open) {
        closeNativeDialog(dialog);
      }
    });
    if (!anyDialogOpen()) {
      document.body.classList.remove("dialog-open");
    }
  }

  function isOverlayHash(hash) {
    return /^#(product\/|size$|bag$|privacy$|terms$)/.test(hash);
  }

  function replaceHash(hash) {
    try {
      window.history.replaceState(null, "", hash);
    } catch (error) {
      void error;
    }
  }

  function openDialog(dialog, trigger) {
    if (!dialog) {
      return;
    }
    var nested = trigger && typeof trigger.closest === "function" && trigger.closest("dialog");
    if (!nested) {
      closeAllDialogs(dialog);
    }
    if (!dialog.open) {
      state.lastFocus = trigger || document.activeElement;
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      focusFirst(dialog);
    } else if (trigger) {
      state.lastFocus = trigger;
    }
    document.body.classList.add("dialog-open");
    if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
      AceUI.Router.syncMeta();
    }
  }

  function closeDialog(dialog, updateHash) {
    if (!dialog) {
      return;
    }
    if (dialog.open) {
      closeNativeDialog(dialog);
    }
    if (!anyDialogOpen()) {
      document.body.classList.remove("dialog-open");
      if (state.lastFocus && typeof state.lastFocus.focus === "function") {
        state.lastFocus.focus();
      }
    }
    if (updateHash !== false && isOverlayHash(window.location.hash)) {
      replaceHash("#" + (state.activeSection || "collection"));
    }
    if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
      AceUI.Router.syncMeta();
    }
  }

  function applyConfig() {
    var config = window.ACE_CATALOG.config;

    document.querySelectorAll("[data-brand-name]").forEach(function (node) {
      node.textContent = config.brandName;
    });
    document.querySelectorAll("[data-tagline]").forEach(function (node) {
      node.textContent = config.tagline;
    });
    document.querySelectorAll("[data-base-city]").forEach(function (node) {
      node.textContent = config.baseCity;
    });
    document.querySelectorAll("[data-whatsapp]").forEach(function (node) {
      node.textContent = config.whatsappDisplay;
      node.setAttribute("href", "https://wa.me/" + config.whatsappNumber);
    });
    document.querySelectorAll("[data-whatsapp-link]").forEach(function (node) {
      node.setAttribute("href", "https://wa.me/" + config.whatsappNumber);
    });
    document.querySelectorAll("[data-tiktok]").forEach(function (node) {
      node.href = config.tiktokUrl;
    });
    document.querySelectorAll("[data-instagram]").forEach(function (node) {
      node.href = config.instagramUrl;
    });
    document.querySelectorAll("[data-twitter]").forEach(function (node) {
      node.href = config.twitterUrl;
    });

    if (elements.previewBanner) {
      elements.previewBanner.hidden = !config.showPreviewBanner;
    }
    document.querySelectorAll("[data-preview-tag]").forEach(function (node) {
      node.hidden = !config.showPreviewTags;
    });
    if (elements.year) {
      elements.year.textContent = String(new Date().getFullYear());
    }
    if (elements.paymentSummary) {
      elements.paymentSummary.textContent = config.paymentNote;
    }
  }

  function renderCatalog() {
    AceUI.CatalogView.renderFilters(elements.filters, renderCatalog);
    AceUI.CatalogView.renderProducts(elements, function (id) {
      AceUI.Router.navigate("#product/" + id);
    });
    AceUI.CatalogView.renderCouple(elements.coupleProducts, function (id) {
      AceUI.Router.navigate("#product/" + id);
    });
  }

  function updateSticky() {
    document.body.classList.toggle("has-scrolled", window.scrollY > 420);
  }

  function setupSectionObserver() {
    var sections = document.querySelectorAll("main section[id]");
    if (!sections.length || typeof window.IntersectionObserver !== "function") {
      return;
    }
    var observer = new window.IntersectionObserver(function (entries) {
      if (anyDialogOpen()) {
        return;
      }
      var visible = entries.filter(function (entry) {
        return entry.isIntersecting;
      }).sort(function (a, b) {
        return b.intersectionRatio - a.intersectionRatio;
      });
      if (!visible.length) {
        return;
      }
      var id = visible[0].target.id;
      var mapped = id === "couple" ? "couples" : id;
      if (state.activeSection !== mapped) {
        state.activeSection = mapped;
        if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
          AceUI.Router.syncMeta();
        }
      }
    }, { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.35] });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function trapFocus(event) {
    var dialogs = allDialogs().filter(function (dialog) {
      return dialog.open;
    });
    if (!dialogs.length || event.key !== "Tab") {
      return;
    }
    var dialog = dialogs[dialogs.length - 1];
    var focusables = Array.prototype.filter.call(
      dialog.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      function (node) {
        return !node.hidden;
      }
    );
    if (!focusables.length) {
      return;
    }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bindStaticEvents() {
    document.querySelectorAll("[data-close]").forEach(function (button) {
      button.addEventListener("click", function () {
        closeDialog(button.closest("dialog"), true);
      });
    });

    allDialogs().forEach(function (dialog) {
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
          closeDialog(dialog, true);
        }
      });
    });

    document.addEventListener("keydown", trapFocus);

    elements.bagButton.addEventListener("click", function () {
      AceUI.Router.navigate("#bag");
    });
    elements.stickyBag.addEventListener("click", function () {
      AceUI.Router.navigate("#bag");
    });

    document.querySelectorAll("[data-open-size]").forEach(function (button) {
      button.addEventListener("click", function () {
        AceUI.Router.navigate("#size");
      });
    });

    [elements.clearFilter, elements.resetCollection].forEach(function (button) {
      if (button) {
        button.addEventListener("click", function () {
          state.filter = "All";
          renderCatalog();
          if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
            AceUI.Router.syncMeta();
          }
        });
      }
    });

    window.addEventListener("scroll", updateSticky, { passive: true });
  }

  function init() {
    elements = {
      filters: dom.byId("filters"),
      filterStatus: dom.byId("filter-status"),
      filterStatusText: dom.byId("filter-status-text"),
      clearFilter: dom.byId("clear-filter"),
      resetCollection: dom.byId("reset-collection"),
      collectionEmpty: dom.byId("collection-empty"),
      grid: dom.byId("product-grid"),
      resultCount: dom.byId("result-count"),
      coupleProducts: dom.byId("couple-products"),
      bagButton: dom.byId("bag-button"),
      bagCount: dom.byId("bag-count"),
      stickyBag: dom.byId("sticky-bag"),
      stickyBagCount: dom.byId("sticky-bag-count"),
      bagDialog: dom.byId("bag-dialog"),
      bagItems: dom.byId("bag-items"),
      bagEmpty: dom.byId("bag-empty"),
      bagCountLabel: dom.byId("bag-count-label"),
      clearBag: dom.byId("clear-bag"),
      emptyBrowse: dom.byId("empty-browse"),
      bagCheckoutPanel: dom.byId("bag-checkout-panel"),
      bagSubtotal: dom.byId("bag-subtotal"),
      deliveryNote: dom.byId("delivery-note"),
      paymentNote: dom.byId("payment-note"),
      checkoutForm: dom.byId("checkout-form"),
      checkoutName: dom.byId("checkout-name"),
      checkoutLocation: dom.byId("checkout-location"),
      checkoutNote: dom.byId("checkout-note"),
      nameError: dom.byId("name-error"),
      locationError: dom.byId("location-error"),
      checkoutStatus: dom.byId("checkout-status"),
      productDialog: dom.byId("product-dialog"),
      modalGallery: dom.byId("modal-gallery"),
      modalCategory: dom.byId("modal-category"),
      modalName: dom.byId("modal-name"),
      modalColorway: dom.byId("modal-colorway"),
      modalStatus: dom.byId("modal-status"),
      modalToe: dom.byId("modal-toe"),
      modalPrice: dom.byId("modal-price"),
      modalSpec: dom.byId("modal-spec"),
      modalFit: dom.byId("modal-fit"),
      modalMain: dom.byId("modal-main"),
      modalDots: dom.byId("modal-dots"),
      modalFinish: dom.byId("modal-finish"),
      modalNote: dom.byId("modal-note"),
      modalError: dom.byId("modal-error"),
      modalFeedback: dom.byId("modal-feedback"),
      modalFeedbackText: dom.byId("modal-feedback-text"),
      modalViewBag: dom.byId("modal-view-bag"),
      modalSoldout: dom.byId("modal-soldout"),
      modalActions: dom.byId("modal-actions"),
      standardSizeBlock: dom.byId("standard-size-block"),
      standardSizes: dom.byId("standard-sizes"),
      standardSizeReadout: dom.byId("standard-size-readout"),
      coupleSizeBlock: dom.byId("couple-size-block"),
      hisSizes: dom.byId("his-sizes"),
      hersSizes: dom.byId("hers-sizes"),
      modalMeasure: dom.byId("modal-measure"),
      modalAdd: dom.byId("modal-add"),
      orderNow: dom.byId("order-now"),
      sizeDialog: dom.byId("size-dialog"),
      footLength: dom.byId("foot-length"),
      widthInputs: dom.byId("width-inputs"),
      calculate: dom.byId("calculate-size"),
      sizeResult: dom.byId("size-result"),
      useSize: dom.byId("use-size"),
      sizeBrowse: dom.byId("size-browse"),
      sizeWhatsapp: dom.byId("size-whatsapp"),
      privacyDialog: dom.byId("privacy-dialog"),
      termsDialog: dom.byId("terms-dialog"),
      previewBanner: dom.byId("preview-banner"),
      paymentSummary: dom.byId("payment-summary"),
      year: dom.byId("year")
    };

    AceUI.elements = elements;
    AceUI.actions = {
      openDialog: openDialog,
      closeDialog: closeDialog,
      closeAllDialogs: closeAllDialogs,
      syncBag: function (animate) {
        AceUI.BagView.render(animate);
      }
    };

    applyConfig();
    AceUI.ProductView.bind(elements);
    AceUI.SizeView.bind(elements);
    AceUI.BagView.bind(elements);
    bindStaticEvents();
    renderCatalog();
    AceUI.BagView.render(false);
    AceUI.Router.start();
    setupSectionObserver();
    updateSticky();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
