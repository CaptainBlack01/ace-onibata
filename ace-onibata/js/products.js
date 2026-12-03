(function () {
  "use strict";

  function stockSizes(available) {
    const set = new Set(available);
    return Array.from({ length: 11 }, function (_, index) {
      const size = 36 + index;
      return { size: size, available: set.has(size) };
    });
  }

  var config = {
    brandName: "ACE ÓNIBÁTÀ",
    tagline: "Step in STYLE",
    baseCity: "Dispatch city to confirm",
    whatsappNumber: "2347031451186",
    whatsappDisplay: "+2347031451186",
    currencySymbol: "₦",
    vatRegistered: false,
    showPreviewBanner: true,
    showPreviewTags: true,
    deliveryBands: {
      local: "Local / Lagos: ₦3,500–₦5,000 in 24–48 hrs",
      interstate: "Interstate: ₦6,000–₦9,000 in 2–4 business days",
      diaspora: "Diaspora: calculated via DHL"
    },
    paymentNote: "Bank transfer details are shared on WhatsApp after stock and size confirmation. Made-to-Order pairs require a deposit.",
    tiktokUrl: "https://www.tiktok.com/@ace.onibata",
    instagramUrl: "https://instagram.com/aceonibata",
    twitterUrl: "https://x.com/ace_onibata"
  };

  var categories = ["All", "His & Hers Sets", "H-Cut Slides", "Buckle & Hardware", "Criss-Cross Palms", "Classic & T-Strap"];

  var products = [
    {
      id: "ace-001",
      name: "Ivory Crown His & Hers Set",
      category: "His & Hers Sets",
      price: 45999,
      priceVerified: false,
      status: "Made to Order — 4 Days",
      isCoupleBundle: true,
      toeProfile: "His Rounded / Hers Square",
      colorway: { upper: "Off-White H-Strap", footbed: "Cream Footbed", detail: "Dark Notch Trim on His" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      hisSizes: stockSizes([40, 41, 42, 43, 44, 45, 46]),
      hersSizes: stockSizes([36, 37, 38, 39, 40, 41, 42]),
      images: {
        main: "assets/products/source-01.webp",
        alt: "assets/products/source-02.webp",
        gallery: ["assets/products/source-01.webp", "assets/products/source-02.webp"]
      },
      fitNote: "His pair uses a rounded toe; hers uses a square toe.",
      altText: "Ivory Crown His and Hers slide set"
    },
    {
      id: "ace-002",
      name: "Pebbled Olive His & Hers Set",
      category: "His & Hers Sets",
      price: 48999,
      priceVerified: false,
      status: "Made to Order — 4 Days",
      isCoupleBundle: true,
      toeProfile: "His Rounded / Hers Square",
      colorway: { upper: "Grained Olive H-Strap", footbed: "Olive Footbed", detail: "Metallic Trim on His" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      hisSizes: stockSizes([40, 41, 42, 43, 44, 45, 46]),
      hersSizes: stockSizes([36, 37, 38, 39, 40, 41, 42]),
      images: {
        main: "assets/products/source-03.webp",
        alt: "assets/products/source-04.webp",
        gallery: ["assets/products/source-03.webp", "assets/products/source-04.webp"]
      },
      fitNote: "His pair uses a rounded toe; hers uses a square toe.",
      altText: "Pebbled Olive His and Hers slide set"
    },
    {
      id: "ace-003",
      name: "Noir & Crimson H-Slide",
      category: "H-Cut Slides",
      price: 32999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Matte Black H-Strap", footbed: "Crimson-Red Footbed", detail: "" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
      images: {
        main: "assets/products/source-05.webp",
        alt: "assets/products/source-06.webp",
        gallery: ["assets/products/source-05.webp", "assets/products/source-06.webp"]
      },
      fitNote: "Unisex EU 36–46 subject to live stock.",
      altText: "Noir and Crimson H-cut slide"
    },
    {
      id: "ace-004",
      name: "Midnight & Oxblood H-Slide",
      category: "H-Cut Slides",
      price: 32999,
      priceVerified: false,
      status: "Limited Drop",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Deep Navy H-Strap", footbed: "Burgundy Oxblood Footbed", detail: "" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44]),
      images: {
        main: "assets/products/source-07.webp",
        alt: "assets/products/source-08.webp",
        gallery: ["assets/products/source-07.webp", "assets/products/source-08.webp"]
      },
      fitNote: "Unisex EU 36–46 subject to live stock.",
      altText: "Midnight and Oxblood H-cut slide"
    },
    {
      id: "ace-005",
      name: "Stitch-Trim Olive H-Slide",
      category: "H-Cut Slides",
      price: 31999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Square",
      colorway: { upper: "Smooth Olive H-Strap", footbed: "Olive Footbed", detail: "Contrast White Stitch" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
      images: {
        main: "assets/products/source-09.webp",
        alt: "assets/products/source-10.webp",
        gallery: ["assets/products/source-09.webp", "assets/products/source-10.webp"]
      },
      fitNote: "Square toe; consider half a size up for wide feet.",
      altText: "Stitch-trim Olive H-cut slide"
    },
    {
      id: "ace-006",
      name: "Triple-Buckle Noir Slide",
      category: "Buckle & Hardware",
      price: 36999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Square",
      colorway: { upper: "Matte Black Triple-Strap", footbed: "Black Footbed", detail: "Silver Buckles, Gold ACE Stamp" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([37, 38, 39, 40, 41, 42, 43, 44, 45, 46]),
      images: {
        main: "assets/products/source-11.webp",
        alt: "assets/products/source-12.webp",
        gallery: ["assets/products/source-11.webp", "assets/products/source-12.webp"]
      },
      fitNote: "Square toe with three adjustable straps.",
      altText: "Triple-buckle Noir slide"
    },
    {
      id: "ace-007",
      name: "Cutout Side-Buckle Noir",
      category: "Buckle & Hardware",
      price: 34999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Matte Black Diagonal Cutout", footbed: "Black Footbed", detail: "Single Silver Buckle" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
      images: {
        main: "assets/products/source-13.webp",
        alt: "assets/products/source-14.webp",
        gallery: ["assets/products/source-13.webp", "assets/products/source-14.webp"]
      },
      fitNote: "Rounded toe; single side buckle.",
      altText: "Cutout side-buckle Noir slide"
    },
    {
      id: "ace-008",
      name: "Chevron Stud Noir & Sky",
      category: "Buckle & Hardware",
      price: 38999,
      priceVerified: false,
      status: "Made to Order — 5 Days",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Matte Black Wide Strap", footbed: "Sky-Blue Footbed", detail: "Gold Chevron Studs" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44]),
      images: {
        main: "assets/products/source-15.webp",
        alt: "assets/products/source-16.webp",
        gallery: ["assets/products/source-15.webp", "assets/products/source-16.webp"]
      },
      fitNote: "Rounded toe with wide strap.",
      altText: "Chevron stud Noir and Sky slide"
    },
    {
      id: "ace-009",
      name: "Midnight Navy Crossover",
      category: "Criss-Cross Palms",
      price: 35999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Deep Navy Crossover", footbed: "Navy Footbed", detail: "Gold Side Pin" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
      images: {
        main: "assets/products/source-17.webp",
        alt: "assets/products/source-18.webp",
        gallery: ["assets/products/source-17.webp", "assets/products/source-18.webp"]
      },
      fitNote: "Rounded toe; crossover straps.",
      altText: "Midnight Navy crossover slide"
    },
    {
      id: "ace-010",
      name: "Cognac Tan Crossover",
      category: "Criss-Cross Palms",
      price: 35999,
      priceVerified: false,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Warm Cognac Tan Crossover", footbed: "Tan Footbed", detail: "Gold Emblem" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45]),
      images: {
        main: "assets/products/source-19.webp",
        alt: "assets/products/source-20.webp",
        gallery: ["assets/products/source-19.webp", "assets/products/source-20.webp"]
      },
      fitNote: "Rounded toe; crossover straps.",
      altText: "Cognac Tan crossover slide"
    },
    {
      id: "ace-011",
      name: "Two-Tone Noir & Cream T-Strap",
      category: "Classic & T-Strap",
      price: 29999,
      priceVerified: true,
      status: "In Stock",
      isCoupleBundle: false,
      toeProfile: "Rounded",
      colorway: { upper: "Matte Black T-Strap", footbed: "Cushioned Cream Footbed", detail: "" },
      materialSpec: "Confirmed on WhatsApp prior to dispatch",
      sizes: stockSizes([36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46]),
      images: {
        main: "assets/products/source-21.webp",
        alt: "assets/products/source-22.webp",
        gallery: ["assets/products/source-21.webp", "assets/products/source-22.webp"]
      },
      fitNote: "Verified price anchor: ₦29,999. Material spec still pending.",
      altText: "Two-Tone Noir and Cream T-strap slide"
    }
  ];

  window.ACE_CATALOG = {
    config: config,
    categories: categories,
    products: products
  };
})();
