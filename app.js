const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const modal = $('#modal');
const SRC = f => (window.FILES || {})[f.split('/').pop().replace(/\.\w+$/, '').toLowerCase()] || encodeURI(f);
const CATS = { banners: 'Commercial & banners', thumbnails: 'YouTube thumbnails', b2b: 'B2B & posters', brand: 'Brand identity' };

// If an image fails, try other extensions and underscore/space spellings of the same name.
// Only when every variant fails is a generated card shown (and the missing name is logged).
const variants = src => {
  const f = src.split('/').pop(), dir = src.slice(0, src.length - f.length), m = decodeURIComponent(f).match(/^(.*)\.(\w+)$/); if (!m) return [];
  const [, b, e] = m, exts = [e, ...['png', 'jpg', 'jpeg', 'webp'].filter(x => x !== e.toLowerCase())];
  return [...new Set([b, b.replace(/_/g, ' '), b.replace(/ /g, '_')])].flatMap(n => exts.map(x => dir + encodeURIComponent(n + '.' + x))).slice(1);
};
window.swap = img => {
  img._q ||= variants(img.src);
  const next = img._q.shift();
  if (next) { img.src = next; return; }
  img.onerror = null; console.warn('Image not found:', decodeURIComponent(img.dataset.name || img.alt));
  if (!img.alt) img.style.display = 'none'; else if (window.ART) img.src = ART(img.alt);
};
const img = (f, alt, cls = '', lazy = true) => `<img class="${cls}" src="${SRC(f)}" alt="${alt}" ${lazy ? 'loading="lazy" ' : ''}decoding="async" draggable="false" data-name="${encodeURI(f)}" onerror="swap(this)">`;

const card = p => `<button class="card" data-p="${PROJECTS.indexOf(p)}" aria-label="Open ${p.t}"><div class="cover">${p.c === 'brand' ? `<strong>${p.t}</strong>` : img(p.v[0][1], p.t)}<span class="badge">${p.v.length > 1 ? p.v.length + ' versions' : 'Case study'}</span></div><div class="meta"><span class="cat">${CATS[p.c]}</span><h3>${p.t}</h3></div></button>`;
const panels = a => a.map(([h, t]) => `<div class="panel"><h3>${h}</h3><p>${t}</p></div>`).join('');
const pkg = (c, p) => `${c.cat}: ${p.n} (${p.p})`;

