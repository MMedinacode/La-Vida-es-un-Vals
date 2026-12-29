const $ = s => document.querySelector(s);
const pesos = n => '$' + n.toLocaleString('es-CL');
const wa = t => 'https://wa.me/56934474532?text=' + encodeURIComponent(t);
for (const a of document.querySelectorAll('[data-wa]')) a.href = wa(a.dataset.wa);

/* ---------- Milkshakes zodiacales ----------
   Adornos dibujados alrededor del (0,0); cada signo dice color, salsa y adornos según los ingredientes de la carta. */
const A = {
  oblea: '<rect x="-5" y="-34" width="10" height="60" rx="4" fill="#dca85f"/><path d="M-5-24l10 6M-5-10l10 6M-5 4l10 6" stroke="#9c6428" stroke-width="3"/>',
  pie: '<path d="M-20 12 0-22l20 34z" fill="#fbeb8c"/><path d="M-22 12h44v7h-44z" fill="#c98a45"/><path d="M-9-7Q0-30 9-7z" fill="#fff"/>',
  kuky: '<circle r="17" fill="#d79a55"/><g fill="#4a2412"><circle cx="-6" cy="-6" r="3"/><circle cx="6" cy="-3" r="3.4"/><circle cx="-2" cy="7" r="3"/><circle cx="9" cy="8" r="2.4"/></g>',
  muffin: '<path d="M-14 2h28l-5 20H-9z" fill="#c23a55"/><path d="M-19 4q-4-24 19-24T19 4z" fill="#b9793e"/><g fill="#fff3dc"><circle cx="-6" cy="-8" r="2"/><circle cx="6" cy="-11" r="2"/><circle cx="3" cy="-3" r="2"/></g>',
  galleta: '<rect x="-15" y="-15" width="30" height="30" rx="5" fill="#eab765"/><g fill="#b5742f"><circle cx="-6" cy="-6" r="2"/><circle cx="6" cy="-6" r="2"/><circle cx="-6" cy="6" r="2"/><circle cx="6" cy="6" r="2"/></g>',
  oreo: '<circle r="17" fill="#241713"/><circle r="12" fill="none" stroke="#5b443c" stroke-width="2.4" stroke-dasharray="3 3"/><circle r="5" fill="#fffaf0"/>',
  cono: '<path d="M-12-4h24L0 32z" fill="#dba45a"/><path d="M-7 6 8 0M-4 16l9-5" stroke="#9c6428" stroke-width="2"/><circle cy="-10" r="14" fill="#f39ab4"/>',
  chocolate: '<rect x="-12" y="-18" width="24" height="36" rx="3" fill="#4b2413"/><path d="M0-18v36M-12-6h24M-12 6h24" stroke="#7c4729" stroke-width="2.4"/>',
  brownie: '<rect x="-20" y="-13" width="40" height="28" rx="4" fill="#4b2716"/><path d="M-20-9q0-5 5-5h30q5 0 5 5v3q-10 5-20 1t-20 2z" fill="#7d4a2c"/>',
  waffle: '<rect x="-18" y="-18" width="36" height="36" rx="6" fill="#e6ab58"/><path d="M-7-18v36M7-18v36M-18-7h36M-18 7h36" stroke="#a86a28" stroke-width="3.4"/>',
  dulces: '<g><circle cx="-12" cy="2" r="6" fill="#ffd23f"/><circle cx="0" cy="-8" r="6" fill="#ff5d73"/><circle cx="12" cy="1" r="6" fill="#5fd068"/><circle cx="-3" cy="8" r="6" fill="#ff9a3c"/><circle cx="9" cy="12" r="5" fill="#4aa8ff"/></g>',
  menta: '<rect x="-14" y="-14" width="28" height="28" rx="4" fill="#3f2012"/><rect x="-14" y="-4" width="28" height="8" fill="#8fe0b4"/>',
};
const SIGNOS = [ // símbolo, fechas (hasta mes-día), batido, salsa, adornos
  ['♈', '21 mar al 19 abr', 419, '#f6e3b4', '#b3203a', ['oblea', 'oblea']], ['♉', '20 abr al 20 may', 520, '#f7ec9a', '#fff0c4', ['pie']],
  ['♊', '21 may al 20 jun', 620, '#f6e3b4', '#4a2412', ['kuky', 'kuky']], ['♋', '21 jun al 22 jul', 722, '#f5a3b5', '#b3203a', ['muffin']],
  ['♌', '23 jul al 22 ago', 822, '#e8c48a', '#b5692b', ['galleta', 'galleta']], ['♍', '23 ago al 22 sep', 922, '#d9d3cc', '#4a2412', ['oreo', 'oreo']],
  ['♎', '23 sep al 22 oct', 1022, '#b0507a', '#b3203a', ['cono', 'dulces']], ['♏', '23 oct al 21 nov', 1121, '#7a4529', '#2e1408', ['chocolate', 'chocolate']],
  ['♐', '22 nov al 21 dic', 1221, '#faf6ea', '#4a2412', ['brownie']], ['♑', '22 dic al 19 ene', 119, '#b98a5e', '#4a2412', ['waffle']],
  ['♒', '20 ene al 18 feb', 218, '#a5e0c0', '#4a2412', ['menta', 'menta']], ['♓', '19 feb al 20 mar', 320, '#7fd0ea', '#b3203a', ['dulces', 'dulces']],
  ['', '', 0, '#8a5230', '#b5692b', ['galleta', 'chocolate']],
];
const shakes = CARTA[0].items;
const poner = (lista, sitios) => lista.map((k, i) => `<g transform="translate(${sitios[i]})"><g class="adorno" style="animation-delay:${i * 70}ms">${A[k]}</g></g>`).join('');
let giro = 0;
function elegir(i) {
  const [, fechas, , batido, salsa, adornos] = SIGNOS[i], [nombre, precio, detalle] = shakes[i];
  if (i < 12) { // gira por el lado más corto y deja el signo arriba
    giro += ((-i * 30 - giro) % 360 + 540) % 360 - 180;
    $('#signos').style.setProperty('--giro', giro + 'deg');
  }
  $('#signos').childNodes.forEach((li, k) => li.firstChild.setAttribute('aria-pressed', k === i));
  $('#caballero').setAttribute('aria-pressed', i === 12);
  $('#vaso').style.cssText = `--batido:${batido};--salsa:${salsa}`;
  $('#atras').innerHTML = poner(adornos, ['118 44) rotate(24', '42 46) rotate(-24']);
  $('#delante').innerHTML = adornos.length > 1 ? '<circle class="adorno" cx="84" cy="10" r="9" fill="#d2203f"/>' : '';
  $('#ficha').innerHTML = `<h3>${nombre}</h3><p class="fechas">${fechas || 'Para cualquier signo'}</p><p class="detalle">${detalle}.</p><p class="valor">${pesos(precio)}</p>`;
  $('#pedir').href = wa(`¡Hola! Quiero el milkshake ${nombre} 😊`);
}
SIGNOS.slice(0, 12).forEach(([s], i) => {
  const li = document.createElement('li'); li.style.setProperty('--i', i);
  li.innerHTML = `<button type="button" aria-label="${shakes[i][0]}">${s}\uFE0E</button>`;
  li.firstChild.onclick = () => elegir(i);
  $('#signos').append(li);
});
$('#caballero').onclick = () => elegir(12);
// Parte en el signo de la fecha de hoy.
const hoy = new Date(), md = (hoy.getMonth() + 1) * 100 + hoy.getDate();
elegir(md > 1221 || md <= 119 ? 9 : md <= 218 ? 10 : md <= 320 ? 11 : SIGNOS.findIndex(s => md <= s[2]));

