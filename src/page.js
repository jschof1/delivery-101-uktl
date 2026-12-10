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
  // it stays a still row that scrolls sideways. The pause button turns it back into that row, where it stopped.
  var strip = document.querySelector("[data-logos]");
  if (strip && "IntersectionObserver" in window && window.matchMedia) {
    var win = strip.querySelector(".logos__win");
    var track = strip.querySelector(".logos__track");
    var set = strip.querySelector(".logos__set");
    var stop = strip.querySelector(".logos__pause");
    var winLabel = win.getAttribute("aria-label");
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    var ready = false;
    var asked = false;
    var near = false;
    var held = false;
    // How far the row has travelled, read from its transform.
    var travelled = function () {
      var m = getComputedStyle(track).transform.match(/matrix(3d)?\(([^)]+)\)/);
      if (!m) return 0;
      var n = m[2].split(",");
      return Math.abs(parseFloat(n[m[1] ? 12 : 4]) || 0);
    };
    var sync = function () {
      var can = ready && !calm.matches;
      var move = can && !held;
      if (can && !strip.querySelector(".logos__copy")) {
        // The loop needs a second copy of the row. It is for looks only, so screen readers skip it.
        var copy = set.cloneNode(true);
        copy.classList.add("logos__copy");
        copy.setAttribute("aria-hidden", "true");
        copy.removeAttribute("role");
        track.appendChild(copy);
      }
      if (move) {
        // Nothing to scroll while it moves, so it is not a keyboard stop and makes no promise of scrolling.
        win.removeAttribute("tabindex");
        win.removeAttribute("role");
        win.removeAttribute("aria-label");
      } else {
        win.setAttribute("tabindex", "0");
        win.setAttribute("role", "group");
        win.setAttribute("aria-label", winLabel);
      }
      strip.classList.toggle("is-moving", can);
      strip.classList.toggle("is-paused", can && held);
      strip.classList.toggle("is-idle", !near || document.hidden);
      stop.hidden = !can;
    };
    var load = function () {
      if (asked) return;
      asked = true;
      var imgs = [].slice.call(strip.querySelectorAll("img"));
      var left = imgs.length;
      var done = function () {
        left -= 1;
        if (left > 0) return;
        // If a logo failed to load, stay still so its name can be read in its place.
        ready = imgs.every(function (im) { return im.naturalWidth > 0; });
        sync();
      };
      imgs.forEach(function (im) {
        im.loading = "eager";
        if (im.decode) im.decode().then(done, done);
        else if (im.complete) done();
        else { im.addEventListener("load", done); im.addEventListener("error", done); }
      });
    };
    stop.addEventListener("click", function () {
      var width = set.getBoundingClientRect().width || 1;
      if (!held) {
        var at = travelled();
        held = true;
        sync();
        win.scrollLeft = at;
      } else {
        // Carry on from wherever the row was scrolled to.
        var from = win.scrollLeft % width;
        var time = parseFloat(getComputedStyle(track).getPropertyValue("--logos-time")) || 72;
        track.style.animationDelay = (-(from / width) * time) + "s";
        held = false;
        win.scrollLeft = 0;
        sync();
      }
      stop.setAttribute("aria-pressed", String(held));
    });
    if (calm.addEventListener) calm.addEventListener("change", sync); else if (calm.addListener) calm.addListener(sync);
    document.addEventListener("visibilitychange", sync);
    new IntersectionObserver(function (entries) {
      near = entries[0].isIntersecting;
      if (near) load();
      sync();
    }, { rootMargin: "200px 0px" }).observe(strip);
  }

  // The quote rows scroll sideways on small screens, so each is a keyboard stop. Drop the stop when it all fits.
  if ("ResizeObserver" in window) {
    [].forEach.call(document.querySelectorAll(".quotes"), function (row) {
      new ResizeObserver(function () {
        if (row.scrollWidth > row.clientWidth + 1) row.setAttribute("tabindex", "0"); else row.removeAttribute("tabindex");
      }).observe(row);
    });
  }

  // Jack's video plays in place when tapped. Without this script the link opens the player in a new tab.
  var vsl = document.querySelector("[data-vsl]");
  if (vsl) {
    var hint = vsl.querySelector(".vh");
    if (hint) hint.parentNode.removeChild(hint);
    vsl.removeAttribute("target");
    vsl.setAttribute("role", "button");
    var playVideo = function (e) {
      e.preventDefault();
      var frame = document.createElement("iframe");
      frame.className = "vsl";
      frame.src = "https://fast.wistia.net/embed/iframe/" + vsl.getAttribute("data-vsl") + "?autoPlay=true";
      frame.title = vsl.getAttribute("data-title");
      frame.allow = "autoplay; fullscreen";
      frame.setAttribute("allowfullscreen", "");
      vsl.parentNode.replaceChild(frame, vsl);
      frame.focus();
    };
    vsl.addEventListener("click", playVideo);
    vsl.addEventListener("keydown", function (e) { if (e.key === " ") playVideo(e); });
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
