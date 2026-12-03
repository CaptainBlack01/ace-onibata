(function () {
  "use strict";

  var AceUI = window.AceUI = window.AceUI || {};
  var dom = AceUI.dom;

  function setAttributes(node, attributes) {
    Object.keys(attributes).forEach(function (name) {
      node.setAttribute(name, attributes[name]);
    });
    return node;
  }

  function image(source, alt, eager, extraClass) {
    var small = source.replace(".webp", "-sm.webp");
    return setAttributes(dom.create("img", "card-image" + (extraClass ? " " + extraClass : "")), {
      src: source,
      srcset: small + " 288w, " + source + " 576w",
      sizes: "(max-width: 420px) 44vw, (max-width: 760px) 44vw, 280px",
      alt: alt,
      width: "576",
      height: "720",
      loading: eager ? "eager" : "lazy",
      decoding: "async"
    });
  }

  function galleryDots(media, count) {
    var wrap = dom.create("div", "card-dots");
    var dots = [];

    function select(index) {
      media.classList.toggle("show-alt", index === 1);
      dots.forEach(function (dot, dotIndex) {
        var active = dotIndex === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    }

    for (var index = 0; index < count; index += 1) {
      var dot = dom.create("button", "card-dot" + (index === 0 ? " is-active" : ""));
      dot.type = "button";
      dot.setAttribute("aria-label", "Show photo " + (index + 1));
      dot.setAttribute("aria-pressed", String(index === 0));
      dot.addEventListener("click", (function (dotIndex) {
        return function () {
          select(dotIndex);
        };
      })(index));
      dots.push(dot);
      wrap.appendChild(dot);
    }

    var touchStartX = null;
    media.addEventListener("touchstart", function (event) {
      if (event.changedTouches && event.changedTouches.length) {
        touchStartX = event.changedTouches[0].clientX;
      }
    }, { passive: true });
    media.addEventListener("touchend", function (event) {
      if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) {
        return;
      }
      var delta = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 32 && count > 1) {
        select(delta < 0 ? 1 : 0);
      }
    }, { passive: true });

    return wrap;
  }

  function hasAvailableSize(product) {
    if (product.isCoupleBundle) {
      return product.hisSizes.some(function (s) { return s.available; }) &&
        product.hersSizes.some(function (s) { return s.available; });
    }
    return product.sizes.some(function (s) { return s.available; });
  }

  function productCard(product, onSelect) {
    var article = dom.create("article", "product-card");
    article.setAttribute("data-id", product.id);

    var media = dom.create("div", "card-media");
    media.appendChild(image(product.images.main, product.altText, false, "card-image-main"));
    media.appendChild(image(product.images.alt, product.altText + ", alternate angle", false, "card-image-alt"));

    var open = dom.create("button", "card-view");
    open.type = "button";
    open.setAttribute("data-select", product.id);
    open.setAttribute("aria-label", "View " + product.name);
    open.addEventListener("click", function () {
      onSelect(product.id);
    });
    media.appendChild(open);
    if (window.ACE_CATALOG.config.showPreviewTags) {
      media.appendChild(dom.create("span", "card-preview", "Preview crop"));
    }
    media.appendChild(galleryDots(media, product.images.gallery.length));

    var body = dom.create("div", "card-body");
    var metaRow = dom.create("div", "card-meta-row");
    metaRow.appendChild(dom.create("span", "status " + dom.statusClass(product.status), product.status));
    if (product.toeProfile) {
      metaRow.appendChild(dom.create("span", "toe-badge", product.toeProfile));
    }
    body.appendChild(metaRow);
    body.appendChild(dom.create("h3", "", product.name));
    body.appendChild(dom.create("p", "card-colorway", product.colorway.upper + " / " + product.colorway.footbed));

    var foot = dom.create("div", "card-foot");
    var price = dom.create("span", "price", dom.naira(product.price));
    if (!product.priceVerified) {
      price.setAttribute("title", "Preview price awaiting owner confirmation");
    }
    var available = hasAvailableSize(product);
    var select = dom.create("button", "button button-small", available ? "Select Size" : "View Details");
    select.type = "button";
    select.setAttribute("data-select", product.id);
    select.addEventListener("click", function () {
      onSelect(product.id);
    });
    foot.appendChild(price);
    foot.appendChild(select);
    body.appendChild(foot);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function renderFilters(container, onFilter) {
    if (!container) {
      return;
    }
    dom.clear(container);
    var state = AceUI.state;
    window.ACE_CATALOG.categories.forEach(function (category) {
      var button = dom.create("button", "chip" + (category === state.filter ? " is-active" : ""), category);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === state.filter));
      button.addEventListener("click", function () {
        state.filter = category;
        state.activeSection = "collection";
        onFilter();
        if (AceUI.Router && typeof AceUI.Router.syncMeta === "function") {
          AceUI.Router.syncMeta();
        }
      });
      container.appendChild(button);
    });
  }

  function renderProducts(elements, onSelect) {
    if (!elements.grid) {
      return;
    }
    dom.clear(elements.grid);
    var state = AceUI.state;
    var visible = window.ACE_CATALOG.products.filter(function (product) {
      return state.filter === "All" || product.category === state.filter;
    });
    visible.forEach(function (product) {
      elements.grid.appendChild(productCard(product, onSelect));
    });
    if (elements.resultCount) {
      elements.resultCount.textContent = visible.length + (visible.length === 1 ? " style" : " styles");
    }
    if (elements.filterStatus) {
      var isFiltered = state.filter !== "All";
      elements.filterStatus.hidden = !isFiltered;
      if (isFiltered && elements.filterStatusText) {
        elements.filterStatusText.textContent = "Showing " + visible.length + " in " + state.filter;
      }
    }
    if (elements.collectionEmpty) {
      elements.collectionEmpty.hidden = visible.length > 0;
    }
  }

  function coupleTile(product, onSelect) {
    var tile = dom.create("div", "couple-tile");
    var img = setAttributes(dom.create("img"), {
      src: product.images.main,
      alt: product.altText,
      width: "576",
      height: "720",
      loading: "lazy",
      decoding: "async"
    });
    var button = dom.create("button", "couple-tile-button");
    button.type = "button";
    button.setAttribute("data-couple-product", product.id);
    button.setAttribute("aria-label", "View " + product.name);
    button.addEventListener("click", function () {
      onSelect(product.id);
    });
    var label = dom.create("span", "couple-tile-label", product.name + " · " + dom.naira(product.price));
    tile.appendChild(img);
    tile.appendChild(button);
    tile.appendChild(label);
    return tile;
  }

  function renderCouple(container, onSelect) {
    if (!container) {
      return;
    }
    dom.clear(container);
    window.ACE_CATALOG.products.filter(function (product) {
      return product.isCoupleBundle;
    }).forEach(function (product) {
      container.appendChild(coupleTile(product, onSelect));
    });
  }

  AceUI.CatalogView = {
    renderFilters: renderFilters,
    renderProducts: renderProducts,
    renderCouple: renderCouple
  };
})();
