// Monochrome "photographic" plates drawn on a canvas, standing in for the
// reference's grayscale photography. Every image on the site is generated
// here, so the site ships no third-party imagery.
import type { Plate } from "./site-content";

type Ctx = CanvasRenderingContext2D;

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

// Smooth value noise with fractal octaves.
function makeNoise(seed: number) {
  const r = rng(seed);
  const N = 256;
  const perm = new Uint8Array(N * 2);
  const vals = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    perm[i] = i;
    vals[i] = r();
  }
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < N; i++) perm[N + i] = perm[i];
  const at = (x: number, y: number) => vals[perm[(perm[x & 255] + y) & 255]];
  const sm = (t: number) => t * t * (3 - 2 * t);
  const n2 = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = sm(x - xi), yf = sm(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x: number, y: number, oct = 4) => {
    let v = 0, amp = 0.5, f = 1, tot = 0;
    for (let i = 0; i < oct; i++) {
      v += n2(x * f, y * f) * amp;
      tot += amp;
      amp *= 0.5;
      f *= 2;
    }
    return v / tot;
  };
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

// Adds film grain and an optional fine texture to whatever is on the canvas.
function grain(ctx: Ctx, w: number, h: number, amount: number, seed: number) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const r = rng(seed);
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

// Paints a pixel field: f returns a gray level 0..255 for each pixel.
function field(ctx: Ctx, w: number, h: number, f: (x: number, y: number) => number) {
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = f(x, y);
      const i = (y * w + x) * 4;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

const g = (v: number, a = 1) => `rgba(${v},${v},${v},${a})`;

/* ───────── Monolith: brutalist concrete blocks against a pale sky ───────── */

function monolith(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const noise = makeNoise(seed);
  const r = rng(seed + 7);

  // Overcast sky with soft cloud mass.
  field(ctx, w, h, (x, y) => {
    const t = y / h;
    const cloud = noise(x / 260, y / 140, 5);
    return 186 + t * 18 + (cloud - 0.5) * 26;
  });

  const ground = h * 0.86;
  // Blocks are [x, top, width, tone] in fractions of the canvas.
  const blocks: [number, number, number, number][] = [
    [0.06, 0.5, 0.1, 150], [0.11, 0.53, 0.04, 176],
    [0.17, 0.42, 0.08, 165], [0.22, 0.47, 0.06, 140], [0.26, 0.42, 0.08, 172],
    [0.5, 0.18, 0.04, 118], [0.54, 0.11, 0.14, 128], [0.68, 0.08, 0.1, 140],
    [0.55, 0.32, 0.25, 132],
  ];
  for (const [bx, by, bw, tone] of blocks) {
    const x = bx * w, y = by * h, ww = bw * w, hh = ground - y;
    ctx.fillStyle = g(tone);
    ctx.fillRect(x, y, ww, hh);
    // Shadowed return on the left, lit cap on top.
    ctx.fillStyle = g(tone - 38);
    ctx.fillRect(x, y, ww * 0.16, hh);
    ctx.fillStyle = g(tone + 22, 0.8);
    ctx.fillRect(x, y, ww, 3);
    // Board-marked formwork lines.
    ctx.strokeStyle = g(tone - 16, 0.35);
    ctx.lineWidth = 1;
    for (let k = x + ww * 0.16; k < x + ww; k += 9 + r() * 6) {
      ctx.beginPath();
      ctx.moveTo(k, y + 4);
      ctx.lineTo(k, ground);
      ctx.stroke();
    }
  }

  // Long horizontal slabs and cantilevers with deep shadow beneath.
  const slabs: [number, number, number, number][] = [
    [0.04, 0.66, 0.2, 0.05], [0.31, 0.6, 0.35, 0.06], [0.33, 0.7, 0.32, 0.05],
    [0.04, 0.76, 0.62, 0.03],
  ];
  for (const [sx, sy, sw, sh] of slabs) {
    const x = sx * w, y = sy * h, ww = sw * w, hh = sh * h;
    ctx.fillStyle = g(150);
    ctx.fillRect(x, y, ww, hh);
    ctx.fillStyle = g(205, 0.5);
    ctx.fillRect(x, y, ww, 2);
    const sg = ctx.createLinearGradient(0, y + hh, 0, y + hh + h * 0.05);
    sg.addColorStop(0, g(40, 0.75));
    sg.addColorStop(1, g(40, 0));
    ctx.fillStyle = sg;
    ctx.fillRect(x, y + hh, ww, h * 0.05);
  }

  // Railing posts and the base band.
  ctx.fillStyle = g(70);
  ctx.fillRect(0, ground, w, h - ground);
  ctx.fillStyle = g(95);
  ctx.fillRect(0, ground - h * 0.02, w * 0.66, h * 0.02);
  ctx.strokeStyle = g(60, 0.6);
  for (let k = w * 0.05; k < w * 0.64; k += 14) {
    ctx.beginPath();
    ctx.moveTo(k, ground - h * 0.045);
    ctx.lineTo(k, ground - h * 0.02);
    ctx.stroke();
  }

  // Weathered concrete texture over the whole image.
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i] > 178 && y < ground * 0.9) continue;
      const n = (noise(x / 9, y / 9, 3) - 0.5) * 34 + (noise(x / 60, y / 30, 2) - 0.5) * 22;
      d[i] += n;
      d[i + 1] += n;
      d[i + 2] += n;
    }
  }
  ctx.putImageData(img, 0, 0);
  grain(ctx, w, h, 22, seed);
  return c;
}

