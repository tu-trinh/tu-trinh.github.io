// Sound, the ball and the first-visit serve. The header survives page changes, so this runs once.
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const keys = [...document.querySelectorAll<HTMLAnchorElement>('.key')];
const rest = $('#site-rest');
const flyer = $('#site-flyer');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Private windows can block storage, so every access is guarded.
const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch {} },
};

/* ---------- sound ---------- */
// Real grand piano recordings, credited in public/piano/CREDITS.txt. Notes in between are
// the nearest recording played slightly faster or slower, never by more than a semitone.
// "volume" makes every key sound equally loud, measured the way ears hear pitch (A-weighting).
const RECORDED = [
  { file: 'C4', freq: 261.63, volume: 0.97 },
  { file: 'Ds4', freq: 311.13, volume: 1.14 },
  { file: 'Fs4', freq: 369.99, volume: 1.01 },
  { file: 'A4', freq: 440, volume: 1.40 },
  { file: 'C5', freq: 523.25, volume: 1.29 },
];
const VOLUME = 0.7; // how loud the whole piano is
const RING = 0.6; // seconds a key is held before it lifts: raise for longer notes

let ctx: AudioContext | undefined;
let soundOn = store.get('sound') !== 'off';
let recordings: Promise<AudioBuffer[]> | undefined;

function loadRecordings() {
  recordings ??= Promise.all(
    RECORDED.map(async ({ file }) => {
      const res = await fetch(`/piano/${file}.mp3`);
      if (!res.ok) throw new Error(`Piano recording ${file} is missing`);
      // Decoding here instead of in ctx lets it happen before the first click.
      return new OfflineAudioContext(1, 1, 44100).decodeAudioData(await res.arrayBuffer());
    }),
  ).catch((err) => { recordings = undefined; throw err; }); // so the next click tries again
  return recordings;
}

// Notes still sounding. Each has its own damper, so a new note can silence the ones before it.
const ringing = new Set<GainNode>();
function dampAll() {
  ringing.forEach((damper) => damper.gain.setTargetAtTime(0, ctx!.currentTime, 0.06));
  ringing.clear();
}

async function play(key: HTMLElement, delay = 0, ring = RING) {
  if (!soundOn) return;
  ctx ??= new AudioContext(); // must be created during the click, before any await
  if (ctx.state === 'suspended') ctx.resume();
  const buffers = await loadRecordings().catch(() => null);
  if (!buffers) return;
  const freq = Number(key.dataset.note);
  const distance = (f: number) => Math.abs(Math.log2(freq / f));
  const n = RECORDED.reduce((best, r, i) => (distance(r.freq) < distance(RECORDED[best].freq) ? i : best), 0);
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffers[n];
  source.playbackRate.value = freq / RECORDED[n].freq;
  const damper = ctx.createGain();
  source.connect(gain).connect(damper).connect(ctx.destination);
  ringing.add(damper);
  source.addEventListener('ended', () => ringing.delete(damper));
  const t = ctx.currentTime + delay;
  gain.gain.value = VOLUME * RECORDED[n].volume;
  gain.gain.setTargetAtTime(0, t + ring, 0.1); // the damper coming down
  source.start(t);
  source.stop(t + ring + 1.2);
}

// Fetch the recordings once the page has settled, so the first key plays right away.
const whenIdle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 500));
if (soundOn) whenIdle(() => { loadRecordings().catch(() => {}); });

const soundButton = $('#site-sound');
const showSound = () => { soundButton.textContent = soundOn ? 'Sound on' : 'Sound off'; };
soundButton.addEventListener('click', () => {
  soundOn = !soundOn;
  if (!soundOn) dampAll();
  store.set('sound', soundOn ? 'on' : 'off');
  showSound();
});
showSound();

/* ---------- keys ---------- */
function press(key: HTMLElement, ms: number) {
  key.classList.add('down');
  setTimeout(() => key.classList.remove('down'), ms);
}

keys.forEach((k) => k.addEventListener('click', () => { dampAll(); play(k); }));
// Black keys and the hidden high C make sound but never change the page.
document.querySelectorAll<HTMLElement>('button[data-note]').forEach((b) =>
  b.addEventListener('click', () => { dampAll(); play(b); press(b, 180); }));

// The high C tooltip follows the mouse and stops at the screen edge.
const highC = $('#site-high-c');
const tip = highC.querySelector('span')!;
highC.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const x = Math.min(e.clientX + 12, document.documentElement.clientWidth - tip.offsetWidth - 4);
  tip.style.cssText = `position:fixed;left:${x}px;top:${e.clientY + 14}px`;
});
highC.addEventListener('pointerleave', () => { tip.style.cssText = ''; });

/* ---------- page changes: move the ball to the current key ---------- */
function currentKey() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  return keys.findIndex((k) => {
    const p = k.getAttribute('href')!;
    return path === p || (p !== '/' && path.startsWith(p + '/'));
  });
}

