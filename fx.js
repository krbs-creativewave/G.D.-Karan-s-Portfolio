const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; };
window.ART = t => {
  const h = [...t].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h},85%,48%)"/><stop offset="1" stop-color="hsl(${(h + 110) % 360},85%,16%)"/></linearGradient><rect width="640" height="400" fill="url(#g)"/><circle cx="500" cy="90" r="150" fill="#fff" opacity=".14"/><text x="320" y="212" fill="#fff" font-family="sans-serif" font-weight="800" font-size="${Math.min(40, 1000 / t.length)}" text-anchor="middle">${t.replace(/[<&]/g, '')}</text></svg>`);
};
document.body.append(el('<div id="wipe"><i></i><i></i><i></i></div>'), el('<div id="glow"></div>'), el('<canvas id="fx"></canvas>'));

let wt; window.wipe = cb => { if (RM) return cb(); const w = $('#wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); clearTimeout(wt); wt = setTimeout(cb, 520); };

let spin, ang = 0, vel = .18, down = null, moved = 0;
function enhance() {
  if ($('.bands', view)) return;
  $$('h1', view).forEach(h => {
    let n = 0; h.setAttribute('aria-label', h.textContent);
    (h.children.length ? [...h.children] : [h]).forEach(line => line.innerHTML = line.textContent.split(' ').map(w =>
      `<span class="wd">${[...w].map(c => `<span class="ch" style="--d:${n++ * 45}ms">${c}</span>`).join('')}</span>`).join(' '));
  });
  spin = null;
  if (!$('a.main[href="#contact"]', view)) return;
  const words = 'Thumbnails ✦ Reels ✦ Brand identity ✦ Motion ✦ Posters ✦ '.repeat(3);
  const items = PROJECTS.filter(p => p.c !== 'brand').slice(0, 10).map((p, i) => `<button data-p="${PROJECTS.indexOf(p)}" style="transform:rotateY(${i * 36}deg) translateZ(390px)">${img(p.v[0][1], p.t)}</button>`).join('');
  $('.hero', view).after(
    el(`<div class="bands" aria-hidden="true"><div class="band"><div><span>${words}</span><span>${words}</span></div></div><div class="band alt"><div><span>${words}</span><span>${words}</span></div></div></div>`),
    el(`<section><h2>Ghumao aur kholo</h2><p>Drag to spin. Tap a poster to open it.</p><div class="ring"><div class="spin">${items}</div></div></section>`));
  spin = $('.spin', view);
}
new MutationObserver(enhance).observe(view, { childList: true }); enhance();

addEventListener('pointerdown', e => {
  if (e.target.closest('.ring')) { down = e.clientX; moved = 0; }
  else if (!e.target.closest('a,button,label,input,select,textarea,dialog,.card')) boom(e.clientX, e.clientY);
});
addEventListener('pointermove', e => {
  if (down !== null) { const d = (e.clientX - down) * .3; ang += d; vel = d; moved += Math.abs(d); down = e.clientX; }
  mx = e.clientX; my = e.clientY; $('#glow').style.transform = `translate(${mx}px,${my}px)`;
  const c = e.target.closest?.('.card'); if (c) {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 16 + 'deg');
  }
});
['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => down = null));
addEventListener('click', e => { if (moved > 3 && e.target.closest('.ring')) e.stopPropagation(); }, true);

// sparks + blast
const cv = $('#fx'), g = cv.getContext('2d'), COL = ['#7C5CFF', '#3D9BFF', '#FF8A3D', '#F2EFE9'];
let W, H, mx = -999, my = -999, bits = [];
const size = () => { const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', size); size();
const dots = Array.from({ length: 55 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, c: COL[i % 4] }));
function boom(x, y) {
  if (RM) return;
  for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, s = Math.random() * 9 + 2; bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, life: 60, c: COL[i % 4], r: Math.random() * 4 + 2 }); }
  bits.push({ x, y, vx: 0, vy: -1.2, life: 55, c: '#FF8A3D', t: ['DHAMAKA!', 'BOOM!', 'WOW!', 'CLICK!'][Math.random() * 4 | 0] });
}
(function loop() {
  if (spin) { if (down === null) { if (!RM) ang += vel; vel += (.18 - vel) * .03; } spin.style.transform = `translateZ(-390px) rotateY(${ang}deg)`; }
  g.clearRect(0, 0, W, H);
  if (!RM) dots.forEach(p => { p.y -= p.r * .25; const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 110) { p.x += dx / d * 3; p.y += dy / d * 3; } if (p.y < 0) { p.y = H; p.x = Math.random() * W; } g.globalAlpha = .6; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.r * 2, p.r * 2); });
  bits = bits.filter(b => b.life-- > 0);
  bits.forEach(b => {
    b.x += b.vx; b.y += b.vy; if (!b.t) b.vy += .25; g.globalAlpha = Math.min(1, b.life / 25); g.fillStyle = b.c;
    if (b.t) { g.font = "800 34px 'Bricolage Grotesque',sans-serif"; g.textAlign = 'center'; g.fillText(b.t, b.x, b.y); } else g.fillRect(b.x, b.y, b.r, b.r * 1.8);
  });
  requestAnimationFrame(loop);
})();

if (!RM) {
  const boot = el('<div id="boot"><b>0%</b><span>Rendering CreativeWave</span></div>'); document.body.append(boot); const t0 = performance.now();
  (function tick(t) {
    const k = Math.min(1, Math.max(0, (t - t0) / 1200)); $('b', boot).textContent = (k * 100 | 0) + '%';
    if (k < 1) requestAnimationFrame(tick); else { boot.classList.add('done'); setTimeout(() => boot.remove(), 700); }
  })(t0);
}

if (window.PREVIEW) {
  const l = el('<label id="load" class="btn main">Apni images load karo<input type="file" multiple accept="image/*,video/*" hidden></label>'); document.body.append(l);
  l.onchange = e => { [...e.target.files].forEach(f => (window.FILES ||= {})[f.name.replace(/\.\w+$/, '').toLowerCase()] = URL.createObjectURL(f)); route(); };
}
