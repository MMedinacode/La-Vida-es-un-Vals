// Muestra un apartado a la vez según la dirección (#carta, #nosotros...). #carta/waffles abre la carta en esa categoría: sirve para un QR.
const apartados = [...document.querySelectorAll('.apartado')];
const titulo = document.title, riel = document.querySelector('.riel');
function marcar() {
  const a = document.querySelector('nav a[aria-current]');
  if (a) riel.style.cssText = `width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`;
}
const partes = () => (location.hash.slice(1) || 'inicio').split('/');
const activo = () => document.querySelector('.apartado.activo')?.id;
function abrir() {
  const [id, dentro] = partes(), este = apartados.find(a => a.id === id);
  if (!este) return; // por ejemplo #contenido, el enlace para saltar el menú
  const mismo = activo() === id;
  for (const a of apartados) a.classList.toggle('activo', a === este);
  for (const a of document.querySelectorAll('nav a')) a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  marcar();
  document.title = id === 'inicio' ? titulo : este.querySelector('h1').textContent + ' · La Vida es un Vals';
  const meta = dentro && document.getElementById('c-' + dentro);
  meta ? meta.scrollIntoView({ behavior: mismo ? 'smooth' : 'instant' }) : scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => document.startViewTransition && activo() !== partes()[0] ? document.startViewTransition(abrir).ready.catch(() => {}) : abrir());
// Tocar otra vez la misma categoría no cambia la dirección, pero igual debe llevar ahí.
document.addEventListener('click', e => { const a = e.target.closest('a[href*="/"][href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); abrir(); } });
abrir();
addEventListener('resize', marcar);
document.fonts?.ready.then(marcar);
