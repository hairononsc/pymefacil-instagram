// Serie «Elige cómo quieres vender»: un reel por tipo de negocio, con la misma voz.
// Los tiempos salen de cuánto dura cada frase (voz/duraciones.js): al cambiar una voz, las pantallas la siguen.
// Solo se anuncia lo que ya existe en la app para ese negocio.

/** Persona de pie; su base queda en y = 0 y mide unos 560 de alto. */
function persona({ piel, pelo, ropa, pantalon = '#1e293b', largo = false, gorra }) {
  return `<g><ellipse cx="0" cy="0" rx="112" ry="13" fill="#0f172a" opacity=".22"/>
    <path d="M-52-240h104l-8 232h-36l-8-160-8 160h-36z" fill="${pantalon}"/><path d="M-50-14h40v14h-52q0-12 12-14zM50-14h-40v14h52q0-12-12-14z" fill="#0f172a"/>
    <path d="M-64-398q64-30 128 0 24 12 26 48l8 96-34 4-6-70v90H-58v-90l-6 70-34-4 8-96q2-36 26-48z" fill="${ropa}"/>
    <circle cx="-80" cy="-246" r="17" fill="${piel}"/><circle cx="80" cy="-246" r="17" fill="${piel}"/>
    ${largo ? `<path d="M-66-500q0-76 66-76t66 76v92q-20 18-34 4h-64q-14 14-34-4z" fill="${pelo}"/>` : ''}
    <rect x="-18" y="-432" width="36" height="40" fill="${piel}"/><ellipse cx="0" cy="-484" rx="52" ry="60" fill="${piel}"/>
    <path d="M-55-486q-6-74 55-74t55 74q-14-36-44-40-34 14-66 40z" fill="${pelo}"/>
    ${gorra ? `<path d="M-56-508q2-56 56-56t56 56z" fill="${gorra}"/><rect x="-6" y="-514" width="84" height="13" rx="6" fill="${gorra}"/>` : ''}
    <circle cx="-19" cy="-486" r="6" fill="#0f172a"/><circle cx="19" cy="-486" r="6" fill="#0f172a"/>
    <g transform="translate(0 -455)"><ellipse id="boca" rx="13" ry="5" fill="#7f1d1d"/></g></g>`;
}

const MOTOR = `<g><circle cx="-92" cy="-44" r="42" fill="none" stroke="#0f172a" stroke-width="15"/><circle cx="96" cy="-44" r="42" fill="none" stroke="#0f172a" stroke-width="15"/><circle cx="-92" cy="-44" r="9" fill="#94a3b8"/><circle cx="96" cy="-44" r="9" fill="#94a3b8"/>
  <path d="M-92-44l44-52h70l74 52M96-44l-32-104" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20-126q42-22 82-2l-8 36h-60z" fill="#dc2626"/><path d="M-116-122h92l8 18h-78q-22 0-22-18z" fill="#1e293b"/><rect x="-38" y="-88" width="56" height="42" rx="9" fill="#94a3b8"/><path d="M36-154h42" stroke="#1e293b" stroke-width="10" stroke-linecap="round"/><circle cx="82" cy="-122" r="13" fill="#fde047"/><path d="M-20-44h-104" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/></g>`;
const CAMION = `<g><rect x="-250" y="-262" width="330" height="214" rx="12" fill="#fff"/><rect x="-250" y="-150" width="330" height="26" fill="#2563eb"/><text x="-85" y="-176" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#1e3a8a">AL POR MAYOR</text><path d="M88-208h84q18 0 28 20l34 66v74H88z" fill="#f59e0b"/><path d="M108-190h58q10 0 16 12l24 50h-98z" fill="#dbeafe"/><rect x="-250" y="-56" width="484" height="18" fill="#334155"/>
  ${[-170, -20, 160].map((x) => `<circle cx="${x}" cy="-36" r="36" fill="#0f172a"/><circle cx="${x}" cy="-36" r="14" fill="#cbd5e1"/>`).join('')}</g>`;

