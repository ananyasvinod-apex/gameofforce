/* =====================================================================
   GAME OF FORCES: cinematic intro (landing page only)
   ---------------------------------------------------------------------
   Two F1-style cars charge in from opposite sides, collide in a burst of
   sparks, and the GAME OF FORCES title rises out of the smoke before the
   intro dissolves into the homepage.

   - Plays once per browsing session (sessionStorage "gof-intro-seen").
   - "Skip intro" button, or press Esc.
   - prefers-reduced-motion: a short, still title card instead.
   - Pure Canvas 2D, no libraries, nothing extra to download.

   Testing helpers (only when ?intro=1 is in the URL):
     ?intro=1            replay even if already seen this session
     ?intro=1&t=2.5      freeze the animation at 2.5 seconds
     ?intro=1&reduced=1  preview the reduced-motion version
   ===================================================================== */
(function () {
  "use strict";

  var KEY = "gof-intro-seen";
  var root = document.documentElement;
  var search = location.search;
  var forced = /[?&]intro=1(&|$)/.test(search);
  var freezeMatch = search.match(/[?&]t=([\d.]+)/);
  var freezeAt = forced && freezeMatch ? parseFloat(freezeMatch[1]) : null;

  function wasSeen() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  if (!forced && wasSeen()) { root.classList.remove("gof-intro-on"); return; }
  try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* private mode: just play */ }

  var reduce = (forced && /[?&]reduced=1/.test(search)) ||
    !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------------- overlay ---------------- */
  var el = document.createElement("div");
  el.className = "gof-intro" + (reduce ? " is-reduced" : "");
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Game of Forces intro");
  el.innerHTML =
    '<canvas class="gof-intro-canvas" aria-hidden="true"></canvas>' +
    '<div class="gof-intro-bars" aria-hidden="true"><i></i><i></i></div>' +
    '<div class="gof-intro-hud" aria-hidden="true"><span class="gof-hud-l">// Lights out</span><span class="gof-hud-r">T+0.000</span></div>' +
    '<div class="gof-intro-title" aria-hidden="true">' +
      '<div class="gof-intro-word">Game<span>of</span>Forces</div>' +
      '<div class="gof-intro-rule"></div>' +
      '<p>Physics, simplified through sport.</p>' +
    '</div>' +
    '<button type="button" class="gof-intro-skip">Skip intro <span aria-hidden="true">&rarr;</span></button>';
  document.body.appendChild(el);
  root.classList.remove("gof-intro-on");        // the overlay now covers the page
  var prevOverflow = root.style.overflow;
  root.style.overflow = "hidden";

  var skipBtn = el.querySelector(".gof-intro-skip");
  var hudTime = el.querySelector(".gof-hud-r");
  var finished = false, rafId = 0;

  function cleanup() {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    document.removeEventListener("keydown", onKey);
    if (el.parentNode) el.parentNode.removeChild(el);
    root.style.overflow = prevOverflow;
    setTimeout(function () { root.classList.remove("gof-intro-reveal"); }, 1300);
  }
  function finish(fast) {
    if (finished) return;
    finished = true;
    if (fast) el.classList.add("is-fast");
    el.classList.add("is-leaving");
    root.classList.add("gof-intro-reveal");
    setTimeout(cleanup, fast ? 480 : 950);
  }
  function onKey(e) { if (e.key === "Escape" || e.key === "Esc") finish(true); }
  document.addEventListener("keydown", onKey);
  skipBtn.addEventListener("click", function () { finish(true); });
  setTimeout(function () { skipBtn.classList.add("is-in"); }, reduce ? 0 : 450);

  /* ---------------- reduced motion: still title card ---------------- */
  if (reduce) {
    requestAnimationFrame(function () { el.classList.add("show-title"); });
    if (freezeAt == null) setTimeout(function () { finish(false); }, 2300);
    return;
  }

  /* ---------------- canvas setup ---------------- */
  var cv = el.querySelector("canvas");
  var ctx = cv.getContext("2d");
  var W, H, dpr, L, groundY, cx, mobile, portrait;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    mobile = W < 700; portrait = W / H < 1;
    dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    L = Math.min(W * (portrait ? 0.48 : 0.38), H * 0.62, 600);  // car length in px
    groundY = H * (portrait ? 0.57 : 0.61);
    cx = W / 2;
  }
  resize();
  window.addEventListener("resize", resize);

  var TAU = Math.PI * 2;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { v = clamp(v); return v * v * (3 - 2 * v); }
  function hash(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

  /* ---------------- timeline (seconds) ---------------- */
  var T_IN = 0.25;     // cars start moving
  var T_HIT = 2.35;    // impact
  var T_DIM = 3.0;     // scene dims for the title
  var T_TITLE = 3.15;  // title reveal
  var T_OUT = 5.0;     // dissolve into the homepage

  /* Car A drives right from the left edge; car B is its mirror image. */
  function accel(p) { return 0.5 * p + 0.5 * p * p * p; }         // already rolling, then flat out
  function startX() { return -L * 0.04; }
  function hitX() { return cx - L * 0.004; }
  function noseA(t) {
    if (t <= T_IN) return startX();
    if (t < T_HIT) return startX() + (hitX() - startX()) * accel((t - T_IN) / (T_HIT - T_IN));
    var u = t - T_HIT;                                              // rebound after the hit
    return hitX() - L * 0.17 * (1 - Math.exp(-4.2 * u));
  }
  function speedA(t) { return (noseA(t + 0.006) - noseA(t - 0.006)) / 0.012; }
  function speedFactor(t) {
    var vmax = (hitX() - startX()) * 2.0 / (T_HIT - T_IN);
    return clamp(Math.abs(speedA(t)) / vmax);
  }
  function tiltAt(t) {                                              // nose lifts on impact, settles
    if (t < T_HIT) return 0;
    var u = (t - T_HIT) * 6.5;
    return -0.17 * u * Math.exp(-u) - 0.015 * Math.exp(-(t - T_HIT) * 3) * Math.sin((t - T_HIT) * 15);
  }

  /* ---------------- static scenery (relative coords) ---------------- */
  var LIGHTS = [], CROWD = [], PUFFS = [];
  (function () {
    var i;
    for (i = 0; i < 46; i++) LIGHTS.push({ fx: hash(i), fy: hash(i + 50) * 0.62, r: 0.6 + hash(i + 90) * 2.4, warm: hash(i + 7) > 0.25, ph: hash(i + 3) * TAU, tint: hash(i + 11) });
    for (i = 0; i < 140; i++) CROWD.push({ fx: hash(i + 200), fy: hash(i + 400), ph: hash(i + 600) * TAU });
    for (i = 0; i < 9; i++) PUFFS.push({ ox: (hash(i + 700) - 0.5) * 0.9, oy: (hash(i + 720) - 0.5) * 0.05, vx: (hash(i + 740) - 0.5) * 0.25, rise: 0.04 + hash(i + 760) * 0.08, r: 0.6 + hash(i + 780) * 0.7 });
  })();

  var grain = (function () {
    var g = document.createElement("canvas"); g.width = g.height = 128;
    var gx = g.getContext("2d"), img = gx.createImageData(128, 128);
    for (var i = 0; i < img.data.length; i += 4) { var v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    gx.putImageData(img, 0, 0);
    return ctx.createPattern(g, "repeat");
  })();

  var PAL_A = { accent: "#c8ff2e", body: "#17191c", helmet: "#c8ff2e", tyre: "#f2d21b" };
  var PAL_B = { accent: "#ff2a1f", body: "#1c1517", helmet: "#f4f4f6", tyre: "#f2d21b" };
  var curT = 0;

  /* ---------------- particles: sparks + carbon debris ---------------- */
  var P = [], D = [];
  var maxP = mobile ? 280 : 560;
  var acc = { plank: 0, scrape: 0 };
  var hasHit = false;

  function spark(x, y, vx, vy, life, w) {
    if (P.length >= maxP) return;
    P.push({ x: x, y: y, vx: vx, vy: vy, life: life, max: life, w: w });
  }
  function burst() {
    var k = L / 450, n = mobile ? 150 : 300, x0 = cx, y0 = groundY - L * 0.03, i, a, s;
    for (i = 0; i < n; i++) {
      a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
      s = (220 + Math.pow(Math.random(), 0.6) * 950) * k;
      spark(x0 + (Math.random() - 0.5) * L * 0.06, y0 + (Math.random() - 0.5) * L * 0.025,
        Math.cos(a) * s, Math.sin(a) * s, 0.45 + Math.random() * 0.95, 1 + Math.random() * 1.7);
    }
    var m = mobile ? 6 : 11;
    for (i = 0; i < m; i++) {
      a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      s = (220 + Math.random() * 560) * k;
      D.push({ x: x0, y: y0, vx: Math.cos(a) * s, vy: Math.sin(a) * s, rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 26,
        size: L * (0.004 + Math.random() * 0.007), col: Math.random() < 0.5 ? PAL_A.accent : PAL_B.accent, life: 1.5, max: 1.5 });
    }
  }

  function step(t, dt) {
    var k = L / 450, i, v, x, vSign, rate;
    // titanium skid-block sparks under both cars as they reach top speed
    if (t > 1.2 && t < T_HIT) {
      var sf = speedFactor(t);
      rate = (mobile ? 50 : 105) * sf * sf;
      acc.plank += rate * dt;
      while (acc.plank >= 1) {
        acc.plank -= 1;
        v = speedA(t);
        x = noseA(t) - L * (0.3 + Math.random() * 0.3);
        var vy = -(30 + Math.random() * 230) * k, life = 0.25 + Math.random() * 0.35, w = 0.9 + Math.random() * 1.1;
        var vx = v * (0.35 + Math.random() * 0.4);
        spark(x, groundY - 1, vx, vy, life, w);
        spark(W - x, groundY - 1, -vx, vy, life, w);
      }
    }
    if (!hasHit && t >= T_HIT) { hasHit = true; burst(); }
    // scraping sparks from the front corners as the cars bounce back
    if (hasHit && t < T_HIT + 0.85) {
      rate = (mobile ? 55 : 120) * Math.exp(-3 * (t - T_HIT));
      acc.scrape += rate * dt;
      while (acc.scrape >= 1) {
        acc.scrape -= 1;
        v = speedA(t); vSign = v < 0 ? -1 : 1;
        x = noseA(t) - L * (0.14 + Math.random() * 0.12);
        var svx = v * (0.4 + Math.random() * 0.5) - vSign * Math.random() * 60 * k;
        var svy = -(60 + Math.random() * 320) * k, sl = 0.3 + Math.random() * 0.45, sw = 1 + Math.random() * 1.3;
        spark(x, groundY - 1, svx, svy, sl, sw);
        spark(W - x, groundY - 1, -svx, svy, sl, sw);
      }
    }
    var g = 1700 * k, drag = Math.exp(-1.7 * dt), dragY = Math.exp(-0.35 * dt);
    for (i = P.length - 1; i >= 0; i--) {
      var p = P[i];
      p.vy += g * dt; p.vx *= drag; p.vy *= dragY;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y > groundY) { p.y = groundY; p.vy *= -0.3; p.vx *= 0.72; }
      p.life -= dt;
      if (p.life <= 0) { P[i] = P[P.length - 1]; P.pop(); }
    }
    for (i = D.length - 1; i >= 0; i--) {
      var d = D[i];
      d.vy += g * 0.8 * dt; d.vx *= Math.exp(-0.8 * dt);
      d.x += d.vx * dt; d.y += d.vy * dt; d.rot += d.vr * dt;
      if (d.y > groundY - d.size * 0.3) { d.y = groundY - d.size * 0.3; d.vy *= -0.25; d.vx *= 0.6; d.vr *= 0.6; }
      d.life -= dt;
      if (d.life <= 0) { D[i] = D[D.length - 1]; D.pop(); }
    }
  }

  /* ---------------- drawing: the car (side profile, unit length) ---------------- */
  function bodyPath(c) {
    c.beginPath();
    c.moveTo(0.075, -0.035);
    c.lineTo(0.075, -0.105);
    c.bezierCurveTo(0.17, -0.125, 0.30, -0.19, 0.395, -0.19);
    c.lineTo(0.43, -0.186);
    c.quadraticCurveTo(0.452, -0.16, 0.466, -0.131);
    c.lineTo(0.585, -0.118);
    c.bezierCurveTo(0.70, -0.108, 0.86, -0.068, 0.985, -0.046);
    c.quadraticCurveTo(1.0, -0.04, 0.99, -0.032);
    c.lineTo(0.86, -0.028);
    c.lineTo(0.62, -0.031);
    c.lineTo(0.075, -0.035);
    c.closePath();
  }
  function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }

  function wheel(c, x, ang, pal, spin) {
    var r = 0.066, k;
    c.save();
    c.translate(x, -r);
    c.fillStyle = "#09090b"; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    var sheen = c.createLinearGradient(0, -r, 0, r);
    sheen.addColorStop(0, "rgba(255,255,255,0.11)"); sheen.addColorStop(0.5, "rgba(255,255,255,0.02)"); sheen.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = sheen; c.fill();
    c.strokeStyle = "#1d1d22"; c.lineWidth = r * 0.07; c.beginPath(); c.arc(0, 0, r * 0.93, 0, TAU); c.stroke();
    // compound band: readable segments when slow, a blurred ring when fast
    c.save(); c.rotate(ang); c.strokeStyle = pal.tyre; c.lineWidth = r * 0.055;
    var segA = 1 - spin * 0.9;
    if (segA > 0.04) { c.globalAlpha *= 0.85 * segA; for (k = 0; k < 3; k++) { c.beginPath(); c.arc(0, 0, r * 0.78, k * TAU / 3, k * TAU / 3 + 1.25); c.stroke(); } c.globalAlpha /= 0.85 * segA; }
    if (spin > 0.08) { c.globalAlpha *= spin * 0.5; c.beginPath(); c.arc(0, 0, r * 0.78, 0, TAU); c.stroke(); c.globalAlpha /= spin * 0.5; }
    c.restore();
    // wheel cover
    var wg = c.createRadialGradient(-r * 0.15, -r * 0.22, r * 0.04, 0, 0, r * 0.62);
    wg.addColorStop(0, "#4b4c55"); wg.addColorStop(0.6, "#25262b"); wg.addColorStop(1, "#131316");
    c.fillStyle = wg; c.beginPath(); c.arc(0, 0, r * 0.62, 0, TAU); c.fill();
    c.save(); c.rotate(ang);
    c.strokeStyle = "rgba(255,255,255," + (0.24 * (1 - spin * 0.92)) + ")"; c.lineWidth = r * 0.05;
    for (k = 0; k < 5; k++) { var a = k * TAU / 5; line(c, Math.cos(a) * r * 0.17, Math.sin(a) * r * 0.17, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55); }
    c.restore();
    if (spin > 0.25) { c.strokeStyle = "rgba(255,255,255," + (0.07 * spin) + ")"; c.lineWidth = r * 0.3; c.beginPath(); c.arc(0, 0, r * 0.37, 0, TAU); c.stroke(); }
    c.fillStyle = pal.accent; c.beginPath(); c.arc(0, 0, r * 0.11, 0, TAU); c.fill();
    c.restore();
  }

  function drawCar(c, noseX, dir, tilt, ang, pal, alpha, spin, glint) {
    c.save();
    c.globalAlpha *= alpha;
    c.translate(noseX, groundY);
    c.scale(dir * L, L);
    c.translate(-1, 0);                          // unit space: rear at x=0, nose at x=1, ground at y=0
    if (tilt) { c.translate(0.17, 0); c.rotate(tilt); c.translate(-0.17, 0); }
    c.lineCap = "round"; c.lineJoin = "round";

    // rear wing, beam wing, rain light, diffuser
    c.fillStyle = "#0e0e11"; c.fillRect(0.058, -0.205, 0.012, 0.1);
    c.fillStyle = "#1d1e23"; c.fillRect(0.004, -0.212, 0.068, 0.108);
    c.strokeStyle = "rgba(255,255,255,0.12)"; c.lineWidth = 0.002; c.strokeRect(0.004, -0.212, 0.068, 0.108);
    c.fillStyle = pal.accent; c.fillRect(0.066, -0.212, 0.007, 0.108);
    c.fillStyle = "#27282e"; c.fillRect(-0.004, -0.215, 0.088, 0.012);
    c.fillRect(0.0, -0.197, 0.07, 0.008);
    c.fillStyle = "#1a1a1f"; c.fillRect(0.02, -0.086, 0.07, 0.008);
    var blink = 0.5 + 0.5 * Math.sin(curT * 18);
    c.fillStyle = "rgba(255,40,40," + (0.45 + 0.55 * blink) + ")"; c.fillRect(-0.002, -0.119, 0.013, 0.01);
    c.fillStyle = "#0b0b0d"; c.beginPath(); c.moveTo(0.03, -0.05); c.lineTo(0.14, -0.033); c.lineTo(0.14, -0.018); c.lineTo(0.05, -0.03); c.closePath(); c.fill();

    // rear suspension (behind the wheel)
    c.strokeStyle = "#0c0c0f"; c.lineWidth = 0.005;
    line(c, 0.27, -0.085, 0.17, -0.07); line(c, 0.27, -0.046, 0.17, -0.06);

    // driver's helmet, seated low in the cockpit: dome, dark visor band, soft top highlight
    c.save();
    c.beginPath(); c.arc(0.512, -0.139, 0.023, 0, TAU); c.clip();
    var hg = c.createLinearGradient(0, -0.162, 0, -0.12);
    hg.addColorStop(0, "#ffffff"); hg.addColorStop(0.25, pal.helmet); hg.addColorStop(1, "#1a1a1d");
    c.fillStyle = hg; c.fillRect(0.48, -0.17, 0.07, 0.06);
    c.fillStyle = "#08080a"; c.fillRect(0.508, -0.147, 0.04, 0.009);
    c.fillStyle = pal.accent; c.fillRect(0.488, -0.152, 0.02, 0.004);
    c.restore();

    // main body
    bodyPath(c);
    var g = c.createLinearGradient(0, -0.19, 0, -0.03);
    g.addColorStop(0, "#5d5f6a"); g.addColorStop(0.3, "#2b2d33"); g.addColorStop(0.6, pal.body); g.addColorStop(1, "#060607");
    c.fillStyle = g; c.fill();
    c.strokeStyle = "rgba(255,255,255,0.16)"; c.lineWidth = 0.0025; c.stroke();     // rim light

    // sidepod with inlet
    c.beginPath(); c.moveTo(0.27, -0.032); c.bezierCurveTo(0.30, -0.09, 0.36, -0.1, 0.42, -0.1); c.lineTo(0.56, -0.098); c.lineTo(0.566, -0.06); c.lineTo(0.56, -0.032); c.closePath();
    var sg = c.createLinearGradient(0, -0.1, 0, -0.03);
    sg.addColorStop(0, "#474953"); sg.addColorStop(0.5, "#22242a"); sg.addColorStop(1, "#070708");
    c.fillStyle = sg; c.fill();
    c.strokeStyle = "rgba(255,255,255,0.1)"; c.lineWidth = 0.002; c.stroke();
    c.fillStyle = "#040405"; c.fillRect(0.546, -0.096, 0.02, 0.034);

    // livery
    c.strokeStyle = pal.accent;
    c.lineWidth = 0.009; c.beginPath(); c.moveTo(0.09, -0.104); c.bezierCurveTo(0.18, -0.122, 0.3, -0.18, 0.39, -0.181); c.stroke();
    c.lineWidth = 0.007; c.beginPath(); c.moveTo(0.59, -0.111); c.bezierCurveTo(0.7, -0.102, 0.86, -0.064, 0.975, -0.044); c.stroke();
    c.lineWidth = 0.006; c.beginPath(); c.moveTo(0.3, -0.05); c.bezierCurveTo(0.38, -0.06, 0.48, -0.075, 0.55, -0.085); c.stroke();

    // gloss: brighter as the car passes under a floodlight
    c.strokeStyle = "rgba(255,255,255," + (0.14 + 0.5 * glint) + ")"; c.lineWidth = 0.003;
    c.beginPath(); c.moveTo(0.12, -0.117); c.bezierCurveTo(0.2, -0.131, 0.3, -0.187, 0.392, -0.189); c.stroke();
    c.beginPath(); c.moveTo(0.6, -0.119); c.bezierCurveTo(0.7, -0.111, 0.85, -0.074, 0.97, -0.05); c.stroke();

    // airbox intake, floor and plank
    c.fillStyle = "#040405"; c.beginPath(); c.moveTo(0.405, -0.189); c.lineTo(0.43, -0.186); c.lineTo(0.425, -0.166); c.lineTo(0.405, -0.171); c.closePath(); c.fill();
    c.fillStyle = "#08080a"; c.fillRect(0.1, -0.03, 0.66, 0.014);
    c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(0.1, -0.03, 0.66, 0.002);

    // halo and mirror (the helmet is drawn before the body, so the cockpit hides its lower half)
    c.strokeStyle = "#0d0d10"; c.lineWidth = 0.012; c.beginPath(); c.moveTo(0.468, -0.132); c.quadraticCurveTo(0.52, -0.186, 0.6, -0.122); c.stroke();
    c.lineWidth = 0.008; line(c, 0.592, -0.128, 0.605, -0.116);
    c.strokeStyle = "rgba(255,255,255,0.18)"; c.lineWidth = 0.002; c.beginPath(); c.moveTo(0.472, -0.138); c.quadraticCurveTo(0.52, -0.188, 0.598, -0.128); c.stroke();
    c.fillStyle = "#16161a"; c.fillRect(0.448, -0.15, 0.026, 0.009); c.fillRect(0.458, -0.141, 0.004, 0.012);

    // front suspension
    c.strokeStyle = "#0c0c0f"; c.lineWidth = 0.005;
    line(c, 0.66, -0.088, 0.79, -0.07); line(c, 0.66, -0.046, 0.79, -0.062); line(c, 0.68, -0.05, 0.79, -0.08);

    // front wing
    c.fillStyle = "#1c1d22"; c.fillRect(0.86, -0.023, 0.14, 0.008);
    c.strokeStyle = "#2b2c32"; c.lineWidth = 0.004; line(c, 0.87, -0.031, 0.995, -0.026); line(c, 0.88, -0.038, 0.99, -0.033);
    c.fillStyle = "#101014"; c.fillRect(0.902, -0.058, 0.093, 0.044);
    c.fillStyle = pal.accent; c.fillRect(0.902, -0.058, 0.093, 0.005);

    // wheels last: they sit outboard, nearest the camera
    wheel(c, 0.17, ang, pal, spin);
    wheel(c, 0.79, ang, pal, spin);
    c.restore();
  }

  /* ---------------- drawing: scene ---------------- */
  function glintAt(x) {
    var a = Math.max(0, 1 - Math.abs(x - W * 0.24) / (W * 0.12));
    var b = Math.max(0, 1 - Math.abs(x - W * 0.76) / (W * 0.12));
    return Math.max(a, b);
  }

  function drawBackdrop(c, t, fade) {
    var x0 = -W * 0.3, x1 = W * 1.3, i;
    // floodlight cones
    [0.24, 0.76].forEach(function (f) {
      var lx = W * f, cone = c.createLinearGradient(0, -H * 0.2, 0, groundY);
      cone.addColorStop(0, "rgba(255,255,255," + 0.045 * fade + ")"); cone.addColorStop(0.7, "rgba(255,255,255," + 0.012 * fade + ")"); cone.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = cone; c.beginPath(); c.moveTo(lx - 6, -H * 0.2); c.lineTo(lx + 6, -H * 0.2); c.lineTo(lx + W * 0.13, groundY); c.lineTo(lx - W * 0.13, groundY); c.closePath(); c.fill();
    });
    // distant lights (bokeh)
    for (i = 0; i < LIGHTS.length; i++) {
      var Lt = LIGHTS[i], bx = x0 + Lt.fx * (x1 - x0), by = Lt.fy * groundY * 0.78;
      var tw = 0.65 + 0.35 * Math.sin(t * 2.2 + Lt.ph);
      var col = Lt.tint < 0.08 ? "200,255,46" : Lt.tint < 0.16 ? "255,60,40" : Lt.warm ? "255,226,180" : "190,210,255";
      c.fillStyle = "rgba(" + col + "," + 0.05 * tw * fade + ")"; c.beginPath(); c.arc(bx, by, Lt.r * 5, 0, TAU); c.fill();
      c.fillStyle = "rgba(" + col + "," + 0.55 * tw * fade + ")"; c.beginPath(); c.arc(bx, by, Lt.r, 0, TAU); c.fill();
    }
    // grandstand silhouette with crowd lights
    var top = groundY - L * 0.5, bottom = groundY - L * 0.2;
    var stand = c.createLinearGradient(0, top, 0, bottom);
    stand.addColorStop(0, "rgba(13,13,17," + fade + ")"); stand.addColorStop(1, "rgba(6,6,8," + fade + ")");
    c.fillStyle = stand; c.fillRect(x0, top, x1 - x0, bottom - top);
    c.fillStyle = "rgba(255,255,255," + 0.035 * fade + ")"; c.fillRect(x0, top, x1 - x0, 1);
    var nC = mobile ? 70 : CROWD.length;
    for (i = 0; i < nC; i++) {
      var cr = CROWD[i];
      c.fillStyle = "rgba(255,240,220," + (0.04 + 0.12 * (0.5 + 0.5 * Math.sin(t * 3 + cr.ph))) * fade + ")";
      c.fillRect(x0 + cr.fx * (x1 - x0), top + 4 + cr.fy * (bottom - top - 8), 1.4, 1.4);
    }
    // LED board along the barrier: lime on the left, red on the right
    var led = c.createLinearGradient(0, 0, W, 0);
    led.addColorStop(0, "rgba(200,255,46," + 0.28 * fade + ")"); led.addColorStop(0.45, "rgba(200,255,46," + 0.05 * fade + ")");
    led.addColorStop(0.55, "rgba(225,6,0," + 0.05 * fade + ")"); led.addColorStop(1, "rgba(225,6,0," + 0.3 * fade + ")");
    c.fillStyle = led; c.fillRect(x0, groundY - L * 0.19, x1 - x0, Math.max(2, L * 0.012));
    c.fillStyle = "rgba(10,10,13," + fade + ")"; c.fillRect(x0, groundY - L * 0.178, x1 - x0, L * 0.178);
  }

  function drawGround(c, t) {
    var x0 = -W * 0.3, x1 = W * 1.3;
    var gg = c.createLinearGradient(0, groundY, 0, groundY + L * 0.7);
    gg.addColorStop(0, "#111116"); gg.addColorStop(1, "#050506");
    c.fillStyle = gg; c.fillRect(x0, groundY, x1 - x0, H * 1.5);
  }

  function carLight(c, centerX, rgb) {            // soft spotlight pool that travels with the car
    c.save(); c.globalCompositeOperation = "lighter";
    var r = L * 0.9, ly = groundY - L * 0.08, lg = c.createRadialGradient(centerX, ly, 0, centerX, ly, r);
    lg.addColorStop(0, "rgba(" + rgb + ",0.10)"); lg.addColorStop(0.5, "rgba(" + rgb + ",0.035)"); lg.addColorStop(1, "rgba(" + rgb + ",0)");
    c.fillStyle = lg; c.fillRect(centerX - r, ly - r, r * 2, r * 2);
    c.restore();
  }
  function carShadow(c, centerX) {
    c.save(); c.translate(centerX, groundY + 1); c.scale(1, 0.06);
    var sh = c.createRadialGradient(0, 0, 0, 0, 0, L * 0.6);
    sh.addColorStop(0, "rgba(0,0,0,0.75)"); sh.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = sh; c.beginPath(); c.arc(0, 0, L * 0.6, 0, TAU); c.fill(); c.restore();
  }

  function speedLines(c, noseX, dir, sf, accent) {
    if (sf < 0.12) return;
    c.save(); c.lineCap = "round";
    for (var i = 0; i < 16; i++) {
      var h1 = hash(i * 3.1 + dir), h2 = hash(i * 7.7 + 1), h3 = hash(i * 1.3 + 5);
      var y = groundY - L * (0.015 + 0.21 * h1);
      var back = noseX - dir * L * (0.85 + 0.55 * h2);
      var len = L * (0.35 + 1.1 * h3) * sf;
      c.strokeStyle = i % 5 === 0 ? accent : "rgba(255,255,255,1)";
      c.globalAlpha = (0.04 + 0.13 * h2) * sf * (i % 5 === 0 ? 1.4 : 1);
      c.lineWidth = 0.8 + h3 * 1.4;
      line(c, back, y, back - dir * len, y);
    }
    c.restore();
  }

  function sparkRGB(f) {   // f: 1 = fresh (white-hot), 0 = dying (deep orange)
    if (f > 0.55) { var a = (f - 0.55) / 0.45; return [255, Math.round(200 + 48 * a), Math.round(90 + 135 * a)]; }
    if (f > 0.2) { var b = (f - 0.2) / 0.35; return [255, Math.round(120 + 80 * b), Math.round(35 + 55 * b)]; }
    var d = f / 0.2; return [Math.round(200 + 55 * d), Math.round(50 + 70 * d), Math.round(10 + 25 * d)];
  }
  function drawSparks(c) {
    c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    for (var i = 0; i < P.length; i++) {
      var p = P[i], f = p.life / p.max, rgb = sparkRGB(f), al = Math.min(1, f * 1.7);
      var tx = p.x - p.vx * 0.022, ty = p.y - p.vy * 0.022;
      c.strokeStyle = "rgba(255,140,40," + (al * 0.16) + ")"; c.lineWidth = p.w * 3.4; line(c, p.x, p.y, tx, ty);
      c.strokeStyle = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + al + ")"; c.lineWidth = p.w * (0.55 + 0.45 * f); line(c, p.x, p.y, tx, ty);
    }
    c.restore();
    for (var j = 0; j < D.length; j++) {
      var d = D[j], fa = Math.min(1, d.life / d.max * 2);
      c.save(); c.translate(d.x, d.y); c.rotate(d.rot); c.globalAlpha = fa;
      c.fillStyle = "#0c0c0e"; c.beginPath(); c.moveTo(-d.size, -d.size * 0.25); c.lineTo(d.size * 0.9, -d.size * 0.4); c.lineTo(d.size, d.size * 0.2); c.lineTo(-d.size * 0.7, d.size * 0.3); c.closePath(); c.fill();
      c.fillStyle = d.col; c.globalAlpha = fa * 0.9; c.fillRect(-d.size, -d.size * 0.25, d.size * 1.9, Math.max(0.8, d.size * 0.18));
      c.restore();
    }
  }

  function camera(c, t) {
    var p = smooth((t - T_IN) / (T_HIT - T_IN));
    var z = 1 + 0.14 * p, rot = -0.01 * p, sx = 0, sy = 0;
    if (t >= T_HIT) {
      var u = t - T_HIT;
      z = 1.14 + 0.09 * Math.exp(-7 * u) - 0.07 * (1 - Math.exp(-1.4 * u));
      var a = (L / 42) * Math.exp(-5 * u);
      sx = a * (Math.sin(u * 71) + 0.5 * Math.sin(u * 37 + 1));
      sy = a * (Math.cos(u * 63) + 0.5 * Math.sin(u * 29));
      rot = -0.01 + 0.012 * Math.exp(-5 * u) * Math.sin(u * 53);
    }
    var px = cx, py = groundY - L * 0.09;
    c.translate(px + sx, py + sy); c.rotate(rot); c.scale(z, z); c.translate(-px, -py);
  }

  function render(t) {
    curT = t;
    var c = ctx, fade = smooth(t / 0.7);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
    var bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#020203"); bg.addColorStop(0.55, "#0b0b0f"); bg.addColorStop(1, "#040405");
    c.fillStyle = bg; c.fillRect(0, 0, W, H);

    c.save();
    camera(c, t);
    drawBackdrop(c, t, fade);
    drawGround(c, t);

    var xa = noseA(t), xb = W - xa, tilt = tiltAt(t), sf = speedFactor(t);
    var ang = (xa - startX()) / (0.066 * L), alive = t > T_IN - 0.05;

    if (alive) {
      // mirror-image reflections on the glossy track, faded by the ground overlay below
      c.save(); c.translate(0, 2 * groundY); c.scale(1, -1);
      drawCar(c, xa, 1, -tilt, ang, PAL_A, 0.2, sf, 0);
      drawCar(c, xb, -1, -tilt, ang, PAL_B, 0.2, sf, 0);
      c.restore();
    }
    var fadeG = c.createLinearGradient(0, groundY, 0, groundY + L * 0.3);
    fadeG.addColorStop(0, "rgba(14,14,18,0.35)"); fadeG.addColorStop(1, "rgba(9,9,11,1)");
    c.fillStyle = fadeG; c.fillRect(-W * 0.3, groundY, W * 1.6, H * 1.5);
    c.fillStyle = "rgba(255,255,255,0.07)"; c.fillRect(-W * 0.3, groundY, W * 1.6, 1);

    if (t >= T_HIT) {                          // orange glow on the track from the sparks
      var u0 = t - T_HIT, glowA = 0.45 * Math.exp(-u0 * 1.6);
      c.save(); c.translate(cx, groundY); c.scale(1, 0.16);
      var gl = c.createRadialGradient(0, 0, 0, 0, 0, L * 1.3);
      gl.addColorStop(0, "rgba(255,150,60," + glowA + ")"); gl.addColorStop(1, "rgba(255,120,40,0)");
      c.globalCompositeOperation = "lighter"; c.fillStyle = gl; c.beginPath(); c.arc(0, 0, L * 1.3, 0, TAU); c.fill();
      c.restore();
    }

    if (alive) {
      carLight(c, xa - L * 0.5, "225,235,255"); carLight(c, xb + L * 0.5, "225,235,255");
      carShadow(c, xa - L * 0.5); carShadow(c, xb + L * 0.5);
      speedLines(c, xa, 1, sf, PAL_A.accent); speedLines(c, xb, -1, sf, PAL_B.accent);
      if (sf > 0.15) {                         // motion blur: fading ghost copies behind each car
        var v = speedA(t);
        for (var gI = 3; gI >= 1; gI--) {
          var off = v * 0.011 * gI, ga = (0.16 / gI) * sf;
          drawCar(c, xa - off, 1, tilt, ang, PAL_A, ga, sf, 0);
          drawCar(c, xb + off, -1, tilt, ang, PAL_B, ga, sf, 0);
        }
      }
      drawCar(c, xa, 1, tilt, ang, PAL_A, 1, sf, glintAt(xa - L * 0.5));
      drawCar(c, xb, -1, tilt, ang, PAL_B, 1, sf, glintAt(xb + L * 0.5));
    }

    drawSparks(c);

    if (t >= T_HIT) {
      var u = t - T_HIT, fa = Math.exp(-u * 8);
      if (fa > 0.01) {                         // impact flash
        var fy = groundY - L * 0.04, fr = L * 0.85, fl = c.createRadialGradient(cx, fy, 0, cx, fy, fr);
        fl.addColorStop(0, "rgba(255,250,235," + 0.95 * fa + ")"); fl.addColorStop(0.18, "rgba(255,205,130," + 0.42 * fa + ")"); fl.addColorStop(1, "rgba(255,140,60,0)");
        c.save(); c.globalCompositeOperation = "lighter"; c.fillStyle = fl; c.fillRect(cx - fr, fy - fr, fr * 2, fr * 2); c.restore();
      }
      if (u > 0.04) {                          // smoke drifting up after the hit
        for (var s = 0; s < PUFFS.length; s++) {
          var pf = PUFFS[s], pr = L * (0.07 + 0.22 * pf.r * Math.min(1, u * 0.9));
          var pxp = cx + (pf.ox + pf.vx * u) * L, pyp = groundY - L * 0.05 + pf.oy * L - u * L * pf.rise;
          var pa = 0.075 * Math.exp(-u * 0.8) * Math.min(1, (u - 0.04) * 5);
          var pg = c.createRadialGradient(pxp, pyp, 0, pxp, pyp, pr);
          pg.addColorStop(0, "rgba(150,150,160," + pa + ")"); pg.addColorStop(1, "rgba(150,150,160,0)");
          c.fillStyle = pg; c.fillRect(pxp - pr, pyp - pr, pr * 2, pr * 2);
        }
      }
    }
    c.restore();

    // screen-space finishing: white pop, dim for the title, vignette, film grain
    if (t >= T_HIT) { var wp = 0.22 * Math.exp(-(t - T_HIT) * 18); if (wp > 0.005) { c.fillStyle = "rgba(255,248,235," + wp + ")"; c.fillRect(0, 0, W, H); } }
    var dim = 0.66 * smooth((t - T_DIM) / 0.9);
    if (dim > 0) { c.fillStyle = "rgba(3,3,4," + dim + ")"; c.fillRect(0, 0, W, H); }
    var vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.78);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.78)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = 0.055; c.translate(Math.random() * 128, Math.random() * 128); c.fillStyle = grain; c.fillRect(-128, -128, W + 256, H + 256); c.restore();
  }

  /* ---------------- loop ---------------- */
  var titleShown = false, labelOff = false;
  function cues(t) {
    if (!labelOff && t > 1.5) { labelOff = true; el.classList.add("hud-label-off"); }
    if (!titleShown && t >= T_TITLE) { titleShown = true; el.classList.add("show-title"); }
    var secs = Math.min(t, T_HIT);
    hudTime.textContent = "T+" + secs.toFixed(3);
  }

  if (freezeAt != null) {                       // testing: simulate up to the frame, then hold
    for (var st = 0; st < freezeAt; st += 1 / 60) step(st, 1 / 60);
    (function hold() { render(freezeAt); cues(freezeAt); rafId = requestAnimationFrame(hold); })();
    return;
  }

  // The clock only advances while frames are drawn, so a page opened in a
  // background tab starts its intro when the visitor actually looks at it.
  var t = 0, last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now; t += dt;
    step(t, dt);
    render(t);
    cues(t);
    if (t >= T_OUT) finish(false);
    rafId = requestAnimationFrame(frame);       // keeps drawing during the dissolve; cleanup() stops it
  }
  rafId = requestAnimationFrame(frame);
})();
