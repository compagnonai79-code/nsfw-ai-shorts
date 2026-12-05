(function () {
  /* age gate (answer kept in this browser only) */
  var gate = document.getElementById("agegate"), ok = false;
  try { ok = localStorage.getItem("age18") === "1"; } catch (e) {}
  if (gate && !ok) {
    gate.hidden = false;
    gate.querySelector("[data-age=yes]").addEventListener("click", function () {
      try { localStorage.setItem("age18", "1"); } catch (e) {}
      gate.hidden = true;
    });
  }

  /* catalogue filters: tab (cast type) × chip (theme) */
  var cat = document.getElementById("catalog");
  if (!cat) return;
  var cards = cat.querySelectorAll(".card"), countEl = cat.querySelector("[data-count]"), empty = cat.querySelector(".empty");
  var scope = "all", theme = "";
  function apply() {
    var n = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var okScope = scope === "all" || c.getAttribute("data-scope") === scope;
      var okTheme = !theme || (theme === "new" ? c.hasAttribute("data-new") : (" " + c.getAttribute("data-cats") + " ").indexOf(" " + theme + " ") > -1);
      c.hidden = !(okScope && okTheme);
      if (!c.hidden) n++;
    }
    countEl.textContent = n + " " + (n === 1 ? countEl.getAttribute("data-one") : countEl.getAttribute("data-many"));
    empty.hidden = n > 0;
  }
  cat.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      scope = b.getAttribute("data-scope");
      cat.querySelectorAll(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      apply();
    });
  });
  cat.querySelectorAll(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      theme = b.getAttribute("data-cat");
      cat.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      apply();
    });
  });
})();
