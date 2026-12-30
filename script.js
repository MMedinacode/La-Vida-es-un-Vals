const $ = s => document.querySelector(s);
const pesos = n => '$' + n.toLocaleString('es-CL');
const wa = t => 'https://wa.me/56934474532?text=' + encodeURIComponent(t);
for (const a of document.querySelectorAll('[data-wa]')) a.href = wa(a.dataset.wa);

/* ---------- La carta: la del panel del local o, si no responde, la escrita en carta.js ---------- */
const CARTA = window.DATOS?.menu ? Object.entries(window.DATOS.menu).map(([id, c]) => ({ id, t: c.label, nota: c.note, foto: CARTA_BASE.find(b => b.id === id)?.foto,
  items: c.items.map(i => [i.n, i.p2 ? [i.p, i.p2] : i.p, i.d, i.img]) })) : CARTA_BASE;
const plano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const seguro = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const precio = p => !p ? 'Consultar' : Array.isArray(p) ? p.map(pesos).join(' <i>/</i> ') : pesos(p);
for (const e of document.querySelectorAll('[data-desde]')) {
  const p = (CARTA.find(c => c.id === e.dataset.desde)?.items ?? []).flatMap(i => i[1] || []);
  e.textContent = p.length ? 'desde ' + pesos(Math.min(...p)) : '';
}

/* ---------- Milkshakes zodiacales ----------
   Cada signo tiene su foto (fotos/shakes) y sus adornos: [foto, centro x %, centro y %, ancho %, giro]. */
