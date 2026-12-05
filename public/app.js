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

  /* video previews: first seconds of episode 1, muted, looped (desktop hover on cards; autoplay on series pages) */
  var LEN = 6, quiet = false;
  try { quiet = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData); } catch (e) {}
  function preview(box, url) {
    var v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.className = "pv";
    v.addEventListener("timeupdate", function () { if (v.currentTime >= LEN) v.currentTime = 0; });
    v.addEventListener("playing", function () { v.classList.add("on"); });
    v.addEventListener("error", function () { v.remove(); });
    v.src = url; box.appendChild(v);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    return v;
  }
  if (!quiet && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mouseover", function (e) {
      var c = e.target.closest && e.target.closest(".card[data-v]");
      if (!c || c._pv) return;
      c._pv = preview(c.querySelector(".poster"), c.getAttribute("data-v"));
    });
    document.addEventListener("mouseout", function (e) {
      var c = e.target.closest && e.target.closest(".card[data-v]");
      if (!c || !c._pv || c.contains(e.relatedTarget)) return;
      c._pv.pause(); c._pv.removeAttribute("src"); c._pv.load(); c._pv.remove(); c._pv = null;
    });
  }
  var sv = document.querySelector(".s-vid");
  if (sv && !quiet) {
    sv.addEventListener("timeupdate", function () { if (sv.currentTime >= LEN) sv.currentTime = 0; });
    sv.addEventListener("playing", function () { sv.classList.add("on"); });
    sv.addEventListener("error", function () { sv.remove(); });
    sv.preload = "auto"; sv.src = sv.getAttribute("data-src");
    var sp = sv.play(); if (sp && sp.catch) sp.catch(function () {});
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
