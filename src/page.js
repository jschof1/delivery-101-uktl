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

  // Live count from the public Service Leads Radar status. The built figure stays if this fails.
  var live = document.querySelector("[data-live='radar']");
  if (live && window.fetch) {
    fetch("https://radar.uktradeleads.com/api/v1/health").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var n = j && j.data && j.data.status === "ok" && j.data.leads_active;
      if (typeof n === "number" && n > 0) live.textContent = n.toLocaleString("en-GB");
    }).catch(function () {});
  }
})();
