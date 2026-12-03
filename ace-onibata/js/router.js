(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};
  var DEFAULT_TITLE = "ACE ÓNIBÁTÀ — Step in STYLE | Streetwear & Native Footwear";
  var DEFAULT_DESC = "ACE ÓNIBÁTÀ crafts signature two-tone slides and His & Hers couple sets built for both streetwear and Nigerian native attire. Find your EU 36–46 size and order cleanly on WhatsApp.";
  var BASE_URL = "https://aceonibata.com/";

  function routeName() {
    return window.location.hash.replace(/^#/, "") || "";
  }

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch (error) {
      return value;
    }
  }

  function setMetaContent(id, value) {
    var node = document.getElementById(id);
    if (node && value) {
      node.setAttribute("content", value);
    }
  }

  function activeDialogId() {
    var dialogs = document.querySelectorAll("dialog[open]");
    if (!dialogs.length) {
      return "";
    }
    return dialogs[dialogs.length - 1].id || "";
  }

  function pageMeta() {
    var state = AceUI.state || {};
    var openId = activeDialogId();

    if (openId === "product-dialog" && state.activeProduct) {
      var product = state.activeProduct;
      return {
        title: product.name + " (" + AceUI.dom.naira(product.price) + ") — ACE ÓNIBÁTÀ",
        description: product.name + " (" + product.category + "): " + product.colorway.upper + " / " + product.colorway.footbed + ". " + product.fitNote,
        url: BASE_URL + "#product/" + product.id,
        nav: product.isCoupleBundle ? "couples" : "collection"
      };
    }

    if (openId === "bag-dialog") {
      var items = window.AceCart ? window.AceCart.load() : [];
      var count = items.reduce(function (sum, item) { return sum + item.qty; }, 0);
      return {
        title: (count > 0 ? "Your Bag (" + count + ")" : "Your Bag") + " — ACE ÓNIBÁTÀ",
        description: "Review your selected ACE ÓNIBÁTÀ footwear and send a structured order ticket on WhatsApp.",
        url: BASE_URL + "#bag",
        nav: "collection"
      };
    }

    if (openId === "size-dialog") {
      return {
        title: "Trace & Measure EU Size Finder (36–46) — ACE ÓNIBÁTÀ",
        description: "Calculate your unisex EU 36–46 slide size in centimeters for standard or wide feet.",
        url: BASE_URL + "#size",
        nav: "size"
      };
    }

    if (openId === "privacy-dialog") {
      return {
        title: "Privacy Policy — ACE ÓNIBÁTÀ",
        description: "How ACE ÓNIBÁTÀ handles WhatsApp order details, local bag storage, and cookieless analytics.",
        url: BASE_URL + "#privacy",
        nav: "policies"
      };
    }

    if (openId === "terms-dialog") {
      return {
        title: "Terms & 7-Day Size Exchange — ACE ÓNIBÁTÀ",
        description: "Terms of sale, made-to-order lead times, delivery bands, and 7-day size exchange policy.",
        url: BASE_URL + "#terms",
        nav: "policies"
      };
    }

    var section = routeName() || state.activeSection || "top";
    if (section === "collection" || (state.filter && state.filter !== "All" && section === "top")) {
      if (state.filter && state.filter !== "All") {
        return {
          title: state.filter + " — ACE ÓNIBÁTÀ",
          description: "Shop " + state.filter + " from ACE ÓNIBÁTÀ. Unisex EU 36–46 sizing with pre-dispatch QC video on WhatsApp.",
          url: BASE_URL + "#collection",
          nav: "collection"
        };
      }
      return {
        title: "Shop All Slides — ACE ÓNIBÁTÀ",
        description: "Browse all 11 ACE ÓNIBÁTÀ two-tone slides and His & Hers couple sets.",
        url: BASE_URL + "#collection",
        nav: "collection"
      };
    }

    if (section === "couples" || section === "couple") {
      return {
        title: "His & Hers Couple Sets — ACE ÓNIBÁTÀ",
        description: "Matching rounded-toe and square-toe couple slide sets in unified two-tone colorways.",
        url: BASE_URL + "#couples",
        nav: "couples"
      };
    }

    if (section === "policies") {
      return {
        title: "The Ónibátà Standard & Delivery — ACE ÓNIBÁTÀ",
        description: "Pre-dispatch QC clips, clear bank-transfer terms, 7-day size exchanges, and transparent delivery bands.",
        url: BASE_URL + "#policies",
        nav: "policies"
      };
    }

    if (section === "proof") {
      return {
        title: "Worn & Boxed Proof Gallery — ACE ÓNIBÁTÀ",
        description: "See ACE ÓNIBÁTÀ slides styled with everyday streetwear, native attire, and branded shoeboxes.",
        url: BASE_URL + "#proof",
        nav: "proof"
      };
    }

    if (section === "size") {
      return {
        title: "Size Finder (EU 36–46) — ACE ÓNIBÁTÀ",
        description: "Measure your foot in centimeters for an instant EU 36–46 standard or wide fit recommendation.",
        url: BASE_URL + "#size",
        nav: "size"
      };
    }

    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESC,
      url: BASE_URL,
      nav: "collection"
    };
  }

  function updateNavHighlight(activeKey) {
    document.querySelectorAll(".site-nav a[data-nav]").forEach(function (link) {
      var match = link.getAttribute("data-nav") === activeKey;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function syncMeta() {
    var meta = pageMeta();
    document.title = meta.title;
    setMetaContent("meta-description", meta.description);
    setMetaContent("og-title", meta.title);
    setMetaContent("og-description", meta.description);
    setMetaContent("og-url", meta.url);
    setMetaContent("twitter-title", meta.title);
    setMetaContent("twitter-description", meta.description);
    var canonical = document.getElementById("canonical-link");
    if (canonical) {
      canonical.setAttribute("href", meta.url);
    }
    updateNavHighlight(meta.nav);
  }

  function scrollToSection(id) {
    var node = document.getElementById(id);
    if (!node || typeof node.scrollIntoView !== "function") {
      return;
    }
    try {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      node.scrollIntoView();
    }
  }

  function handle() {
    var route = routeName();
    var elements = AceUI.elements;

    if (route.indexOf("product/") === 0) {
      var id = safeDecode(route.slice("product/".length));
      if (AceUI.ProductView.open(id)) {
        syncMeta();
        return;
      }
      route = "collection";
    }

    if (route === "size") {
      AceUI.SizeView.open(null, null);
      syncMeta();
      return;
    }
    if (route === "bag") {
      AceUI.BagView.open(null);
      syncMeta();
      return;
    }
    if (route === "privacy") {
      AceUI.actions.openDialog(elements.privacyDialog, null);
      syncMeta();
      return;
    }
    if (route === "terms") {
      AceUI.actions.openDialog(elements.termsDialog, null);
      syncMeta();
      return;
    }

    AceUI.actions.closeAllDialogs();
    var target = route === "couples" ? "couple" : (route || "top");
    AceUI.state.activeSection = route || "top";
    if (route) {
      scrollToSection(target);
    }
    syncMeta();
  }

  function navigate(hash) {
    var next = hash.indexOf("#") === 0 ? hash : "#" + hash;
    if (window.location.hash !== next) {
      window.location.hash = next;
    }
    handle();
  }

  function start() {
    window.addEventListener("hashchange", handle);
    handle();
  }

  AceUI.Router = {
    start: start,
    handle: handle,
    navigate: navigate,
    syncMeta: syncMeta
  };
})();