// The header is lifted out and put back during a page change, which cancels anything moving in it.
// So note where the ball is just before, and bounce it from there afterwards.
let ballWas: DOMRect | undefined;
document.addEventListener('astro:before-swap', () => { ballWas = rest.hidden ? undefined : rest.getBoundingClientRect(); });

function bounceFrom(was: DOMRect) {
  const now = rest.getBoundingClientRect();
  const dx = was.left - now.left;
  const dy = was.top - now.top;
  const far = Math.abs(dx);
  const height = Math.min(72, 34 + far * 0.12);
  const FLIGHT = 0.74; // share of the time spent in the air, the rest is a small second bounce
  const steps = 40;
  const frames = Array.from({ length: steps + 1 }, (_, n) => {
    const t = n / steps;
    const p = Math.min(1, t / FLIGHT);
    const q = Math.max(0, (t - FLIGHT) / (1 - FLIGHT));
    const up = 4 * height * p * (1 - p) + 4 * height * 0.14 * q * (1 - q);
    return { transform: `translate(${dx * (1 - p)}px,${dy * (1 - p) - up}px) rotate(${-Math.sign(dx) * 360 * p}deg)` };
  });
  const flight = rest.animate(frames, { duration: Math.min(850, 520 + far * 0.7) });
  // Wait at the old key until the new page has been drawn, so no frames are skipped.
  flight.pause();
  requestAnimationFrame(() => requestAnimationFrame(() => flight.play()));
}

// The ball sits midway between the bottom of the black keys and the top of the
// current key's label. Two-line labels ("Off the Clock") start higher, so their
// ball sits higher too. Measured live, so it holds at any width or font.
function placeRest() {
  if (rest.hidden) return;
  const i = currentKey();
  if (i < 0) return;
  const label = keys[i].querySelector('span');
  if (!label) return;
  const piano = $('#site-piano');
  const bh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bh'));
  const labelTop = label.getBoundingClientRect().top - piano.getBoundingClientRect().top;
  const top = labelTop > bh ? (bh + labelTop) / 2 - rest.offsetHeight / 2 : bh + 3;
  rest.style.top = `${top}px`;
}
placeRest();
document.fonts?.ready.then(placeRest);
addEventListener('resize', placeRest);

document.addEventListener('astro:after-swap', () => {
  stopServe();
  const i = document.querySelector('.out') ? -1 : currentKey();
  keys.forEach((k, n) => (n === i ? k.setAttribute('aria-current', 'page') : k.removeAttribute('aria-current')));
  rest.hidden = i < 0;
  if (i < 0) return;
  rest.style.left = `${((i + 0.5) / keys.length) * 100}%`;
  placeRest();
  if (ballWas && !calm) bounceFrom(ballWas);
});

/* ---------- serve ----------
   On a first visit the ball flies in over the page, bounces once and lands on
   the current key, which points people to the menu. The page stays usable throughout. */
const TO_BOUNCE = 430;
const TO_KEY = 620;
let frame = 0;
let ripple: ReturnType<typeof setTimeout>[] = [];
let serving = false;

function stopServe() {
  if (!serving) return;
  serving = false;
  cancelAnimationFrame(frame);
  ripple.forEach(clearTimeout);
  flyer.hidden = true;
  rest.style.visibility = '';
}

function serve() {
  if (serving || calm || rest.hidden) return;
  serving = true;
  const r = rest.getBoundingClientRect();
  const start = [innerWidth + 40, innerHeight * 0.35];
  const bounce = [innerWidth * 0.55, innerHeight * 0.88];
  const end = [r.left + r.width / 2, r.top + r.height / 2];
  const t0 = performance.now();
  flyer.hidden = false;
  rest.style.visibility = 'hidden';

  const step = (now: number) => {
    const t = now - t0;
    const falling = t < TO_BOUNCE;
    const p = falling ? Math.max(0, t / TO_BOUNCE) : Math.min(1, (t - TO_BOUNCE) / TO_KEY);
    const [from, to] = falling ? [start, bounce] : [bounce, end];
    const x = from[0] + (to[0] - from[0]) * p;
    const y = from[1] + (to[1] - from[1]) * (falling ? p * p : p * (2 - p));
    const scale = falling ? 1.8 + 0.8 * p : 2.6 - 1.6 * p;
    flyer.style.transform = `translate(${x}px,${y}px) rotate(${t}deg) scale(${scale})`;
    if (t < TO_BOUNCE + TO_KEY) frame = requestAnimationFrame(step);
    else land();
  };
  const land = () => {
    flyer.hidden = true;
    rest.style.visibility = '';
    ripple = keys.map((k, i) => setTimeout(() => press(k, 150), i * 60));
    ripple.push(setTimeout(stopServe, 570));
  };
  frame = requestAnimationFrame(step);
}

if (location.pathname === '/' && !store.get('serve-seen')) {
  store.set('serve-seen', '1');
  serve();
}

