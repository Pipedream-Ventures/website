(function () {
  var canvas = document.getElementById("whiteboard-bg");
  var stage = document.querySelector(".hero--viewport");
  if (!canvas || !stage) return;

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0;
  var h = 0;
  var STEP = 24;
  var pointer = { x: -9999, y: -9999, active: false };
  var strokes = [];
  var activeStroke = null;
  var pulses = [];
  var lastPulse = 0;

  function resize() {
    var rect = stage.getBoundingClientRect();
    w = Math.max(1, Math.floor(rect.width));
    h = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function sealCenter() {
    var seal = stage.querySelector(".hero-frame");
    if (!seal) return { x: w * 0.72, y: h * 0.5 };
    var sr = stage.getBoundingClientRect();
    var r = seal.getBoundingClientRect();
    return {
      x: r.left - sr.left + r.width / 2,
      y: r.top - sr.top + r.height / 2
    };
  }

  function spawnPulse(now, origin) {
    var c = origin || sealCenter();
    pulses.push({ x: c.x, y: c.y, start: now, maxR: Math.hypot(w, h) * 0.72 });
    if (pulses.length > 3) pulses.shift();
  }

  function drawFrame(now) {
    ctx.clearRect(0, 0, w, h);

    if (!reduced && now - lastPulse > 5400) {
      lastPulse = now;
      spawnPulse(now);
    }

    // Active radial vinyl ripples
    pulses = pulses.filter(function (p) { return now - p.start < 4200; });

    // Living 24px architectural dot matrix
    var offsetX = 12;
    var offsetY = 12;
    for (var y = offsetY; y < h; y += STEP) {
      for (var x = offsetX; x < w; x += STEP) {
        var boost = 0;

        // Subtle cursor cobalt proximity glow
        if (!reduced && pointer.active) {
          var dx = x - pointer.x;
          var dy = y - pointer.y;
          var d = Math.hypot(dx, dy);
          if (d < 130) {
            boost = Math.max(boost, (1 - d / 130) * 0.75);
          }
        }

        // Subtle radial vinyl groove wave from the seal
        for (var i = 0; i < pulses.length; i++) {
          var p = pulses[i];
          var prog = (now - p.start) / 4200;
          var waveR = 120 + prog * p.maxR;
          var dist = Math.hypot(x - p.x, y - p.y);
          var band = Math.abs(dist - waveR);
          if (band < 46) {
            var fade = Math.sin(prog * Math.PI);
            var waveBoost = (1 - band / 46) * fade * 0.42;
            boost = Math.max(boost, waveBoost);
          }
        }

        var radius = 1.05 + boost * 1.15;
        if (boost > 0.03) {
          var rCol = Math.round(215 + (37 - 215) * boost);
          var gCol = Math.round(220 + (99 - 220) * boost);
          var bCol = Math.round(228 + (235 - 228) * boost);
          ctx.fillStyle = "rgba(" + rCol + "," + gCol + "," + bCol + "," + (0.78 + boost * 0.22).toFixed(2) + ")";
        } else {
          ctx.fillStyle = "#d7dce4";
        }
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle fading freehand dry-erase marker strokes drawn by visitors
    strokes = strokes.filter(function (s) { return s.drawing || (now - s.ended < 5200); });
    for (var sIdx = 0; sIdx < strokes.length; sIdx++) {
      var st = strokes[sIdx];
      if (st.points.length < 2) continue;
      var alpha = st.drawing ? 0.52 : Math.max(0, 0.52 * (1 - (now - st.ended) / 5200));
      ctx.save();
      ctx.strokeStyle = "rgba(37, 99, 235, " + alpha.toFixed(3) + ")";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (var k = 1; k < st.points.length - 1; k++) {
        var mx = (st.points[k].x + st.points[k + 1].x) / 2;
        var my = (st.points[k].y + st.points[k + 1].y) / 2;
        ctx.quadraticCurveTo(st.points[k].x, st.points[k].y, mx, my);
      }
      var last = st.points[st.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    }

    if (!reduced || strokes.length) {
      window.requestAnimationFrame(drawFrame);
    }
  }

  function localPos(e) {
    var r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  stage.addEventListener("pointermove", function (e) {
    var pos = localPos(e);
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;
    if (activeStroke) {
      var prev = activeStroke.points[activeStroke.points.length - 1];
      if (!prev || Math.hypot(pos.x - prev.x, pos.y - prev.y) > 3) {
        activeStroke.points.push(pos);
      }
    }
  });

  stage.addEventListener("pointerleave", function () {
    pointer.active = false;
    finishStroke();
  });

  stage.addEventListener("pointerdown", function (e) {
    if (e.button !== 0 || !e.isPrimary || e.target.closest("dialog")) return;
    if (e.target.closest("a, button, input, textarea, .hero-seal-btn, h1, p, .hero-meta")) return;
    e.preventDefault();
    var pos = localPos(e);
    activeStroke = { points: [pos], drawing: true, ended: 0 };
    strokes.push(activeStroke);
    if (reduced && strokes.length === 1) window.requestAnimationFrame(drawFrame);
  });

  function finishStroke() {
    if (activeStroke) {
      activeStroke.drawing = false;
      activeStroke.ended = performance.now();
      activeStroke = null;
    }
  }
  window.addEventListener("pointerup", finishStroke);
  window.addEventListener("pointercancel", finishStroke);

  // Tactile turntable spin + cobalt ripple on clicking the vinyl seal
  var sealBtn = stage.querySelector(".hero-seal-btn");
  if (sealBtn) {
    var spinCount = 0;
    sealBtn.addEventListener("click", function () {
      spinCount += 1;
      sealBtn.style.setProperty("--seal-rot", (spinCount * 360) + "deg");
      if (!reduced) spawnPulse(performance.now());
    });
  }

  resize();
  window.addEventListener("resize", function () {
    resize();
    if (reduced && !strokes.length) drawFrame(performance.now());
  });

  if (reduced) {
    drawFrame(performance.now());
  } else {
    lastPulse = performance.now() - 3600;
    window.requestAnimationFrame(drawFrame);
  }
})();
