const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const view = $('#view'), modal = $('#modal');
const SRC = f => (window.FILES || {})[f.split('/').pop().replace(/\.\w+$/, '').toLowerCase()] || encodeURI(f);
const CATS = { all: 'All', banners: 'Commercial & banners', thumbnails: 'YouTube thumbnails', b2b: 'B2B & posters', brand: 'Brand identity' };

// jpg/png mismatch ho to doosri extension try karta hai
window.swap = img => {
  if (img.dataset.tried) { if (window.ART) { img.onerror = null; img.src = ART(img.alt); } return; } img.dataset.tried = 1;
  img.src = img.src.replace(/\.(jpg|png)$/i, (m, e) => e.toLowerCase() === 'jpg' ? '.png' : '.jpg');
};
const img = (f, alt, cls = '') => `<img class="${cls}" src="${SRC(f)}" alt="${alt}" loading="lazy" draggable="false" onerror="swap(this)">`;

const card = (p, i) => `<button class="card" style="--i:${i % 9}" data-p="${PROJECTS.indexOf(p)}"><div class="cover">${p.c === 'brand' ? `<strong>${p.t}</strong>` : img(p.v[0][1], p.t)}<span class="badge">${p.v.length > 1 ? p.v.length + ' versions' : 'Case study'}</span></div><h3>${p.t}</h3></button>`;
const reel = (r, i) => `<article class="card" style="--i:${i}"><div class="screen"><video src="${SRC(r.f)}" loop playsinline preload="metadata" onerror="this.closest('.card').classList.add('missing');this.nextElementSibling.textContent='Video coming soon'"></video><button class="play">Play</button></div><h3>${r.t}<br>${r.tags.map(x => `<span class="tag">${x}</span>`).join('')}</h3></article>`;
const panels = a => `<div class="grid">${a.map(([h, t]) => `<div class="panel"><h3>${h}</h3><p>${t}</p></div>`).join('')}</div>`;

const PAGES = {
  home: () => `<section class="hero"><div><h1><span style="--i:0">Visuals that</span><span style="--i:1">stop the scroll.</span></h1>
  <p>I'm Karan Rai, a graphic designer and motion editor making thumbnails, ads, brand identities and short-form video.</p>
  <div class="row"><a class="btn main mag" href="#contact">Start a project</a><a class="btn mag" href="#design">See the work</a></div></div>${img(PHOTOS[0], 'Karan Rai', 'portrait')}</section>
  <h2>Featured design</h2><div class="grid">${PROJECTS.slice(0, 3).map(card).join('')}</div>
  <h2>Motion</h2><div class="grid reels">${reel(REELS[0], 0)}</div><div class="row"><a class="btn" href="#motion">All reels</a></div>
  <h2>What I can do for you</h2>${panels([['Thumbnails and ads', 'High-CTR YouTube thumbnails, product banners and campaign posters.'], ['Brand identity', 'Vector logos, identity systems and B2B layouts.'], ['Video and motion', 'Reels, Shorts, kinetic type, sound and colour.']])}`,
  design: () => `<h1>Graphic design</h1><p>Open a project to swipe through its versions.</p><div class="row">${Object.entries(CATS).map(([k, v]) => `<button class="chip" data-f="${k}">${v}</button>`).join('')}</div><div class="grid" id="gallery"></div>`,
  motion: () => `<h1>Motion and reels</h1><p>Vertical video: motion graphics, captions and AI-assisted edits.</p><div class="grid reels" style="margin-top:2rem">${REELS.map(reel).join('')}</div>`,
  about: () => `<section class="hero"><div><h1>About me</h1><p>I'm a 17-year-old graphic designer and motion editor driven by bold visual storytelling. Living with an 80% physical disability, design and visual creation have become my strongest medium. I bring relentless focus, adaptability and an obsession with detail to every remote static and video project.</p><p>My rule: one clear idea per frame, readable at thumbnail size.</p></div>${img(PHOTOS[1], 'Portrait of Karan Rai', 'portrait')}</section>
  <h2>Toolkit</h2><div class="row">${[['Photoshop', 'Photo manipulation, commercial ads, high-CTR thumbnails.'], ['Illustrator', 'Vector logos, brand identity, B2B layouts.'], ['Canva', 'Quick, editable social layouts.'], ['Video and motion', 'Reels and Shorts editing, motion graphics, kinetic typography, sound design, colour grading.'], ['AI workflows', 'AI-assisted video, images and UGC.']].map(([n, d]) => `<button class="chip" data-tool="${d}">${n}</button>`).join('')}</div><p id="toolinfo" class="panel">Pick a tool to see how I use it.</p>
  <h2>Deliverables</h2>${panels([['Static', 'Thumbnails, banners, posters, social creatives.'], ['Identity', 'Logo files, colour and type guides, presentations.'], ['Video', '9:16 edits with captions, sound and grade.']])}`,
  contact: () => `<h1>Hire me</h1><p>Remote worldwide. I reply within 24 hours.</p><div class="row"><button class="btn" id="copy">Copy ${EMAIL}</button></div>
  <form><input name="name" placeholder="Your name" aria-label="Your name" required><input name="email" type="email" placeholder="Your email" aria-label="Your email" required>
  <select name="scope" aria-label="Scope"><option>Graphic design</option><option>Video / Reel editing</option><option>Design + video</option></select>
  <textarea name="msg" rows="5" placeholder="Project, deadline, budget" aria-label="Project details" required></textarea><button class="btn main">Open in email app</button></form>`
};