const SIGNOS = [ // nombre, símbolo, fechas, hasta (mes-día), adornos
  ['Aries', '♈', '21 mar al 19 abr', 419, [['oblea', 34, 4, 21, -18], ['oblea', 84, 3, 21, 16]]],
  ['Tauro', '♉', '20 abr al 20 may', 520, [['pie', 82, 3, 48, 14]]],
  ['Géminis', '♊', '21 may al 20 jun', 620, [['kuky', 34, 9, 42, -12], ['kuky', 86, 8, 42, 14]]],
  ['Cáncer', '♋', '21 jun al 22 jul', 722, [['muffin', 84, 5, 46, 12]]],
  ['Leo', '♌', '23 jul al 22 ago', 822, [['galleta', 34, 7, 35, -14], ['tiffany', 86, 9, 39, 10]]],
  ['Virgo', '♍', '23 ago al 22 sep', 922, [['oreo', 34, 9, 42, -10], ['oreo', 86, 8, 42, 12]]],
  ['Libra', '♎', '23 sep al 22 oct', 1022, [['cono', 86, 0, 38, 20]]],
  ['Escorpión', '♏', '23 oct al 21 nov', 1121, [['chocolate', 33, 5, 30, -16], ['blanco', 80, 0, 16, 8], ['trufa', 92, 14, 28, 0]]],
  ['Sagitario', '♐', '22 nov al 21 dic', 1221, [['brownie', 82, 6, 50, 10]]],
  ['Capricornio', '♑', '22 dic al 19 ene', 119, [['waffle', 83, 5, 46, 14]]],
  ['Acuario', '♒', '20 ene al 18 feb', 218, [['menta', 33, 7, 32, -14], ['menta', 86, 7, 32, 14]]],
  ['Piscis', '♓', '19 feb al 20 mar', 320, [['gusano', 33, 4, 31, -14], ['aro', 86, 9, 36, 8]]],
  ['Caballero', '', '', 0, [['kuky', 32, 10, 40, -10], ['chocolate', 78, 2, 28, 10], ['aro', 93, 15, 32, 0]]],
];
const shakes = SIGNOS.map(([s]) => (CARTA.find(c => c.id === 'milkshakes')?.items ?? []).find(i => plano(i[0]).includes(plano(s)))); // el dueño puede reordenarlos o esconder alguno
const foto = f => { const i = new Image(); i.alt = ''; i.src = `fotos/shakes/${f}.webp`; return i; };
const vaso = i => 'vaso-' + plano(SIGNOS[i][0]);
function armar(i) {
  const capa = document.createElement('div'), lleno = foto(vaso(i)); lleno.className = 'lleno';
  capa.append(...SIGNOS[i][4].map(([f, x, y, w, g], n) => { const a = foto('adorno-' + f); a.className = 'adorno'; a.style.cssText = `left:${x}%;top:${y}%;width:${w}%;--g:${g}deg;--n:${n}`; return a; }), lleno);
  return capa;
}
let giro = 0, turno = 0;
async function elegir(i) {
  const [, , fechas] = SIGNOS[i], [nombre, valor, detalle] = shakes[i], este = ++turno;
  if (i < 12) { // gira por el lado más corto y deja el signo arriba
    giro += ((-i * 30 - giro) % 360 + 540) % 360 - 180;
    $('#signos').style.setProperty('--giro', giro + 'deg');
  }
  for (const b of $('#signos').querySelectorAll('button')) b.setAttribute('aria-pressed', +b.dataset.i === i);
  $('#caballero').setAttribute('aria-pressed', i === 12);
  $('#ficha').innerHTML = `<h3>${seguro(nombre)}</h3><p class="fechas">${fechas || 'Para cualquier signo'}</p><p class="detalle">${detalle ? seguro(detalle) + '.' : ''}</p><p class="valor">${precio(valor)}</p>`;
  $('#pedir').href = wa(`¡Hola! Quiero el milkshake ${nombre} 😊`);
  // El vaso se llena de abajo hacia arriba y los adornos caen al final, detrás de la crema.
  const capa = armar(i);
  await Promise.all([...capa.children].map(x => x.decode().catch(() => {}))); // recién se anima con las fotos ya listas
  if (este !== turno) return;
  for (const c of $('#shake').querySelectorAll('div')) { c.className = 'sale'; setTimeout(() => c.remove(), 900); }
  $('#shake').append(capa);
}
SIGNOS.slice(0, 12).forEach(([nombre, s], i) => {
  if (!shakes[i]) return;
  const li = document.createElement('li'); li.style.setProperty('--i', i);
  li.innerHTML = `<button type="button" data-i="${i}" aria-label="${nombre}">${s}\uFE0E</button>`;
  li.firstChild.onclick = () => elegir(i);
  $('#signos').append(li);
});
$('#caballero').onclick = () => elegir(12);
$('#caballero').hidden = !shakes[12];
// Parte en el signo de la fecha de hoy.
const hoy = new Date(), md = (hoy.getMonth() + 1) * 100 + hoy.getDate();
const suyo = md > 1221 || md <= 119 ? 9 : md <= 218 ? 10 : md <= 320 ? 11 : SIGNOS.findIndex(s => md <= s[3]);
const parte = shakes[suyo] ? suyo : shakes.findIndex(Boolean);
if (parte < 0) $('#signo').hidden = true; else {
  elegir(parte);
  // Los demás se adelantan cuando la rueda está cerca, para que cambien al tiro.
  new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!navigator.connection?.saveData) SIGNOS.forEach((s, i) => { if (shakes[i]) for (const f of [vaso(i), ...s[4].map(a => 'adorno-' + a[0])]) foto(f).fetchPriority = 'low'; }); } }, { rootMargin: '300px' }).observe($('#rueda'));
}

/* ---------- Un producto en grande: se abre al tocarlo ----------
   La foto es la que sube el dueño en su panel. Sin foto propia se ve el logo: nunca la foto de otro plato. */
