// Los cuatro videos. Música a 120 bpm: un golpe cada 0.5 s, los cortes caen en golpe.
// Solo se anuncia lo que ya existe en la app (`existe: true` en negocio_perfil.dart).
const BOT = (cual) => `../assets/facilbot-${cual}.png`;
const nota = (t = 'Datos de ejemplo') => `<div class="nota"><span>${t}</span></div>`;
const flota = (id, t, amp = 12) => { el(id).style.marginTop = Math.sin(t * 2.6) * amp + 'px'; };

function cierre(a, b, titulo, tipos) {
  return escena(a, b, `<div class="abs" style="inset:0;transform:scale(.84);transform-origin:0 1500px">${calle(tipos, { id: 'calleFin', cables: false })}</div>
    ${titular(titulo, a + 0.35, { tam: 100, top: 320 })}
    <div class="cta" data-a="pop,${a + 1.1},.5">Crea tu cuenta gratis</div>
    <div class="url" data-a="sube,${a + 1.4}">pymefacil.com.do</div>
    <div class="donde" data-a="sube,${a + 1.5}">y en Google Play para Android</div>
    <img id="botFin" class="abs" src="${BOT('exito')}" style="width:520px;left:520px;top:1052px" data-a="sube,${a + 0.8},.6">`);
}

const RUBROS = [
  ['🍲', 'Comida y repostería', 'frituras, cafeterías, reposterías, pica pollo'],
  ['👗', 'Ropa y variedades', 'boutiques, zapatos, carteras, accesorios'],
  ['🛠️', 'Servicios y talleres', 'talleres, ebanisterías, sublimación'],
  ['📱', 'Electrónica y celulares', 'celulares, accesorios, reparación'],
  ['🛒', 'Colmado y drink', 'colmados, drinks, minimarkets, bodegas'],
  ['💅', 'Belleza', 'salones, barberías, uñas, spas'],
  ['🏍️', 'Repuestos', 'motores y carros, gomas, lubricentros'],
  ['📦', 'Mayorista', 'distribuidoras, almacenes, suplidores'],
];

const dice = (t, t0) => `<div class="fila" style="margin-bottom:10px"><img class="bot" src="${BOT('sugerencia')}"><div class="globo" data-a="pop,${t0},.4">${t}</div></div>`;

const forma = (e, t, d, puestos, id = '') => `<div class="tarj" ${id && `id="${id}"`} style="margin-bottom:8px"><div class="fila"><div style="font-size:24px">${e}</div><div><div class="b">${t}</div><div class="sub">${d}</div></div></div>
  <div style="margin:7px 0 0 38px">${puestos.map((p) => `<span class="chip azul">${p}</span>`).join(' <b style="color:#1e40af">→</b> ')}</div></div>`;

const queda = (t0, y, tipo, nombre, que, detalle) => `<div class="abs" style="left:72px;right:72px;top:${y}px;height:214px;background:#fff;border-radius:34px;box-shadow:0 14px 34px rgba(15,31,77,.28);display:flex;align-items:center;gap:32px;padding-left:28px;overflow:hidden" data-a="der,${t0},.5">
  <svg width="200" height="214" viewBox="20 180 460 492" style="flex:none">${tienda(tipo)}</svg>
  <div><div style="font-size:32px;font-weight:600;color:#475569">${nombre}</div><div style="font-size:48px;font-weight:800;letter-spacing:-1.4px;line-height:1.1;margin-top:4px">${que}</div><div style="font-size:30px;font-weight:500;color:#475569;margin-top:8px">${detalle}</div></div></div>`;

const cita = (col, y, alto, c, hora, n, s, t0) => `<div class="abs" style="left:${col ? 186 : 44}px;top:${y}px;width:136px;height:${alto}px;background:${c}22;border-left:4px solid ${c};border-radius:7px;padding:5px 8px" data-a="pop,${t0},.4"><div class="b" style="font-size:13px">${hora} ${n}</div><div class="sub">${s}</div></div>`;

