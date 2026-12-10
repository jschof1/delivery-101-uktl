(function () {
  document.documentElement.classList.add("js");

  if ("IntersectionObserver" in window) {
    // Mark the section in view on the jump links.
    var links = document.querySelectorAll(".jump a");
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        var a = byId[e.target.id];
        if (!a) return;
        a.setAttribute("aria-current", "true");
        var row = a.parentNode;
        row.scrollLeft = a.offsetLeft - row.offsetLeft - (row.clientWidth - a.offsetWidth) / 2;
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });

    // Phone action bar: it stays away while the hero, the price buttons or the closing buttons are on screen.
    var bar = document.querySelector(".bar");
    var seen = {};
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.className] = e.isIntersecting; });
      var any = Object.keys(seen).some(function (k) { return seen[k]; });
      if (bar) bar.classList.toggle("is-on", !any);
    });
    document.querySelectorAll(".hero, .price__cta, .close__cta").forEach(function (el) { watch.observe(el); });

    // Keep the page's bottom space equal to the bar's real height, so it never covers the focused item
    // when text is enlarged.
    if (bar && "ResizeObserver" in window) {
      new ResizeObserver(function () {
        var h = bar.offsetHeight;
        document.documentElement.style.setProperty("--bar-h", (h || 0) + "px");
      }).observe(bar);
    }
  } else {
    var b = document.querySelector(".bar");
    if (b) b.classList.add("is-on");
  }

  // Tabbing with a keyboard hides the phone action bar (it would cover the item in focus). Touch brings it back.
  document.addEventListener("keydown", function (e) { if (e.key === "Tab") document.documentElement.classList.add("kbd"); });
  document.addEventListener("pointerdown", function () { document.documentElement.classList.remove("kbd"); });

  // One moving line of client logos. Without this script, or when the visitor asks for less motion,
  // it stays a still row that scrolls sideways.
  var strip = document.querySelector("[data-logos]");
  if (strip && "IntersectionObserver" in window && window.matchMedia) {
    var win = strip.querySelector(".logos__win");
    var set = strip.querySelector(".logos__set");
    var stop = strip.querySelector(".logos__pause");
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    var ready = false;
    var asked = false;
    var near = false;
    var sync = function () {
      var move = ready && !calm.matches;
      if (move && !strip.querySelector(".logos__copy")) {
        // The loop needs a second copy of the row. It is for looks only, so screen readers skip it.
        var copy = set.cloneNode(true);
        copy.classList.add("logos__copy");
        copy.setAttribute("aria-hidden", "true");
        set.parentNode.appendChild(copy);
      }
      if (move) { win.scrollLeft = 0; win.removeAttribute("tabindex"); } else win.setAttribute("tabindex", "0");
      strip.classList.toggle("is-moving", move);
      strip.classList.toggle("is-idle", !near || document.hidden);
      stop.hidden = !move;
    };
    var load = function () {
      if (asked) return;
      asked = true;
      var imgs = [].slice.call(strip.querySelectorAll("img"));
      var left = imgs.length;
      var done = function () { left -= 1; if (left <= 0) { ready = true; sync(); } };
      imgs.forEach(function (im) {
        im.loading = "eager";
        if (im.decode) im.decode().then(done, done);
        else if (im.complete) done();
        else { im.addEventListener("load", done); im.addEventListener("error", done); }
      });
    };
    stop.addEventListener("click", function () {
      stop.setAttribute("aria-pressed", String(strip.classList.toggle("is-paused")));
    });
    if (calm.addEventListener) calm.addEventListener("change", sync); else if (calm.addListener) calm.addListener(sync);
    document.addEventListener("visibilitychange", sync);
    new IntersectionObserver(function (entries) {
      near = entries[0].isIntersecting;
      if (near) load();
      sync();
    }, { rootMargin: "200px 0px" }).observe(strip);
  }

  // The quotes scroll sideways on small screens. Let a keyboard reach that row only while it scrolls.
  var quotes = document.querySelector(".quotes");
  if (quotes && "ResizeObserver" in window) {
    new ResizeObserver(function () {
      if (quotes.scrollWidth > quotes.clientWidth + 1) quotes.setAttribute("tabindex", "0"); else quotes.removeAttribute("tabindex");
    }).observe(quotes);
  }

  // Live count from the public Service Leads Radar status. The built figure stays if this fails.
  var live = document.querySelector("[data-live='radar']");
  if (live && window.fetch) {
    fetch("https://radar.uktradeleads.com/api/v1/health").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var n = j && j.data && j.data.status === "ok" && j.data.leads_active;
      if (typeof n === "number" && n > 0) live.textContent = n.toLocaleString("en-GB");
    }).catch(function () {});
  }
})();
