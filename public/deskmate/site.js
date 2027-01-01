/* The street on the front page: pick a day and the homes with a free desk turn their lights on. Measured in the metres the picture was drawn in. */
const PW = 32.2, PH = 12.6, PB = -.9, W = 4.6, $ = s => document.querySelector(s);
const H = [
  { k: 'library', n: 'The night library', by: 'Dr. Osei', wk: 4, p: 12, c: '#6f500b', w: [0, 1], d: [0, 1, 3, 4], q: 'Four thousand books and one cat who thinks she owns them. Open until nine, for people who only wake up at six.' },
  { k: 'loft', n: 'The pink loft', by: 'Marguerite', wk: 6, p: 14, c: '#1d4034', w: [2, 0], d: [0, 1, 2, 4], q: 'Top floor of a tall thin house, with the best light in the street from about ten. I make very strong coffee at eleven.' },
  { k: 'attic', n: 'The writing room', by: 'Constance', wk: 8, p: 13, c: '#1c4a58', w: [2, 1], d: [1, 2, 3], q: 'A women-only room under the eaves. Two novels have been finished here, one of them mine.' },
  { k: 'kitchen', n: 'The long table', by: 'Bea and Cal', wk: 9, p: 10, c: '#9c1c28', w: [0, 1], d: [0, 2, 3, 4], q: 'Four of us around one big table, soup at one, and a rule that nobody talks about work while eating it.' },
  { k: 'studio', n: 'Garden studio', by: 'Theo', wk: 11, p: 18, c: '#1f4a86', w: [1, 1], d: [1, 3], q: 'A proper studio at the bottom of the garden. Biscuit will visit at lunchtime and expects to be acknowledged.' },
  { k: 'mews', n: '', c: '#26282c', w: [1, 0], d: [] },
  { k: 'harbour', n: 'Harbour porthole', by: 'Ines', wk: 14, p: 16, c: '#1d3a5f', w: null, d: [0, 2, 4], q: 'We live on a converted barge. It rocks very slightly when the ferry goes past, which most people find they miss by Friday.' }];
const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
let day = 0, cur = 'loft';
const win = (h, i) => h.w ? { x: i * W + [1.15, 3.35][h.w[1]], z: [1.15, 4.25, 7.1][h.w[0]], w: h.w[0] < 2 ? 1.12 : 1, h: [2.15, 2, 1.7][h.w[0]] } : { x: 29.8, z: .9, w: 2.1, h: .75 };
const at = (x, z, w, h) => `left:${x / PW * 100}%;top:${(PB + PH - z - h) / PH * 100}%;width:${w / PW * 100}%;height:${h / PH * 100}%;background-size:${PW / w * 100}% ${PH / h * 100}%;background-position:${x / (PW - w) * 100}% ${(PB + PH - z - h) / (PH - h) * 100}%`;
function lights() {
  const on = H.map((h, i) => [h, i]).filter(([h]) => h.d.includes(day));
  document.querySelectorAll('.lw,.hs').forEach(e => e.remove());
  $('#strip').insertAdjacentHTML('beforeend', on.map(([h, i]) => { const w = win(h, i), up = h.w?.[0] === 2, l = h.w ? i * W : 27.7, wd = h.w ? W : 4.4, z = up ? w.z - .18 : w.z + w.h + .2;
    return `<i class="lw" style="${at(w.x - w.w / 2 - .03, w.z - .03, w.w + .06, w.h + .06)}"></i>${h.w ? `<i class="lw" style="${at(i * W + .55, 2.52, 1.2, .78)}"></i>` : ''}<button class="hs ${up ? 'und' : ''}" data-k="${h.k}" aria-pressed="${h.k === cur}" aria-label="${h.n}, £${h.p} a day" style="left:${l / PW * 100}%;width:${wd / PW * 100}%"><span style="left:${(w.x - l) / wd * 100}%;top:${(PB + PH - z) / PH * 100}%">£${h.p}</span></button>`; }).join(''));
  $('#cnt').textContent = `${NUM[on.length]} lights on`;
  if (!on.some(([h]) => h.k === cur)) pick(on[0][0].k);
}
function pick(k) {
  cur = k; const h = H.find(x => x.k === k); document.documentElement.style.setProperty('--acc', h.c);
  $('#hn').textContent = h.n; $('#hq').textContent = h.q; $('#hb').textContent = `${h.by}, ${h.wk} minutes' walk, £${h.p} for the day`;
  const im = new Image(); im.src = `app/room-${k}.webp`; im.alt = `The desk at ${h.n}`; im.className = 'in'; im.decode().catch(() => {}).then(() => { if (cur !== k) return; $('#pic').append(im); setTimeout(() => [...$('#pic').children].slice(0, -1).forEach(e => e.remove()), 550); });
  document.querySelectorAll('.hs').forEach(e => e.setAttribute('aria-pressed', e.dataset.k === k));
}
$('#dys').innerHTML = DAY.map((d, i) => `<button data-d="${i}" aria-pressed="${!i}">${d}</button>`).join('');
addEventListener('click', e => { const d = e.target.closest('[data-d]'), h = e.target.closest('.hs');
  if (d) { day = +d.dataset.d; document.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', b === d)); lights(); }
  if (h) { pick(h.dataset.k); const r = $('#home').getBoundingClientRect(); if (r.top > innerHeight * .72) scrollBy({ top: r.top - innerHeight * .5, behavior: 'smooth' }); } });
/* the door */
const D = $('#door'); D.onclick = () => { const o = D.getAttribute('aria-pressed') !== 'true'; D.setAttribute('aria-pressed', o); D.querySelector('.k').textContent = o ? "You're in. Close the door" : 'Try the key'; };
const fit = () => { const w = D.clientWidth, H0 = w * 1558 / 720, off = H0 - D.clientHeight, t = H0 * .541 - off, h = H0 * .312; D.querySelectorAll('.bh,.lf').forEach(e => Object.assign(e.style, { top: t + 'px', height: h + 'px' })); const l = D.querySelector('.lf'); Object.assign(l.style, { backgroundImage: 'url(app/door-1.webp)', backgroundSize: `${w}px ${H0}px`, backgroundPosition: `${-w * .339}px ${-H0 * .541}px` }); };
new ResizeObserver(fit).observe(D);
/* hosting */
const sum = () => { const d = +$('#rd').value, p = +$('#rp').value; $('#sum').textContent = '£' + Math.round(d * p * .85); $('#ld').textContent = `${d} ${d === 1 ? 'day' : 'days'} booked a month`; $('#lp').textContent = `£${p} a day`; };
$('#rd').oninput = $('#rp').oninput = sum; sum(); pick('loft'); lights();
if (innerWidth <= 860) { const s = $('#st'); s.scrollLeft = s.scrollWidth * .1; }
