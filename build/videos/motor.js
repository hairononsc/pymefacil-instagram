// Motor de animación por reloj: ver(t) deja el lienzo como se ve en el segundo t.
// data-a="efecto,inicio[,duración]" entra; data-o="efecto,inicio[,duración]" sale.
const lim = (v) => Math.max(0, Math.min(1, v));
const tramo = (t, a, d) => lim((t - a) / d);
const suave = (p) => 1 - Math.pow(1 - p, 3);
const ambos = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const rebote = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2));
const el = (id) => document.getElementById(id);
const RD = (v) => 'RD$ ' + Math.round(v).toLocaleString('en-US');

const EFECTOS = {
  sube: (p) => [lim(p * 2.5), 0, 70 * (1 - suave(p)), 1],
  uisube: (p) => [lim(p * 2.5), 0, 22 * (1 - suave(p)), 1],
  baja: (p) => [lim(p * 2.5), 0, -60 * (1 - suave(p)), 1],
  der: (p) => [lim(p * 2.5), 90 * (1 - suave(p)), 0, 1],
  pop: (p) => [lim(p * 4), 0, 0, 0.6 + 0.4 * rebote(p)],
  tel: (p) => [1, 0, 1350 * (1 - suave(p)), 1],
  ver: (p) => [p, 0, 0, 1],
  toque: (p) => [p <= 0 || p >= 1 ? 0 : Math.sin(Math.PI * p), 0, 0, 1.7 - 0.9 * suave(p)],
  pagina: (p) => [1, 764 * (1 - ambos(p)), 0, 1],
};

/** Titular que entra palabra por palabra. *palabra* va en verde. */
function titular(texto, t0, { top = 330, tam = 96, sale } = {}) {
  let i = 0, dentro = false;
  const html = texto.split('\n').map((l) => l.split(' ').map((p) => {
    if (p.startsWith('*')) dentro = true;
    const cierra = p.replace(/[.,?!»]+$/, '').endsWith('*');
    const limpia = p.replaceAll('*', '');
    const s = `<span class="p" data-a="sube,${(t0 + i++ * 0.075).toFixed(3)},.42">${dentro ? `<em>${limpia}</em>` : limpia}</span>`;
    if (cierra) dentro = false;
    return s;
  }).join(' ')).join('<br>');
  return `<h1 style="top:${top}px;font-size:${tam}px" ${sale ? `data-o="ver,${sale},.2"` : ''}>${html}</h1>`;
}

const escena = (a, b, html) => `<div class="escena" data-de="${a}" data-hasta="${b}">${html}</div>`;
const telefono = (t0, uis, top = 606) => `<div class="tel" style="top:${top}px" data-a="tel,${t0},.7"><div class="vidrio">${uis}</div></div>`;
const toque = (x, y, t) => `<div class="toque" style="left:${x}px;top:${y}px" data-a="toque,${t},.6"></div>`;

/** El toldo que baja y tapa el cambio de escena. */
function toldo() {
  let s = '';
  for (let i = 0; i < 8; i++) s += `<path d="M${i * 135} 0h135v2060a67.5 67.5 0 0 1-135 0z" fill="${i % 2 ? '#fff' : guion.toldo || '#1e40af'}"/>`;
  return `<svg id="toldo" viewBox="0 0 1080 2140">${s}</svg>`;
}

let guion, animados, escenas, relojFn;
function iniciar(nombre) {
  guion = GUIONES[nombre];
  el('lienzo').innerHTML = guion.html + toldo() +
    `<div id="marca"><img src="../assets/logo-pf.png">PymeFácil</div>`;
  const lee = (s) => { const [fx, t, d] = s.split(','); return { fx, t: +t, d: +(d || 0.45) }; };
  animados = [...document.querySelectorAll('[data-a],[data-o]')].map((n) => ({
    n, a: n.dataset.a && lee(n.dataset.a), o: n.dataset.o && lee(n.dataset.o),
  }));
  escenas = [...document.querySelectorAll('.escena')];
  relojFn = guion.reloj || (() => {});
  window.DURACION = guion.dura;
  ver(0);
}

function ver(t) {
  for (const e of escenas) e.style.display = t >= +e.dataset.de && t < +e.dataset.hasta ? '' : 'none';
  for (const { n, a, o } of animados) {
    let [op, x, y, k] = [1, 0, 0, 1];
    if (a) [op, x, y, k] = EFECTOS[a.fx](tramo(t, a.t, a.d));
    if (o) op *= 1 - tramo(t, o.t, o.d);
    n.style.opacity = op;
    if (n.classList.contains('ui')) k *= 2.3152;
    n.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  }
  // El toldo tapa todo justo en el corte: 0.35 s antes y 0.35 s después.
  let y = -2160, tapa = 0;
  for (const c of guion.cortes) if (Math.abs(t - c) < 0.35) { const p = (t - c) / 0.35; y = p < 0 ? -2150 * ambos(-p) : 2150 * ambos(p); tapa = lim(3 - 3 * Math.abs(p)); }
  el('toldo').style.transform = `translateY(${y}px)`;
  el('marca').style.background = `rgba(30,64,175,${tapa})`;
  relojFn(t);
}

/** Lo que tiene que sonar y cuándo: cortes, toques y avisos de "listo". */
function sonidos() {
  const de = (fx) => animados.filter((x) => x.a && x.a.fx === fx).map((x) => x.a.t);
  return JSON.stringify({ dura: DURACION, cortes: guion.cortes, paginas: de('pagina'), toques: de('toque').map((t) => t + 0.25), listo: guion.listo || [], voz: guion.voz || [], ritmo: guion.ritmo || 'merengue' });
}
