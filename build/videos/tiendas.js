// Fachadas de la calle, dibujadas en SVG. Cada una mide 500 x 800 y se apoya en y = 800.
const letrero = (t, fondo, tinta = '#fff', tam = 46) =>
  `<rect x="34" y="196" width="432" height="92" rx="14" fill="${fondo}"/>
   <text x="250" y="${242 + tam * 0.35}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${tam}" letter-spacing="-1" fill="${tinta}">${t}</text>`;

function toldoTienda(c1, c2) {
  let s = '';
  for (let i = 0; i < 10; i++) {
    const x = 20 + i * 46, c = i % 2 ? c2 : c1;
    s += `<path d="M${x} 306h46v70a23 23 0 0 1-46 0z" fill="${c}"/>`;
  }
  return `<rect x="20" y="372" width="460" height="34" fill="#0f172a" opacity=".12"/>${s}`;
}

const puerta = (c, x = 330) =>
  `<rect x="${x}" y="440" width="130" height="360" rx="6" fill="${c}"/>
   <rect x="${x + 16}" y="458" width="98" height="190" rx="6" fill="#dbeafe"/>
   <path d="M${x + 30} 640l60-182h24l-60 182z" fill="#fff" opacity=".55"/>
   <circle cx="${x + 18}" cy="690" r="8" fill="#fbbf24"/>`;

const vitrina = (dentro, fondo = '#eff6ff') =>
  `<rect x="36" y="440" width="272" height="250" rx="8" fill="#fff"/><rect x="48" y="452" width="248" height="226" fill="${fondo}"/>${dentro}
   <path d="M60 678L150 452h34L94 678z" fill="#fff" opacity=".28"/>`;

const ADENTRO = {
  colmado() {
    let s = '';
    const col = ['#dc2626', '#f59e0b', '#15803d', '#2563eb', '#ea580c', '#0891b2'];
    for (let f = 0; f < 3; f++) {
      const y = 516 + f * 74;
      for (let i = 0; i < 7; i++) {
        const x = 58 + i * 34, c = col[(i * 2 + f * 5) % 6];
        s += (i + f) % 3 === 0
          ? `<rect x="${x + 6}" y="${y - 50}" width="9" height="16" fill="${c}"/><rect x="${x}" y="${y - 38}" width="21" height="38" rx="6" fill="${c}"/>`
          : `<rect x="${x}" y="${y - 32}" width="25" height="32" rx="3" fill="${c}"/><rect x="${x}" y="${y - 22}" width="25" height="10" fill="#fff" opacity=".8"/>`;
      }
      s += `<rect x="48" y="${y}" width="248" height="8" fill="#b45309"/>`;
    }
    return s;
  },
  salon: () =>
    `<ellipse cx="116" cy="540" rx="46" ry="62" fill="#f472b6"/><ellipse cx="116" cy="540" rx="37" ry="53" fill="#e0f2fe"/>
     <path d="M96 566l30-60" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
     <rect x="66" y="616" width="100" height="10" rx="4" fill="#9d174d"/><rect x="80" y="594" width="13" height="22" rx="3" fill="#2563eb"/><rect x="100" y="586" width="11" height="30" rx="3" fill="#15803d"/><rect x="120" y="598" width="20" height="18" rx="3" fill="#f59e0b"/>
     <path d="M196 572q0-14 14-14h40q14 0 14 14v44h-68z" fill="#be185d"/><rect x="186" y="608" width="90" height="20" rx="9" fill="#9d174d"/><rect x="225" y="628" width="12" height="34" fill="#475569"/><rect x="200" y="660" width="62" height="10" rx="5" fill="#475569"/>
     <path d="M202 520a34 34 0 0 1 68 0v12h-68z" fill="#94a3b8"/><rect x="228" y="470" width="14" height="22" fill="#64748b"/>`,
  boutique: () =>
    `<g><circle cx="112" cy="484" r="8" fill="#92400e"/><path d="M92 500q20 10 40 0l8 34-12 26 26 84H70l26-84-12-26z" fill="#dc2626"/><path d="M94 556h36v9H94z" fill="#fbbf24"/><rect x="108" y="644" width="8" height="26" fill="#92400e"/><rect x="90" y="668" width="44" height="7" rx="3" fill="#92400e"/></g>
     <rect x="172" y="500" width="112" height="6" rx="3" fill="#475569"/><rect x="176" y="500" width="6" height="172" fill="#475569"/><rect x="274" y="500" width="6" height="172" fill="#475569"/>
     <path d="M188 514h22l4 74h-30z" fill="#2563eb"/><path d="M214 514h20l6 100h-32z" fill="#15803d"/><path d="M242 514h22l4 62h-30z" fill="#f59e0b"/>
     <path d="M196 656h26l6 14h-36zM234 656h26l6 14h-36z" fill="#7c2d12"/>`,
  ferreteria: () =>
    `<g transform="rotate(-14 104 540)"><rect x="98" y="494" width="13" height="96" rx="5" fill="#b45309"/><path d="M74 482h52l14 10-14 12H74z" fill="#475569"/></g>
     <g transform="rotate(16 180 540)"><rect x="172" y="508" width="15" height="84" rx="6" fill="#64748b"/><path d="M162 494a18 18 0 1 0 35 0l-9 12h-17z" fill="#64748b"/></g>
     <path d="M226 484l54 0-6 16-48 0zM232 500h14v32h-14z" fill="#dc2626"/>
     <rect x="48" y="600" width="248" height="8" fill="#b45309"/>
     ${[['#2563eb', 60], ['#f59e0b', 122], ['#15803d', 184], ['#dc2626', 246]].map(([c, x]) =>
      `<path d="M${x} 634q20-26 40 0" fill="none" stroke="#475569" stroke-width="3"/><rect x="${x - 2}" y="632" width="44" height="44" rx="4" fill="#cbd5e1"/><rect x="${x - 2}" y="644" width="44" height="22" fill="${c}"/>`).join('')}`,
};