const links = SOCIALS.map(([n, g, u]) => `<a class="mag" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${g}</a>`).join('');
$$('.social').forEach(e => e.innerHTML = links);

function filter(k) {
  $('#gallery').innerHTML = PROJECTS.filter(p => k === 'all' || p.c === k).map(card).join('');
  $$('[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === k));
}
function route() {
  const r = PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  modal.close(); view.innerHTML = PAGES[r]();
  view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
  $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + r));
  if (r === 'design') filter('all');
  scrollTo(0, 0);
}
addEventListener('hashchange', () => window.wipe ? wipe(route) : route()); route();

function openProject(p) {
  modal.innerHTML = `<div class="top"><div><h3>${p.t}</h3><p>${p.n} Tools: ${p.tools}.</p></div><button class="btn" data-close>Close</button></div>
  <div class="track">${p.v.map(([l, f]) => `<div class="slide">${f.endsWith('.pdf') ? window.PREVIEW ? '<p>PDF live site par khulegi.</p>' : `<iframe src="${f}" title="${p.t} ${l}"></iframe>` : img(f, p.t + ' ' + l)}</div>`).join('')}</div>
  <div class="row"><button class="chip" data-step="-1">Previous</button>${p.v.map(([l], i) => `<button class="chip${i ? '' : ' on'}" data-go="${i}">${l}</button>`).join('')}<button class="chip" data-step="1">Next</button>${p.c === 'brand' ? '<a class="chip" data-pdf target="_blank">Open full PDF</a>' : ''}</div>`;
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

view.addEventListener('click', e => {
  const t = e.target.closest('[data-p],[data-f],[data-tool],.screen,#copy'); if (!t) return;
  if (t.dataset.p) openProject(PROJECTS[t.dataset.p]);
  else if (t.dataset.f) filter(t.dataset.f);
  else if (t.dataset.tool) $('#toolinfo').textContent = t.dataset.tool;
  else if (t.id === 'copy') navigator.clipboard.writeText(EMAIL).then(() => t.textContent = 'Email copied', () => t.textContent = EMAIL);
  else {
    const v = $('video', t); if (t.closest('.missing')) return;
    const start = v.paused; $$('video').forEach(o => { o.pause(); o.nextElementSibling.textContent = 'Play'; });
    if (start) { v.play(); v.nextElementSibling.textContent = 'Pause'; }
  }
});
view.addEventListener('submit', e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.scope + ' inquiry from ' + d.name)}&body=${encodeURIComponent(d.msg + '\n\n' + d.name + '\n' + d.email)}`;
});
// magnetic hover
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('.mag').forEach(m => {
    const r = m.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    m.style.transform = Math.hypot(x, y) < r.width * .8 ? `translate(${x * .2}px,${y * .3}px)` : '';
  });
});
