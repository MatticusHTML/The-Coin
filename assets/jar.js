// A small shake-able jar of coins. One coin per playable game.
// Plain canvas and simple circle physics, no libraries.
//
// Drag inside the jar to stir the coins. Tap a coin to open its game.
// On a phone, tilt the device (after pressing Shake once on iPhone, which
// asks permission) and the coins slide with it.

const W = 260;          // canvas size in CSS pixels
const H = 340;
const BODY = { l: 22, r: 238, t: 78, b: 314 };   // inner glass, where coin centers can go (after radius)
const R = 27;           // coin radius
const GRAVITY = 1500;   // px per second squared
const BOUNCE = 0.38;
const SUBSTEPS = 2;

export function mountJar(canvas, coins, onOpen) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gx = 0;           // gravity direction, (0, 1) is straight down
  let gy = 1;
  let raf = 0;
  let last = 0;
  let calm = 0;
  let tilting = false;

  const span = BODY.r - BODY.l - 2 * R;
  const items = coins.map((c, i) => {
    const img = new Image();
    img.onload = wake;
    img.src = c.img;
    const col = i % 4;
    const row = Math.floor(i / 4);
    return {
      ...c,
      img,
      // Reduced motion: coins start resting on the floor. Otherwise they drop in.
      x: reduced ? BODY.l + R + col * 2 * R : BODY.l + R + ((i * 0.618) % 1) * span,
      y: reduced ? BODY.b - R - row * 2 * R : BODY.t + R + 4,
      vx: reduced ? 0 : (Math.random() - 0.5) * 120,
      vy: 0,
      a: Math.random() * Math.PI * 2,
      w: 0,
    };
  });

  // ---------- physics ----------

  function walls(c) {
    if (c.x < BODY.l + R) {
      c.x = BODY.l + R;
      if (c.vx < 0) c.vx = c.vx < -60 ? -c.vx * BOUNCE : 0;
      c.w += (c.vy / R - c.w) * 0.25;
    } else if (c.x > BODY.r - R) {
      c.x = BODY.r - R;
      if (c.vx > 0) c.vx = c.vx > 60 ? -c.vx * BOUNCE : 0;
      c.w += (-c.vy / R - c.w) * 0.25;
    }
    if (c.y > BODY.b - R) {
      c.y = BODY.b - R;
      if (c.vy > 0) c.vy = c.vy > 60 ? -c.vy * BOUNCE : 0;
      c.vx *= 0.995;
      c.w += (c.vx / R - c.w) * 0.25;
    } else if (c.y < BODY.t + R) {
      c.y = BODY.t + R;
      if (c.vy < 0) c.vy = c.vy < -60 ? -c.vy * BOUNCE : 0;
      c.w += (-c.vx / R - c.w) * 0.25;
    }
  }

  function pair(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy);
    const min = 2 * R;
    if (d >= min) return;
    const nx = d < 0.001 ? 1 : dx / d;
    const ny = d < 0.001 ? 0 : dy / d;
    const push = (min - d) / 2;
    a.x -= nx * push; a.y -= ny * push;
    b.x += nx * push; b.y += ny * push;
    const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;   // closing speed, negative = approaching
    if (rv < 0) {
      // Hard hits bounce, gentle contact (resting in a pile) does not.
      const j = (-(rv < -80 ? 1 + BOUNCE : 1) * rv) / 2;
      a.vx -= j * nx; a.vy -= j * ny;
      b.vx += j * nx; b.vy += j * ny;
    }
    const slide = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;   // gives a little spin when coins rub
    a.w += (slide / R) * 0.1;
    b.w += (slide / R) * 0.1;
  }

  function step(dt) {
    for (const c of items) {
      c.vx += gx * GRAVITY * dt;
      c.vy += gy * GRAVITY * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.a += c.w * dt;
      c.vx *= 1 - 0.2 * dt;
      c.vy *= 1 - 0.2 * dt;
      c.w *= 1 - 0.6 * dt;
      walls(c);
    }
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) pair(items[i], items[j]);
      }
    }
    for (const c of items) walls(c);
  }

  function quiet() {
    return items.every((c) => c.vx * c.vx + c.vy * c.vy < 1600 && Math.abs(c.w) * R < 40);
  }

  // ---------- loop (sleeps when everything has settled) ----------

  function wake() {
    calm = 0;
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    for (let s = 0; s < SUBSTEPS; s++) step(dt / SUBSTEPS);
    draw();
    calm = quiet() ? calm + 1 : 0;
    raf = calm > 45 ? 0 : requestAnimationFrame(frame);
  }

  // ---------- drawing ----------

  function jarPath() {
    ctx.beginPath();
    ctx.moveTo(56, 30);
    ctx.lineTo(204, 30);
    ctx.lineTo(204, 54);
    ctx.bezierCurveTo(204, 70, 246, 66, 246, 98);
    ctx.lineTo(246, 292);
    ctx.quadraticCurveTo(246, 322, 214, 322);
    ctx.lineTo(46, 322);
    ctx.quadraticCurveTo(14, 322, 14, 292);
    ctx.lineTo(14, 98);
    ctx.bezierCurveTo(14, 66, 56, 70, 56, 54);
    ctx.closePath();
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // floor shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(W / 2, 330, 104, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // glass, back
    jarPath();
    ctx.fillStyle = 'rgba(237,234,251,0.05)';
    ctx.fill();

    // coins
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    for (const c of items) {
      if (!c.img.complete || !c.img.naturalWidth) continue;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.a);
      ctx.drawImage(c.img, -R, -R, 2 * R, 2 * R);
      ctx.restore();
    }
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // glass, front: edge and a soft highlight
    jarPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(237,234,251,0.38)';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(30, 112);
    ctx.lineTo(30, 270);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.stroke();

    // lid
    roundedRect(46, 8, 168, 24, 5);
    ctx.fillStyle = '#1F1B33';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(242,184,75,0.75)';
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(242,184,75,0.3)';
    for (let x = 62; x < 205; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, 26);
      ctx.stroke();
    }
  }

  // ---------- pointer: stir, tap a coin to open it ----------

  function local(e) {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
  }

  function coinAt(p) {
    for (let i = items.length - 1; i >= 0; i--) {
      if (Math.hypot(items[i].x - p.x, items[i].y - p.y) <= R) return items[i];
    }
    return null;
  }

  let drag = null;

  canvas.addEventListener('pointerdown', (e) => {
    const p = local(e);
    drag = { start: p, last: p, t0: e.timeStamp, tl: e.timeStamp, moved: false };
    canvas.setPointerCapture(e.pointerId);
    wake();
  });

  canvas.addEventListener('pointermove', (e) => {
    const p = local(e);
    if (!drag) {
      canvas.style.cursor = coinAt(p) ? 'pointer' : 'default';
      return;
    }
    if (Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 8) drag.moved = true;
    const secs = Math.max(e.timeStamp - drag.tl, 8) / 1000;
    const vx = Math.max(-1200, Math.min(1200, (p.x - drag.last.x) / secs));
    const vy = Math.max(-1200, Math.min(1200, (p.y - drag.last.y) / secs));
    for (const c of items) {
      if (Math.hypot(c.x - p.x, c.y - p.y) < R + 16) {
        c.vx = c.vx * 0.5 + vx * 0.5;
        c.vy = c.vy * 0.5 + vy * 0.5;
      }
    }
    drag.last = p;
    drag.tl = e.timeStamp;
    wake();
  });

  canvas.addEventListener('pointerup', (e) => {
    if (drag && !drag.moved && e.timeStamp - drag.t0 < 450) {
      const c = coinAt(drag.start);
      if (c) onOpen(c);
      else jostle();
    }
    drag = null;
  });

  canvas.addEventListener('pointercancel', () => { drag = null; });

  // ---------- public controls ----------

  function jostle() {
    for (const c of items) c.vy -= 260 + Math.random() * 160;
    wake();
  }

  function shake() {
    for (const c of items) {
      c.vy -= 700 + Math.random() * 500;
      c.vx += (Math.random() - 0.5) * 900;
      c.w += (Math.random() - 0.5) * 14;
    }
    wake();
  }

  function onTilt(e) {
    if (e.gamma == null) return;   // desktop browsers send empty readings
    const g = (Math.max(-80, Math.min(80, e.gamma)) * Math.PI) / 180;
    const nx = Math.sin(g);
    const ny = Math.max(0.2, Math.cos(g));
    if (Math.abs(nx - gx) > 0.03 || Math.abs(ny - gy) > 0.03) {
      gx = nx;
      gy = ny;
      wake();
    }
  }

  async function enableTilt() {
    if (tilting) return;
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        if ((await DOE.requestPermission()) !== 'granted') return;
      } catch {
        return;
      }
    }
    window.addEventListener('deviceorientation', onTilt);
    tilting = true;
  }

  wake();
  return { shake, enableTilt };
}
