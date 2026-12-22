// The county road at dusk. Drawn once into layers; only headlights, haze and the nearest corn move.
export function road(cv) {
  const x = cv.getContext('2d'); let W, H, sky, corn, t0 = performance.now(), vis = 1, on = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  function build() {
    const d = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d); seed = 7;
    const hz = H * 0.56, cx = W * 0.62; sky = layer(); let g = sky.getContext('2d');
    let gr = g.createLinearGradient(0, 0, 0, hz); [[0, '#080b16'], [0.45, '#131a31'], [0.72, '#33304f'], [0.88, '#7a4a4d'], [0.97, '#c9803f'], [1, '#e8b25d']].forEach((s) => gr.addColorStop(...s)); g.fillStyle = gr; g.fillRect(0, 0, W, hz + 2);
    for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(255,245,225,${rnd() * 0.5})`; g.fillRect(rnd() * W, rnd() * hz * 0.55, 1.3 * d, 1.3 * d); }
    for (let i = 0; i < 16; i++) { const y = hz * (0.6 + rnd() * 0.33); g.fillStyle = `rgba(20,20,42,${0.12 + rnd() * 0.2})`; g.beginPath(); g.ellipse(rnd() * W, y, W * (0.1 + rnd() * 0.22), H * (0.004 + rnd() * 0.012), 0, 0, 7); g.fill(); }
    // far treeline, silo, house
    g.fillStyle = '#0d0f1b'; g.beginPath(); g.moveTo(0, hz + 3); for (let i = 0; i <= 160; i++) g.lineTo(W * i / 160, hz - H * (0.006 + 0.016 * Math.abs(Math.sin(i * 0.37) * Math.sin(i * 0.11 + 2)) + rnd() * 0.005)); g.lineTo(W, hz + 3); g.fill();
    const fx = W * 0.84, u = H * 0.001; g.fillRect(fx, hz - 42 * u, 40 * u, 44 * u); g.beginPath(); g.moveTo(fx - 5 * u, hz - 41 * u); g.lineTo(fx + 20 * u, hz - 64 * u); g.lineTo(fx + 45 * u, hz - 41 * u); g.fill(); g.fillRect(fx + 62 * u, hz - 88 * u, 19 * u, 90 * u); g.beginPath(); g.arc(fx + 71.5 * u, hz - 88 * u, 9.5 * u, Math.PI, 0); g.fill(); g.fillStyle = '#ffd98a'; g.fillRect(fx + 9 * u, hz - 27 * u, 6 * u, 8 * u);
    // ground and gravel
    gr = g.createLinearGradient(0, hz, 0, H); gr.addColorStop(0, '#15131d'); gr.addColorStop(1, '#05060a'); g.fillStyle = gr; g.fillRect(0, hz, W, H - hz);
    gr = g.createLinearGradient(0, hz, 0, H); gr.addColorStop(0, '#6b5646'); gr.addColorStop(0.25, '#33303a'); gr.addColorStop(1, '#14151d'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx - W * 0.004, hz); g.lineTo(cx + W * 0.004, hz); g.lineTo(cx + W * 0.3, H); g.lineTo(cx - W * 0.34, H); g.fill();
    for (let i = 0; i < 1500; i++) { const k = Math.pow(rnd(), 2), y = hz + (H - hz) * k, w = W * (0.004 + 0.3 * k); g.fillStyle = `rgba(${rnd() > 0.5 ? '210,185,150' : '0,0,0'},${0.03 + rnd() * 0.12})`; g.fillRect(cx - w + rnd() * w * 1.95, y, 1 + 5 * k * d, 1 + 1.6 * k * d); }
    // utility poles
    g.strokeStyle = '#0a0b14'; const P = []; for (let i = 0; i < 8; i++) { const k = 1 / (1 + i * 0.95), px = cx - W * (0.012 + 0.47 * k), base = hz + (H - hz) * 0.62 * k, top = hz - H * 0.46 * k; g.lineWidth = Math.max(1, 7 * k * d); g.beginPath(); g.moveTo(px, base); g.lineTo(px, top); g.moveTo(px - W * 0.03 * k, top + H * 0.03 * k); g.lineTo(px + W * 0.03 * k, top + H * 0.03 * k); g.stroke(); P.push([px, top + H * 0.03 * k, k]); }
    g.lineWidth = 1.1 * d; for (const s of [-1, 1]) for (let i = 0; i < P.length - 1; i++) { const [a, b, k] = P[i], [e, f, m] = P[i + 1]; g.beginPath(); g.moveTo(a + s * W * 0.028 * k, b); g.quadraticCurveTo((a + e) / 2, (b + f) / 2 + H * 0.05 * k, e + s * W * 0.028 * m, f); g.stroke(); }
    // corn, back to front
    corn = []; for (let r = 0; r < 9; r++) { const k = Math.pow((r + 1) / 9, 1.9), c = layer(), q = c.getContext('2d'), y = hz + (H - hz) * 0.95 * k, h = H * (0.03 + 0.42 * k), step = Math.max(3 * d, W * 0.022 * k), tone = 12 + 18 * (1 - k); q.lineCap = 'round';
      for (let px = -step; px < W + step; px += step * (0.6 + rnd() * 0.6)) { const L = cx - W * (0.01 + 0.35 * k), R = cx + W * (0.01 + 0.31 * k); if (px > L && px < R) continue; const hh = h * (0.75 + rnd() * 0.35), rim = rnd() > 0.55; q.strokeStyle = rim ? `rgb(${tone + 34 * (1 - k * 0.6)},${tone + 22 * (1 - k * 0.6)},${tone + 8})` : `rgb(${tone},${tone + 2},${tone + 7})`; q.lineWidth = Math.max(1, 5 * k * d); q.beginPath(); q.moveTo(px, y + h * 0.3); q.lineTo(px + (rnd() - 0.5) * step * 0.4, y - hh * 0.72); q.stroke();
        for (let l = 0; l < 5; l++) { const ly = y + h * 0.1 - hh * (0.12 + l * 0.17), s = rnd() > 0.5 ? 1 : -1, len = step * (0.9 + rnd() * 1.1); q.lineWidth = Math.max(1, 6 * k * d); q.beginPath(); q.moveTo(px, ly); q.quadraticCurveTo(px + s * len * 0.6, ly - hh * 0.16, px + s * len, ly + hh * 0.03); q.stroke(); }
        q.lineWidth = Math.max(1, 1.6 * k * d); for (let l = -2; l <= 2; l++) { q.beginPath(); q.moveTo(px, y - hh * 0.7); q.lineTo(px + l * step * 0.11, y - hh * 0.93); q.stroke(); } }
      corn.push([c, k]); }
    draw(performance.now());
  }
  function draw(n) {
    const t = still ? 9 : (n - t0) / 1000, hz = H * 0.56, cx = W * 0.62; x.globalCompositeOperation = 'source-over'; x.drawImage(sky, 0, 0);
    const p = Math.min(1, (t % 46) / 40), k = Math.pow(p, 3) * 0.16 + 0.002, y = hz + (H - hz) * k, sp = W * (0.0018 + 0.12 * k), r = H * (0.004 + 0.05 * k), fade = t % 46 > 40 ? 1 - (t % 46 - 40) / 3 : Math.min(1, (t % 46) / 3);
    corn.forEach(([c, m], i) => { if (i === 4 && fade > 0) lights(cx, y, sp, r, fade); const s = still ? 0 : Math.sin(t * 0.7 + i * 0.8) * m * W * 0.0035; x.drawImage(c, s, 0); });
  }
  function lights(cx, y, sp, r, a) {
    x.globalCompositeOperation = 'lighter'; for (const s of [-1, 1]) { const g = x.createRadialGradient(cx + s * sp, y, 0, cx + s * sp, y, r * 7); g.addColorStop(0, `rgba(255,238,200,${0.95 * a})`); g.addColorStop(0.1, `rgba(255,222,160,${0.45 * a})`); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(cx + s * sp - r * 7, y - r * 7, r * 14, r * 14); }
    const g = x.createLinearGradient(0, y, 0, y + r * 26); g.addColorStop(0, `rgba(255,220,160,${0.16 * a})`); g.addColorStop(1, 'rgba(255,220,160,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(cx - sp, y); x.lineTo(cx + sp, y); x.lineTo(cx + sp + r * 14, y + r * 26); x.lineTo(cx - sp - r * 14, y + r * 26); x.fill(); x.globalCompositeOperation = 'source-over';
  }
  let last = 0; const loop = (n) => { if (on && !document.hidden && n - last > 32) { last = n; draw(n); } if (!still) requestAnimationFrame(loop); };
  addEventListener('resize', build); build(); requestAnimationFrame(loop);
  return { show(v) { on = v; cv.classList.toggle('dim', !v); } };
}