// static content
$('#portrait').innerHTML = img(PHOTOS[0], 'Portrait of Karan Rai', 'portrait', false);
$('#portrait2').innerHTML = img(PHOTOS[1], 'Karan Rai at work', 'portrait');
$$('.social').forEach(e => e.innerHTML = SOCIALS.map(([n, g, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${g}</a>`).join(''));
$$('.brand').forEach(b => b.insertAdjacentHTML('afterbegin', `<img class="logo" src="${encodeURI(LOGO)}" alt="" width="38" height="38" decoding="async" onerror="swap(this)">`));
$('#mail').textContent = EMAIL; $('#mail').href = 'mailto:' + EMAIL;
$('#yr').textContent = new Date().getFullYear();
$('#how').innerHTML = panels([['One idea per frame', 'Every piece has a single message that reads at thumbnail size.'], ['Detail over decoration', 'Light, colour and type are chosen to serve the subject, not to fill space.'], ['Built for the client', 'Clear briefs, fast replies and revisions that are agreed up front.']]);
const TOOLS = [['Photoshop', 'Photo manipulation, commercial ads and high-CTR thumbnails.'], ['Illustrator', 'Vector logos, brand identity and B2B layouts.'], ['Canva', 'Quick, editable social layouts.'], ['Video and motion', 'Reels and Shorts editing, motion graphics, kinetic typography, sound design and colour grading.'], ['AI workflows', 'AI-assisted video, images and UGC.']];
$('#tools').innerHTML = TOOLS.map(([n, d]) => `<button class="chip" data-tool="${d}">${n}</button>`).join('');
$('#svc').innerHTML = panels(SERVICES);

// carousel items (rotation lives in fx.js)
const ringItems = PROJECTS.filter(p => p.c !== 'brand').slice(0, 10);
$('#spin').innerHTML = ringItems.map((p, i) => `<button data-p="${PROJECTS.indexOf(p)}" style="--a:${i * 360 / ringItems.length}deg" aria-label="Open ${p.t}">${img(p.v[0][1], p.t, '', i < 4 ? false : true)}</button>`).join('');

// gallery
let cat = 'all', showAll = false; const LIMIT = 9;
$('#chips').innerHTML = Object.entries({ all: 'All', ...CATS }).map(([k, v]) => `<button class="chip" data-f="${k}">${v}</button>`).join('');
function gallery() {
  const list = PROJECTS.filter(p => cat === 'all' || p.c === cat);
  $('#gallery').innerHTML = (showAll ? list : list.slice(0, LIMIT)).map(card).join('');
  const m = $('#more'); m.hidden = list.length <= LIMIT; m.textContent = showAll ? 'Show fewer' : `View all ${list.length} projects`;
  $$('[data-f]').forEach(b => { const on = b.dataset.f === cat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
gallery();

// motion: exactly the projects listed in REELS
$('#reels').innerHTML = REELS.map(r => `<article class="reel"><div class="screen"><video src="${SRC(r.f)}#t=0.5" controls playsinline preload="metadata" aria-label="${r.t}"></video><p class="miss">Video file not found. Add it at ${r.f}.</p></div><div><h3>${r.t}</h3><p>${r.d}</p>${r.tags.map(x => `<span class="tag">${x}</span>`).join('')}</div></article>`).join('');
$('#reels').addEventListener('error', e => e.target.closest('.screen')?.classList.add('missing'), true);
$('#reels').addEventListener('play', e => $$('video').forEach(v => v !== e.target && v.pause()), true);

// pricing
$('#plans').innerHTML = PRICING.map(c => `<h3 class="cat-h">${c.cat}</h3><div class="plans">${c.plans.map((p, i) => `<article class="plan${i === 1 ? ' pop' : ''}${i === 2 ? ' pro' : ''}">${i === 1 ? '<span class="flag">Most popular</span>' : ''}<h4>${p.n}</h4><div class="price">${p.p}</div><ul>${p.f.map(x => `<li>${x}</li>`).join('')}</ul><button class="btn${i === 1 ? ' main' : ''}" data-pkg="${pkg(c, p)}">Choose ${p.n}</button></article>`).join('')}</div>`).join('') + '<p class="fine">These are starting prices. Revisions are limited to the number listed in each package.</p>';
$('#scope').innerHTML = `<optgroup label="Services">${SERVICES.map(([t]) => `<option>${t}</option>`).join('')}</optgroup>` + PRICING.map(c => `<optgroup label="${c.cat} packages">${c.plans.map(p => `<option>${pkg(c, p)}</option>`).join('')}</optgroup>`).join('');

// project modal
function openProject(p) {
  modal.innerHTML = `<div class="top"><div><h3>${p.t}</h3><p>${p.n} Tools: ${p.tools}.</p></div><button class="btn" data-close>Close</button></div>
  <div class="track" tabindex="0" aria-label="${p.t} versions">${p.v.map(([l, f]) => `<div class="slide">${f.endsWith('.pdf') ? window.PREVIEW ? '<p>The PDF opens on the live site.</p>' : `<iframe src="${f}" title="${p.t} ${l}" loading="lazy"></iframe>` : img(f, p.t + ' ' + l)}</div>`).join('')}</div>
  <div class="row"><button class="chip" data-step="-1">Previous</button>${p.v.map(([l], i) => `<button class="chip${i ? '' : ' on'}" data-go="${i}">${l}</button>`).join('')}<button class="chip" data-step="1">Next</button>${p.c === 'brand' ? '<a class="chip" data-pdf target="_blank" rel="noopener">Open full PDF</a>' : ''}</div>`;
  const track = $('.track', modal); let cur = 0, x = null;
  const mark = () => { $$('[data-go]', modal).forEach((b, i) => b.classList.toggle('on', i === cur)); const a = $('[data-pdf]', modal); if (a) a.href = p.v[cur][1]; };
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(i, p.v.length - 1)) * track.clientWidth, behavior: 'smooth' });
  track.onscroll = () => { cur = Math.round(track.scrollLeft / track.clientWidth); mark(); };
  track.onpointerdown = e => { if (e.pointerType === 'mouse') x = e.clientX; };
  track.onpointerup = e => { if (x !== null && Math.abs(e.clientX - x) > 40) go(cur + (e.clientX < x ? 1 : -1)); x = null; };
  modal.onkeydown = e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); };
  modal.onclick = e => {
    const b = e.target.closest('button');
    if (e.target === modal || b?.hasAttribute('data-close')) modal.close();
    else if (b?.dataset.step) go(cur + Number(b.dataset.step));
    else if (b?.dataset.go) go(Number(b.dataset.go));
  };
  modal.showModal(); track.scrollLeft = 0; mark();
}

// clicks
document.addEventListener('click', e => {
  const t = e.target.closest('[data-p],[data-f],[data-tool],[data-pkg],#more,#copy'); if (!t || modal.contains(t)) return;
  if (t.dataset.p) openProject(PROJECTS[t.dataset.p]);
  else if (t.dataset.f) { cat = t.dataset.f; showAll = false; gallery(); }
  else if (t.id === 'more') { showAll = !showAll; gallery(); }
  else if (t.dataset.tool) $('#toolinfo').textContent = t.dataset.tool;
  else if (t.dataset.pkg) {
    $('#scope').value = t.dataset.pkg;
    const m = $('#msg'); if (!m.value.trim()) m.value = `Hi Karan, I'd like the ${t.dataset.pkg} package.\nProject details: `;
    $('#contact').scrollIntoView(); setTimeout(() => $('#form [name=name]').focus({ preventScroll: true }), 500);
  } else navigator.clipboard.writeText(EMAIL).then(() => t.textContent = 'Email copied', () => t.textContent = EMAIL);
});

$('#form').addEventListener('submit', e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  $('#status').textContent = 'Opening your email app. If nothing opens, write to ' + EMAIL + '.';
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.scope + ' inquiry from ' + d.name)}&body=${encodeURIComponent(d.msg + '\n\n' + d.name + '\n' + d.email)}`;
});

// highlight the nav link for the section in view
const links = $$('header nav a');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }), { rootMargin: '-45% 0px -50% 0px' });
['home', 'work', 'motion', 'about', 'services', 'contact'].forEach(id => io.observe($('#' + id)));
