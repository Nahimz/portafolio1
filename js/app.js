const audio = new Audio();
let playing = null;
function playSong(it) {
  if (playing === it) { audio.paused ? audio.play() : audio.pause(); return; }
  playing = it; audio.src = it.file; audio.volume = vol;
  audio.play().catch(() => { playing = null; flash(toast, 'Falta ' + it.file.split('/').pop()); });
}
const mmss = (t) => isFinite(t) ? `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}` : '0:00';
function updProg() {
  const p = view.querySelector('.prog i'); if (!p) return;
  p.style.width = playing && audio.duration ? audio.currentTime / audio.duration * 100 + '%' : '0';
  view.querySelector('.ptime').textContent = playing ? `${playing.t} · ${mmss(audio.currentTime)} / ${mmss(audio.duration)}` : 'Presiona el centro para escuchar';
}
audio.addEventListener('timeupdate', updProg);
['play', 'pause'].forEach((ev) => audio.addEventListener(ev, () => stack && render()));
audio.addEventListener('ended', () => { const list = TABS.find((t) => t.music).items; playSong(list[(list.indexOf(playing) + 1) % list.length]); });

const view = document.getElementById('view'), tabsEl = document.getElementById('tabs');
let tab = 1, stack, zone = 'content';
const guideEl = document.getElementById('guide');
const cur = () => stack[stack.length - 1];
function go(t, z = 'content') { zone = z; tab = (t + TABS.length) % TABS.length; stack = [{ n: TABS[tab], i: 0 }]; render(); }

function render() {
  tabsEl.innerHTML = TABS.map((x, j) => `<button class="${j === tab ? 'on' : ''}${x.music && playing && !audio.paused ? ' playing' : ''}" data-t="${j}" aria-label="${x.t}">${x.t}</button>`).join('');
  const top = cur(), n = top.n;
  tabsEl.classList.toggle('focus', zone === 'tabs');
  view.classList.toggle('dim', zone === 'tabs');
  guide(n);
  if (n.flow) return renderFlow(top, n);
  delete view.dataset.flow;
  if (n.items) {
    view.innerHTML = '<ul>' + n.items.map((it, j) => `<li class="${j === top.i ? 'sel' : ''}" data-j="${j}">${it.t}<b>${it.theme ? (it.t === theme ? '✓' : '') : it.act ? '↗' : '›'}</b></li>`).join('') + '</ul>';
    view.querySelector('.sel')?.scrollIntoView({ block: 'nearest' });
  } else { view.innerHTML = `<div class="txt">${n.html}</div>`; view.scrollTop = 0; }
}

function renderFlow(top, n) {
  if (view.dataset.flow !== n.t) {
    view.dataset.flow = n.t;
    view.innerHTML = '<div class="flow">' + n.items.map((it, j) => `<div class="cv" data-j="${j}">${cover(it)}<i class="eqb"><b></b><b></b><b></b></i></div>`).join('') +
      '</div><div class="fcap"><b></b><span></span></div>' +
      (n.music ? '<div class="prog"><i></i></div><small class="ptime"></small>' : '<div class="dots">' + n.items.map(() => '<i></i>').join('') + '</div>');
    view.scrollTop = 0;
  }
  view.querySelectorAll('.flow .cv').forEach((el, j) => {
    const d = j - top.i, a = Math.abs(d), s = Math.sign(d);
    el.style.transform = d ? `translateX(${s * (84 + (a - 1) * 26)}px) translateZ(-60px) rotateY(${-s * 70}deg)` : 'translateZ(30px)';
    el.style.zIndex = 50 - a;
    el.classList.toggle('side', !!d);
    el.classList.toggle('live', n.items[j] === playing && !audio.paused);
  });
  const it = n.items[top.i];
  view.querySelector('.fcap b').textContent = it.t;
  view.querySelector('.fcap span').textContent = it.y ? `${it.sub} · ${it.y}` : it.sub;
  view.querySelectorAll('.dots i').forEach((d, j) => d.classList.toggle('on', j === top.i));
  updProg();
}

