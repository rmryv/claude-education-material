/*
 * Hostel Rasoi — page wiring for index.html and recipe.html.
 * Reads document.body.dataset.page ("home" | "recipe") to decide what to do.
 * Renders everything with textContent/createElement — never innerHTML with
 * recipe data, since data/recipes.json is treated as untrusted input.
 */
(function () {
  "use strict";

  var HostelRasoi = window.HostelRasoi;

  document.addEventListener("DOMContentLoaded", start);

  function start() {
    if (!HostelRasoi) {
      return;
    }
    var page = document.body && document.body.dataset ? document.body.dataset.page : null;
    if (page === "home") {
      initHomePage();
    } else if (page === "recipe") {
      initRecipePage();
    }
  }

  // ---------------------------------------------------------------------
  // Shared render helpers
  // ---------------------------------------------------------------------

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function renderSkeletonGrid(container) {
    clearNode(container);
    var srMessage = document.createElement("p");
    srMessage.className = "visually-hidden";
    srMessage.setAttribute("role", "status");
    srMessage.textContent = "Loading recipes…";
    container.appendChild(srMessage);

    var grid = document.createElement("div");
    grid.className = "skeleton-grid";
    grid.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 6; i++) {
      var card = document.createElement("div");
      card.className = "skeleton-card";
      grid.appendChild(card);
    }
    container.appendChild(grid);
  }

  function renderSkeletonDetail(container) {
    clearNode(container);
    var srMessage = document.createElement("p");
    srMessage.className = "visually-hidden";
    srMessage.setAttribute("role", "status");
    srMessage.textContent = "Loading recipe…";
    container.appendChild(srMessage);

    var block = document.createElement("div");
    block.className = "skeleton-card";
    block.style.height = "360px";
    block.setAttribute("aria-hidden", "true");
    container.appendChild(block);
  }

  function renderError(container, message, onRetry) {
    clearNode(container);
    var wrap = document.createElement("div");
    wrap.className = "state";
    wrap.setAttribute("role", "alert");

    var heading = document.createElement("h2");
    heading.textContent = "Something went wrong";
    wrap.appendChild(heading);

    var para = document.createElement("p");
    para.textContent = message;
    wrap.appendChild(para);

    if (window.location.protocol === "file:") {
      var hint = document.createElement("p");
      hint.textContent =
        "This page looks like it was opened directly from a file. Recipes load with fetch(), which most browsers block on file:// URLs — start a local static server (for example: python3 -m http.server 8080) and open the site from http://localhost instead.";
      wrap.appendChild(hint);
    }

    var retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "btn";
    retryButton.textContent = "Retry";
    retryButton.addEventListener("click", onRetry);
    wrap.appendChild(retryButton);

    container.appendChild(wrap);
  }

  function renderEmpty(container, onClear) {
    clearNode(container);
    var wrap = document.createElement("div");
    wrap.className = "state";

    var heading = document.createElement("h2");
    heading.textContent = "No recipes match yet";
    wrap.appendChild(heading);

    var para = document.createElement("p");
    para.textContent =
      "Try a shorter search term, or switch back to All equipment — one of the 14 recipes should fit what's in your room.";
    wrap.appendChild(para);

    var clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "btn";
    clearButton.textContent = "Clear filters";
    clearButton.addEventListener("click", onClear);
    wrap.appendChild(clearButton);

    container.appendChild(wrap);
  }

  function makeVegBadge(isVeg) {
    var span = document.createElement("span");
    span.className = "badge " + (isVeg ? "badge--veg" : "badge--nonveg");

    var dot = document.createElement("span");
    dot.className = isVeg ? "veg-dot" : "nonveg-dot";
    dot.setAttribute("aria-hidden", "true");
    span.appendChild(dot);

    var label = document.createElement("span");
    label.textContent = isVeg ? "Veg" : "Non-veg";
    span.appendChild(label);

    return span;
  }

  function makeDifficultyBadge(difficulty) {
    var span = document.createElement("span");
    span.className = "badge badge--difficulty";
    span.textContent = difficulty;
    return span;
  }

  function makeEquipmentBadge(equipmentValue) {
    var span = document.createElement("span");
    span.className = "badge badge--equipment";
    span.textContent = HostelRasoi.equipmentLabel(equipmentValue);
    return span;
  }

  // ---------------------------------------------------------------------
  // Home page
  // ---------------------------------------------------------------------

  function initHomePage() {
    var resultsContainer = document.getElementById("recipe-results");
    if (!resultsContainer) {
      return;
    }

    var searchInput = document.getElementById("search-input");
    var resultsMeta = document.getElementById("results-meta");
    var clearFiltersBtn = document.getElementById("clear-filters-btn");
    var chipsContainer = document.getElementById("equipment-chips");
    var chips = chipsContainer
      ? Array.prototype.slice.call(chipsContainer.querySelectorAll(".chip"))
      : [];

    var state = {
      allRecipes: [],
      loaded: false,
      query: "",
      equipment: "all",
    };
    var debounceTimer = null;

    function setEquipment(value) {
      state.equipment = value;
      chips.forEach(function (chip) {
        var isActive = chip.dataset.equipment === value;
        chip.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      renderResults();
    }

    function clearFilters() {
      state.query = "";
      state.equipment = "all";
      if (searchInput) {
        searchInput.value = "";
      }
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", chip.dataset.equipment === "all" ? "true" : "false");
      });
      renderResults();
    }

    function updateMeta(shownCount, totalCount) {
      if (resultsMeta) {
        resultsMeta.textContent = "Showing " + shownCount + " of " + totalCount + " recipes";
      }
    }

    function renderResults() {
      if (!state.loaded) {
        return;
      }
      var filtered = HostelRasoi.filterRecipes(state.allRecipes, {
        query: state.query,
        equipment: state.equipment,
      });
      updateMeta(filtered.length, state.allRecipes.length);
      if (filtered.length === 0) {
        renderEmpty(resultsContainer, clearFilters);
        return;
      }
      renderGrid(filtered);
    }

    function renderGrid(recipes) {
      clearNode(resultsContainer);
      var grid = document.createElement("div");
      grid.className = "recipe-grid";
      grid.setAttribute("role", "list");
      recipes.forEach(function (recipe) {
        grid.appendChild(renderCard(recipe));
      });
      resultsContainer.appendChild(grid);
    }

    function renderCard(recipe) {
      var card = document.createElement("article");
      card.className = "recipe-card";
      card.setAttribute("role", "listitem");

      var title = document.createElement("h3");
      title.className = "recipe-card__title";
      var link = document.createElement("a");
      link.href = "recipe.html?id=" + encodeURIComponent(recipe.id);
      link.textContent = recipe.title;
      title.appendChild(link);
      card.appendChild(title);

      var desc = document.createElement("p");
      desc.className = "recipe-card__desc";
      desc.textContent = recipe.description;
      card.appendChild(desc);

      var meta = document.createElement("div");
      meta.className = "recipe-card__meta";
      var time = document.createElement("span");
      time.textContent = HostelRasoi.formatTime(recipe.totalTimeMinutes) + " total";
      meta.appendChild(time);
      card.appendChild(meta);

      var badges = document.createElement("div");
      badges.className = "recipe-card__badges";
      badges.appendChild(makeVegBadge(recipe.veg));
      badges.appendChild(makeDifficultyBadge(recipe.difficulty));
      (recipe.equipment || []).forEach(function (eq) {
        badges.appendChild(makeEquipmentBadge(eq));
      });
      card.appendChild(badges);

      return card;
    }

    function fetchAndRender() {
      state.loaded = false;
      if (resultsMeta) {
        resultsMeta.textContent = "";
      }
      renderSkeletonGrid(resultsContainer);
      HostelRasoi.loadRecipes()
        .then(function (recipes) {
          state.allRecipes = recipes;
          state.loaded = true;
          renderResults();
        })
        .catch(function (err) {
          state.loaded = false;
          renderError(
            resultsContainer,
            err && err.message ? err.message : "Could not load recipes.",
            fetchAndRender
          );
        });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        var value = searchInput.value;
        if (debounceTimer) {
          clearTimeout(debounceTimer);
        }
        debounceTimer = setTimeout(function () {
          state.query = value;
          renderResults();
        }, 180);
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        setEquipment(chip.dataset.equipment);
      });
    });

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener("click", clearFilters);
    }

    fetchAndRender();
  }

  // ---------------------------------------------------------------------
  // Recipe detail page
  // ---------------------------------------------------------------------

  function initRecipePage() {
    var container = document.getElementById("recipe-detail");
    if (!container) {
      return;
    }

    function getIdFromUrl() {
      var params = new URLSearchParams(window.location.search);
      return params.get("id");
    }

    function metaItem(label, value) {
      var div = document.createElement("div");
      div.className = "detail__meta-item";
      var strong = document.createElement("strong");
      strong.textContent = value;
      var span = document.createElement("span");
      span.textContent = label;
      div.appendChild(strong);
      div.appendChild(span);
      return div;
    }

    function buildParagraphSection(title, paragraphs, options) {
      var section = document.createElement("section");
      section.className = "detail-section" + (options && options.callout ? " detail-section--callout" : "");
      var h2 = document.createElement("h2");
      h2.textContent = title;
      section.appendChild(h2);
      (paragraphs || []).forEach(function (text) {
        var p = document.createElement("p");
        p.textContent = text;
        section.appendChild(p);
      });
      return section;
    }

    function buildListSection(title, items) {
      var section = document.createElement("section");
      section.className = "detail-section";
      var h2 = document.createElement("h2");
      h2.textContent = title;
      section.appendChild(h2);
      var ul = document.createElement("ul");
      (items || []).forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
      section.appendChild(ul);
      return section;
    }

    function buildIngredientsSection(ingredients) {
      var section = document.createElement("section");
      section.className = "detail-section";
      var h2 = document.createElement("h2");
      h2.textContent = "Ingredients (for 2)";
      section.appendChild(h2);
      var ul = document.createElement("ul");
      ul.className = "ingredient-list";
      (ingredients || []).forEach(function (ing) {
        var li = document.createElement("li");
        var itemSpan = document.createElement("span");
        itemSpan.className = "item-name";
        itemSpan.textContent = (ing && ing.item) || "";
        var qtySpan = document.createElement("span");
        qtySpan.className = "qty";
        qtySpan.textContent = (ing && ing.quantity) || "";
        li.appendChild(itemSpan);
        li.appendChild(qtySpan);
        ul.appendChild(li);
      });
      section.appendChild(ul);
      return section;
    }

    function buildEquipmentSection(equipmentList) {
      var section = document.createElement("section");
      section.className = "detail-section";
      var h2 = document.createElement("h2");
      h2.textContent = "Equipment needed";
      section.appendChild(h2);
      var ul = document.createElement("ul");
      ul.className = "equipment-list";
      (equipmentList || []).forEach(function (eq) {
        var li = document.createElement("li");
        li.appendChild(makeEquipmentBadge(eq));
        ul.appendChild(li);
      });
      section.appendChild(ul);
      return section;
    }

    function buildMethodSection(steps) {
      var section = document.createElement("section");
      section.className = "detail-section";
      var h2 = document.createElement("h2");
      h2.textContent = "Method";
      section.appendChild(h2);
      var ol = document.createElement("ol");
      ol.className = "method-list";
      (steps || []).forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        ol.appendChild(li);
      });
      section.appendChild(ol);
      return section;
    }

    function renderRecipe(recipe) {
      clearNode(container);
      var frag = document.createDocumentFragment();

      var h1 = document.createElement("h1");
      h1.textContent = recipe.title;
      frag.appendChild(h1);

      var desc = document.createElement("p");
      desc.className = "detail__desc";
      desc.textContent = recipe.description;
      frag.appendChild(desc);

      var metaRow = document.createElement("div");
      metaRow.className = "detail__meta";
      metaRow.appendChild(metaItem("Servings", String(recipe.servings)));
      metaRow.appendChild(metaItem("Total time", HostelRasoi.formatTime(recipe.totalTimeMinutes)));
      metaRow.appendChild(metaItem("Prep", HostelRasoi.formatTime(recipe.prepTimeMinutes)));
      metaRow.appendChild(metaItem("Cook", HostelRasoi.formatTime(recipe.cookTimeMinutes)));
      metaRow.appendChild(metaItem("Difficulty", recipe.difficulty));
      metaRow.appendChild(metaItem("Type", recipe.veg ? "Veg" : "Non-veg"));
      frag.appendChild(metaRow);

      frag.appendChild(
        buildParagraphSection("Why this works in a hostel", [recipe.hostelWhy], { callout: true })
      );
      frag.appendChild(buildIngredientsSection(recipe.ingredients));
      frag.appendChild(buildEquipmentSection(recipe.equipment));
      frag.appendChild(buildMethodSection(recipe.steps));
      frag.appendChild(buildListSection("Healthy notes", recipe.healthyNotes));
      frag.appendChild(buildListSection("Hostel tips", recipe.hostelTips));

      if (Array.isArray(recipe.variations) && recipe.variations.length > 0) {
        frag.appendChild(buildListSection("Variations", recipe.variations));
      }

      container.appendChild(frag);
    }

    function renderNotFound() {
      clearNode(container);
      var wrap = document.createElement("div");
      wrap.className = "state";

      var h1 = document.createElement("h1");
      h1.textContent = "Recipe not found";
      wrap.appendChild(h1);

      var p = document.createElement("p");
      p.textContent =
        "We couldn't find a recipe at that link. It may have been renamed, or the link might be incomplete.";
      wrap.appendChild(p);

      var link = document.createElement("a");
      link.className = "btn";
      link.href = "index.html";
      link.textContent = "Back to all recipes";
      wrap.appendChild(link);

      container.appendChild(wrap);
    }

    function load() {
      renderSkeletonDetail(container);
      HostelRasoi.loadRecipes()
        .then(function (recipes) {
          var id = getIdFromUrl();
          var recipe = HostelRasoi.getRecipeById(recipes, id);
          if (!recipe) {
            document.title = "Recipe not found · Hostel Rasoi";
            renderNotFound();
            return;
          }
          document.title = recipe.title + " · Hostel Rasoi";
          renderRecipe(recipe);
        })
        .catch(function (err) {
          renderError(container, err && err.message ? err.message : "Could not load this recipe.", load);
        });
    }

    load();
  }
})();
