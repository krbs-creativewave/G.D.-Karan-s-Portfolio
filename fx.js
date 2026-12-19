const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; };

// fallback artwork, used only if a project image fails to load
window.ART = t => {
  const h = [...t].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h},85%,48%)"/><stop offset="1" stop-color="hsl(${(h + 110) % 360},85%,16%)"/></linearGradient><rect width="640" height="400" fill="url(#g)"/><text x="320" y="212" fill="#fff" font-family="sans-serif" font-weight="800" font-size="${Math.min(40, 1000 / t.length)}" text-anchor="middle">${t.replace(/[<&]/g, '')}</text></svg>`);
};
document.body.append(el('<canvas id="fx" aria-hidden="true"></canvas>'));

// 3D carousel
const ring = $('#ring'), spin = $('#spin'), N = $$('button', spin).length, STEP = 360 / N;
let ang = 0, vel = 0, down = null, moved = 0, snap = null, hover = false, seen = true;
const BASE = RM ? 0 : .15; // automatic rotation is off for reduced motion
function layout() { const cw = parseFloat(getComputedStyle(spin).width); ring.style.setProperty('--r', Math.round(cw / 2 / Math.tan(Math.PI / N) * 1.08) + 'px'); }
layout(); addEventListener('resize', layout);
new IntersectionObserver(([e]) => seen = e.isIntersecting).observe(ring);
ring.addEventListener('pointerenter', e => hover = e.pointerType === 'mouse');
ring.addEventListener('pointerleave', () => hover = false);
ring.addEventListener('focusin', () => hover = true); ring.addEventListener('focusout', () => hover = false);
ring.addEventListener('pointerdown', e => { down = e.clientX; moved = 0; snap = null; });
$('#prev').onclick = () => snap = Math.round(ang / STEP) * STEP - STEP;
$('#next').onclick = () => snap = Math.round(ang / STEP) * STEP + STEP;
addEventListener('click', e => { if (moved > 6 && e.target.closest('.ring')) { e.stopPropagation(); e.preventDefault(); } }, true);
addEventListener('pointermove', e => { if (down === null) return; const dx = e.clientX - down; moved += Math.abs(dx); ang += dx * .3; vel = dx * .3; down = e.clientX; });
['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => down = null));

// ambient dots and a subtle click effect
const cv = $('#fx'), g = cv.getContext('2d'), COL = ['#7C5CFF', '#3D9BFF', '#FF8A3D', '#F2EFE9'];
let W, H, bits = [];
const size = () => { const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', size); size();
const dots = Array.from({ length: 28 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .4, c: COL[i % 4] }));
const WORDS = ['BOOM!', 'CLICK!', 'WOW!', 'DHAMAKA!'];
function boom(x, y) {
  if (RM) return;
  for (let i = 0; i < 20; i++) { const a = Math.random() * 6.28, s = Math.random() * 3 + 1; bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, life: 26, c: COL[i % 4], r: Math.random() * 1.5 + 1 }); }
  bits.push({ x, y: y - 8, vx: 0, vy: -.5, life: 32, c: '#F2EFE9', t: WORDS[Math.random() * 4 | 0] });
}
addEventListener('pointerdown', e => { if (!e.target.closest('a,button,label,input,select,textarea,dialog,video,iframe,.card,.ring')) boom(e.clientX, e.clientY); });

(function loop() {
  if (seen) {
    if (down === null) {
      if (snap !== null) { ang += (snap - ang) * .14; if (Math.abs(snap - ang) < .1) { ang = snap; snap = null; } }
      else { ang += vel + (hover ? 0 : BASE); vel *= .94; }
    }
    spin.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${ang}deg)`;
  }
  g.clearRect(0, 0, W, H);
  if (!RM) dots.forEach(p => { p.y -= p.r * .2; if (p.y < 0) { p.y = H; p.x = Math.random() * W; } g.globalAlpha = .35; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.r * 2, p.r * 2); });
  bits = bits.filter(b => b.life-- > 0);
  bits.forEach(b => {
    b.x += b.vx; b.y += b.vy; if (!b.t) b.vy += .12; g.fillStyle = b.c;
    if (b.t) { g.globalAlpha = Math.min(.4, b.life / 40); g.font = "600 13px 'Instrument Sans',sans-serif"; g.textAlign = 'center'; g.fillText(b.t, b.x, b.y); }
    else { g.globalAlpha = Math.min(.8, b.life / 14); g.fillRect(b.x, b.y, b.r, b.r * 1.4); }
  });
  requestAnimationFrame(loop);
})();

// short intro, skipped for reduced motion
if (!RM) {
  const boot = el('<div id="boot" aria-hidden="true"><b>0%</b><span>Rendering CreativeWave</span></div>'); document.body.append(boot); const t0 = performance.now();
  (function tick(t) {
    const k = Math.min(1, Math.max(0, (t - t0) / 800)); $('b', boot).textContent = (k * 100 | 0) + '%';
    if (k < 1) requestAnimationFrame(tick); else { boot.classList.add('done'); setTimeout(() => boot.remove(), 650); }
  })(t0);
}
