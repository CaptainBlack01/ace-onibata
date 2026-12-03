(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};

  function byId(id) {
    return document.getElementById(id);
  }

  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text !== "undefined" && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function clear(node) {
    if (!node) {
      return;
    }
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function naira(value) {
    var config = window.ACE_CATALOG.config;
    return config.currencySymbol + Number(value || 0).toLocaleString("en-NG");
  }

  function statusClass(status) {
    if (status.indexOf("In Stock") === 0) {
      return "status-in";
    }
    if (status.indexOf("Limited") === 0) {
      return "status-limited";
    }
    return "status-made";
  }

  function whatsappUrl(text) {
    var config = window.ACE_CATALOG.config;
    return "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  function openExternal(url) {
    var win = window.open(url, "_blank");
    if (win) {
      try {
        win.opener = null;
      } catch (error) {
        void error;
      }
    }
  }

  AceUI.dom = {
    byId: byId,
    create: create,
    clear: clear,
    naira: naira,
    statusClass: statusClass,
    whatsappUrl: whatsappUrl,
    openExternal: openExternal
  };

  AceUI.elements = {};
  AceUI.actions = {};
  AceUI.state = {
    filter: "All",
    activeSection: "top",
    recommendedSize: null,
    activeProduct: null,
    productSelection: {},
    galleryIndex: 0,
    sizeCallback: null,
    lastFocus: null
  };
})();