const svg = (p, s = 10) => `<svg viewBox="0 0 10 10" width="${s}" height="${s}" fill="currentColor" aria-hidden="true"><path d="${p}"/></svg>`;
const ICONS = {
  '▲': svg('M5 1.5 9 8H1z'), '▼': svg('M1 2h8L5 8.5z'),
  '◀': svg('M8 1v8L1.5 5z'), '▶': svg('M2 1v8l6.5-4z'),
  '●': svg('M5 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z')
};
const K = (s) => s.split(' ').map(x => `<kbd>${ICONS[x] || x}</kbd>`).join('');
function guide(n) {
  const sub = stack.length > 1;
  const g = zone === 'tabs' ? [['◀ ▶', 'Cambiar pestaña'], ['▼', 'Entrar']]
    : n.music ? [['◀ ▶', 'Canciones'], ['●', 'Reproducir / pausar'], ['▲', 'Pestañas']]
    : n.flow ? [['◀ ▶', 'Ver proyectos'], ['●', 'Abrir'], ['▲', 'Pestañas']]
    : n.items ? [['▲ ▼', 'Elegir'], ['●', 'Abrir'], sub ? ['◀', 'Volver'] : ['▲', 'Pestañas (desde arriba)']]
    : [['▲ ▼', 'Leer'], sub ? ['◀', 'Volver'] : ['▲', 'Pestañas (desde arriba)']];
  guideEl.innerHTML = g.map(([k, t]) => `<span>${K(k)}${t}</span>`).join('') + '<span class="rot">Arrastra el fondo para girar</span>';
}

function openLink(url, newTab = true) {
  const el = document.createElement('a');
  el.href = url;
  if (newTab) { el.target = '_blank'; el.rel = 'noopener'; }
  document.body.appendChild(el); el.click(); el.remove();
}

function press(k) {
  if (booting) return;
  if (locked) return flash(lockEl, 'Bloqueado: mueve el interruptor de arriba');
  tick(); front();
  const top = cur(), n = top.n, d = (k === 'up' || k === 'left') ? -1 : 1, root = stack.length === 1;
  if (zone === 'tabs') {
    if (k === 'left' || k === 'right') return go(tab + d, 'tabs');
    if (k === 'down' || k === 'ok') { zone = 'content'; return render(); }
    if (k === 'up') return;
  } else if (k === 'up' && root && (n.flow || (n.items ? top.i === 0 : view.scrollTop <= 2))) { zone = 'tabs'; return render(); }
  if (n.flow && (k === 'left' || k === 'right')) { top.i = Math.max(0, Math.min(n.items.length - 1, top.i + d)); return render(); }
  if (n.flow && k === 'down') return;
  if (k === 'up' || k === 'down') {
    if (n.items) { top.i = Math.max(0, Math.min(n.items.length - 1, top.i + d)); render(); }
    else view.scrollBy({ top: d * 80, behavior: 'smooth' });
    return;
  }
  if (k === 'left') k = 'back';
  if (k === 'right') { if (n.items && !n.items[top.i].act) k = 'ok'; else return; }
  if (k === 'ok' && n.music) { playSong(n.items[top.i]); return render(); }
  if (k === 'ok' && n.items) { const it = n.items[top.i]; it.act ? it.act() : (stack.push({ n: it, i: 0 }), render()); }
  else if (k === 'back' && stack.length > 1) { stack.pop(); render(); }
  else if (k === 'home') go(0);
}

document.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); press(b.dataset.k); }));
tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b && !locked) { tick(); front(); go(+b.dataset.t); } });

