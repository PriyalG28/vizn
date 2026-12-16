/* FACT OR CAP: a swipe quiz about VYZN SWITCH. Plain JavaScript. */
(function () {
  "use strict";
  var card = document.getElementById("qCard");
  if (!card) return;
  var Q = [
    ["VYZN SWITCH sticks to your sunglasses with glue.", false, "Cap. A single drop of water holds it. No glue, no sticky mark."],
    ["One VYZN lens can move from one pair of sunglasses to the next.", true, "Fact. Peel it off and press it into your next compatible pair."],
    ["You wait a week while your VYZN lens is made to order.", false, "Cap. All 11 powers are ready to ship, so you only wait for delivery."],
    ["Prescription sunglasses in India usually cost ₹3,000 to ₹6,000 a pair.", true, "Fact. And you pay that again for every new style."],
    ["VYZN SWITCH sits on your eye like a contact lens.", false, "Cap. It sits inside the sunglasses and never touches your eye."],
    ["VYZN comes in 11 powers, from −1.00 to −6.00.", true, "Fact. In steps of 0.50, for short sight."],
    ["Version 1 also corrects astigmatism.", false, "Cap. Version 1 is for short sight only. We would rather say so upfront."],
    ["Short sight among urban Indian kids jumped from about 4% in 1999 to about 21% in 2019.", true, "Fact. And it is projected to pass 30% by 2030."],
    ["People can spot the VYZN lens from outside your shades.", false, "Cap. It sits inside the lens, so your shades just look like your shades."],
    ["Picked the wrong power? You can swap it free within 30 days.", true, "Fact. One free power exchange, plus 30 day money back."],
    ["The VYZN box comes wrapped in plastic.", false, "Cap. Paperboard sleeve, pulp insert, paper mailer. Plastic free."],
    ["At launch, VYZN SWITCH costs less than ₹800.", true, "Fact. ₹799 for the first 90 days, then ₹899."],
    ["You need an alcohol spray to clean it.", false, "Cap. Rinse in clean water and let it air dry. No alcohol."],
    ["Putting it in takes under a minute.", true, "Fact. Wipe, wet, press, smooth. Done."],
    ["A celebrity ad brings more return per rupee than micro creators.", false, "Cap. Micro creators return about ₹7 per rupee, celebrities under ₹3. So we go with creators."]
  ];
  var N = 10, LIMIT = 10000;
  var $ = function (id) { return document.getElementById(id); };
  var elScore = $("qScore"), elStreak = $("qStreak"), elBest = $("qBest"), elTime = $("qTime"), dots = $("qDots");
  var bCap = $("qCap"), bFact = $("qFact"), overlay = $("qOverlay");
  var deck = [], i = 0, score = 0, streak = 0, right = 0, best = 0, t0 = 0, raf = 0, live = false, playing = false;
  try { best = parseInt(localStorage.getItem("vyznQuizBest") || "0", 10) || 0; } catch (e) { best = 0; }
  elBest.textContent = best;

  var shuffle = function (a) { for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } return a; };
  function drawDots() {
    dots.innerHTML = "";
    for (var k = 0; k < N; k++) dots.appendChild(document.createElement("i"));
  }
  function show() {
    var q = deck[i];
    card.classList.remove("shown", "in"); void card.offsetWidth; card.classList.add("in");
    card.style.transform = "";
    setTags(0);
    $("qNum").textContent = (i + 1) + " / " + N;
    $("qClaim").textContent = q[0];
    bCap.disabled = bFact.disabled = false;
    live = true; t0 = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick() {
    if (!live) return;
    var left = Math.max(0, LIMIT - (performance.now() - t0));
    elTime.style.transform = "scaleX(" + (left / LIMIT) + ")";
    if (left <= 0) return answer(null);
    raf = requestAnimationFrame(tick);
  }
  function answer(sayFact) {
    if (!live) return;
    live = false; cancelAnimationFrame(raf);
    bCap.disabled = bFact.disabled = true;
    var q = deck[i], ok = sayFact === q[1], v = $("qVerdict");
    if (ok) {
      streak++; right++;
      var pts = 100 + Math.round(Math.max(0, LIMIT - (performance.now() - t0)) / 100);
      if (streak >= 3) pts *= 2;
      score += pts;
      v.textContent = "Correct  +" + pts + (streak >= 3 ? "  x2 streak" : "");
      v.className = "q-verdict ok";
    } else {
      streak = 0;
      v.textContent = sayFact === null ? "Time up" : "Not quite";
      v.className = "q-verdict no";
    }
    $("qWhy").textContent = q[2];
    card.classList.add("shown");
    var fly = sayFact === null ? 0 : sayFact ? 1 : -1;
    card.style.transform = "translateX(" + fly * 18 + "px) rotate(" + fly * 3 + "deg)";
    setTags(fly);
    dots.children[i].className = ok ? "ok" : "no";
    elScore.textContent = score; elStreak.textContent = streak;
    setTimeout(next, 2300);
  }
  function next() {
    if (!playing) return;
    i++;
    if (i >= N) return finish();
    show();
  }
  function rank() {
    if (right >= 9) return "VYZN expert";
    if (right >= 7) return "Sharp";
    if (right >= 5) return "Getting clearer";
    return "Still a bit blurry";
  }
  function start() {
    deck = shuffle(Q.slice()).slice(0, N);
    i = 0; score = 0; streak = 0; right = 0; playing = true;
    elScore.textContent = "0"; elStreak.textContent = "0";
    drawDots();
    overlay.classList.add("hide"); $("qShare").hidden = true;
    show();
  }
  function finish() {
    playing = false;
    var isBest = score > best;
    if (isBest) { best = score; elBest.textContent = best; try { localStorage.setItem("vyznQuizBest", String(best)); } catch (e) {} }
    $("qKicker").textContent = isBest ? "NEW BEST" : "QUIZ DONE";
    $("qHeadline").textContent = right + " / " + N + " right. " + rank() + ".";
    $("qMsg").textContent = score + " points. Now you know: one ₹899 lens, any compatible shades, no glue, no waiting.";
    $("qStart").textContent = "Play again";
    $("qShare").hidden = false;
    overlay.classList.remove("hide");
    if (right >= 7 && window.vyzn) { var r = card.getBoundingClientRect(); window.vyzn.confetti(r.left + r.width / 2, r.top + r.height / 2); }
  }

  /* ---------- swipe ---------- */
  var tagCap = card.querySelector(".q-cap"), tagFact = card.querySelector(".q-fact");
  function setTags(x) {
    tagFact.style.opacity = Math.max(0, Math.min(1, x));
    tagCap.style.opacity = Math.max(0, Math.min(1, -x));
  }
  var sx = 0, dx = 0, down = false;
  card.addEventListener("pointerdown", function (e) {
    if (!live) return;
    down = true; sx = e.clientX; dx = 0; card.classList.add("drag"); card.setPointerCapture(e.pointerId);
  });
  card.addEventListener("pointermove", function (e) {
    if (!down) return;
    dx = e.clientX - sx;
    card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)";
    setTags(dx / 110);
  });
  var release = function () {
    if (!down) return;
    down = false; card.classList.remove("drag");
    if (Math.abs(dx) > 110) answer(dx > 0);
    else { card.style.transform = ""; setTags(0); }
  };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  bCap.addEventListener("click", function () { answer(false); });
  bFact.addEventListener("click", function () { answer(true); });
  $("qStart").addEventListener("click", start);
  $("qShare").addEventListener("click", function () {
    var text = "I got " + right + "/10 in Fact or Cap by VYZN SWITCH (" + rank() + "). No cap. Can you beat it?";
    var url = location.href.split("#")[0] + "#quiz";
    var toast = window.vyzn ? window.vyzn.toast : function () {};
    var copy = function () {
      if (!navigator.clipboard) { toast(text); return; }
      navigator.clipboard.writeText(text + " " + url).then(function () { toast("Copied. Paste it in your group chat."); }, function () { toast(text); });
    };
    if (navigator.share) { navigator.share({ title: "Fact or Cap", text: text, url: url }).catch(function (err) { if (!err || err.name !== "AbortError") copy(); }); }
    else { copy(); }
  });
  drawDots();
})();
