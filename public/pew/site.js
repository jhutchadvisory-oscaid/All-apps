/* A deck you can swipe. Each job is a short video of someone who works there */
const $ = s => document.querySelector(s);
// clip, who is talking, job title, where, what it is, route
const J = [
 ["e", "Rhian, head of digital", "Clinical Safety Analyst", "Northgate Health Partnership, Bristol", "Help teams prove new digital tools are safe before patients ever see them.", "Graduate, £27k to £30k"],
 ["j", "Gethin, head ranger", "Conservation Technician", "Marram Coastal Trust, Cornwall", "Restore dunes and salt marsh with a small crew. Boots, data and sea air.", "Apprenticeship"],
 ["d", "Olivia, head of bids", "Bid Writer", "Halden & Vale, London", "Win big contracts with clear writing and a knack for people.", "Graduate"],
 ["i", "Ines, studio manager", "Service Designer", "Fieldwork Studio, Leeds", "Turn messy real-world problems into services people can use.", "Graduate"],
 ["b", "Jay, head of customer success", "Product Operations Analyst", "Signal Loop, Glasgow", "Keep two-week sprints running smoothly for a software team.", "Graduate"]
];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let n = 0, likes = 0, last = null, matched = false, busy = false; const D = $('#deck');
const html = (j, top) => `<article class="cd pv${top ? '' : ' bk'}">${top && !still ? `<video src="app/vid/${j[0]}.mp4" poster="app/pic/p_${j[0]}.webp" muted autoplay loop playsinline tabindex="-1" aria-hidden="true"></video>` : `<img src="app/pic/p_${j[0]}.webp" alt="">`}<span class="say y">I'm interested</span><span class="say n">Not for me</span><div class="in"><p>${j[1]}</p><h3>${j[2]}</h3><b>${j[3]}</b><p>${j[4]}</p><span class="cp">${j[5]}</span></div></article>`;
const deal = () => { const a = J[n % J.length]; D.innerHTML = html(J[(n + 1) % J.length]) + html(a, 1); D.setAttribute('aria-label', `${a[2]} at ${a[3]}. Left arrow to pass, right arrow if you're interested`); };
const match = () => { matched = true; D.innerHTML = `<article class="cd match" style="--a:#dd5b43;--m:#e0634c;--z:#e77763;--c:#fff;--d:#a8321f;--p:url(app/pic/director.webp)"><i class="ch" aria-hidden="true"></i><h3>They saved you a seat</h3><div class="in"><p>${last[3].split(',')[0]} watched your reel and said yes too. Next come three quick questions, then you pick an interview time.</p><a class="go" href="app/">Carry on in the demo</a><button id="again">Swipe again</button></div></article>`; $('#two').style.visibility = 'hidden'; };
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

/* The smaller clips play while they can be seen */
if (!still) { const o = new IntersectionObserver(E => E.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 }); document.querySelectorAll('.lp').forEach(v => o.observe(v)); }