const TIENDAS = {
  colmado: { pared: '#fbbf24', borde: '#d97706', t1: '#dc2626', t2: '#fff', puerta: '#15803d', letra: ['Colmado La Esquina', '#dc2626', '#fff', 42] },
  salon: { pared: '#fbcfe8', borde: '#f472b6', t1: '#be185d', t2: '#fff', puerta: '#9d174d', letra: ['Salón Yani', '#9d174d', '#fff', 52] },
  boutique: { pared: '#a7f3d0', borde: '#34d399', t1: '#0f766e', t2: '#fff', puerta: '#115e59', letra: ['Boutique Karla', '#115e59', '#fff', 50] },
  ferreteria: { pared: '#fdba74', borde: '#ea580c', t1: '#1e40af', t2: '#fff', puerta: '#1e3a8a', letra: ['Ferretería Peña', '#1e3a8a', '#fff', 48] },
  materiales: { pared: '#fde68a', borde: '#ca8a04', t1: '#15803d', t2: '#fff', letra: ['Materiales', '#14532d', '#fff', 56], frente: patio },
  almacen: { pared: '#bfdbfe', borde: '#3b82f6', t1: '#0f172a', t2: '#fbbf24', letra: ['Almacén', '#0f1f4d', '#fff', 56], frente: nave },
};

/** Patio de materiales: arena, bloques, varillas y cemento. */
function patio() {
  const bloque = (x, y) => `<rect x="${x}" y="${y}" width="62" height="36" rx="3" fill="#94a3b8"/><rect x="${x + 9}" y="${y + 8}" width="18" height="20" fill="#475569"/><rect x="${x + 35}" y="${y + 8}" width="18" height="20" fill="#475569"/>`;
  return `<rect x="36" y="420" width="428" height="380" fill="#78350f"/><rect x="36" y="420" width="428" height="300" fill="#92400e" opacity=".55"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${56 + i * 17}" y="440" width="9" height="360" fill="${i % 2 ? '#cbd5e1' : '#94a3b8'}"/>`).join('')}
    ${[[330, 764], [396, 764], [330, 726], [396, 726], [363, 688], [330, 650], [396, 650]].map(([x, y]) => bloque(x, y)).join('')}
    <path d="M110 800q80-170 128-170t118 170z" fill="#fbbf24"/><path d="M150 800q60-120 88-120t70 120z" fill="#fcd34d"/>
    <g transform="translate(146 800) scale(.62)">${[[0, -46], [124, -46], [62, -92]].map(([x, y]) => `<rect x="${x}" y="${y}" width="118" height="46" rx="12" fill="#e2e8f0"/><rect x="${x + 26}" y="${y + 10}" width="66" height="26" rx="4" fill="#2563eb"/>`).join('')}</g>`;
}

/** Nave de almacén: portón abierto con tramos de cajas. */
function nave() {
  const caja = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x + w / 2 - 7}" y="${y}" width="14" height="${h}" fill="#fff" opacity=".45"/>`;
  return `<rect x="50" y="420" width="400" height="380" fill="#1e293b"/>${[0, 1, 2].map((i) => `<rect x="50" y="${420 + i * 18}" width="400" height="14" fill="#94a3b8"/>`).join('')}
    ${[590, 700].map((y) => `<rect x="62" y="${y}" width="376" height="10" fill="#ea580c"/>`).join('')}<rect x="62" y="486" width="10" height="314" fill="#2563eb"/><rect x="245" y="486" width="10" height="314" fill="#2563eb"/><rect x="428" y="486" width="10" height="314" fill="#2563eb"/>
    ${caja(80, 522, 74, 68, '#d97706')}${caja(160, 538, 78, 52, '#b45309')}${caja(264, 530, 70, 60, '#b45309')}${caja(342, 516, 78, 74, '#d97706')}
    ${caja(80, 636, 80, 64, '#b45309')}${caja(168, 626, 70, 74, '#d97706')}${caja(264, 620, 84, 80, '#d97706')}${caja(356, 642, 66, 58, '#b45309')}
    ${caja(82, 730, 70, 70, '#d97706')}${caja(158, 742, 80, 58, '#b45309')}${caja(266, 736, 74, 64, '#b45309')}${caja(346, 726, 76, 74, '#d97706')}`;
}

