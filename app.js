(function () {
  "use strict";

  var body = document.body;
  var BASE = body.getAttribute("data-base") || "";        /* all pages live at the top level, so this is "" */
  var page = body.getAttribute("data-page");
  var SECTIONS = window.SECTIONS || {};
  var all = (window.POSTS || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });

  /* ---------- helpers ---------- */
  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(d) {
    var dt = new Date(d + "T12:00:00");
    return isNaN(dt) ? esc(d) : dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function src(p) { return /^(https?:)?\/\//.test(p) ? p : BASE + p; }
  function sec(p) { return SECTIONS[p.section] || { name: p.section || "", accent: "#c8ff2e", onAccent: "#0b0b0e" }; }
  function link(p) { return BASE + "post.html?p=" + encodeURIComponent(p.slug); }
  function secVars(s) { return "--c:" + (s.accent || "#c8ff2e") + ";--oc:" + (s.onAccent || "#0b0b0e"); }
  function setAccent(s) {
    if (s && s.accent) body.style.setProperty("--accent", s.accent);
    if (s && s.onAccent) body.style.setProperty("--on-accent", s.onAccent);
  }
  function teamColor(t) { return (window.TEAM_COLORS || {})[t] || "#8a8a93"; }
  function teamsOf(p) {
    var seen = {};
    /* p.teams lets articles without an upgrade table still show up under the team filter */
    return (p.teams || []).concat((p.upgrades || []).map(function (u) { return u.team; })).filter(function (t) {
      if (!t || seen[t]) return false; seen[t] = 1; return true;
    });
  }
  function reasonClass(r) {
    r = String(r || "").toLowerCase();
    if (r.indexOf("perf") > -1) return "performance";
    if (r.indexOf("circuit") > -1 || r.indexOf("track") > -1) return "circuit";
    if (r.indexOf("reliab") > -1) return "reliability";
    return "other";
  }
  function chip(t) { return '<span class="chip" style="--tc:' + teamColor(t) + '">' + esc(t) + "</span>"; }
  function meta(p) {
    var bits = [];
    if (p.badge) bits.push('<span class="round">' + esc(p.badge) + "</span>");
    else if (p.round != null && p.round !== "") bits.push('<span class="round">R' + esc(p.round) + "</span>");
    if (p.sport) bits.push("<span>" + esc(p.sport) + "</span>");
    else if (p.season) bits.push("<span>" + esc(p.season) + "</span>");
    if (p.circuit) bits.push("<span>" + esc(p.circuit) + "</span>");
    bits.push("<span>" + fmtDate(p.date) + "</span>");
    return '<div class="meta">' + bits.join("") + "</div>";
  }
  /* Series with text-heavy banners (coverFit: "contain") show the whole image on a matching background */
  function coverFitClass(s) { return s.coverFit === "contain" ? " is-contain" : ""; }

  /* Author box at the end of every article (details live in posts.js → window.AUTHOR) */
  var author = window.AUTHOR || null;
  function authorBox() {
    if (!author) return "";
    var links = (author.links || []).filter(function (l) { return l && l.url; }).map(function (l) {
      var ext = /^https?:/.test(l.url);
      return '<a href="' + esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label || l.url) + "</a>";
    });
    links.push('<a href="about.html">More about ' + esc(author.name.split(" ")[0]) + " &rarr;</a>");
    return '<aside class="author-box" aria-label="About the author">' +
      '<div class="author-mark" aria-hidden="true">' + esc(author.name.split(" ").map(function (w) { return w.charAt(0); }).join("")) + "</div>" +
      '<div><p class="author-label">Written &amp; built by</p><p class="author-name">' + esc(author.name) + "</p>" +
      '<p class="author-bio">' + esc(author.bio) + '</p><p class="author-links">' + links.join("") + "</p></div></aside>";
  }

  function card(p, showSeries) {
    var s = sec(p), n = (p.upgrades || []).length;
    var foot = n
      ? '<div class="card-foot"><div class="chips">' + teamsOf(p).slice(0, 4).map(chip).join("") + "</div>" +
        '<span class="count">' + n + " part" + (n === 1 ? "" : "s") + "</span></div>"
      : (p.tags || []).length ? '<div class="card-foot"><span class="count">#' + p.tags.map(esc).join(" #") + "</span></div>" : "";
    return '<a class="card' + (p.cover ? " has-cover" : "") + '" style="' + secVars(s) + '" href="' + link(p) + '">' +
      (p.cover ? '<img class="card-cover' + coverFitClass(s) + '" src="' + esc(src(p.cover)) + '" alt="" loading="lazy" />' : "") +
      (showSeries ? '<span class="series-tag">' + esc(s.name) + (s.sport ? " · " + esc(s.sport) : "") + "</span>" : "") +
      meta(p) +
      "<h3>" + esc(p.gp ? p.gp + ": " + p.title : p.title) + "</h3><p>" + esc(p.summary) + "</p>" + foot + "</a>";
  }

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Series badge: [icon | LABEL • detail] ---------- */
  var BADGE_ICONS = {
    // checkered flag: pole + a 4x3 grid of alternating squares
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 22V3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="5.5" y="3.5" width="15" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<g fill="currentColor"><rect x="5.5" y="3.5" width="3.75" height="3.67"/><rect x="13" y="3.5" width="3.75" height="3.67"/>' +
      '<rect x="9.25" y="7.17" width="3.75" height="3.67"/><rect x="16.75" y="7.17" width="3.75" height="3.67"/>' +
      '<rect x="5.5" y="10.83" width="3.75" height="3.67"/><rect x="13" y="10.83" width="3.75" height="3.67"/></g></svg>',
    // lightbulb: ideas made simple
    bulb: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>'
  };
  function seriesBadge(b) {
    if (!b) return "";
    if (typeof b === "string") b = { label: b };
    return '<span class="series-badge">' +
      (b.icon && BADGE_ICONS[b.icon] ? '<span class="badge-icon">' + BADGE_ICONS[b.icon] + '</span><span class="badge-div" aria-hidden="true"></span>' : "") +
      '<span class="badge-label">' + esc(b.label) + "</span>" +
      (b.detail ? '<span class="badge-detail">' + esc(b.detail) + "</span>" : "") +
      "</span>";
  }

  /* ---------- "Start here" guide ----------
     Built entirely here and placed right above the series cards, so it never
     depends on index.html. Any older version left in the page is removed first. */
  function renderStartHere() {
    var leftovers = document.querySelectorAll(".start-here, .gof-start");
    for (var i = 0; i < leftovers.length; i++) leftovers[i].parentNode.removeChild(leftovers[i]);
    var series = document.getElementById("series");
    if (!series) return;
    var box = document.createElement("nav");
    box.className = "gof-start";
    box.setAttribute("aria-label", "Where to start");
    box.innerHTML =
      '<p class="gof-start-label">Start here</p>' +
      '<div class="gof-start-options">' +
        /* same order as the series cards below: LAPTHESIS, then The Winning Formula */
        '<a class="gof-start-option" href="lapthesis.html" style="--opt:#ff3b30">' +
          '<span class="gof-start-q">Want deeper technical F1 analysis?</span>' +
          '<span class="gof-start-name">LAPTHESIS &rarr;</span>' +
          '<span class="gof-start-desc">Race-by-race upgrade deep dives</span></a>' +
        '<a class="gof-start-option" href="winning-formula.html" style="--opt:#4f7bff">' +
          '<span class="gof-start-q">New to physics?</span>' +
          '<span class="gof-start-name">The Winning Formula &rarr;</span>' +
          '<span class="gof-start-desc">Visual, jargon-free explainers</span></a>' +
      "</div>";
    series.parentNode.insertBefore(box, series);
  }

  /* ---------- Game of Forces home ---------- */
  function renderHome() {
    renderStartHere();
    var cards = Object.keys(SECTIONS).map(function (key) {
      var s = SECTIONS[key];
      var posts = all.filter(function (p) { return p.section === key; });
      var cover = s.cover || (posts[0] && posts[0].cover);
      return '<a class="series-card' + (s.brightCover ? " is-bright" : "") + '" style="' + secVars(s) + '" href="' + esc(s.path || key + ".html") + '">' +
        (cover ? '<img src="' + esc(src(cover)) + '" alt="" loading="lazy" />' : "") +
        '<div>' + seriesBadge(s.badge) +
        '<span class="sport">' + esc(s.sport) + "</span><h3>" + esc(s.name) + "</h3>" +
        "<p>" + esc(s.tagline) + '</p><span class="count">' + posts.length + " post" + (posts.length === 1 ? "" : "s") + " →</span></div></a>";
    }).join("");
    cards += '<div class="series-card soon"><div><span class="sport" style="color:var(--muted)">Next up</span>' +
      "<h3>More sports on the way</h3><p>New series will show up here.</p></div></div>";
    $("#series").innerHTML = cards;

    $("#grid").innerHTML = all.slice(0, 9).map(function (p) { return card(p, true); }).join("");
    $("#empty").hidden = all.length > 0;
  }

  /* ---------- Breaking news pop-up (home page) ----------
     Appears right after the intro when an article went up in the last 48 hours.
     Shown until the visitor closes it or opens the article, then never again for
     that article. Uses the post's "posted" time, or midnight on its "date".
     Testing: add ?news=1 to the address to force it for the newest article. */
  var NEWS_HOURS = 48;
  function postedAt(p) { return new Date(p.posted || p.date + "T00:00:00").getTime(); }
  function setupNews() {
    var forced = /[?&]news=1(&|$)/.test(location.search), now = Date.now();
    var fresh = all.filter(function (p) {
      var age = now - postedAt(p);
      return age >= 0 && age < NEWS_HOURS * 3600000;
    }).sort(function (a, b) { return postedAt(b) - postedAt(a); });
    var p = fresh[0] || (forced ? all[0] : null);
    if (!p) return;
    var key = "gof-news-" + p.slug;
    try { if (!forced && localStorage.getItem(key) === "1") return; } catch (e) { /* private mode: just show it */ }
    function whenIntroIsOver() {
      if (document.querySelector(".gof-intro")) { setTimeout(whenIntroIsOver, 100); return; }
      setTimeout(function () { showNews(p, key); }, 250);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", whenIntroIsOver);
    else whenIntroIsOver();
  }
  function showNews(p, key) {
    var s = sec(p), root = document.documentElement;
    var hours = Math.floor((Date.now() - postedAt(p)) / 3600000);
    var when = !p.posted || hours >= NEWS_HOURS ? "Just published" : hours < 1 ? "Just in" : hours + (hours === 1 ? " hour ago" : " hours ago");
    var title = p.gp ? p.gp + ": " + p.title : p.title;
    var line = "<span>New on " + esc(s.name) + "</span><span>" + esc(title) + "</span><span>Read it now</span>";
    var el = document.createElement("div");
    el.className = "news";
    el.setAttribute("style", secVars(s));
    el.innerHTML =
      '<div class="news-flash" aria-hidden="true"></div>' +
      '<div class="news-card" role="dialog" aria-modal="true" aria-labelledby="news-title" tabindex="-1">' +
        '<div class="news-top"><strong class="news-slab"><i aria-hidden="true"></i>Breaking news</strong>' +
          '<span class="news-check" aria-hidden="true"></span>' +
          '<button type="button" class="news-close" aria-label="Close">&times;</button></div>' +
        (p.cover ? '<div class="news-art"><img class="' + (s.coverFit === "contain" ? "is-contain" : "") + '" src="' + esc(src(p.cover)) + '" alt="" /></div>' : "") +
        '<div class="news-body">' +
          '<p class="news-series"><b>' + esc(s.name) + "</b><span>" + esc(when) + "</span></p>" +
          '<h2 id="news-title">' + esc(title) + "</h2>" +
          '<p class="news-sum">' + esc(p.summary) + "</p>" +
          '<div class="news-actions"><a class="news-read" href="' + link(p) + '">Read it now &rarr;</a>' +
          '<button type="button" class="news-later">Maybe later</button></div>' +
        "</div>" +
        '<div class="news-ticker" aria-hidden="true"><div>' + line + line + line + line + "</div></div>" +
      "</div>";
    body.appendChild(el);
    var card = el.querySelector(".news-card"), before = document.activeElement, overflow = root.style.overflow;
    root.style.overflow = "hidden";
    card.focus({ preventScroll: true });

    function remember() { try { localStorage.setItem(key, "1"); } catch (e) { /* fine */ } }
    function close() {
      remember();
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      el.classList.add("is-leaving");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
      if (before && before.focus) before.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;                       /* keep Tab inside the pop-up */
      var f = card.querySelectorAll("a, button"), first = f[0], last = f[f.length - 1], at = document.activeElement;
      if (e.shiftKey && (at === first || at === card)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey);
    el.addEventListener("click", function (e) { if (e.target === el) close(); });
    el.querySelector(".news-close").addEventListener("click", close);
    el.querySelector(".news-later").addEventListener("click", close);
    el.querySelector(".news-read").addEventListener("click", remember);
  }

  /* ---------- Series page (e.g. LAPTHESIS) ---------- */
  function renderSeries() {
    var key = body.getAttribute("data-section");
    var s = SECTIONS[key] || {};
    setAccent(s);
    var posts = all.filter(function (p) { return p.section === key; });

    var latest = posts[0];
    if (latest) {
      var ups = latest.upgrades || [];
      var rows = ups.slice(0, 5).map(function (u) {
        return '<div class="mini-row">' + chip(u.team) + '<span class="comp">' + esc(u.component) + "</span></div>";
      }).join("");
      var more = ups.length > 5 ? '<div class="mini-row"><span class="comp">+ ' + (ups.length - 5) + " more</span></div>" : "";
      /* With an upgrade list the cover sits faintly behind the text; otherwise it gets its own column */
      var side = ups.length
        ? '<div class="latest-side"><h4>' + ups.length + (ups.length === 1 ? " part" : " parts") + " declared</h4>" + rows + more + "</div>"
        : latest.cover ? '<div class="latest-art"' + (s.coverBg ? ' style="background:' + esc(s.coverBg) + '"' : "") + '><img class="' + (s.coverFit === "contain" ? "is-contain" : "") + '" src="' + esc(src(latest.cover)) + '" alt="" /></div>' : "";
      $("#latest").innerHTML =
        '<a class="latest' + (side ? "" : " single") + '" href="' + link(latest) + '">' +
          (latest.cover && ups.length ? '<img class="latest-cover" src="' + esc(src(latest.cover)) + '" alt="" />' : "") +
          '<div class="latest-main"><p class="eyebrow">// Latest</p>' + meta(latest) +
            "<h3>" + esc(latest.gp ? latest.gp + ": " + latest.title : latest.title) + "</h3>" +
            '<p style="color:var(--muted);margin:0">' + esc(latest.summary) + "</p></div>" +
          side +
        "</a>";
    }

    var teamSel = $("#team"), seasonSel = $("#season");
    var allTeams = {}, allSeasons = {};
    posts.forEach(function (p) {
      teamsOf(p).forEach(function (t) { allTeams[t] = 1; });
      if (p.season) allSeasons[p.season] = 1;
    });
    var teamList = Object.keys(allTeams).sort();
    /* Series without upgrade tables filter by sport instead of team */
    var bySport = !teamList.length;
    if (bySport) {
      var sports = {};
      posts.forEach(function (p) { if (p.sport) sports[p.sport] = 1; });
      teamList = Object.keys(sports).sort();
      teamSel.options[0].textContent = "All sports";
      teamSel.setAttribute("aria-label", "Filter by sport");
    }
    if (!teamList.length) teamSel.hidden = true;
    teamList.forEach(function (t) { teamSel.insertAdjacentHTML("beforeend", "<option>" + esc(t) + "</option>"); });
    Object.keys(allSeasons).sort().reverse().forEach(function (v) { seasonSel.insertAdjacentHTML("beforeend", "<option>" + esc(v) + "</option>"); });

    function draw() {
      var q = $("#q").value.trim().toLowerCase(), team = teamSel.value, season = seasonSel.value;
      var list = posts.filter(function (p) {
        if (team && (bySport ? p.sport !== team : teamsOf(p).indexOf(team) === -1)) return false;
        if (season && String(p.season) !== season) return false;
        if (!q) return true;
        var hay = [p.title, p.gp, p.circuit, p.sport, p.summary, p.body, (p.tags || []).join(" ")]
          .concat((p.upgrades || []).map(function (u) { return u.team + " " + u.component + " " + u.detail; }))
          .join(" ").toLowerCase();
        return hay.indexOf(q) > -1;
      });
      $("#grid").innerHTML = list.map(function (p) { return card(p, false); }).join("");
      $("#empty").hidden = list.length > 0;
    }
    ["#q", "#team", "#season"].forEach(function (id) { $(id).addEventListener("input", draw); });
    draw();
  }

  /* ---------- Single post ---------- */
  function renderPost() {
    var slug = new URLSearchParams(location.search).get("p");
    var p = all.filter(function (x) { return x.slug === slug; })[0];
    var el = $("#post");
    if (!p) {
      el.innerHTML = '<p class="crumbs"><a href="index.html">Game of Forces</a></p><h1 class="post-title">Post not found</h1><p>That post doesn\'t exist (yet).</p>';
      return;
    }
    var s = sec(p);
    setAccent(s);
    var seriesUrl = s.path || (p.section + ".html");
    var siblings = all.filter(function (x) { return x.section === p.section; });
    var i = siblings.indexOf(p);
    document.title = (p.gp ? p.gp + ": " : "") + p.title + " | " + (s.name ? s.name + " | " : "") + "Game of Forces";

    var ups = p.upgrades || [];
    var noUps = (p.noUpgrades || []).length
      ? '<div class="no-ups"><span>No upgrades this round</span><div class="chips">' + p.noUpgrades.map(chip).join("") + "</div></div>"
      : "";
    var table = ups.length ? (
      '<section class="sheet"><div class="sheet-head"><span><b>Upgrade sheet</b> · ' + ups.length + (ups.length === 1 ? " part" : " parts") + "</span>" +
      '<span class="legend"><span class="reason performance">Performance</span><span class="reason circuit">Circuit specific</span><span class="reason reliability">Reliability</span></span></div>' +
      '<div class="table-scroll"><table><thead><tr><th>Team</th><th>Component</th><th>Reason</th><th>What changed</th></tr></thead><tbody>' +
      ups.map(function (u) {
        return '<tr><td class="team" style="--tc:' + teamColor(u.team) + '"><i></i>' + esc(u.team) + "</td>" +
          "<td>" + esc(u.component) + "</td>" +
          '<td><span class="reason ' + reasonClass(u.reason) + '">' + esc(u.reason) + "</span></td>" +
          '<td class="detail">' + esc(u.detail) + "</td></tr>";
      }).join("") + "</tbody></table></div>" + noUps + "</section>"
    ) : "";

    var md = p.body || "";
    var html = window.marked ? window.marked.parse(md) :
      md.split(/\n{2,}/).map(function (b) { return "<p>" + esc(b) + "</p>"; }).join("");

    var newer = siblings[i - 1], older = siblings[i + 1];
    var pager = '<nav class="pager">' +
      (older ? '<a href="' + link(older) + '"><small>← Previous</small>' + esc(older.gp || older.title) + "</a>" : "") +
      (newer ? '<a class="next" href="' + link(newer) + '"><small>Next →</small>' + esc(newer.gp || newer.title) + "</a>" : "") +
      "</nav>";

    el.innerHTML =
      '<p class="crumbs"><a href="index.html">Game of Forces</a> / <a href="' + esc(seriesUrl) + '"><b>' + esc(s.name) + "</b></a></p>" +
      '<header class="post-head">' + meta(p) +
      '<h1 class="post-title">' + esc(p.gp ? p.gp + ": " + p.title : p.title) + "</h1>" +
      '<p class="summary">' + esc(p.summary) + "</p>" +
      (author ? '<p class="byline">By <a href="about.html">' + esc(author.name) + "</a></p>" : "") +
      ((p.facts || []).length ? '<dl class="post-facts">' + p.facts.map(function (f) {
        return '<div><dt>' + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
      }).join("") + "</dl>" : "") +
      "</header>" +
      (p.cover && p.coverOnPost !== false ? '<img class="post-cover' + coverFitClass(s) + '" src="' + esc(src(p.cover)) + '" alt="' + esc(p.circuit || "") + '" />' : "") +
      table +
      '<article class="prose">' + html + "</article>" +
      ((p.tags || []).length ? '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">#' + esc(t) + "</span>"; }).join("") + "</div>" : "") +
      authorBox() +
      pager;
    el.querySelectorAll(".prose img").forEach(function (img) {
      img.loading = "lazy"; img.decoding = "async";
      /* telemetry graphs are very wide: on phones they scroll sideways instead of shrinking to nothing */
      if (/-telemetry-/.test(img.getAttribute("src"))) {
        var wrap = document.createElement("div");
        wrap.className = "chart-scroll";
        var full = document.createElement("a");       /* click a graph to open it full size */
        full.href = img.getAttribute("src"); full.target = "_blank"; full.rel = "noopener"; full.title = "Open full size";
        img.parentNode.insertBefore(wrap, img); full.appendChild(img); wrap.appendChild(full);
        if ((p.chartKey || []).length) {              /* which line is which driver */
          var key = document.createElement("div");
          key.className = "chart-key";
          key.innerHTML = p.chartKey.map(function (k) {
            return '<span><i style="background:' + esc(k[1]) + '"></i>' + esc(k[0]) + "</span>";
          }).join("");
          wrap.parentNode.insertBefore(key, wrap);
        }
      }
    });
  }

  if (page === "home") { renderHome(); setupNews(); }
  else if (page === "series") renderSeries();
  else if (page === "post") renderPost();
})();