const prod = (svg, n, p, t0) => `<div class="tarj" style="padding:8px" data-a="uisube,${t0}"><svg viewBox="0 0 120 84" style="width:100%;display:block;background:#f1f5f9;border-radius:9px">${svg}</svg><div class="b" style="margin-top:6px;font-size:13px">${n}</div><div class="num" style="font-size:13px;color:#166534;font-weight:700">${p}</div></div>`;
const VESTIDO = (c) => `<path d="M48 12q12 7 24 0l5 18-7 14 16 34H34l16-34-7-14z" fill="${c}"/>`;
const CARTERA = '<path d="M44 34q16-32 32 0" fill="none" stroke="#7c2d12" stroke-width="5"/><rect x="32" y="32" width="56" height="42" rx="8" fill="#b45309"/><rect x="54" y="42" width="12" height="9" rx="2" fill="#fbbf24"/>';
const TENIS = '<path d="M26 56V34q12 8 20 0l26 18q18 2 22 14v6H26z" fill="#2563eb"/><rect x="24" y="68" width="72" height="8" rx="4" fill="#0f172a"/>';
const LATA = (c) => `<rect x="42" y="16" width="36" height="54" rx="6" fill="${c}"/><rect x="42" y="32" width="36" height="20" fill="#fff" opacity=".85"/>`;
const FUNDA = (c) => `<path d="M34 16h52l-4 10 6 48H32l6-48z" fill="${c}"/><rect x="42" y="38" width="36" height="20" rx="3" fill="#fff" opacity=".9"/>`;
const BOTELLA = (c) => `<rect x="54" y="8" width="12" height="16" fill="${c}"/><path d="M54 22h12q12 8 12 20v32H42V42q0-12 12-20z" fill="${c}"/><rect x="42" y="46" width="36" height="16" fill="#fff" opacity=".85"/>`;

const debe = (n, d, m, cl, t0, id = '') => `<div class="tarj fila" ${id && `id="${id}"`} style="margin-bottom:8px" data-a="uisube,${t0}"><div style="width:36px;height:36px;border-radius:50%;background:#dbeafe;color:#1e40af;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none">${n[0]}</div><div><div class="b">${n}</div><span class="chip ${cl}">${d}</span></div><div class="der b num">${m}</div></div>`;

const chat = (html) => `<div class="ui" style="background:#efe7dd"><div class="barra" style="background:#0f766e;color:#fff;border:0">${html[0]}</div><div class="cuerpo">${html[1]}</div></div>`;
const burbuja = (t, t0, mia = true, hora = '9:02') => `<div style="background:${mia ? '#d9fdd3' : '#fff'};border-radius:12px;padding:9px 11px;margin:0 0 10px ${mia ? '36px' : '0'};${mia ? '' : 'margin-right:70px;'}font-size:14px;line-height:1.4;transform-origin:${mia ? '100% 100%' : '0 100%'}" data-a="pop,${t0},.4">${t}<div style="font-size:10.5px;color:#64748b;text-align:right">${hora}${mia ? ' ✓✓' : ''}</div></div>`;

