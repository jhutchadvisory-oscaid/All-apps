/* Posters made of plain shapes, and a deck you can swipe. i ink, g gold, t teal, c cream, n night */
const $ = s => document.querySelector(s), C = { i: '#131722', g: '#ffc233', t: '#0e7c7b', c: '#f6f2e9', n: '#2a3348' };
const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C[f]}"/>`, O = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C[f]}"/>`, ARC = (x, b, r, f) => `<path d="M${x - r} ${b}V${b - r}a${r} ${r} 0 0 1 ${2 * r} 0V${b}Z" fill="${C[f]}"/>`;
const ART = {
  dunes: R(0, 0, 400, 400, 'g') + O(286, 120, 62, 'c') + '<path d="M0 290Q110 190 220 270T400 230V400H0Z" fill="#0e7c7b"/><path d="M0 350Q140 270 260 340T400 320V400H0Z" fill="#131722"/>',
  arch: R(0, 0, 400, 400, 't') + ARC(200, 400, 160, 'c') + ARC(200, 400, 112, 'i') + ARC(200, 400, 62, 'g'),
  sun: R(0, 0, 400, 400, 'n') + O(200, 190, 130, 'g') + R(0, 290, 400, 110, 't') + O(282, 290, 46, 'c'),
  steps: R(0, 0, 400, 400, 'c') + R(40, 260, 80, 140, 't') + R(120, 190, 80, 210, 'i') + R(200, 120, 80, 280, 'g') + R(280, 50, 80, 350, 't') + O(80, 214, 32, 'g'),
  rail: R(0, 0, 400, 400, 'i') + [0, 1, 2, 3, 4].map(i => `<path d="M${-40 + i * 84} 400Q${70 + i * 52} 190 ${300 + i * 12} 0" fill="none" stroke="${C['gtcgt'[i]]}" stroke-width="30"/>`).join(''),
  face: R(0, 0, 400, 640, 't') + O(270, 130, 54, 'c') + `<path d="M40 640V500a160 160 0 0 1 320 0V640Z" fill="${C.g}"/>` + O(200, 300, 92, 'i'),
  pile: R(0, 0, 400, 640, 'i') + R(60, 140, 240, 330, 't') + R(90, 120, 240, 330, 'c') + `<g transform="rotate(9 220 300)">${R(112, 130, 236, 340, 'g')}<path d="M196 240l92 58-92 58z" fill="#131722"/></g>`,
  both: R(0, 0, 400, 640, 'g') + O(150, 300, 118, 't') + O(250, 300, 118, 'c') + `<path d="M200 193a118 118 0 0 1 0 214 118 118 0 0 1 0-214Z" fill="#131722"/>` + R(0, 540, 400, 100, 'i'),
  medal: `<path d="M110 0h70l50 190h-60zM290 0h-70l-50 190h60z" fill="#f6f2e9"/><path d="M110 0h70l50 190h-60z" fill="#0e7c7b"/>` + O(200, 270, 110, 'g') + O(200, 270, 74, 'i') + '<path d="M176 230l62 40-62 40z" fill="#ffc233"/>',
  grad: '<path d="M200 90L390 180 200 270 10 180Z" fill="#131722"/><path d="M90 232v70q110 74 220 0v-70l-110 52Z" fill="#0e7c7b"/><path d="M352 198v120" stroke="#ffc233" stroke-width="14"/>' + O(352, 334, 20, 'g'),
  bag: R(40, 130, 320, 220, 'c') + R(40, 220, 320, 26, 'g') + `<path d="M140 130v-30a30 30 0 0 1 30-30h60a30 30 0 0 1 30 30v30" fill="none" stroke="#f6f2e9" stroke-width="26"/>` + O(200, 233, 26, 'i'),
  person: O(200, 130, 82, 'i') + '<path d="M50 380a150 150 0 0 1 300 0Z" fill="#131722"/>' + O(318, 318, 56, 't') + '<path d="M300 288l48 30-48 30z" fill="#f6f2e9"/>'
};
const art = (k, h = 400, x = '') => `<svg viewBox="0 0 400 ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" ${x}>${ART[k]}</svg>`;
document.querySelectorAll('[data-art]').forEach(e => e.outerHTML = art(e.dataset.art, +e.dataset.h || 400));
const J = [['dunes', 'Marram Coastal Trust, Cornwall', 'Conservation Technician', 'Restore dunes and salt marsh with a small crew. Boots, data and sea air.', 'Apprenticeship, £23k to £25k'], ['arch', 'Fenwright Studio, Leeds', 'Junior Set Builder', 'Make things that only have to stand up for six weeks, but have to look like forever.', 'School leavers, £22k'], ['steps', 'Orrery and Finch, Bristol', 'Graduate Analyst', 'Find out why people do what they do, then explain it to somebody in a hurry.', 'Graduate, £28k to £31k'], ['rail', 'Copperline Trams, Sheffield', 'Trainee Controller', 'Keep a whole city moving from one room with a very good view.', 'Apprenticeship, £24k'], ['sun', 'Tidewell Energy, Hull', 'Wind Technician', 'Climb to the office. The commute is ninety metres, straight up.', 'Graduate or apprentice, £29k']];
let n = 0, likes = 0, last = null, matched = false; const D = $('#deck');
const html = (j, top) => `<article class="cd" ${top ? '' : 'style="transform:scale(.95) translateY(26px)"'}><span class="say y">Interested</span><span class="say n">Pass</span>${art(j[0])}<div class="in"><p>${j[1]}</p><h3>${j[2]}</h3><p>${j[3]}</p><b>${j[4]}</b></div></article>`;
const deal = () => { D.innerHTML = html(J[(n + 1) % J.length]) + html(J[n % J.length], 1); D.setAttribute('aria-label', `${J[n % J.length][2]} at ${J[n % J.length][1]}. Left arrow to pass, right arrow if you're interested`); };
const match = () => { matched = true; D.innerHTML = `<article class="cd match"><svg viewBox="0 0 400 260" aria-hidden="true">${O(150, 130, 112, 't')}${O(250, 130, 112, 'c')}<path d="M200 30a112 112 0 0 1 0 200 112 112 0 0 1 0-200Z" fill="#131722"/><path d="M182 100l46 30-46 30z" fill="#ffc233"/></svg><h3>They liked you back</h3><p>${last[1].split(',')[0]} watched your reel and said yes too. Next you answer a few short questions and pick an interview time.</p><a class="go dk" href="https://jeels-recruitment.netlify.app">Carry on in the demo</a><button id="again" style="font-weight:700;text-decoration:underline;text-underline-offset:4px;min-height:44px">Keep swiping</button></article>`; $('#two').style.visibility = 'hidden'; };
let busy = false;
const swipe = d => { const c = D.lastElementChild; if (busy || matched) return; busy = true; if (d > 0) { likes++; last = J[n % J.length]; } c.classList.remove('drag'); c.querySelector(d > 0 ? '.y' : '.n').style.opacity = 1; D.firstElementChild.style.transform = 'none'; c.style.transform = `translateX(${d * 130}%) rotate(${d * 18}deg)`; c.style.opacity = 0; setTimeout(() => { n++; busy = false; likes === 2 && d > 0 ? match() : deal(); }, 330); };
let x0 = null, dx = 0;
D.addEventListener('pointerdown', e => { if (busy || matched || e.target.closest('a,button')) return; x0 = e.clientX; dx = 0; D.setPointerCapture(e.pointerId); });
D.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; const c = D.lastElementChild; c.classList.add('drag'); c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; c.querySelector('.y').style.opacity = Math.max(0, Math.min(1, dx / 90)); c.querySelector('.n').style.opacity = Math.max(0, Math.min(1, -dx / 90)); });
const up = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 90) return swipe(Math.sign(dx)); const c = D.lastElementChild; c.classList.remove('drag'); c.style.transform = ''; c.querySelectorAll('.say').forEach(s => s.style.opacity = 0); };
D.addEventListener('pointerup', up); D.addEventListener('pointercancel', up);
D.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); swipe(e.key === 'ArrowLeft' ? -1 : 1); } });
$('.no').onclick = () => swipe(-1); $('.yes').onclick = () => swipe(1);
D.addEventListener('click', e => { if (e.target.id === 'again') { matched = false; likes = 0; $('#two').style.visibility = ''; deal(); } });
deal();
