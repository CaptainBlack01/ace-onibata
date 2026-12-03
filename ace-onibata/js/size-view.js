(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};
  var state = AceUI.state;
  var elements = {};

  function open(trigger, callback) {
    state.sizeCallback = typeof callback === "function" ? callback : null;
    elements.sizeResult.textContent = "";
    elements.sizeResult.className = "result";
    elements.useSize.hidden = true;
    if (elements.sizeBrowse) {
      elements.sizeBrowse.hidden = true;
    }
    elements.sizeWhatsapp.hidden = true;
    elements.footLength.value = "";
    AceUI.actions.openDialog(elements.sizeDialog, trigger);
  }

  function calculate() {
    var checked = elements.widthInputs.querySelector("input:checked");
    var width = checked ? checked.value : "standard";
    var result = window.AceSizeFinder.measure(elements.footLength.value, width);
    elements.sizeResult.textContent = result.message;
    elements.sizeResult.className = "result " + (result.ok ? "is-good" : "is-warn");
    elements.useSize.hidden = !result.ok || !state.sizeCallback;
    if (elements.sizeBrowse) {
      elements.sizeBrowse.hidden = !result.ok || Boolean(state.sizeCallback);
    }
    elements.sizeWhatsapp.hidden = !result.custom;
    if (result.ok) {
      state.recommendedSize = result.size;
    }
  }

  function use() {
    var match = elements.sizeResult.textContent.match(/EU (\d+)/);
    if (!match || !state.sizeCallback) {
      return;
    }
    state.sizeCallback(Number(match[1]));
    AceUI.actions.closeDialog(elements.sizeDialog);
  }

  function browseMatching() {
    AceUI.actions.closeDialog(elements.sizeDialog, false);
    AceUI.Router.navigate("#collection");
  }

  function ask() {
    var value = elements.footLength.value || "unknown";
    var message = "Hello " + window.ACE_CATALOG.config.brandName + ", I need help with custom sizing. My foot length is " + value + " cm.";
    AceUI.dom.openExternal(AceUI.dom.whatsappUrl(message));
  }

  function bind(boundElements) {
    elements = boundElements;
    elements.calculate.addEventListener("click", calculate);
    elements.footLength.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        calculate();
      }
    });
    elements.widthInputs.addEventListener("change", function () {
      if (elements.footLength.value.trim()) {
        calculate();
      }
    });
    elements.useSize.addEventListener("click", use);
    if (elements.sizeBrowse) {
      elements.sizeBrowse.addEventListener("click", browseMatching);
    }
    elements.sizeWhatsapp.addEventListener("click", ask);
  }

  AceUI.SizeView = {
    bind: bind,
    open: open,
    calculate: calculate
  };
})();
