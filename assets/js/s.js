/* Visit statistics for miraymen.github.io pages. Sends page view, time on page, scroll depth, sections seen, clicks,
   copies and video watch time to the collector. Stores nothing in the browser except an opt-out flag (?notrack=1). */
(function () {
  "use strict";
  try {
    var E = "https://pulse.aymenmir13.workers.dev/e";
    var d = document, w = window, n = navigator, ls = null;
    try { ls = w.localStorage; } catch (e) {}
    var q = location.search;
    try {
      if (/[?&]notrack=1\b/.test(q)) ls && ls.setItem("_nt", "1");
      if (/[?&]notrack=0\b/.test(q)) ls && ls.removeItem("_nt");
      if (ls && ls.getItem("_nt") === "1") return;
    } catch (e) {}

    var now = function () { return Date.now(); };
    var vid = (w.crypto && crypto.randomUUID) ? crypto.randomUUID() : (now().toString(36) + Math.random().toString(36).slice(2, 14));
    var t0 = now(), visMs = 0, visStart = d.visibilityState === "visible" ? t0 : 0, active = 0, lastAct = 0, maxScroll = 0;
    var buf = [], ended = false, lastSend = 0;
    var vis = function () { return visMs + (visStart ? now() - visStart : 0); };

    function send(final) {
      if (ended) return;
      if (final) ended = true;
      var body = JSON.stringify({ v: vid, m: buf.splice(0, 200), s: { total: now() - t0, vis: vis(), act: active, sc: maxScroll } });
      lastSend = now();
      var ok = false;
      try { ok = n.sendBeacon && n.sendBeacon(E, new Blob([body], { type: "text/plain" })); } catch (e) {}
      if (!ok) { try { fetch(E, { method: "POST", body: body, keepalive: true, mode: "cors", credentials: "omit", headers: { "Content-Type": "text/plain" } }); } catch (e) {} }
    }
    function ev(type, data) { if (buf.length < 400) buf.push({ t: type, ts: now(), d: data }); }

    // the page view, with what the browser knows about itself
    var c = {};
    try {
      var s = w.screen || {}, cn = n.connection || {}, mm = function (x) { try { return w.matchMedia(x).matches ? 1 : 0; } catch (e) { return null; } };
      c = { sw: s.width, sh: s.height, vw: w.innerWidth, vh: w.innerHeight, dpr: w.devicePixelRatio,
        tz: (Intl.DateTimeFormat().resolvedOptions() || {}).timeZone, tzo: new Date().getTimezoneOffset(),
        lang: n.language, langs: (n.languages || []).slice(0, 6).join(","), pf: n.platform, wd: n.webdriver ? 1 : 0,
        mtp: n.maxTouchPoints, mem: n.deviceMemory, cpu: n.hardwareConcurrency, con: cn.effectiveType, dl: cn.downlink,
        dark: mm("(prefers-color-scheme: dark)"), rm: mm("(prefers-reduced-motion: reduce)"), pl: n.plugins ? n.plugins.length : null,
        ck: n.cookieEnabled ? 1 : 0 };
      if (n.userAgentData) c.uad = { b: (n.userAgentData.brands || []).map(function (x) { return x.brand + " " + x.version; }).join("; "), m: n.userAgentData.mobile ? 1 : 0, p: n.userAgentData.platform };
    } catch (e) {}
    buf.push({ t: "view", ts: t0, d: { u: (location.pathname + location.search).slice(0, 400), r: d.referrer || "", ti: (d.title || "").slice(0, 200), c: c } });
    send(false);

    // round trip to the collector, measured by the browser (works over HTTP/2 and HTTP/3): the second request reuses
    // the connection, so its time is close to the network delay
    try {
      var R = E.replace(/\/e$/, "/r"), ping = function () { var a = performance.now(); return fetch(R, { mode: "cors", credentials: "omit", cache: "no-store" }).then(function () { return performance.now() - a; }); };
      setTimeout(function () { ping().then(ping).then(function (ms) { buf.push({ t: "net", ts: now(), d: { rtt: Math.round(ms) } }); }).catch(function () {}); }, 1200);
    } catch (e) {}

    // page load timing, once known
    w.addEventListener("load", function () {
      setTimeout(function () {
        try {
          var nv = performance.getEntriesByType("navigation")[0];
          if (nv) ev("load", { ms: Math.round(nv.loadEventEnd || nv.domComplete), type: nv.type, kb: Math.round((nv.transferSize || 0) / 1024) });
        } catch (e) {}
      }, 0);
    });

    // active time: input in the last 5 s counts as active
    ["mousemove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(function (x) {
      w.addEventListener(x, function () { var t = now(); active += lastAct && t - lastAct < 5000 ? t - lastAct : 1000; lastAct = t; }, { passive: true, capture: true });
    });

    // scroll depth, with milestones
    var marks = [25, 50, 75, 90, 100], next = 0, scT = 0;
    function onScroll() {
      var h = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0) - w.innerHeight;
      var p = h > 0 ? Math.min(100, Math.round(100 * (w.scrollY || w.pageYOffset) / h)) : 100;
      if (p > maxScroll) maxScroll = p;
      while (next < marks.length && maxScroll >= marks[next]) { ev("scroll", marks[next]); next++; }
    }
    w.addEventListener("scroll", function () { if (!scT) scT = setTimeout(function () { scT = 0; onScroll(); }, 250); }, { passive: true });
    setTimeout(onScroll, 1500);

    // sections seen (half on screen for a moment)
    try {
      var seenSec = {};
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target, key = el.id || (el.querySelector && (el.querySelector("h1,h2") || {}).textContent) || el.tagName;
          key = String(key).trim().slice(0, 60);
          if (!seenSec[key]) { seenSec[key] = 1; ev("section", key); }
        });
      }, { threshold: 0.35 });
      var secs = d.querySelectorAll("header, section, .band, [id].section");
      for (var i = 0; i < secs.length && i < 80; i++) io.observe(secs[i]);
    } catch (e) {}

    // clicks on links, buttons, videos
    d.addEventListener("click", function (e) {
      try {
        var el = e.target && e.target.closest && e.target.closest("a, button, [role=button], summary, video, input[type=range]");
        if (!el) return;
        ev("click", { el: el.tagName.toLowerCase(), href: el.getAttribute("href") || "", tx: (el.innerText || el.getAttribute("aria-label") || el.title || "").trim().slice(0, 80), id: el.id || "" });
      } catch (x) {}
    }, true);

    // text copied
    d.addEventListener("copy", function () {
      try { var t = String(w.getSelection ? w.getSelection() : ""); ev("copy", { n: t.length, tx: t.slice(0, 160) }); } catch (x) {}
    }, true);

    // video watch time: seconds each video was playing while on screen and the tab visible
    var vsec = {}, vOn = [];
    try {
      var vio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.target.__on = e.isIntersecting; });
      }, { threshold: 0.5 });
      var watchV = function () { var vs = d.getElementsByTagName("video"); for (var i = 0; i < vs.length; i++) if (!vs[i].__w) { vs[i].__w = 1; vio.observe(vs[i]); } };
      watchV(); setInterval(watchV, 5000);
      setInterval(function () {
        if (d.visibilityState !== "visible") return;
        var vs = d.getElementsByTagName("video");
        for (var i = 0; i < vs.length; i++) {
          var v = vs[i];
          if (v.__on && !v.paused && !v.ended && v.readyState > 2) {
            var src = (v.currentSrc || v.src || "").replace(/^https?:\/\/[^/]+/, "").slice(0, 160);
            if (src) vsec[src] = (vsec[src] || 0) + 1;
          }
        }
      }, 1000);
    } catch (e) {}
    function flushVideo() { var k = Object.keys(vsec); if (k.length) { ev("video", vsec); vsec = {}; } }

    // heartbeat while the tab is visible (stops after 30 min without input)
    setInterval(function () {
      if (d.visibilityState !== "visible" || ended) return;
      if (lastAct && now() - lastAct > 1800e3) return;
      flushVideo();
      send(false);
    }, 15000);

    d.addEventListener("visibilitychange", function () {
      if (d.visibilityState === "hidden") { if (visStart) { visMs += now() - visStart; visStart = 0; } flushVideo(); send(false); }
      else { visStart = now(); }
    });
    w.addEventListener("pagehide", function () { if (visStart) { visMs += now() - visStart; visStart = 0; } flushVideo(); send(true); });
  } catch (e) {}
})();
