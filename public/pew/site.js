/* A deck you can swipe. Each job is a chair on its own colour */
const $ = s => document.querySelector(s);
const J = [
 [
  "--a:#dd5b43;--m:#e0634c;--z:#e77763;--c:#fff;--d:#a8321f;--p:url(app/pic/director.webp)",
  "Pixelbarn, Brighton",
  "Junior Producer",
  "Keep animation projects on time, on budget and on good terms.",
  "Graduate, £25k to £27k"
 ],
 [
  "--a:#47855d;--m:#518d66;--z:#669c77;--c:#fff;--d:#1f5638;--p:url(app/pic/bench.webp)",
  "Marram Coastal Trust, Cornwall",
  "Conservation Technician",
  "Restore dunes and salt marsh with a small crew. Boots, data and sea air.",
  "Apprenticeship"
 ],
 [
  "--a:#3a999b;--m:#459fa1;--z:#64adad;--c:#fff;--d:#125a5e;--p:url(app/pic/crate.webp)",
  "Tidewell Renewables, Aberdeen",
  "Sustainability Analyst",
  "Measure the footprint of wind and tidal projects, then find ways to shrink it.",
  "Graduate, £29k to £32k"
 ],
 [
  "--a:#22709d;--m:#2373a0;--z:#4e8ab1;--c:#fff;--d:#124a72;--p:url(app/pic/swivel.webp)",
  "Brightwater Engineering, Manchester",
  "Data Steward",
  "Look after the data that keeps a big engineering firm honest and moving.",
  "School leaver, £28k to £31k"
 ],
 [
  "--a:#a3bdce;--m:#aac2d1;--z:#b5c9d6;--c:#102f48;--d:#1d4c70;--p:url(app/pic/stump.webp)",
  "Fernhollow Woodland Trust",
  "Woodland Ranger Trainee",
  "Learn traditional woodland management in an ancient forest.",
  "Trainee"
 ]
];
let n = 0, likes = 0, last = null, matched = false, busy = false; const D = $('#deck');
const html = (j, top) => `<article class="cd${top ? '' : ' bk'}" style="${j[0]}"><i class="ch" aria-hidden="true"></i><span class="say y">Save me a seat</span><span class="say n">Not for me</span><h3>${j[2]}</h3><div class="in"><b>${j[1]}</b><p>${j[3]}</p><span class="cp">${j[4]}</span></div></article>`;
const deal = () => { D.innerHTML = html(J[(n + 1) % J.length]) + html(J[n % J.length], 1); D.setAttribute('aria-label', `${J[n % J.length][2]} at ${J[n % J.length][1]}. Left arrow to pass, right arrow if you're interested`); };
const match = () => { matched = true; D.innerHTML = `<article class="cd match" style="${last[0]}"><i class="ch" aria-hidden="true"></i><h3>They saved you a seat</h3><div class="in"><p>${last[1].split(',')[0]} watched your reel and said yes too. Next come three quick questions, then you pick an interview time.</p><a class="go" href="app/">Carry on in the demo</a><button id="again">Swipe again</button></div></article>`; $('#two').style.visibility = 'hidden'; };
const swipe = d => { const c = D.lastElementChild; if (busy || matched) return; busy = true; if (d > 0) { likes++; last = J[n % J.length]; } c.classList.remove('drag'); c.querySelector(d > 0 ? '.y' : '.n').style.opacity = 1; D.firstElementChild.classList.remove('bk'); c.style.transform = `translateX(${d * 130}%) rotate(${d * 18}deg)`; c.style.opacity = 0; setTimeout(() => { n++; busy = false; likes === 2 && d > 0 ? match() : deal(); }, 330); };
let x0 = null, dx = 0;
D.addEventListener('pointerdown', e => { if (busy || matched || e.target.closest('a,button')) return; x0 = e.clientX; dx = 0; D.setPointerCapture(e.pointerId); });
D.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; const c = D.lastElementChild; c.classList.add('drag'); c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; c.querySelector('.y').style.opacity = Math.max(0, Math.min(1, dx / 90)); c.querySelector('.n').style.opacity = Math.max(0, Math.min(1, -dx / 90)); });
const up = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 90) return swipe(Math.sign(dx)); const c = D.lastElementChild; c.classList.remove('drag'); c.style.transform = ''; c.querySelectorAll('.say').forEach(s => s.style.opacity = 0); };
D.addEventListener('pointerup', up); D.addEventListener('pointercancel', up);
D.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); swipe(e.key === 'ArrowLeft' ? -1 : 1); } });
$('.no').onclick = () => swipe(-1); $('.yes').onclick = () => swipe(1);
D.addEventListener('click', e => { if (e.target.id === 'again') { matched = false; likes = 0; $('#two').style.visibility = ''; deal(); } });
deal();

/* The film plays silently while it is on screen. The button starts it again with sound. */
{
 const v = $('#fv'), b = $('#fb'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
 let loud = false;
 new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) v.pause();
  else if (!loud && !calm) v.play().catch(() => {});
 }, { threshold: .25 }).observe(v);
 b.onclick = () => {
  loud = true; v.muted = false; v.loop = false; v.controls = true; v.currentTime = 0; b.hidden = true; v.play().catch(() => {}); v.focus();
 };
 v.onended = () => { loud = false; v.controls = false; v.muted = true; v.loop = true; b.hidden = false; };
}
