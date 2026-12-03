(function () {
  "use strict";

  var bands = [
    { max: 23.0, standard: 36, wide: 37 },
    { max: 23.7, standard: 37, wide: 38 },
    { max: 24.4, standard: 38, wide: 39 },
    { max: 25.0, standard: 39, wide: 40 },
    { max: 25.7, standard: 40, wide: 41 },
    { max: 26.3, standard: 41, wide: 42 },
    { max: 27.0, standard: 42, wide: 43 },
    { max: 27.7, standard: 43, wide: 44 },
    { max: 28.4, standard: 44, wide: 45 },
    { max: 29.2, standard: 45, wide: 46 },
    { max: 30.5, standard: 46, wide: null }
  ];

  function customResult(message) {
    return { ok: false, custom: true, size: null, message: message };
  }

  function measure(input, width) {
    if (input === "" || input === null || typeof input === "undefined") {
      return { ok: false, custom: false, size: null, message: "Enter your foot length in centimeters." };
    }

    var value = Number(input);
    if (!Number.isFinite(value)) {
      return { ok: false, custom: false, size: null, message: "Use a number such as 26.4." };
    }

    value = Math.round(value * 10) / 10;

    if (value < 22.5) {
      return customResult("Below EU 36. Ask us for custom sizing on WhatsApp.");
    }
    if (value > 30.5) {
      return customResult("Above our standard range. Ask us for bespoke sizing on WhatsApp.");
    }

    var fit = width === "wide" ? "wide" : "standard";
    for (var index = 0; index < bands.length; index += 1) {
      if (value <= bands[index].max) {
        var size = bands[index][fit];
        if (size === null) {
          return customResult("Wide fit is not available at this length. Ask us for bespoke sizing on WhatsApp.");
        }
        return {
          ok: true,
          custom: false,
          size: size,
          value: value,
          width: fit,
          message: "Recommended fit: EU " + size + " in " + fit + " width."
        };
      }
    }

    return customResult("Ask us for bespoke sizing on WhatsApp.");
  }

  window.AceSizeFinder = {
    measure: measure,
    bands: bands
  };
})();
