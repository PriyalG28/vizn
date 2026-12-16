/* VYZN SWITCH website interactions. Plain JavaScript, no libraries. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- intro loader ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () { var l = $(".loader"); if (!l) return; l.classList.add("done"); setTimeout(function () { l.style.display = "none"; }, 1300); }, reduce ? 0 : 900);
  });

  /* ---------- split headlines into words ---------- */
  $$(".split").forEach(function (el) {
    var i = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "w";
            var inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { walk(child); }
      });
    };
    walk(el);
  });

  /* ---------- scroll reveal ---------- */
  $$(".stagger").forEach(function (g) { Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty("--i", i); }); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      if (e.target.classList.contains("stagger")) {
        setTimeout(function () { Array.prototype.forEach.call(e.target.children, function (c) { c.style.transitionDelay = "0ms"; }); }, 1600);
      }
    });
  }, { threshold: 0.15 });
  $$(".reveal, .stagger, .split").forEach(function (el) {
    if (el.classList.contains("split") && el.closest(".hero")) {
      setTimeout(function () { el.classList.add("in"); }, 50);
    } else { io.observe(el); }
  });

  /* ---------- scroll progress ---------- */
  var bar = $(".progress");
  var onScroll = function () {
    var h = document.documentElement;
    var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = "scaleX(" + p + ")";
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- custom cursor ---------- */
  var cur = $(".cursor");
  if (finePointer && !reduce && cur) {
    var cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; if (!cur.dataset.on) { cur.dataset.on = "1"; cx = tx; cy = ty; cur.style.opacity = "1"; } });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = "translate(" + cx + "px," + cy + "px)";
      requestAnimationFrame(loop);
    })();
    $$("a, button, summary, .tilt").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cur.classList.add("big"); });
      el.addEventListener("mouseleave", function () { cur.classList.remove("big"); });
    });
    $(".scene-wrap").addEventListener("mouseenter", function () { cur.style.opacity = "0"; });
    $(".scene-wrap").addEventListener("mouseleave", function () { cur.style.opacity = "1"; });
  }

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.3, y = (e.clientY - r.top - r.height / 2) * 0.4;
        b.style.transform = "translate(" + x + "px," + y + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });

    /* 3D tilt on cards */
    $$(".tilt").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(800px) rotateX(" + (-py * 10) + "deg) rotateY(" + (px * 12) + "deg) translateY(-6px)";
      });
      c.addEventListener("mouseleave", function () { c.style.transform = ""; });
    });

    /* hero art follows the mouse */
    var art = $("[data-tilt]");
    $(".hero").addEventListener("mousemove", function (e) {
      var px = e.clientX / innerWidth - 0.5, py = e.clientY / innerHeight - 0.5;
      art.style.transform = "perspective(1000px) rotateY(" + (px * 18) + "deg) rotateX(" + (-py * 14) + "deg) translate(" + (px * 20) + "px," + (py * 20) + "px)";
    });
    $(".hero").addEventListener("mouseleave", function () { art.style.transform = ""; });
  }

  /* ---------- marquee speeds up with scroll ---------- */
  var track = $(".marquee-track");
  if (track && !reduce && track.animate) {
    var anim = track.getAnimations ? track.getAnimations()[0] : null;
    var lastY = scrollY, boostT;
    window.addEventListener("scroll", function () {
      if (!anim) anim = track.getAnimations()[0];
      if (!anim) return;
      var dy = scrollY - lastY; lastY = scrollY;
      anim.playbackRate = dy >= 0 ? 3 : -3;
      clearTimeout(boostT);
      boostT = setTimeout(function () { anim.playbackRate = 1; }, 160);
    }, { passive: true });
  }

  /* ---------- see it: lens reveals a sharp street ---------- */
  var SCENE = '<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect width="600" height="300" fill="#3A4C80"/><circle cx="470" cy="80" r="40" fill="#E39B6E"/>' +
    '<rect x="20" y="110" width="80" height="170" fill="#1B2850"/><rect x="108" y="70" width="64" height="210" fill="#24345F"/>' +
    '<rect x="180" y="130" width="86" height="150" fill="#1B2850"/><rect x="330" y="100" width="74" height="180" fill="#24345F"/>' +
    '<rect x="412" y="145" width="94" height="135" fill="#1B2850"/><rect x="514" y="92" width="70" height="188" fill="#24345F"/>' +
    '<g fill="#F1E8D9"><rect x="122" y="90" width="12" height="12"/><rect x="146" y="90" width="12" height="12"/><rect x="122" y="116" width="12" height="12"/><rect x="146" y="142" width="12" height="12"/>' +
    '<rect x="344" y="120" width="12" height="12"/><rect x="372" y="120" width="12" height="12"/><rect x="344" y="146" width="12" height="12"/><rect x="530" y="112" width="12" height="12"/><rect x="556" y="138" width="12" height="12"/></g>' +
    '<rect x="194" y="152" width="60" height="30" rx="4" fill="#F1E8D9"/><text x="224" y="173" text-anchor="middle" fill="#0A1033" font-family="Unbounded, sans-serif" font-size="14" font-weight="700">CHAI</text>' +
    '<rect x="422" y="165" width="74" height="30" rx="4" fill="#E39B6E"/><text x="459" y="186" text-anchor="middle" fill="#0A1033" font-family="Unbounded, sans-serif" font-size="13" font-weight="700">BUS 21</text>' +
    '<rect x="34" y="128" width="52" height="22" rx="3" fill="#9AA8CC"/><text x="60" y="144" text-anchor="middle" fill="#0A1033" font-family="Inter, sans-serif" font-size="11" font-weight="700">METRO</text>' +
    '<rect y="270" width="600" height="30" fill="#10183A"/><g fill="#F1E8D9" opacity=".6"><rect x="40" y="283" width="50" height="4"/><rect x="150" y="283" width="50" height="4"/><rect x="260" y="283" width="50" height="4"/><rect x="370" y="283" width="50" height="4"/><rect x="480" y="283" width="50" height="4"/></g></svg>';
  var wrap = $(".scene-wrap");
  $(".scene-blur").innerHTML = SCENE;
  $(".scene-sharp").innerHTML = SCENE;
  var status = $(".status");
  var mode = "blur";
  var lensR = function () { return Math.round(wrap.clientWidth * 0.14); };
  var setMode = function (m) {
    mode = m;
    $$(".tg").forEach(function (t) { t.classList.toggle("on", t.dataset.mode === m); });
    wrap.classList.toggle("all", m === "sharp");
    wrap.style.setProperty("--r", m === "sharp" ? wrap.clientWidth + "px" : "0px");
    status.textContent = m === "sharp" ? "Sharp. Every sign, every face." : "Cute shades. Zero vision.";
    status.classList.toggle("sharp", m === "sharp");
  };
  $$(".tg").forEach(function (t) { t.addEventListener("click", function () { setMode(t.dataset.mode); }); });
  var move = function (e) {
    if (mode === "sharp") return;
    var r = wrap.getBoundingClientRect();
    wrap.classList.add("tracking");
    wrap.style.setProperty("--x", (e.clientX - r.left) + "px");
    wrap.style.setProperty("--y", (e.clientY - r.top) + "px");
    wrap.style.setProperty("--r", lensR() + "px");
    status.textContent = "Wherever the lens goes, it is sharp.";
    status.classList.add("sharp");
  };
  wrap.addEventListener("pointermove", move);
  wrap.addEventListener("pointerdown", move);
  wrap.addEventListener("pointerleave", function () {
    if (mode === "sharp") return;
    wrap.classList.remove("tracking");
    wrap.style.setProperty("--r", "0px");
    status.textContent = "Cute shades. Zero vision.";
    status.classList.remove("sharp");
  });

  /* ---------- power match ---------- */
  var rx = 7; // index: 1.00 + 0.25 * rx
  var fmt = function (v) { return "−" + v.toFixed(2); };
  var bump = function (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
  var renderPower = function () {
    var v = 1 + rx * 0.25, m = Math.floor(v * 2) / 2;
    $("#rx").textContent = fmt(v);
    $("#match").textContent = fmt(m);
    $$(".matchLabel").forEach(function (el) { el.textContent = fmt(m); });
    bump($("#rx")); bump($("#match"));
  };
  $("#rxUp").addEventListener("click", function () { rx = Math.max(0, rx - 1); renderPower(); });
  $("#rxDown").addEventListener("click", function () { rx = Math.min(20, rx + 1); renderPower(); });

  /* ---------- shades maths with count up ---------- */
  var countTo = function (el, to) {
    var from = parseInt(el.textContent.replace(/,/g, ""), 10) || 0;
    if (reduce) { el.textContent = to.toLocaleString("en-IN"); return; }
    var t0 = performance.now(), d = 600;
    (function step(t) {
      var k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-IN");
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  };
  $$(".pairs button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".pairs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      var n = parseInt(b.dataset.n, 10);
      countTo($("#perPair"), Math.round(899 / n));
      countTo($("#rxTotal"), 3000 * n);
    });
  });

  /* ---------- bento count up when visible ---------- */
  $$(".count").forEach(function (el) {
    var to = parseInt(el.dataset.to, 10);
    el.textContent = "0";
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { countTo(el, to); o.disconnect(); }
    }, { threshold: 0.6 }).observe(el);
  });

  /* ---------- packs + pre-order ---------- */
  var reserved = false;
  $$(".pack").forEach(function (p) {
    p.addEventListener("click", function () {
      $$(".pack").forEach(function (x) { x.classList.toggle("on", x === p); });
      $("#pickName").textContent = p.dataset.name;
      $("#pickPrice").textContent = p.dataset.price;
      $("#pickWas").textContent = p.dataset.was;
      $("#pickNote").textContent = p.dataset.note;
      bump($("#pickPrice"));
      reserved = false;
      $("#preorder").textContent = "Pre-order now";
    });
  });
  var toast = $(".toast"), toastT;
  var showToast = function (msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  };
  $("#preorder").addEventListener("click", function (e) {
    if (!reserved) {
      reserved = true;
      e.currentTarget.textContent = "You are on the list";
      showToast("Nice. This is a student concept, so nothing is charged. Thanks for trying it.");
      confetti(e.clientX, e.clientY);
    }
  });

  /* ---------- confetti ---------- */
  var cv = $(".confetti"), cx2 = cv.getContext("2d"), parts = [], running = false;
  var resize = function () { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; };
  resize(); window.addEventListener("resize", resize);
  function confetti(x, y) {
    if (reduce) return;
    var colors = ["#F1E8D9", "#E39B6E", "#9AA8CC", "#31467A"];
    for (var i = 0; i < 140; i++) {
      var a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 9;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, r: 4 + Math.random() * 6, c: colors[i % 4], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 0, ring: i % 5 === 0 });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    var d = devicePixelRatio;
    cx2.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.life < 140 && p.y < innerHeight + 40; });
    parts.forEach(function (p) {
      p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
      cx2.save(); cx2.translate(p.x * d, p.y * d); cx2.rotate(p.rot); cx2.globalAlpha = Math.max(0, 1 - p.life / 140);
      if (p.ring) { cx2.strokeStyle = p.c; cx2.lineWidth = 2.5 * d; cx2.beginPath(); cx2.arc(0, 0, p.r * d, 0, Math.PI * 2); cx2.stroke(); }
      else { cx2.fillStyle = p.c; cx2.fillRect(-p.r * d / 2, -p.r * d / 4, p.r * d, p.r * d / 2); }
      cx2.restore();
    });
    if (parts.length) requestAnimationFrame(tick); else { running = false; cx2.clearRect(0, 0, cv.width, cv.height); }
  }

  window.vyzn = { confetti: confetti, toast: showToast };

  /* ---------- BLUR BUSTER game ---------- */
  (function () {
    var board = $("#gBoard");
    if (!board) return;
    var ROUNDS = [
      ["CHAI", "CHAT", "CHAIR"], ["METRO", "RETRO", "METER"], ["EXIT", "EDIT", "EXIST"],
      ["BUS 21", "BUS 27", "BUS 12"], ["SALE 50%", "SALE 30%", "SALT 50%"], ["PLATFORM 3", "PLATFORM 8", "PLATE 3"],
      ["DOSA", "SODA", "DIVA"], ["GATE 7", "GATE 1", "CAFE 7"], ["AUTO STAND", "AUTO STORE", "ART STAND"],
      ["NO PARKING", "NO BARKING", "NO PACKING"], ["PANI PURI", "PANI PURE", "PAPA PURI"], ["LIFT", "LEFT", "LIFE"],
      ["MOMOS", "MEMOS", "MANGOS"], ["WIFI FREE", "WIFI FEE", "WIFI FIRE"], ["OPEN 24X7", "OPEN 2X7", "OPEN 24/7"]
    ];
    var SIGNS = [["#F1E8D9", "#0A1033", "-2deg"], ["#E39B6E", "#0A1033", "2deg"], ["#9AA8CC", "#0A1033", "-1deg"], ["#2F6B4F", "#F1E8D9", "1.5deg"]];
    var words = $$(".g-word", board), answers = $("#gAnswers"), overlay = $("#gOverlay");
    var elScore = $("#gScore"), elStreak = $("#gStreak"), elBest = $("#gBest"), elTime = $("#gTime"), pop = $("#gPop");
    var score = 0, streak = 0, best = 0, deck = [], cur = null, roundStart = 0, endAt = 0, playing = false, raf = 0, locked = false;
    var DURATION = 30000;
    try { best = parseInt(localStorage.getItem("vyznBest") || "0", 10) || 0; } catch (e) { best = 0; }
    elBest.textContent = best;

    var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[k]; a[k] = t; } return a; };
    var radius = function () { return Math.round(board.clientWidth * 0.085); };
    var placeLens = function (x, y) {
      board.style.setProperty("--gx", x + "px"); board.style.setProperty("--gy", y + "px");
      board.style.setProperty("--gr", (playing ? radius() : 0) + "px");
    };
    var onMove = function (e) {
      if (!playing) return;
      var r = board.getBoundingClientRect();
      placeLens(e.clientX - r.left, e.clientY - r.top);
    };
    board.addEventListener("pointermove", onMove);
    var cursorEl = $(".cursor");
    if (cursorEl) { board.addEventListener("mouseenter", function () { cursorEl.style.opacity = "0"; }); board.addEventListener("mouseleave", function () { cursorEl.style.opacity = "1"; }); }
    board.addEventListener("pointerdown", onMove);

    var showPop = function (text, bad) {
      pop.textContent = text; pop.classList.toggle("bad", !!bad);
      pop.classList.remove("go"); void pop.offsetWidth; pop.classList.add("go");
    };
    var nextRound = function () {
      if (!deck.length) deck = shuffle(ROUNDS.slice());
      cur = deck.pop();
      var look = SIGNS[Math.floor(Math.random() * SIGNS.length)];
      $$(".g-sign", board).forEach(function (s) { s.style.setProperty("--sign", look[0]); s.style.setProperty("--signText", look[1]); s.style.setProperty("--tilt", look[2]); });
      words.forEach(function (w) { w.textContent = cur[0]; });
      answers.innerHTML = "";
      shuffle(cur.slice()).forEach(function (opt) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = opt;
        b.addEventListener("click", function () { pick(b, opt); });
        answers.appendChild(b);
      });
      placeLens(board.clientWidth * 0.2, board.clientHeight * 0.5);
      roundStart = performance.now(); locked = false;
    };
    var pick = function (btn, opt) {
      if (!playing || locked) return;
      locked = true;
      var btns = $$("button", answers);
      btns.forEach(function (b) { b.disabled = true; if (b.textContent === cur[0]) b.classList.add("right"); });
      if (opt === cur[0]) {
        streak++;
        var secs = (performance.now() - roundStart) / 1000;
        var pts = 100 + Math.max(0, Math.round(100 - secs * 25));
        if (streak >= 3) pts *= 2;
        score += pts;
        showPop("+" + pts + (streak >= 3 ? "  x2" : ""));
        board.classList.remove("flash"); void board.offsetWidth; board.classList.add("flash");
        board.style.setProperty("--gr", board.clientWidth + "px");
      } else {
        streak = 0; score = Math.max(0, score - 50);
        btn.classList.add("wrong"); showPop("−50", true);
      }
      elScore.textContent = score; elStreak.textContent = streak;
      setTimeout(function () { if (playing) nextRound(); }, opt === cur[0] ? 650 : 900);
    };
    var tick = function () {
      var left = Math.max(0, endAt - performance.now());
      elTime.style.transform = "scaleX(" + (left / DURATION) + ")";
      if (left <= 0) return finish();
      raf = requestAnimationFrame(tick);
    };
    var rank = function (s) {
      if (s >= 2400) return "Certified VYZN vision";
      if (s >= 1500) return "Eagle eyes";
      if (s >= 700) return "Sharp shooter";
      return "Still squinting";
    };
    var start = function () {
      score = 0; streak = 0; deck = shuffle(ROUNDS.slice());
      elScore.textContent = "0"; elStreak.textContent = "0";
      overlay.classList.add("hide"); $("#gShare").hidden = true;
      playing = true; endAt = performance.now() + DURATION;
      nextRound(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    };
    var finish = function () {
      playing = false; cancelAnimationFrame(raf);
      board.style.setProperty("--gr", "0px");
      $$("button", answers).forEach(function (b) { b.disabled = true; });
      var isBest = score > best;
      if (isBest) { best = score; elBest.textContent = best; try { localStorage.setItem("vyznBest", String(best)); } catch (e) {} }
      $("#gKicker").textContent = isBest ? "NEW BEST" : "TIME UP";
      $("#gHeadline").textContent = score + " points. " + rank(score) + ".";
      $("#gMsg").textContent = "Without a lens it is all a blur. VYZN SWITCH puts your power inside any compatible shades for ₹899.";
      $("#gStart").textContent = "Play again";
      $("#gShare").hidden = false;
      overlay.classList.remove("hide");
      if (score >= 700) {
        var r = board.getBoundingClientRect();
        confetti(r.left + r.width / 2, r.top + r.height / 2);
      }
    };
    $("#gStart").addEventListener("click", start);
    $("#gShare").addEventListener("click", function () {
      var text = "I scored " + score + " in Blur Buster by VYZN SWITCH (" + rank(score) + "). Can you read the street?";
      var url = location.href.split("#")[0] + "#play";
      var copy = function () {
        if (!navigator.clipboard) { showToast(text); return; }
        navigator.clipboard.writeText(text + " " + url).then(function () { showToast("Copied. Paste it in your group chat."); }, function () { showToast(text); });
      };
      if (navigator.share) { navigator.share({ title: "Blur Buster", text: text, url: url }).catch(function (err) { if (!err || err.name !== "AbortError") copy(); }); }
      else { copy(); }
    });
    words.forEach(function (w) { w.textContent = "CHAI"; });
  })();
})();