const FOTOS = { chorrillana: 'chorrillana.webp', cheesecake: 'cheesecake.webp', tortas: 'torta.webp' }; // las del local que muestran justo ese producto
const urlFoto = f => /^https?:/.test(f) ? f : 'fotos/' + f;
const ventana = $('#plato');
function verPlato(item, nota) {
  const [n, p, d, img] = item, f = img || FOTOS[plano(n)], signo = f ? -1 : shakes.indexOf(item), vista = $('#plato-foto');
  const logo = () => { vista.className = 'vista logo'; vista.innerHTML = '<svg aria-hidden="true"><use href="#taza"/></svg>'; };
  if (f) {
    const i = new Image(); i.alt = 'Foto de ' + n; i.onerror = logo; i.src = urlFoto(f);
    vista.className = 'vista'; vista.replaceChildren(i);
  } else if (signo >= 0) {
    const s = document.createElement('div'); s.className = 'shake'; s.append(armar(signo));
    vista.className = 'vista vaso'; vista.replaceChildren(s);
  } else logo();
  const pie = signo >= 0 ? 'Imagen en 3D, no es una foto.' : Array.isArray(p) ? '' : nota;
  $('#plato-datos').innerHTML = `<h2 id="plato-n">${seguro(n)}</h2>${d ? `<p class="bajada">${seguro(d)}</p>` : ''}${p === null ? '' : `<p class="valor">${Array.isArray(p) ? `<span>Simple ${pesos(p[0])}</span> <span>Doble ${pesos(p[1])}</span>` : precio(p)}</p>`}${pie ? `<p class="nota">${seguro(pie)}</p>` : ''}`;
  ventana.showModal(); ventana.scrollTop = 0;
}
ventana.onclick = e => { if (e.target === ventana || e.target.closest('.cerrar')) ventana.close(); };
addEventListener('hashchange', () => ventana.close());

/* ---------- Almuerzo de hoy: lo carga el dueño en su panel; si no hay, no se muestra ---------- */
const hoyAlmuerzo = window.DATOS?.almuerzo;
if (hoyAlmuerzo) {
  const { dia, platos, incluye, p } = hoyAlmuerzo;
  const poner = (q, t) => { $(q).textContent = t; $(q).hidden = !t; };
  poner('#fecha', new Date(dia + 'T12:00').toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }));
  $('#platos').innerHTML = platos.map((i, k) => `<li style="--n:${k}">${i.img ? `<img src="${seguro(urlFoto(i.img))}" alt="">` : ''}<button class="ver" type="button">${seguro(i.n)}</button>${i.d ? `<small>${seguro(i.d)}</small>` : ''}${i.p ? `<span class="precio">${pesos(i.p)}</span>` : ''}</li>`).join('');
  [...$('#platos').children].forEach((li, k) => { const i = platos[k]; li.querySelector('.ver').onclick = () => verPlato([i.n, i.p || null, i.d, i.img]); });
  poner('#incluye', incluye ? 'Incluye: ' + incluye : '');
  poner('#total', p ? pesos(p) : '');
  $('#c-almuerzo').hidden = false;
  new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); $('#platos').classList.add('visto'); } }, { rootMargin: '0px 0px -15%' }).observe($('#platos'));
}

/* ---------- Carta ---------- */
$('#lista').innerHTML = CARTA.map(c => `<section class="categoria${c.foto ? '' : ' sin-foto'}" id="c-${c.id}">${c.foto ? `<img src="fotos/${c.foto}.webp" alt="" loading="lazy">` : ''}
  <div><h2>${seguro(c.t)}</h2>${c.nota ? `<p class="nota">${seguro(c.nota)}</p>` : ''}<ul>${c.items.map(([n, p, d], k) =>
    `<li data-t="${seguro(plano([n, d, c.t, c.nota].join(' ')))}" data-k="${k}"><button class="ver" type="button">${seguro(n)}</button><span class="precio">${precio(p)}</span>${d ? `<small>${seguro(d)}</small>` : ''}</li>`).join('')}</ul></div></section>`).join('');
$('#lista').onclick = e => {
  const li = e.target.closest('.ver')?.closest('li'); if (!li) return;
  const c = CARTA.find(c => 'c-' + c.id === li.closest('.categoria').id); verPlato(c.items[li.dataset.k], c.nota);
};
$('#chips').innerHTML = CARTA.map(c => `<a href="#carta/${c.id}">${seguro(c.t)}</a>`).join('');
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