Object.assign(ADENTRO, {
  comida: () => `<rect x="48" y="612" width="248" height="66" fill="#b45309"/><rect x="48" y="606" width="248" height="12" fill="#fde68a"/>
    <path d="M70 606q4-44 52-44t52 44z" fill="#94a3b8"/><rect x="60" y="596" width="124" height="10" rx="5" fill="#64748b"/><circle cx="122" cy="558" r="7" fill="#475569"/>
    ${[0, 1, 2].map((i) => `<path d="M${98 + i * 24} 540q-12-18 0-34t0-34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>`).join('')}
    ${[206, 236, 266].map((x, i) => `<path d="M${x - 16} 604a16 14 0 0 1 32 0z" fill="${['#f59e0b', '#d97706', '#f59e0b'][i]}"/>`).join('')}<rect x="196" y="476" width="88" height="62" rx="6" fill="#14532d"/><path d="M208 494h50M208 508h62M208 522h42" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  taller: () => `<rect x="48" y="600" width="248" height="14" fill="#92400e"/><rect x="64" y="614" width="14" height="64" fill="#78350f"/><rect x="266" y="614" width="14" height="64" fill="#78350f"/>
    <rect x="86" y="516" width="72" height="84" rx="3" fill="#d97706"/><path d="M122 516v84" stroke="#92400e" stroke-width="4"/><circle cx="115" cy="560" r="4" fill="#fef3c7"/><circle cx="129" cy="560" r="4" fill="#fef3c7"/>
    <path d="M184 596l70-70 12 12-66 62z" fill="#cbd5e1"/><path d="M250 520q22-14 30 6l-12 14-22-8z" fill="#b45309"/><rect x="186" y="470" width="96" height="10" fill="#475569"/><rect x="200" y="480" width="8" height="32" fill="#dc2626"/><rect x="224" y="480" width="8" height="26" fill="#2563eb"/><rect x="248" y="480" width="8" height="34" fill="#15803d"/>`,
  celulares: () => [0, 1].map((f) => `${[0, 1, 2, 3].map((i) => `<rect x="${64 + i * 58}" y="${470 + f * 108}" width="42" height="78" rx="8" fill="#0f172a"/><rect x="${68 + i * 58}" y="${476 + f * 108}" width="34" height="62" rx="3" fill="${['#38bdf8', '#a78bfa', '#4ade80', '#fb923c'][(i + f * 2) % 4]}"/>`).join('')}<rect x="48" y="${552 + f * 108}" width="248" height="9" fill="#94a3b8"/>`).join(''),
  repuestos: () => `<circle cx="112" cy="530" r="52" fill="#0f172a"/><circle cx="112" cy="530" r="27" fill="#cbd5e1"/><circle cx="112" cy="530" r="9" fill="#475569"/>
    <g fill="#64748b"><circle cx="230" cy="512" r="30"/>${[0, 45, 90, 135].map((g) => `<rect x="222" y="472" width="16" height="80" rx="4" transform="rotate(${g} 230 512)"/>`).join('')}</g><circle cx="230" cy="512" r="13" fill="#eff6ff"/>
    <rect x="48" y="600" width="248" height="8" fill="#b45309"/>${[['#dc2626', 64], ['#2563eb', 122], ['#15803d', 180], ['#f59e0b', 238]].map(([c, x]) => `<path d="M${x} 676v-44l12-14h18l10 14v44z" fill="${c}"/><rect x="${x + 6}" y="642" width="28" height="18" fill="#fff" opacity=".85"/>`).join('')}`,
});
Object.assign(TIENDAS, {
  comida: { pared: '#fecaca', borde: '#ef4444', t1: '#ea580c', t2: '#fff', puerta: '#9a3412', letra: ['Sabor de Rosa', '#9a3412', '#fff', 50] },
  taller: { pared: '#ddd6fe', borde: '#8b5cf6', t1: '#5b21b6', t2: '#fff', puerta: '#4c1d95', letra: ['Taller Méndez', '#4c1d95', '#fff', 50] },
  celulares: { pared: '#bae6fd', borde: '#0ea5e9', t1: '#0f172a', t2: '#fff', puerta: '#0c4a6e', letra: ['Celulares Wil', '#0f172a', '#fff', 52] },
  repuestos: { pared: '#fecdd3', borde: '#e11d48', t1: '#9f1239', t2: '#fff', puerta: '#881337', letra: ['Repuestos Leo', '#881337', '#fff', 50] },
  mayorista: { pared: '#bfdbfe', borde: '#3b82f6', t1: '#0f172a', t2: '#fbbf24', letra: ['Distribuidora', '#0f1f4d', '#fff', 52], frente: nave },
});

// ---------------------------------------------------------------- Pantallas
const barra = (t, der = '') => `<div class="barra">${t}${der}</div>`;
const hecho = (t, d, m, t0) => `<div class="tarj fila" style="margin-top:10px;background:#f0fdf4;border-color:#bbf7d0" data-a="uisube,${t0}"><span style="font-size:22px">✅</span><div><div class="b" style="color:#166534">${t}</div><div class="sub">${d}</div></div><div class="der b num" style="color:#166534">${m}</div></div>`;
const linea = (a, b, c, t0, id = '') => `<div class="tarj fila" ${id && `id="${id}"`} style="margin-bottom:7px;padding:9px 12px" data-a="uisube,${t0}"><div><div class="b">${a}</div><div class="sub">${b}</div></div><div class="der b num">${c}</div></div>`;
const plan = (t) => `<div class="abs" style="left:0;right:0;bottom:16px;text-align:center;font-size:11.5px;font-weight:600;color:#475569">${t}</div>`;
const EJ = plan('Datos de ejemplo'), EJS = plan('Datos de ejemplo · Desde el plan Starter');
const pagA = (h) => `<div class="ui">${h}</div>`;
const pagB = (t, h) => `<div class="ui" data-a="pagina,${t - 0.25},.45">${h}</div>`;
const cuenta = (id, v) => { el(id).textContent = v; };
const PLATO = (c, d) => `<ellipse cx="60" cy="56" rx="44" ry="18" fill="#fff" stroke="#cbd5e1" stroke-width="3"/><path d="M26 52a34 26 0 0 1 68 0z" fill="${c}"/>${d}`;

/**
 * Lo propio de cada negocio. a y b: segundo en que arrancan las dos frases de lo que hace la app.
 * pide: lo que dice el cliente; tipos: los negocios que nombra su tarjeta; formas: las de la app; elige: cuál se toca.
 */