const GUIONES = {
  // ------------------------------------------------------------------ General
  general: {
    dura: 24, cortes: [6, 8.5, 16.5, 20.5], listo: [6.5, 21.6],
    html: `
    ${escena(0, 6, `${calle(['colmado', 'salon', 'boutique', 'ferreteria'], { palmas: [[1080, 640, 0.9]] })}
      ${titular('Un colmado\nno trabaja como\n*un salón.*', -0.95, { sale: 2.75 })}
      ${titular('Ni una boutique\ncomo *una ferretería.*', 3.35)}`)}
    ${escena(6, 8.5, `
      <div class="abs" style="left:72px;top:334px;background:#15803d;color:#fff;font-weight:800;font-size:38px;padding:14px 30px;border-radius:16px" data-a="pop,6.3">Nuevo</div>
      ${titular('PymeFácil\nahora trabaja\ncomo *tu negocio.*', 6.35, { top: 430, tam: 108 })}
      <img id="botA" class="abs" src="${BOT('exito')}" style="width:820px;left:130px;top:870px" data-a="sube,6.4,.6">`)}
    ${escena(8.5, 16.5, `
      ${titular('Dile a FacilBot\n*qué vendes*', 8.75, { sale: 12.4 })}
      ${titular('y cómo atiendes\n*a tus clientes.*', 12.65)}
      ${telefono(8.45, `
        <div class="ui"><div class="barra">¿Qué vendes?</div><div class="cuerpo">${dice('Toca lo que más se parece a tu negocio.', 9.2)}
          ${RUBROS.map(([e, n, d], i) => `<div class="tarj fila" id="rub${i}" style="padding:7px 11px;margin-bottom:6px" data-a="uisube,${9.2 + i * 0.09},.4"><span style="font-size:23px">${e}</span><div><div class="b">${n}</div><div class="sub" style="font-size:11.5px">${d}</div></div></div>`).join('')}
          ${toque(230, 428, 11.35)}</div></div>
        <div class="ui" data-a="pagina,12.2,.5"><div class="barra">¿Cómo atiendes?</div><div class="cuerpo">${dice('Te marqué la más común para tu negocio.', 13)}
          ${forma('📅', 'Trabajo con citas', 'Se agenda, se atiende y se cobra.', ['Agenda', 'Servicio', 'Cobro'], 'formaD')}
          ${forma('🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja'])}
          ${forma('💬', 'Por WhatsApp e Instagram', 'Pedido por chat y envío.', ['Chat', 'Envío', 'Cobro'])}
          <div class="boton" id="botonSeguir">Seguir</div>${toque(165, 431, 15.1)}</div></div>`)}`)}
    ${escena(16.5, 20.5, `
      ${titular('Y la app queda\n*a tu medida.*', 16.75)}
      ${queda(17.1, 610, 'salon', 'Salón', 'Agenda y reservas', 'Tus clientas reservan en línea')}
      ${queda(17.6, 848, 'boutique', 'Boutique', 'Apartados', 'Abonos sin perder la cuenta')}
      ${queda(18.1, 1086, 'colmado', 'Colmado', 'Cobros a crédito*', 'Sabes quién te debe y cuánto')}
      ${queda(18.6, 1324, 'ferreteria', 'Ferretería', 'Ventas y compras', 'Tu inventario baja solo al vender')}
      <div class="abs" style="top:1562px;left:72px;color:#dbeafe;font-size:27px;font-weight:500" data-a="ver,18.4">*Desde el plan Starter</div>`)}
    ${cierre(20.5, 24.1, '¿Y tú,\n*qué vendes?*', ['colmado', 'salon', 'boutique'])}`,
    reloj(t) {
      el('calle').style.transform = `translateX(${-1080 * ambos(tramo(t, 2.6, 0.9)) - 14 * t}px)`;
      flota('botA', t); flota('botFin', t);
      marca('rub5', t > 11.6); marca('formaD', t > 13.5);
      presiona('botonSeguir', t, 15.35);
    },
  },

  // ------------------------------------------------------------------ Belleza
  belleza: {
    dura: 18, cortes: [3.5, 14], listo: [9.6, 11.5, 12.1, 12.7, 15.1],
    html: `
    ${escena(0, 3.5, `${calle(['boutique', 'salon', 'colmado'])}
      ${titular('¿Todavía llevas\nlas citas en\n*un cuaderno?*', -0.95, { tam: 104 })}`)}
    ${escena(3.5, 14, `
      ${titular('Tu agenda,\n*por empleada.*', 3.75, { sale: 6.8 })}
      ${titular('Tus clientas\n*reservan solas.*', 7.05, { sale: 10.3 })}
      ${titular('Y les recuerdas\n*por WhatsApp.*', 10.55)}
      ${telefono(3.45, `
        <div class="ui"><div class="barra">Agenda · hoy<span style="color:#2563eb">+</span></div>
          <div class="abs" style="top:62px;left:44px;width:136px;text-align:center"><b>Yani</b></div><div class="abs" style="top:62px;left:186px;width:136px;text-align:center"><b>Carla</b></div>
          ${['9:00', '10:00', '11:00', '12:00', '1:00', '2:00'].map((h, i) => `<div class="abs" style="top:${92 + i * 62}px;left:0;right:0;border-top:1px solid #e2e8f0"><span class="sub num" style="margin-left:8px;font-size:11px">${h}</span></div>`).join('')}
          ${cita(0, 94, 56, '#be185d', '9:00', 'Glenny', 'Lavado y rolos', 4.5)}${cita(1, 94, 118, '#2563eb', '9:00', 'Ana', 'Uñas acrílicas', 4.75)}
          ${cita(0, 156, 118, '#be185d', '10:00', 'Rosa', 'Tinte y secado', 5)}${cita(1, 280, 56, '#2563eb', '12:00', 'Mildred', 'Pedicure', 5.25)}
          ${cita(0, 342, 56, '#be185d', '1:00', 'Yudelka', 'Corte', 5.5)}</div>
        <div class="ui" data-a="pagina,6.65,.5"><div class="barra">Reserva en Salón Yani</div><div class="cuerpo">
          <div class="b" style="margin-bottom:7px">¿Qué te vas a hacer?</div>
          <div class="tarj fila" id="serv" style="margin-bottom:7px"><div><div class="b">Lavado y rolos</div><div class="sub">1 hora</div></div><div class="der b num">RD$ 800</div></div>
          <div class="tarj fila" style="margin-bottom:12px"><div><div class="b">Corte y secado</div><div class="sub">1 hora</div></div><div class="der b num">RD$ 1,200</div></div>
          <div class="b" style="margin-bottom:7px">Horas libres · viernes</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">${['9:00', '10:00', '11:30', '2:00', '3:00', '4:30'].map((h, i) => `<div class="op num" id="hora${i}">${h}</div>`).join('')}</div>
          <div class="boton" id="botonReservar">Reservar viernes · 10:00</div>
          ${toque(80, 118, 7.6)}${toque(165, 266, 8.4)}${toque(165, 368, 9.2)}
          <div class="tarj fila" style="margin-top:12px;background:#f0fdf4;border-color:#bbf7d0" data-a="uisube,9.6"><span style="font-size:22px">✅</span><div class="b" style="color:#166534">¡Cita reservada!</div></div></div></div>
        <div class="ui" data-a="pagina,10.15,.5"><div class="barra">Recordar mañana</div><div class="cuerpo">
          <div class="sub" style="margin-bottom:9px;font-size:13px">El mensaje ya va escrito. Ella toca el enlace y confirma.</div>
          ${[['9:00 · Glenny Mota', 'Lavado y rolos'], ['10:00 · Rosa Díaz', 'Tinte y secado'], ['1:00 · Yudelka Báez', 'Corte']].map(([n, s], i) => `<div class="tarj fila" style="margin-bottom:8px;height:62px" data-a="uisube,${10.6 + i * 0.12}"><div><div class="b num">${n}</div><div class="sub">${s}</div></div><div class="der" style="position:relative;width:104px;height:26px"><span class="chip azul abs" style="right:0;top:2px" data-o="ver,${11.4 + i * 0.6},.15">Mandar</span><span class="chip verde abs" style="right:0;top:2px;white-space:nowrap" data-a="pop,${11.5 + i * 0.6},.4">✓ Confirmó</span></div></div>`).join('')}
          </div></div>`)}${nota()}`)}
    ${cierre(14, 18.1, 'Tu salón,\n*bien agendado.*', ['salon'])}`,
    reloj(t) {
      flota('botFin', t); empuja('calle', t);
      marca('serv', t > 7.85); marca('hora1', t > 8.65); presiona('botonReservar', t, 9.4);
    },
  },

  // ------------------------------------------------------------------ Ropa
  ropa: {
    dura: 18, cortes: [3.5, 14], listo: [7.3, 8.1, 8.9, 12.7, 15.1],
    html: `
    ${escena(0, 3.5, `${calle(['ferreteria', 'boutique', 'salon'])}
      ${titular('«Apártamelo,\nque te abono\n*el viernes»*', -0.95, { tam: 104 })}`)}
    ${escena(3.5, 14, `
      ${titular('Apártalo\n*con un abono.*', 3.75, { sale: 6.8 })}
      ${titular('Cada abono,\n*anotado.*', 7.05, { sale: 10.3 })}
      ${titular('Y te piden desde\n*tu catálogo.*', 10.55)}
      ${telefono(3.45, `
        <div class="ui"><div class="barra">Nuevo apartado</div><div class="cuerpo">
          <div class="tarj fila" style="margin-bottom:9px" data-a="uisube,4.2"><svg width="74" height="58" viewBox="0 0 120 84" style="background:#f1f5f9;border-radius:9px;flex:none">${VESTIDO('#dc2626')}</svg><div><div class="b">Vestido rojo, talla M</div><div class="b num" style="color:#166534">RD$ 2,400</div></div></div>
          <div class="tarj" style="margin-bottom:9px" data-a="uisube,4.4"><div class="sub">Abona hoy</div><div class="b num" style="font-size:28px" id="abonoHoy">RD$ 0</div><div class="fila" style="margin-top:3px"><span class="sub">Le faltaría</span><b class="der num" id="leFalta">RD$ 2,400</b></div></div>
          <div class="b" style="margin:12px 0 7px">¿Hasta cuándo se lo guardas?</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px"><div class="op">15 días</div><div class="op" id="plazo">30 días</div><div class="op">Otra fecha</div></div>
          <div class="boton v" id="botonApartar">Apartar</div>${toque(165, 309, 5.35)}${toque(165, 362, 6)}</div></div>
        <div class="ui" data-a="pagina,6.65,.5"><div class="barra">Apartado<span class="chip azul" style="align-self:flex-start" id="estadoAp">Reservado</span></div><div class="cuerpo">
          <div class="tarj" style="margin-bottom:10px"><div class="b" style="font-size:15.5px">Karina Peralta</div><div class="sub" style="margin-bottom:10px">Vestido rojo, talla M</div><div class="barrap"><i id="barraAp"></i></div><div class="b num" style="margin-top:8px" id="textoAp"></div></div>
          ${[['Abono 1 · efectivo', 'RD$ 800', 7.3], ['Abono 2 · transferencia', 'RD$ 800', 8.1], ['Abono 3 · efectivo', 'RD$ 800', 8.9]].map(([n, m, t0]) => `<div class="tarj fila" style="margin-bottom:8px" data-a="uisube,${t0}"><span class="chip verde">✓</span><div class="b" style="font-size:13.5px">${n}</div><div class="der b num">${m}</div></div>`).join('')}
          <div class="boton v" style="margin-top:12px" data-a="pop,9.5">Entregar</div></div></div>
        <div class="ui" data-a="pagina,10.15,.5"><div class="barra">Boutique Karla</div><div class="cuerpo"><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">
          ${prod(VESTIDO('#dc2626'), 'Vestido rojo', 'RD$ 2,400', 10.6)}${prod(CARTERA, 'Cartera marrón', 'RD$ 1,850', 10.7)}${prod(TENIS, 'Tenis azules', 'RD$ 2,950', 10.8)}${prod(VESTIDO('#0f766e'), 'Vestido verde', 'RD$ 2,200', 10.9)}</div>
          <div class="boton v" id="botonPedir" style="margin-top:11px">Pedir por WhatsApp</div>${toque(165, 401, 12.1)}
          <div class="tarj fila abs" style="left:14px;right:14px;top:62px;box-shadow:0 8px 22px rgba(15,23,42,.22)" data-a="pop,12.7,.45"><span style="font-size:24px">💬</span><div><div class="b">Nuevo pedido</div><div class="sub">Cartera marrón · RD$ 1,850</div></div></div></div></div>`)}${nota()}`)}
    ${cierre(14, 18.1, 'Vende, aparta\n*y cobra completo.*', ['boutique'])}`,
    reloj(t) {
      flota('botFin', t); empuja('calle', t);
      const a = 800 * suave(tramo(t, 4.7, 0.6));
      el('abonoHoy').textContent = RD(a); el('leFalta').textContent = RD(2400 - a);
      marca('plazo', t > 5.6); presiona('botonApartar', t, 6.2);
      const pago = 800 * [7.3, 8.1, 8.9].reduce((s, x) => s + suave(tramo(t, x, 0.45)), 0);
      el('barraAp').style.width = (pago / 2400) * 100 + '%';
      const listo = pago > 2399;
      el('textoAp').textContent = listo ? 'Pagado completo' : `Abonó ${RD(pago)} · falta ${RD(2400 - pago)}`;
      el('estadoAp').textContent = listo ? 'Completo' : 'Reservado';
      el('textoAp').style.color = listo ? '#166534' : '#0f172a';
      presiona('botonPedir', t, 12.35);
    },
  },

  // ------------------------------------------------------------------ Colmado
  colmado: {
    dura: 18, cortes: [3.5, 14], listo: [6.35, 12.7, 15.1],
    html: `
    ${escena(0, 3.5, `${calle(['salon', 'colmado', 'ferreteria'])}
      ${titular('«Anótamelo,\nque te pago\n*el sábado»*', -0.95, { tam: 104 })}`)}
    ${escena(3.5, 14, `
      ${titular('Vende\n*en segundos.*', 3.75, { sale: 6.8 })}
      ${titular('Sabe quién te debe\n*y desde cuándo.*', 7.05, { sale: 10.3, tam: 92 })}
      ${titular('Y cobra sin pena,\n*por WhatsApp.*', 10.55)}
      ${telefono(3.45, `
        <div class="ui"><div class="barra">Nueva venta</div><div class="cuerpo"><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">
          ${prod(FUNDA('#f59e0b'), 'Arroz 5 lb', 'RD$ 210', 4.1)}${prod(BOTELLA('#15803d'), 'Aceite 1 L', 'RD$ 195', 4.2)}${prod(LATA('#dc2626'), 'Salsa de tomate', 'RD$ 45', 4.3)}${prod(FUNDA('#7c2d12'), 'Café 1/2 lb', 'RD$ 160', 4.4)}</div>
          <div class="boton v num" id="botonCobrar" style="margin-top:11px;height:52px;font-size:17px">Cobrar</div>
          ${toque(85, 110, 4.75)}${toque(245, 110, 5.15)}${toque(245, 262, 5.55)}${toque(165, 404, 6.05)}</div></div>
        <div class="ui" data-a="pagina,6.65,.5"><div class="barra">Te deben</div><div class="cuerpo">
          <div class="tarj" style="margin-bottom:10px"><div class="sub">Por cobrar</div><div class="b num" style="font-size:28px" id="porCobrar"></div></div>
          ${debe('Doña Miriam', 'Vencida hace 6 días', 'RD$ 1,450', 'rojo', 7.4, 'miriam')}${debe('Wilkin Santos', 'Vence mañana', 'RD$ 620', 'ambar', 7.55)}${debe('Chepe', 'Vence en 8 días', 'RD$ 980', 'azul', 7.7)}${debe('Altagracia', 'Vence en 12 días', 'RD$ 350', 'azul', 7.85)}${toque(200, 172, 9.5)}</div></div>
        <div data-a="pagina,10.15,.5" style="position:absolute;inset:0">${chat(['Doña Miriam', `<div style="height:6px"></div>${burbuja('Hola Miriam, te recuerdo RD$ 1,450 pendiente. Gracias.', 10.8)}${burbuja('Ay sí, ya te transfiero 🙏', 11.9, false, '9:05')}
          <div class="tarj fila" style="margin-top:14px;background:#f0fdf4;border-color:#bbf7d0" data-a="uisube,12.7"><span style="font-size:22px">✅</span><div><div class="b" style="color:#166534">Pago registrado</div><div class="sub">Miriam ya no te debe</div></div><div class="der b num" style="color:#166534">RD$ 1,450</div></div>`])}</div>`)}
      <div data-o="ver,6.8,.2">${nota()}</div><div data-a="ver,7,.2">${nota('Datos de ejemplo · Crédito desde el plan Starter')}</div>`)}
    ${cierre(14, 18.1, 'Cuentas claras\n*en tu colmado.*', ['colmado'])}`,
    reloj(t) {
      flota('botFin', t); empuja('calle', t);
      const total = (t > 4.95 ? 210 : 0) + (t > 5.35 ? 195 : 0) + (t > 5.75 ? 160 : 0);
      el('botonCobrar').textContent = t > 6.35 ? '✓ Cobrado' : total ? `Cobrar ${RD(total)}` : 'Cobrar';
      presiona('botonCobrar', t, 6.25);
      el('porCobrar').textContent = RD(3400 * suave(tramo(t, 7.1, 0.8)));
      marca('miriam', t > 9.75);
    },
  },
};

function marca(id, si) {
  const n = el(id);
  n.style.borderColor = si ? '#2563eb' : '#e2e8f0';
  n.style.boxShadow = si ? '0 0 0 1px #2563eb' : 'none';
  n.style.background = si ? '#eff6ff' : '#fff';
}
function presiona(id, t, t0) {
  el(id).style.transform = `scale(${1 - 0.05 * Math.sin(Math.PI * tramo(t, t0 - 0.05, 0.25))})`;
}
/** Una sola fachada: centrada y acercándose despacio. */
function empuja(id, t) {
  el(id).style.transformOrigin = '810px 1500px';
  el(id).style.transform = `translateX(-270px) scale(${1.12 + 0.02 * t})`;
}
