(function () {
  document.documentElement.classList.add("js");

  // Trade filter for the website gallery. Without JS every site shows.
  var chips = document.querySelectorAll(".chip[data-filter]");
  var sites = document.querySelectorAll(".site-li");
  var list = document.getElementById("sites-list");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      sites.forEach(function (li) { li.hidden = f !== "all" && li.getAttribute("data-group") !== f; });
      if (list) list.scrollLeft = 0;
    });
  });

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

    // Phone action bar: show it once the hero buttons are off screen, hide it again beside the closing buttons.
    var bar = document.querySelector(".bar");
    var seen = {};
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.className] = e.isIntersecting; });
      var any = Object.keys(seen).some(function (k) { return seen[k]; });
      if (bar) bar.classList.toggle("is-on", !any);
    });
    document.querySelectorAll(".hero__cta, .close__cta").forEach(function (el) { watch.observe(el); });
  } else {
    var b = document.querySelector(".bar");
    if (b) b.classList.add("is-on");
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