const SERIE = {
  comida: {
    tienda: 'comida', ritmo: 'bachata', toldo: '#ea580c', lluvia: ['🍲', '🥟', '🧁', '🥤'], pide: '¿Cuánto le ganas\nde verdad\na cada plato?',
    gente: { piel: '#8d5524', pelo: '#1c1917', ropa: '#fef3c7', largo: true },
    tipos: [['🍟', 'Frituras'], ['☕', 'Cafeterías'], ['🧁', 'Reposterías'], ['🍛', 'Comedores']], elige: ['La app se\n*adapta a ti.*', 1],
    pregunta: 'Módulos de tu negocio',
    formas: [['🧾', 'Vender', 'Cobra rápido desde el celular.', []], ['🥖', 'Producción', 'Recetas, plan del día y costo real.', ['Receta', 'Costo', 'Ganancia']], ['📦', 'Inventario', 'Lo que tienes y lo que falta.', []]],
    textos: ['Tu receta,\n*con su costo.*', 'Y sabes lo\n*que te queda.*'],
    pantallas: (a, b) => pagA(`${barra('Empanada de pollo', '<span class="chip azul" style="align-self:flex-start">Receta</span>')}<div class="cuerpo"><div class="sub" style="margin-bottom:8px;font-size:13px">Para 50 empanadas</div>
        ${linea('Harina', '5 libras', 'RD$ 225', a + 0.2)}${linea('Pollo', '4 libras', 'RD$ 380', a + 0.4)}${linea('Aceite', '1 litro', 'RD$ 195', a + 0.6)}${linea('Funditas', '50 unidades', 'RD$ 100', a + 0.8)}
        <div class="tarj" style="margin-top:12px;border:2px solid #2563eb" data-a="pop,${a + 1.1},.4"><div class="sub">Cada empanada te cuesta</div><div class="b num" style="font-size:30px" id="costo"></div></div></div>${EJ}`)
      + pagB(b, `${barra('Nueva venta')}<div class="cuerpo"><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${prod(PLATO('#f59e0b', ''), 'Empanada', 'RD$ 50', b)}${prod(LATA('#ea580c'), 'Jugo de chinola', 'RD$ 75', b)}</div>
        <div class="boton v num" id="btnB" style="margin-top:11px;height:50px;font-size:17px">Cobrar RD$ 250</div>${toque(85, 110, b + 0.3)}${toque(165, 255, b + 0.75)}
        ${hecho('Venta cobrada', '5 empanadas', 'RD$ 250', b + 1.15)}<div class="tarj fila" style="margin-top:9px;border:2px solid #15803d" data-a="pop,${b + 1.55},.45"><div><div class="sub">Te quedan</div><div class="b num" style="font-size:26px;color:#166534">RD$ 160</div></div><div class="der sub" style="font-size:13px">después de<br>los ingredientes</div></div></div>${EJ}`),
    mueve(t, a, b) { cuenta('costo', RD(18 * suave(tramo(t, a + 1.2, 0.5)))); presiona('btnB', t, b + 1); },
  },
  ropa: {
    tienda: 'boutique', ritmo: 'dembow', toldo: '#0f766e', lluvia: ['👗', '👠', '👜', '🕶️'], pide: '«¡Apártame eso,\nque te abono\nel viernes!»',
    gente: { piel: '#c68642', pelo: '#3b1d0f', ropa: '#db2777', largo: true },
    tipos: [['👗', 'Ropa'], ['👟', 'Zapatos'], ['👜', 'Carteras'], ['🕶️', 'Accesorios']], elige: ['Elige cómo\n*quieres vender.*', 0], pregunta: '¿Cómo vendes tu ropa?',
    formas: [['📲', 'Por Instagram y WhatsApp', 'Publico, me escriben y envío.', ['Publico', 'Pedido', 'Envío']], ['🏬', 'En mi tienda o local', 'Escoge y paga ahí mismo.', ['Escoge', 'Cobro']], ['🏷️', 'Aparto y cobro por partes', 'Separa la pieza con un abono.', ['Aparta', 'Abonos', 'Se la lleva']]],
    otra: 2, textos: ['Te piden desde\n*tu catálogo.*', 'Y cada abono,\n*en orden.*'],
    pantallas: (a, b) => pagA(`${barra('Boutique Karla')}<div class="cuerpo"><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${prod(VESTIDO('#dc2626'), 'Vestido rojo', 'RD$ 2,400', a - 0.2)}${prod(CARTERA, 'Cartera marrón', 'RD$ 1,850', a - 0.1)}${prod(TENIS, 'Tenis azules', 'RD$ 2,950', a)}${prod(VESTIDO('#0f766e'), 'Vestido verde', 'RD$ 2,200', a + 0.1)}</div>
        <div class="boton v" id="btnA" style="margin-top:11px">Pedir por WhatsApp</div>${toque(165, 401, a + 0.9)}
        <div class="tarj fila abs" style="left:14px;right:14px;top:62px;box-shadow:0 8px 22px rgba(15,23,42,.22)" data-a="pop,${a + 1.4},.45"><span style="font-size:24px">💬</span><div><div class="b">Nuevo pedido</div><div class="sub">Vestido rojo · RD$ 2,400</div></div></div></div>`)
      + pagB(b, `${barra('Apartado', '<span class="chip azul" style="align-self:flex-start" id="estado">Reservado</span>')}<div class="cuerpo"><div class="tarj" style="margin-bottom:10px"><div class="b" style="font-size:15.5px">Karina Peralta</div><div class="sub" style="margin-bottom:10px">Vestido rojo, talla M</div><div class="barrap"><i id="barraS"></i></div><div class="b num" style="margin-top:8px" id="abonado"></div></div>
        ${[0, 1, 2].map((i) => linea(`Abono ${i + 1}`, ['Efectivo', 'Transferencia', 'Efectivo'][i], 'RD$ 800', b + 0.4 + i * 0.5)).join('')}<div class="boton v" style="margin-top:12px" data-a="pop,${b + 1.9}">Entregar</div></div>${EJ}`),
    mueve(t, a, b) { presiona('btnA', t, a + 1.15); const p = 800 * [0.4, 0.9, 1.4].reduce((s, d) => s + suave(tramo(t, b + d, 0.4)), 0), y = p > 2399; el('barraS').style.width = p / 24 + '%'; cuenta('abonado', y ? 'Pagado completo' : `Abonó ${RD(p)} · falta ${RD(2400 - p)}`); el('abonado').style.color = y ? '#166534' : '#0f172a'; cuenta('estado', y ? 'Completo' : 'Reservado'); },
  },
  talleres: {
    tienda: 'taller', ritmo: 'merengue', toldo: '#5b21b6', lluvia: ['🛠️', '🪚', '🖨️', '🧺'], pide: '«¿Y en cuánto\nme sale\nese trabajo?»',
    gente: { piel: '#e0ac69', pelo: '#292524', ropa: '#f59e0b' },
    tipos: [['🔧', 'Talleres'], ['🪚', 'Ebanisterías'], ['🖨️', 'Imprentas'], ['🧺', 'Lavanderías']], elige: ['Elige cómo\n*quieres trabajar.*', 0], pregunta: '¿Cómo trabajas?',
    formas: [['📝', 'Trabajo por encargo', 'Cotizo, lo hago y cobro al entregar.', ['Encargo', 'Trabajo', 'Entrega']], ['🔁', 'Cobro cada mes', 'Clientes fijos que pagan una cuota.', ['Cliente fijo', 'Cobro del mes']], ['⚡', 'Servicio al momento', 'Lo hago mientras el cliente espera.', ['Atiendo', 'Cobro']]],
    textos: ['Cotizas por\n*WhatsApp.*', 'Facturas\n*con un toque.*'],
    pantallas: (a, b) => pagA(`${barra('Cotización 0042')}<div class="cuerpo"><div class="tarj" style="margin-bottom:9px"><div class="sub">Para</div><div class="b" style="font-size:16px">Mildred Santos</div></div>${linea('Closet de 2 puertas', 'Caoba, a la medida', 'RD$ 28,500', a)}${linea('Instalación', 'En su casa', 'RD$ 3,500', a + 0.15)}
        <div class="fila" style="margin:14px 4px"><span class="sub" style="font-size:14px">Total</span><b class="der num" style="font-size:24px">RD$ 32,000</b></div><div class="boton v" id="btnA">Mandar por WhatsApp</div>${toque(165, 305, a + 0.7)}
        <div style="background:#efe7dd;border-radius:14px;padding:12px;margin-top:12px" data-a="uisube,${a + 1.15}"><div style="background:#d9fdd3;border-radius:12px;padding:9px 11px;font-size:13.5px">Hola Mildred, te paso la cotización por RD$ 32,000. ¡Quedo atento! ✓✓</div></div></div>`)
      + pagB(b, `${barra('Cotización 0042', `<span class="chip verde" style="align-self:flex-start" data-a="pop,${b + 0.2},.4">Aprobada</span>`)}<div class="cuerpo"><div class="tarj" style="margin-bottom:12px"><div class="b" style="font-size:16px">Mildred Santos</div><div class="sub">Closet de 2 puertas + instalación</div><div class="b num" style="font-size:28px;margin-top:8px">RD$ 32,000</div></div>
        <div class="boton" id="btnB">Facturar la cotización</div>${toque(165, 178, b + 1)}${hecho('Factura lista', 'Con los mismos datos', '', b + 1.6)}${hecho('Cobrado', 'Transferencia', 'RD$ 32,000', b + 2.3)}</div>${EJ}`),
    mueve(t, a, b) { presiona('btnA', t, a + 0.95); presiona('btnB', t, b + 1.25); },
  },
  celulares: {
    tienda: 'celulares', ritmo: 'dembow', toldo: '#0369a1', lluvia: ['📱', '🎧', '🔌', '💻'], pide: '«¿Tienes\ncargador\npara este?»',
    gente: { piel: '#a86b3c', pelo: '#0c0a09', ropa: '#22c55e', gorra: '#dc2626' },
    tipos: [['📱', 'Celulares'], ['🎧', 'Accesorios'], ['💻', 'Computadoras'], ['🔧', 'Reparación']], elige: ['Elige cómo\n*quieres vender.*', 0], pregunta: '¿Cómo atiendes a tus clientes?',
    formas: [['🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja']], ['💬', 'Vendo por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro']], ['📝', 'Trabajo por encargo', 'Cotizo, lo hago y cobro al entregar.', ['Encargo', 'Trabajo', 'Entrega']]],
    textos: ['Escaneas\n*y cobras.*', 'Y el inventario\n*baja solo.*'],
    pantallas: (a, b) => pagA(`${barra('Nueva venta')}<div class="cuerpo"><div style="height:150px;border-radius:16px;background:#0f172a;position:relative;overflow:hidden;display:grid;place-items:center"><div style="background:#fff;border-radius:8px;padding:12px 16px;display:flex;gap:3px;align-items:stretch;height:92px">${[3, 1, 2, 4, 1, 3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 4, 1, 2].map((w) => `<i style="width:${w * 2}px;background:#0f172a"></i>`).join('')}</div><div id="laser" class="abs" style="left:24px;right:24px;height:4px;border-radius:4px;background:#ef4444;box-shadow:0 0 14px #ef4444"></div></div>
        <div style="height:10px"></div>${linea('Cargador tipo C 25 W', 'Código 7460012', 'RD$ 850', a + 0.6)}<div class="boton v num" id="btnA" style="height:50px;font-size:17px">Cobrar RD$ 850</div>${toque(165, 252, a + 1.05)}
        <div style="background:#efe7dd;border-radius:14px;padding:12px;margin-top:12px" data-a="uisube,${a + 1.8}"><div style="background:#d9fdd3;border-radius:12px;padding:9px 11px;font-size:13.5px">Gracias por tu compra. Aquí está tu recibo 🧾 ✓✓</div></div></div>`)
      + pagB(b, `${barra('Inventario')}<div class="cuerpo">${[['Cargador tipo C 25 W', 'inv'], ['Audífonos inalámbricos', 8], ['Cover transparente', 34], ['Cable tipo C 2 m', 17], ['Memoria 64 GB', 9]].map(([n, q], i) => `<div class="tarj fila" ${i ? '' : 'id="filaInv"'} style="margin-bottom:8px;height:56px" data-a="uisube,${b + i * 0.07}"><div class="b">${n}</div><div class="der"><span class="b num" style="font-size:22px" ${i ? '' : 'id="inv"'}>${q}</span><div class="sub" style="font-size:10.5px">quedan</div></div></div>`).join('')}</div>${EJ}`),
    mueve(t, a, b) { el('laser').style.top = 75 + 44 * Math.sin((t - a) * 6) + 'px'; presiona('btnA', t, a + 1.3); const y = t > b + 0.8; cuenta('inv', y ? 11 : 12); marca('filaInv', y); el('inv').style.color = y ? '#1d4ed8' : '#0f172a'; },
  },
  colmado: {
    tienda: 'colmado', ritmo: 'bachata', toldo: '#dc2626', lluvia: ['🥫', '🍚', '🧃', '🧼'], pide: '«¡Anótame eso,\nque te pago\nel sábado!»',
    gente: { piel: '#6f4322', pelo: '#a8a29e', ropa: '#7c3aed', largo: true },
    tipos: [['🛒', 'Colmados'], ['🧊', 'Drinks'], ['🏪', 'Minimarkets'], ['📦', 'Bodegas']], elige: ['Elige cómo\n*quieres vender.*', 0], pregunta: '¿Cómo atiendes a tus clientes?',
    formas: [['🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja']], ['💬', 'Vendo por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro']], ['🛵', 'Vendo en la calle o en ruta', 'Cada vendedor con su mercancía.', ['En ruta', 'Entrega']]],
    textos: ['Lo que te deben,\n*anotado.*', 'Y cobras\n*sin pena.*'],
    pantallas: (a, b) => pagA(`${barra('Te deben')}<div class="cuerpo"><div class="tarj" style="margin-bottom:10px"><div class="sub">Por cobrar</div><div class="b num" style="font-size:30px" id="debe"></div></div>
        ${debe('Doña Miriam', 'Paga el sábado', 'RD$ 1,450', 'ambar', a + 0.9, 'miriamS')}${debe('Wilkin Santos', 'Vence mañana', 'RD$ 620', 'ambar', a - 0.1)}${debe('Chepe', 'Vence en 8 días', 'RD$ 980', 'azul', a)}${debe('Altagracia', 'Vence en 12 días', 'RD$ 350', 'azul', a + 0.1)}</div>${EJS}`)
      + `<div data-a="pagina,${b - 0.25},.45" style="position:absolute;inset:0">${chat(['Doña Miriam', `<div style="height:6px"></div>${burbuja('Hola Miriam, te recuerdo RD$ 1,450 pendiente. Gracias.', b + 0.4)}${burbuja('Ay sí, ya te transfiero 🙏', b + 1.2, false, '9:05')}<div class="tarj fila" style="margin-top:14px;background:#f0fdf4;border-color:#bbf7d0" data-a="uisube,${b + 1.9}"><span style="font-size:22px">✅</span><div><div class="b" style="color:#166534">Pago registrado</div><div class="sub">Miriam ya no te debe</div></div></div>`])}</div>`,
    mueve(t, a) { cuenta('debe', RD(1950 + 1450 * suave(tramo(t, a + 1, 0.5)))); marca('miriamS', t > a + 1.3); },
  },
  belleza: {
    tienda: 'salon', ritmo: 'dembow', toldo: '#be185d', lluvia: ['💅', '💇‍♀️', '💈', '✨'], pide: '«¿Tienes\nun espacio\npara mí hoy?»',
    gente: { piel: '#c68642', pelo: '#7c2d12', ropa: '#0ea5e9', largo: true },
    tipos: [['💇‍♀️', 'Salones'], ['💈', 'Barberías'], ['💅', 'Uñas'], ['🧖‍♀️', 'Spas']], elige: ['Elige cómo\n*quieres atender.*', 0], pregunta: '¿Cómo atiendes a tus clientes?',
    formas: [['📅', 'Trabajo con citas', 'Se agenda, se atiende y se cobra.', ['Agenda', 'Servicio', 'Cobro']], ['🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja']], ['💬', 'Vendo por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro']]],
    textos: ['Tus clientas\n*reservan solas.*', 'Y cada comisión,\n*clara.*'],
    pantallas: (a, b) => pagA(`${barra('Reserva en Salón Yani')}<div class="cuerpo"><div class="b" style="margin-bottom:7px">¿Qué te vas a hacer?</div><div class="tarj fila" id="servS" style="margin-bottom:7px"><div><div class="b">Lavado y rolos</div><div class="sub">1 hora</div></div><div class="der b num">RD$ 800</div></div><div class="tarj fila" style="margin-bottom:12px"><div><div class="b">Corte y secado</div><div class="sub">1 hora</div></div><div class="der b num">RD$ 1,200</div></div>
        <div class="b" style="margin-bottom:7px">Horas libres · hoy</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">${['9:00', '10:00', '11:30', '2:00', '3:00', '4:30'].map((h, i) => `<div class="op num" id="horaS${i}">${h}</div>`).join('')}</div><div class="boton" id="btnA">Reservar hoy · 2:00</div>${toque(80, 118, a + 0.3)}${toque(62, 310, a + 1.2)}${toque(165, 368, a + 1.9)}${hecho('¡Cita reservada!', 'Hoy a las 2:00', '', a + 2.4)}</div>`)
      + pagB(b, `${barra('Comisiones del mes')}<div class="cuerpo">${[['Yani', '42 servicios', 18600, '#be185d'], ['Carla', '35 servicios', 14200, '#2563eb'], ['Glenny', '28 servicios', 10850, '#15803d']].map(([n, s, v, c], i) => `<div class="tarj" style="margin-bottom:10px" data-a="uisube,${b + 0.1 + i * 0.12}"><div class="fila"><div style="width:38px;height:38px;border-radius:50%;background:${c};color:#fff;font-weight:800;display:grid;place-items:center">${n[0]}</div><div><div class="b">${n}</div><div class="sub">${s}</div></div><div class="der b num" style="font-size:18px" id="com${i}" data-v="${v}"></div></div><div class="barrap" style="margin-top:10px"><i id="bar${i}" style="background:${c}"></i></div></div>`).join('')}</div>${EJS}`),
    mueve(t, a, b) { marca('servS', t > a + 0.55); marca('horaS3', t > a + 1.45); presiona('btnA', t, a + 2.15); [0, 1, 2].forEach((i) => { const p = suave(tramo(t, b + 0.4 + i * 0.12, 0.9)), v = +el(`com${i}`).dataset.v; cuenta(`com${i}`, RD(v * p)); el(`bar${i}`).style.width = (v / 200) * p + '%'; }); },
  },
  repuestos: {
    tienda: 'repuestos', ritmo: 'merengue', toldo: '#9f1239', lluvia: ['🏍️', '⚙️', '🛞', '🛢️'], pasa: MOTOR, pide: '«¿Tendrás\nla pieza para\nmi motor?»',
    gente: { piel: '#8d5524', pelo: '#0c0a09', ropa: '#2563eb', gorra: '#0f172a' },
    tipos: [['🏍️', 'Motores'], ['🚗', 'Carros'], ['🛞', 'Gomas'], ['🛢️', 'Lubricentros']], elige: ['Elige cómo\n*quieres vender.*', 0], pregunta: '¿Cómo atiendes a tus clientes?',
    formas: [['🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja']], ['💬', 'Vendo por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro']], ['🛵', 'Vendo en la calle o en ruta', 'Cada vendedor con su mercancía.', ['En ruta', 'Entrega']]],
    textos: ['Escribe el código\n*y ahí está.*', 'Pide antes de\n*que se acabe.*'],
    pantallas: (a, b) => pagA(`${barra('Vender')}<div class="cuerpo"><div class="fila" style="border:2px solid #2563eb;border-radius:13px;background:#fff;padding:12px;margin-bottom:12px"><span style="font-size:17px">🔍</span><b class="num" style="font-size:17px;min-height:22px" id="busca"></b></div>
        ${[['Pastilla de freno delantera', 'Código FR-150', 'RD$ 450', '18 en stock'], ['Banda de freno trasera', 'Código FR-155', 'RD$ 380', '9 en stock']].map(([n, c, p, q], i) => `<div class="tarj" ${i ? '' : 'id="pieza"'} style="margin-bottom:9px" data-a="uisube,${a + 1 + i * 0.15}"><div class="b" style="font-size:15.5px">${n}</div><div class="sub">${c}</div><div class="fila" style="margin-top:8px"><b class="num" style="font-size:20px">${p}</b><span class="chip verde der" style="font-size:13px">${q}</span></div></div>`).join('')}</div>${EJ}`)
      + pagB(b, `${barra('Pedir a proveedores')}<div class="cuerpo"><div class="sub" style="margin-bottom:9px;font-size:13px">Se están acabando</div>${[['Aceite 20W-50', 'Quedan 3', '24'], ['Bujía C7', 'Quedan 2', '30'], ['Goma 2.75-18', 'Queda 1', '6']].map(([n, q, p], i) => `<div class="tarj fila" style="margin-bottom:8px;height:60px" data-a="uisube,${b + i * 0.1}"><div><div class="b">${n}</div><span class="chip rojo">${q}</span></div><div class="der"><div class="sub">Pedir</div><b class="num" style="font-size:19px">${p}</b></div></div>`).join('')}
        <div class="boton" id="btnB" style="margin-top:12px">Hacer el pedido</div>${toque(165, 287, b + 1)}${hecho('Pedido listo', 'Para tu suplidor', '', b + 1.6)}</div>${EJ}`),
    mueve(t, a, b) { const s = 'FR-15', n = Math.round(s.length * tramo(t, a + 0.15, 0.7)); cuenta('busca', s.slice(0, n) + (Math.floor(t * 3) % 2 ? '|' : '')); marca('pieza', t > a + 1.6); presiona('btnB', t, b + 1.25); },
  },
  mayorista: {
    tienda: 'mayorista', ritmo: 'merengue', toldo: '#0f1f4d', lluvia: ['📦', '🚚', '📋', '📦'], pasa: CAMION, pide: '«¿Y por caja,\na cómo\nme sale?»',
    gente: { piel: '#e0ac69', pelo: '#44403c', ropa: '#dc2626' },
    tipos: [['🚚', 'Distribuidoras'], ['📦', 'Almacenes'], ['🤝', 'Suplidores'], ['🏷️', 'Al por mayor']], elige: ['Elige cómo\n*quieres vender.*', 0], pregunta: '¿Cómo atiendes a tus clientes?',
    formas: [['🛵', 'Vendo en la calle o en ruta', 'Cada vendedor anda con su mercancía y su efectivo.', ['En ruta', 'Entrega']], ['🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja']], ['💬', 'Vendo por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro']]],
    textos: ['El precio por mayor\n*sale solo.*', 'Tus vendedores\n*cobran en la calle.*'], tam: 84,
    pantallas: (a, b) => pagA(`${barra('Nueva venta')}<div class="cuerpo"><div class="tarj fila" id="cliente" style="margin-bottom:11px;height:58px"><span style="font-size:22px">🏪</span><div><div class="sub">Cliente</div><div class="b" id="quien">Elige el cliente</div></div><span class="chip verde der" data-a="pop,${a + 0.75},.4">Por mayor</span></div>${toque(165, 92, a + 0.25)}
        ${[['Refresco 2 L, caja', 420, 365], ['Arroz 25 lb, saco', 1050, 940], ['Detergente, caja', 890, 790]].map(([n, p, m], i) => `<div class="tarj fila" style="margin-bottom:8px;height:62px"><div class="b">${n}</div><div class="der"><div class="sub num" style="text-decoration:line-through" data-a="ver,${a + 0.9 + i * 0.15},.2">${RD(p)}</div><b class="num" style="font-size:19px" id="may${i}" data-p="${p}" data-m="${m}"></b></div></div>`).join('')}</div>${EJS}`)
      + pagB(b, `${barra('En la calle hoy')}<div class="cuerpo"><div class="tarj" style="margin-bottom:10px"><div class="sub">Cobrado en ruta</div><div class="b num" style="font-size:30px;color:#166534" id="ruta"></div></div>${[['Wilkin', 'Ruta Norte · 14 ventas', 'RD$ 21,300', 0.4], ['Yoel', 'Ruta Este · 9 ventas', 'RD$ 13,850', 0.8], ['Dani', 'Centro · 11 ventas', 'RD$ 17,200', 1.2]].map(([n, r, v, d]) => linea(`🛵 ${n}`, r, v, b + d)).join('')}</div>${EJS}`),
    mueve(t, a, b) { const y = t > a + 0.55; cuenta('quien', y ? 'Colmado La Esquina' : 'Elige el cliente'); marca('cliente', y); [0, 1, 2].forEach((i) => { const n = el(`may${i}`), k = suave(tramo(t, a + 0.9 + i * 0.15, 0.4)); n.textContent = RD(+n.dataset.p + (n.dataset.m - n.dataset.p) * k); n.style.color = k > 0.5 ? '#166534' : '#0f172a'; }); cuenta('ruta', RD(52350 * suave(tramo(t, b + 0.4, 1.3)))); },
  },
};