/* ───────── Towers: dark glass facades with window grids ───────── */

function towers(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const r = rng(seed);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, g(150));
  sky.addColorStop(1, g(90));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const cols: [number, number, number, number][] = [
    [0, 0, 0.28, 34], [0.34, 0.24, 0.32, 28], [0.58, 0.08, 0.1, 44],
    [0.66, 0.1, 0.2, 30], [0.86, 0, 0.14, 38], [0.27, 0.32, 0.1, 22],
  ];
  for (const [cx, cy, cw, tone] of cols) {
    const x = cx * w, y = cy * h, ww = cw * w;
    ctx.fillStyle = g(tone);
    ctx.fillRect(x, y, ww, h - y);
    const cell = 14 + Math.floor(r() * 8);
    for (let yy = y + 8; yy < h; yy += cell) {
      for (let xx = x + 6; xx < x + ww - cell * 0.5; xx += cell) {
        const lit = r();
        ctx.fillStyle = g(tone + 18 + lit * 26, 0.9);
        ctx.fillRect(xx, yy, cell - 4, cell - 5);
      }
    }
    // Vertical mullion fins.
    for (let k = 0; k < 6; k++) {
      const fx = x + r() * ww;
      ctx.fillStyle = g(tone + 60 + r() * 50, 0.55);
      ctx.fillRect(fx, y, 3 + r() * 6, h - y);
    }
  }
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.75);
  vg.addColorStop(0, g(0, 0));
  vg.addColorStop(1, g(0, 0.55));
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
  grain(ctx, w, h, 26, seed);
  return c;
}

/* ───────── Contour: shaded terrain with survey contour lines ───────── */

function contour(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const noise = makeNoise(seed);
  const H = (x: number, y: number) => noise(x / 320, y / 320, 4);
  field(ctx, w, h, (x, y) => {
    const v = H(x, y);
    const dx = H(x + 1, y) - H(x - 1, y);
    const dy = H(x, y + 1) - H(x, y - 1);
    const shade = 0.5 + (dx * -1 + dy * -0.7) * 90;
    const band = Math.abs(((v * 18) % 1) - 0.5);
    const line = band > 0.465 ? -60 : 0;
    const major = Math.abs(((v * 5.2) % 1) - 0.5) > 0.485 ? -40 : 0;
    return Math.max(0, Math.min(255, 120 + v * 90 + (shade - 0.5) * 110 + line + major));
  });
  grain(ctx, w, h, 20, seed);
  return c;
}

/* ───────── Signal: a phone sending a payment as concentric waves ───────── */

function signal(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const ox = w * 0.62, oy = h * 0.5;
  field(ctx, w, h, (x, y) => {
    const d = Math.hypot(x - ox, y - oy);
    const ring = Math.cos(d / 9) * 0.5 + 0.5;
    const fade = Math.max(0, 1 - d / (w * 0.75));
    return 46 + ring * 70 * fade + (y / h) * 18;
  });
  // Phone body.
  const pw = w * 0.16, ph = pw * 2;
  const px = ox - pw / 2, py = oy - ph / 2;
  ctx.fillStyle = g(22);
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pw * 0.14);
  ctx.fill();
  ctx.strokeStyle = g(170);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = g(205);
  ctx.beginPath();
  ctx.roundRect(px + pw * 0.08, py + ph * 0.06, pw * 0.84, ph * 0.86, pw * 0.06);
  ctx.fill();
  // A simple checkmark tile on screen.
  ctx.fillStyle = g(60);
  ctx.beginPath();
  ctx.arc(ox, oy - ph * 0.08, pw * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = g(230);
  ctx.lineWidth = pw * 0.04;
  ctx.beginPath();
  ctx.moveTo(ox - pw * 0.09, oy - ph * 0.08);
  ctx.lineTo(ox - pw * 0.02, oy - ph * 0.02);
  ctx.lineTo(ox + pw * 0.1, oy - ph * 0.14);
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = g(150 - i * 20);
    ctx.fillRect(px + pw * 0.2, oy + ph * (0.12 + i * 0.07), pw * (0.6 - i * 0.12), ph * 0.025);
  }
  // A card leaning in from the left.
  ctx.save();
  ctx.translate(w * 0.3, h * 0.62);
  ctx.rotate(-0.22);
  ctx.fillStyle = g(150);
  ctx.beginPath();
  ctx.roundRect(-w * 0.14, -w * 0.09, w * 0.28, w * 0.18, 10);
  ctx.fill();
  ctx.fillStyle = g(120);
  ctx.fillRect(-w * 0.14, -w * 0.05, w * 0.28, w * 0.035);
  ctx.fillStyle = g(195);
  ctx.fillRect(-w * 0.11, w * 0.02, w * 0.05, w * 0.035);
  ctx.restore();
  grain(ctx, w, h, 24, seed);
  return c;
}