let swiped = false, sx = null;
view.addEventListener('pointerdown', e => { sx = e.clientX; swiped = false; zone = 'content'; });
view.addEventListener('pointerup', e => {
  if (sx !== null && cur().n.flow && Math.abs(e.clientX - sx) > 30) { swiped = true; press(e.clientX < sx ? 'right' : 'left'); }
  sx = null;
});
view.addEventListener('click', e => {
  if (swiped) return;
  const cv = e.target.closest('.flow .cv');
  if (cv) { const top = cur(), j = +cv.dataset.j; if (j === top.i) press('ok'); else { top.i = j; tick(); front(); render(); } return; }
  const li = e.target.closest('li'); if (!li) return render();
  cur().i = +li.dataset.j; press('ok');
});
let wt = 0;
view.addEventListener('wheel', e => {
  if (!cur().n.items) return;
  e.preventDefault();
  if (performance.now() - wt < 180) return; wt = performance.now();
  const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY);
  press(cur().n.flow ? ((dx ? e.deltaX : e.deltaY) > 0 ? 'right' : 'left') : (e.deltaY > 0 ? 'down' : 'up'));
}, { passive: false });

const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', Escape: 'back', Backspace: 'back', Home: 'home' };
addEventListener('keydown', e => {
  const k = KEYS[e.key]; if (!k) return;
  e.preventDefault(); press(k);
  const b = document.querySelector(`[data-k="${k}"]`);
  if (b) { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 120); }
});

let ac;
function tick() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (!vol) return;
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = 2200; g.gain.setValueAtTime(.06 * vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .03);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .04);
  } catch (_) {}
}

const player = document.getElementById('player'), scene = document.getElementById('scene');
let rx = -6, ry = -24, drag = null;
const apply = () => player.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
function front() { if (rx || ry) { rx = 0; ry = 0; apply(); } }
scene.addEventListener('pointerdown', e => {
  if (e.target.closest('button, .view, .tabs, .hw')) return;
  player.classList.add('drag');
  drag = { x: e.clientX, y: e.clientY, rx, ry }; scene.setPointerCapture(e.pointerId);
});
scene.addEventListener('pointermove', e => {
  if (!drag) return;
  ry = drag.ry + (e.clientX - drag.x) * .5;
  rx = Math.max(-60, Math.min(60, drag.rx - (e.clientY - drag.y) * .4));
  apply();
});
scene.addEventListener('pointerup', () => { drag = null; player.classList.remove('drag'); });
scene.addEventListener('dblclick', e => { if (!e.target.closest('button, .view, .tabs, .hw')) front(); });

for (let i = 0, N = 16; i < N; i++) {
  const t = (i + .5) / N * 2 - 1, ins = 5 * (1 - Math.sqrt(1 - t * t)), sl = document.createElement('div');
  sl.className = 'slice';
  sl.style.cssText = `inset:${ins}px;border-radius:${36 - ins}px;transform:translateZ(${t * 18}px);filter:brightness(${.7 + .5 * (1 - Math.abs(t))})`;
  player.prepend(sl);
}

let vol = .75, locked = false;
const toast = document.getElementById('toast'), lockEl = document.getElementById('lockv');
function flash(el, txt) { el.textContent = txt; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 1400); }
document.querySelectorAll('.vol').forEach(b => b.addEventListener('click', e => {
  e.stopPropagation(); vol = Math.max(0, Math.min(1, vol + .25 * +b.dataset.v)); tick();
  audio.volume = vol;
  flash(toast, 'Volumen ' + '▮'.repeat(vol * 4) + '▯'.repeat(4 - vol * 4));
}));
document.getElementById('hold').addEventListener('click', e => {
  e.stopPropagation(); locked = !locked; e.currentTarget.classList.toggle('on', locked);
  flash(lockEl, locked ? 'Bloqueado' : 'Desbloqueado');
});

const fit = () => document.getElementById('wrap').style.setProperty('--s', Math.min(1, (innerHeight - 50) / 690, innerWidth / 400));
const scr = document.querySelector('.screen');
addEventListener('pointermove', (e) => { scr.style.setProperty('--gx', e.clientX / innerWidth * 100 + '%'); scr.style.setProperty('--gy', e.clientY / innerHeight * 100 + '%'); });

let booting = true;
setTimeout(() => { document.getElementById('boot').classList.add('off'); booting = false; },
  matchMedia('(prefers-reduced-motion: reduce)').matches ? 600 : 2900);

addEventListener('resize', fit); fit(); apply(); go(0);