const medio = (v) => Math.ceil(v * 2) / 2;   // los cortes caen en el golpe de la música

function reel(nombre) {
  const n = SERIE[nombre], d = (i) => DURA_VOZ[`${nombre}-${i}`];
  const pide = 0.25, marcaT = pide + d(1) + 0.25, c0 = medio(marcaT + 1.57 + 0.1);
  const tipos = c0 + 0.3, elige = tipos + DURA_VOZ[`${nombre}-elige`], c1 = medio(tipos + d(2) + 0.15);
  const a = c1 + 0.35, b = Math.max(a + d(3) + 0.25, a + 2.3), c2 = medio(Math.max(b + d(4) + 0.3, b + 2.6));
  const prueba = c2 + 0.35, ayuda = prueba + 1.15, dura = medio(prueba + 3.14 + 1.1);
  const deja = (id) => `<div class="abs" style="inset:0;transform:scale(.98);transform-origin:0 1500px">${calle([n.tienda], { id, cables: false })}</div>`;
  const pasa = (id) => (n.pasa ? `<svg id="${id}" class="abs" style="left:0;top:0;overflow:visible" width="10" height="10">${n.pasa}</svg>` : '');
  const lluvia = Array.from({ length: 16 }, (_, i) => `<div class="abs caen" data-i="${i}" style="font-size:${58 + (i * 37) % 44}px;left:${(i * 5 % 16) * 64}px;top:0">${n.lluvia[i % 4]}</div>`).join('');
  const w = (1080 - 144 - 28) / 2, ti = (i) => tipos + 0.45 + i * (elige - tipos - 0.75) / 4;
  return {
    dura, cortes: [c0, c1, c2], ritmo: n.ritmo, toldo: n.toldo, listo: [elige + 0.75, ayuda],
    voz: [[`${nombre}-1`, pide], ['chatterbox-voz1-1', marcaT], [`${nombre}-2`, tipos], [`${nombre}-3`, a], [`${nombre}-4`, b], ['chatterbox-voz1-7', prueba]],
    html: `
    ${escena(0, c0, `${deja('calleS')}${pasa('pasa')}
      <svg id="gente" class="abs" style="left:0;top:0;overflow:visible" width="10" height="10">${persona(n.gente)}</svg>
      <div class="abs" data-o="ver,${marcaT - 0.2},.15" style="left:72px;top:320px;right:72px"><div data-a="pop,-0.4,.4" style="background:#fff;border-radius:46px;padding:38px 50px 44px;font-size:88px;font-weight:800;letter-spacing:-3px;line-height:1.06;box-shadow:0 22px 50px rgba(15,31,77,.35);position:relative;transform-origin:80% 100%">${n.pide.replace(/\n/g, '<br>')}<svg class="abs" style="right:130px;bottom:-58px" width="90" height="62"><path d="M0 0h84q-14 40-10 60Q26 46 0 0z" fill="#fff"/></svg></div></div>
      ${titular('PymeFácil\nte lo hace\n*fácil.*', marcaT - 0.05, { tam: 128, top: 318 })}
      <img id="botS" class="abs" src="${BOT('exito')}" style="width:360px;left:392px;top:1150px" data-a="sube,${marcaT},.5">`)}
    ${escena(c0, c1, `
      ${titular('¿Este es\n*tu negocio?*', c0 + 0.05, { sale: elige - 0.25 })}
      <div data-o="ver,${elige - 0.25},.2" class="abs" style="inset:0">${n.tipos.map(([e, t], i) => `<div class="abs" style="left:${72 + (i % 2) * (w + 28)}px;top:${600 + Math.floor(i / 2) * 430}px;width:${w}px;height:402px;background:#fff;border-radius:48px;box-shadow:0 18px 44px rgba(15,31,77,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px" data-a="pop,${ti(i)},.45"><div style="font-size:172px;line-height:1.15">${e}</div><div style="font-size:47px;font-weight:800;letter-spacing:-1.5px">${t}</div></div>`).join('')}</div>
      ${titular(n.elige[0], elige, {})}
      ${telefono(elige - 0.3, `<div class="ui">${barra(n.pregunta)}<div class="cuerpo">${n.formas.map(([e, t, x, p], i) => forma(e, t, x, p, `formaS${i}`)).join('')}${toque(165, [115, 215, 330][n.elige[1]], elige + 0.4)}</div></div>`)}`)}
    ${escena(c1, c2, `
      ${titular(n.textos[0], c1 + 0.1, { tam: n.tam, sale: b - 0.3 })}
      ${titular(n.textos[1], b - 0.05, { tam: n.tam })}
      ${telefono(c1 - 0.2, n.pantallas(a, b))}`)}
    ${escena(c2, dura + 0.1, `${lluvia}${titular('Pruébala\n*gratis.*', c2 + 0.2, { tam: 128, top: 310 })}
      <div class="abs" style="left:72px;top:630px;background:#fff;border-radius:30px;padding:28px 40px 28px 30px;display:flex;align-items:center;gap:24px;font-size:42px;font-weight:800;line-height:1.15;letter-spacing:-1px;box-shadow:0 18px 40px rgba(15,31,77,.35);z-index:3" data-a="pop,${ayuda},.5"><svg width="82" height="82" viewBox="0 0 24 24" style="flex:none"><path d="M12 2.5a9.3 9.3 0 0 0-8 14L2.6 21.4l5-1.3A9.3 9.3 0 1 0 12 2.5z" fill="#15803d"/><path d="M8 10.2h8M8 13.6h5.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg><div>Y si quieres, te ayudamos<br>por WhatsApp</div></div>
      ${deja('calleFin')}${pasa('pasaFin')}<img id="botFin" class="abs" src="${BOT('exito')}" style="width:500px;left:560px;top:1010px">
      <div class="abs" style="left:0;right:0;top:1590px;text-align:center;color:#fff;font-size:44px;font-weight:800" data-a="sube,${ayuda + 0.9}">pymefacil.com.do<div style="font-size:32px;font-weight:500;color:#dbeafe;margin-top:4px">y en Google Play para Android</div></div>`)}`,
    reloj(t) {
      flota('botS', t, 8); flota('botFin', t);
      // El cliente llega caminando y mueve la boca mientras habla.
      const x = 880 + 260 * (1 - suave(tramo(t, -0.3, 0.8))), habla = t > pide && t < pide + d(1);
      el('gente').style.transform = `translate(${x}px,${1512 - Math.abs(Math.sin(t * 5)) * (t < 0.5 ? 14 : 4)}px)`;
      el('boca').setAttribute('ry', habla ? 4 + 9 * Math.abs(Math.sin(t * 13)) : 3);
      if (n.pasa) {
        el('pasa').style.transform = `translate(${-400 + 1900 * tramo(t, 0.1, c0 - 0.1)}px,1672px)`;
        el('pasaFin').style.transform = `translate(${-400 + 700 * suave(tramo(t, c2, 1.2))}px,1562px) scale(.9)`;
      }
      n.formas.forEach((_, i) => marca(`formaS${i}`, t > (i === n.elige[1] ? elige + 0.65 : i === n.otra ? elige + 0.95 : 1e9)));
      document.querySelectorAll('.caen').forEach((c) => { const i = +c.dataset.i, p = (t - c2 - i * 0.13) / 2.4; c.style.transform = `translateY(${-140 + 1700 * p}px) rotate(${(i % 2 ? 1 : -1) * 130 * p}deg)`; c.style.opacity = p > 0 ? lim((1 - p) * 4) : 0; });
      n.mueve(t, a, b);
    },
  };
}
for (const nombre of Object.keys(SERIE)) Object.defineProperty(GUIONES, `serie-${nombre}`, { enumerable: true, get: () => reel(nombre) });