/* ───────── Chain: linked isometric blocks ───────── */

function chain(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const r = rng(seed);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, g(212));
  bg.addColorStop(1, g(176));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const s = w * 0.07;
  const nodes: [number, number][] = [];
  for (let i = 0; i < 7; i++) {
    const x = w * (0.12 + i * 0.13);
    const y = h * (0.5 + Math.sin(i * 1.3 + seed) * 0.22);
    nodes.push([x, y]);
  }
  ctx.strokeStyle = g(60, 0.8);
  ctx.lineWidth = 3;
  ctx.beginPath();
  nodes.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  for (const [x, y] of nodes) {
    const k = 0.8 + r() * 0.5;
    const a = s * k;
    // Top, left and right faces of a cube.
    ctx.fillStyle = g(232);
    ctx.beginPath();
    ctx.moveTo(x, y - a);
    ctx.lineTo(x + a * 0.87, y - a * 0.5);
    ctx.lineTo(x, y);
    ctx.lineTo(x - a * 0.87, y - a * 0.5);
    ctx.fill();
    ctx.fillStyle = g(120);
    ctx.beginPath();
    ctx.moveTo(x - a * 0.87, y - a * 0.5);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + a);
    ctx.lineTo(x - a * 0.87, y + a * 0.5);
    ctx.fill();
    ctx.fillStyle = g(78);
    ctx.beginPath();
    ctx.moveTo(x + a * 0.87, y - a * 0.5);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + a);
    ctx.lineTo(x + a * 0.87, y + a * 0.5);
    ctx.fill();
    const sh = ctx.createRadialGradient(x, y + a * 1.3, 2, x, y + a * 1.3, a * 1.2);
    sh.addColorStop(0, g(40, 0.35));
    sh.addColorStop(1, g(40, 0));
    ctx.fillStyle = sh;
    ctx.fillRect(x - a * 1.3, y + a, a * 2.6, a * 0.7);
  }
  grain(ctx, w, h, 22, seed);
  return c;
}

/* ───────── Ledger: a trading-floor style chart ───────── */

function ledger(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const r = rng(seed);
  ctx.fillStyle = g(36);
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = g(70, 0.6);
  ctx.lineWidth = 1;
  for (let y = h * 0.1; y < h; y += h * 0.1) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  let v = h * 0.6;
  const n = 34;
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const o = v;
    v = Math.max(h * 0.15, Math.min(h * 0.85, v + (r() - 0.56) * h * 0.09));
    const top = Math.min(o, v), bot = Math.max(o, v);
    ctx.fillStyle = g(o > v ? 215 : 120);
    ctx.fillRect(i * bw + bw * 0.2, top, bw * 0.6, Math.max(3, bot - top));
    ctx.fillStyle = g(150);
    ctx.fillRect(i * bw + bw * 0.48, top - r() * 20, 1.5, bot - top + r() * 40);
    // Volume bars along the bottom.
    ctx.fillStyle = g(80);
    ctx.fillRect(i * bw + bw * 0.2, h - r() * h * 0.14, bw * 0.6, h);
  }
  grain(ctx, w, h, 22, seed);
  return c;
}

/* ───────── Lab: wave interference from three sources ───────── */

function lab(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const r = rng(seed);
  const src = [0, 1, 2].map(() => [r() * w, r() * h] as const);
  field(ctx, w, h, (x, y) => {
    let s = 0;
    for (const [sx, sy] of src) s += Math.sin(Math.hypot(x - sx, y - sy) / 7);
    return 110 + s * 38;
  });
  grain(ctx, w, h, 20, seed);
  return c;
}

/* ───────── Grid: fingerprint ridges, for security ───────── */

function fingerprint(w: number, h: number, seed: number) {
  const [c, ctx] = canvas(w, h);
  const noise = makeNoise(seed);
  const cx = w * 0.55, cy = h * 0.55;
  field(ctx, w, h, (x, y) => {
    const dx = (x - cx) / 1.0, dy = (y - cy) / 1.35;
    const d = Math.hypot(dx, dy) + noise(x / 60, y / 60, 3) * 40;
    const ridge = Math.sin(d / 4.2) * 0.5 + 0.5;
    const fade = Math.max(0, 1 - Math.hypot(x - cx, y - cy) / (w * 0.5));
    return 205 - ridge * 120 * fade - (1 - fade) * 10;
  });
  grain(ctx, w, h, 22, seed);
  return c;
}

const painters: Record<Plate, (w: number, h: number, seed: number) => HTMLCanvasElement> = {
  monolith,
  towers,
  contour,
  signal,
  chain,
  ledger,
  lab,
  grid: fingerprint,
};

const cache = new Map<string, string>();

export function paintPlate(kind: Plate, seed = 1, w = 1200, h = 800): string {
  const key = `${kind}:${seed}:${w}x${h}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const url = painters[kind](w, h, seed).toDataURL("image/jpeg", 0.86);
  cache.set(key, url);
  return url;
}