/* ---------- Carta ---------- */
const plano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const precio = p => Array.isArray(p) ? p.map(pesos).join(' <i>/</i> ') : pesos(p);
$('#lista').innerHTML = CARTA.map(c => `<section class="categoria${c.foto ? '' : ' sin-foto'}" id="c-${c.id}">${c.foto ? `<img src="fotos/${c.foto}.webp" alt="" loading="lazy">` : ''}
  <div><h2>${c.t}</h2>${c.nota ? `<p class="nota">${c.nota}</p>` : ''}<ul>${c.items.map(([n, p, d]) =>
    `<li data-t="${plano([n, d, c.t, c.nota].join(' '))}"><b>${n}</b><span class="precio">${precio(p)}</span>${d ? `<small>${d}</small>` : ''}</li>`).join('')}</ul></div></section>`).join('');
$('#chips').innerHTML = CARTA.map(c => `<a href="#carta/${c.id}">${c.t}</a>`).join('');
$('#buscar').oninput = e => {
  const q = plano(e.target.value.trim()).split(/\s+/);
  let hay = 0;
  for (const s of document.querySelectorAll('.categoria')) {
    let n = 0;
    for (const li of s.querySelectorAll('li')) n += !(li.hidden = !q.every(x => li.dataset.t.includes(x)));
    s.hidden = !n; hay += n;
  }
  $('#nada').textContent = hay ? '' : `No encontramos "${e.target.value.trim()}" en la carta. Prueba con otra palabra.`;
  const tope = $('.buscador').offsetTop; if (scrollY > tope) scrollTo({ top: tope, behavior: 'instant' });
};
const chips = [...$('#chips').children];

/* ---------- Celebraciones ---------- */
const f = $('#celebrar');
f.fecha.min = new Date(Date.now() - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
f.onsubmit = e => {
  e.preventDefault();
  open(wa(`¡Hola! Quiero consultar disponibilidad para celebrar: ${f.que.value}. Fecha: ${f.fecha.value.split('-').reverse().join('-')}. Personas: ${f.personas.value}.`), '_blank', 'noopener');
};

// Marca en la barra la categoría que se está mirando.
const vigia = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) {
  const chip = chips.find(a => a.hash === '#carta/' + e.target.id.slice(2));
  chips.forEach(a => a.classList.toggle('aqui', a === chip));
  $('#chips').scrollTo({ left: chip.offsetLeft - 20, behavior: 'smooth' });
} }, { rootMargin: '-25% 0px -70%' });
document.querySelectorAll('.categoria').forEach(s => vigia.observe(s));