function tienda(tipo) {
  const t = TIENDAS[tipo];
  let baranda = '';
  for (let i = 0; i < 9; i++) baranda += `<rect x="${38 + i * 50}" y="138" width="20" height="38" rx="6" fill="${t.borde}"/>`;
  return `<rect x="26" y="120" width="448" height="20" rx="6" fill="${t.borde}"/>${baranda}
    <rect x="10" y="170" width="480" height="630" fill="${t.pared}"/><rect x="10" y="170" width="480" height="14" fill="${t.borde}"/>
    <rect x="10" y="730" width="480" height="70" fill="${t.borde}"/>
    ${letrero(...t.letra)}${t.frente ? t.frente() : vitrina(ADENTRO[tipo]()) + puerta(t.puerta)}${toldoTienda(t.t1, t.t2)}`;
}

/** Lo que una ferretería tiene afuera: fundas de cemento, tubos y varillas. Suelo en y = 0. */
function materiales() {
  const funda = (x, y) => `<rect x="${x}" y="${y}" width="118" height="46" rx="12" fill="#cbd5e1"/><rect x="${x + 26}" y="${y + 10}" width="66" height="26" rx="4" fill="#2563eb"/>`;
  return [[0, -46], [124, -46], [248, -46], [62, -92], [186, -92], [124, -138]].map(([x, y]) => funda(x, y)).join('');
}
const tubos = () => ['#f8fafc', '#e2e8f0', '#f8fafc', '#cbd5e1'].map((c, i) =>
  `<g transform="translate(${i * 24} 0) rotate(5)"><rect x="0" y="${-430 + i * 26}" width="17" height="${430 - i * 26}" fill="${c}"/><ellipse cx="8.5" cy="${-430 + i * 26}" rx="8.5" ry="4" fill="#64748b"/></g>`).join('');

function palma(x, y, k = 1) {
  const hojas = [-165, -140, -100, -60, -25, 5].map((g) => `<path d="M0 0q60-46 130 8q-66-18-130 8z" transform="rotate(${g})" fill="#15803d"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9 0q-16 190 4 400h24q-22-210-8-400z" fill="#92400e"/>${hojas}</g>`;
}

/** Una cuadra: fachadas de 540 en 540, con postes y cables. Suelo en y = 1500. */
function calle(tipos, { id = 'calle', palmas = [], cables = true } = {}) {
  const ancho = Math.max(1080, tipos.length * 540);
  const postes = [];
  if (cables) for (let x = 0; x <= ancho; x += 1080) postes.push(x);
  return `<svg id="${id}" class="abs" style="left:0;top:0;overflow:visible" width="${ancho}" height="1920" viewBox="0 0 ${ancho} 1920">
    ${palmas.map(([x, y, k]) => palma(x, y, k)).join('')}
    ${postes.map((x) => `<path d="M${x} 800q540 60 1080 0M${x} 822q540 70 1080 0" fill="none" stroke="#0f1f4d" stroke-width="4"/>`).join('')}
    ${postes.map((x) => `<rect x="${x - 9}" y="770" width="18" height="730" fill="#334155"/><rect x="${x - 50}" y="794" width="100" height="12" fill="#334155"/>`).join('')}
    ${tipos.map((t, i) => (t ? `<g transform="translate(${20 + i * 540} 700)">${tienda(t)}</g>` : '')).join('')}
    <rect x="-1080" y="1500" width="${ancho + 2160}" height="54" fill="#cbd5e1"/><rect x="-1080" y="1548" width="${ancho + 2160}" height="14" fill="#94a3b8"/>
    <rect x="-1080" y="1562" width="${ancho + 2160}" height="800" fill="#0f1f4d"/>
    ${Array.from({ length: Math.ceil(ancho / 180) + 12 }, (_, i) => `<rect x="${(i - 6) * 180 + 30}" y="1716" width="100" height="12" rx="6" fill="#fff" opacity=".35"/>`).join('')}
  </svg>`;
}
