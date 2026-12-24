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

const forma = (e, t, d, puestos, id = '', asi = '') => `<div class="tarj" ${id && `id="${id}"`} style="margin-bottom:8px"><div class="fila"><div style="font-size:24px">${e}</div><div><div class="b">${t}</div><div class="sub">${d}</div></div></div>
  <div style="margin:7px 0 0 38px">${puestos.map((p) => `<span class="chip azul">${p}</span>`).join(' <b style="color:#1e40af">→</b> ')}</div>${asi && `<div class="sub" style="margin:7px 0 0 38px"><b style="color:#0f172a">Así trabajan:</b> ${asi}</div>`}</div>`;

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

// ------------------------------------------------------------ Ferretería
// Pantallas del lienzo "PymeFacil · Rubros", página Ferretería (Forma B).
const FERRE = [
  ['Cemento gris 42.5 kg', 370, 120, 'CG', '#f3e8ff', '#7e22ce', 40], ['Varilla 3/8 × 20 pies', 245, 64, 'V3', '#d1fae5', '#047857', 10], ['Pintura Tropical galón', 600, 12, 'PT', '#fce7f3', '#be185d', 2],
  ['Clavos 2½ (libra)', 85, 300, 'C2', '#fef3c7', '#92400e', 0], ['Arena lavada (metro)', 1900, 18, 'AL', '#dbeafe', '#1e40af', 0], ['Tubo PVC ½ × 19', 210, 75, 'TP', '#e0f2fe', '#0369a1', 0],
];
const EJEMPLO = '<div style="text-align:center;font-size:13px;font-weight:600;color:#475569">Datos de ejemplo</div>';
const ENTREGA = (n) => (n === 3 ? 'Entregado completo' : n ? `Entregar ${n} de 3 · lo demás, pendiente` : 'Marca lo que entregas');

const a390 = (html) => `<div style="width:390px;height:591px;transform:scale(.84615);transform-origin:0 0;display:flex;flex-direction:column;position:relative">${html}</div>`;
const rejillaFerre = (pre, listos) => `<div style="padding:10px 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:9px">${FERRE.map(([n, p, s, i, c, k, q], j) => `
  <div id="${pre}p${j}" style="position:relative;border-radius:14px;outline:${listos && q ? 2 : 1}px solid ${listos && q ? '#15803d' : '#e2e8f0'};background:#fff;overflow:hidden">
    <div style="height:60px;background:${c};color:${k};display:grid;place-items:center;font-size:22px;font-weight:700">${i}</div>
    <div style="padding:7px 8px 8px"><div style="font-size:12.5px;line-height:16px;height:32px;font-weight:500">${n}</div><div class="b num" style="font-size:13.5px;margin-top:2px">${RD(p)}</div><div style="font-size:11px;color:#64748b">${s} en stock</div></div>
    ${q ? `<span id="${pre}q${j}" class="num" style="position:absolute;top:5px;right:5px;min-width:30px;height:28px;border-radius:99px;background:#15803d;color:#fff;font-size:15px;font-weight:800;display:grid;place-items:center;border:2px solid #fff">${listos ? q : ''}</span>` : ''}
  </div>`).join('')}</div>`;
const encabezado = (t, chip, fondo, borde, tinta) => `<div style="background:#fff;border-bottom:1px solid #e2e8f0;padding:14px 16px 10px 20px;display:flex;align-items:center;justify-content:space-between"><span style="font-size:20px;font-weight:700">${t}</span><span style="padding:8px 14px;border-radius:12px;border:1px solid ${borde};background:${fondo};color:${tinta};font-size:15px;font-weight:700">${chip}</span></div>`;
const totalFerre = (id, boton, color) => `<div style="margin-top:auto;background:#fff;border-top:1px solid #e2e8f0;padding:10px 16px 22px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px"><span style="font-size:14px;color:#475569" id="${id}n">52 artículos</span><span class="num" style="font-size:20px;font-weight:800" id="${id}t">RD$ 18,450</span></div><div id="${id}b" style="height:52px;border-radius:14px;background:${color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;letter-spacing:.3px">${boton}</div></div>`;

const PASOS = ['Mostrador', 'Caja', 'Despacho'];
const recorrido = () => `<div class="abs" style="left:72px;right:72px;top:536px;display:flex;align-items:center;gap:14px">${PASOS.map((p, i) => `${i ? `<div style="flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.28);overflow:hidden"><div id="tramo${i}" style="height:100%;background:#bbf7d0"></div></div>` : ''}<div id="paso${i}" style="font-size:32px;font-weight:800;padding:12px 24px;border-radius:99px">${p}</div>`).join('')}</div>`;

const calleFerre = (id, bot) => `<div class="abs" style="inset:0"><div class="abs" style="inset:0;transform:scale(.98);transform-origin:0 1500px">${calle(['ferreteria'], { id, cables: false }).replace('</svg>', `<g transform="translate(468 1500)">${tubos()}</g><g transform="translate(650 1552)">${materiales()}</g></svg>`)}</div>${bot}</div>`;

/** Un negocio de los que trabajan con mostrador: su fachada y su nombre. */
const negocio = (t0, y, tipo, nombre) => `<div class="abs" style="left:72px;right:72px;top:${y}px;height:318px;background:#fff;border-radius:40px;box-shadow:0 14px 34px rgba(15,31,77,.28);display:flex;align-items:center;gap:40px;overflow:hidden" data-a="der,${t0},.5">
  <div style="width:330px;height:318px;background:#dbeafe;flex:none"><svg width="330" height="318" viewBox="-20 158 540 642" preserveAspectRatio="xMidYMax meet">${tienda(tipo)}</svg></div>
  <div style="font-size:60px;font-weight:800;letter-spacing:-2px;line-height:1.08">${nombre}</div></div>`;
const puesto = (e, t, d, t0) => `<div class="tarj fila" style="padding:10px 12px" data-a="uisube,${t0}"><span style="font-size:27px">${e}</span><div><div class="b" style="font-size:16px">${t}</div><div class="sub" style="font-size:13px">${d}</div></div></div>`;
const flecha = (t0) => `<div style="text-align:center;color:#2563eb;font-weight:800;font-size:18px;line-height:23px" data-a="ver,${t0},.2">↓</div>`;

/** El reel de ferreterías. F: segundo en que arranca cada frase; c: los cuatro cortes. Con otra voz solo cambian esos números. */
const ferreteria = (voz, F, c, dura) => {
  const T_PROD = [0.1, 0.4, 0.7].map((d) => F.mostrador + d);
  return {
  dura, cortes: c, listo: [F.adapta + 1.3, F.caja + 0.8, F.despacho + 1.15, F.ayuda],
  voz: [F.gancho, F.eliges, F.negocios, F.mostrador, F.caja, F.despacho, F.prueba].map((t, i) => [`${voz}-${i + 1}`, t]),
  html: `
  ${escena(0, c[0], `${titular('PymeFácil\nte lo hace\n*fácil.*', -0.95, { tam: 136, top: 318 })}
    ${calleFerre('calle', `<img id="botA" class="abs" src="${BOT('exito')}" style="width:500px;left:560px;top:956px">`)}`)}
  ${escena(c[0], c[1], `
    ${titular('Elige cómo\n*quieres vender.*', F.eliges, { sale: F.adapta - 0.2 })}
    ${titular('Y la app\n*se adapta a ti.*', F.adapta + 0.05)}
    ${telefono(c[0] - 0.2, `
      <div class="ui"><div class="barra">¿Cómo atiendes a tus clientes?</div><div class="cuerpo">
        ${forma('🧾', 'Despacho y cobro yo mismo', 'La misma persona vende y cobra.', ['Caja'])}
        ${forma('🏪', 'Uno toma el pedido y otro cobra', 'El mostrador arma el pedido, la caja cobra y despacho entrega.', ['Mostrador', 'Caja', 'Despacho'], 'formaB', 'ferreterías, materiales de construcción, almacenes grandes')}
        ${forma('🛵', 'Vendo en la calle o en ruta', 'Cada vendedor anda con su mercancía y su efectivo.', ['En ruta', 'Entrega'])}
        ${toque(165, 215, F.adapta - 0.8)}</div></div>
      <div class="ui" data-a="pagina,${F.adapta - 0.15},.45"><div class="barra">Tu forma de trabajar</div><div class="cuerpo">${dice('¡Listo! Así se mueve una venta en tu negocio.', F.adapta + 0.35)}
        ${puesto('🗒️', 'Mostrador', 'arma el pedido', F.adapta + 0.5)}${flecha(F.adapta + 0.75)}${puesto('🧾', 'Caja', 'cobra', F.adapta + 0.85)}${flecha(F.adapta + 1.1)}${puesto('📦', 'Despacho', 'entrega', F.adapta + 1.2)}</div></div>`)}`)}
  ${escena(c[1], c[2], `
    ${titular('Hecha para\n*tu negocio:*', F.negocios, { top: 310 })}
    ${negocio(F.negocios + 0.45, 580, 'ferreteria', 'Ferreterías')}
    ${negocio(F.materiales, 930, 'materiales', 'Materiales de construcción')}
    ${negocio(F.almacen, 1280, 'almacen', 'Almacenes<br>grandes')}`)}
  ${escena(c[2], c[3], `
    ${titular('El mostrador\n*arma el pedido.*', F.mostrador, { tam: 88, sale: F.caja - 0.25 })}
    ${titular('La caja\n*cobra.*', F.caja, { tam: 88, sale: F.despacho - 0.25 })}
    ${titular('Y despacho\n*entrega.*', F.despacho, { tam: 88 })}
    ${recorrido()}
    ${telefono(c[2] - 0.2, `
      <div class="ui">${a390(`${encabezado('Vender', 'Mostrador', '#eff6ff', '#bfdbfe', '#1e40af')}
        <div style="margin:10px 16px 0;padding:11px 14px;border:1px solid #7c8798;border-radius:12px;background:#fff;font-size:15px;font-weight:600">Constructora Díaz</div>
        ${rejillaFerre('m', false)}${EJEMPLO}${totalFerre('m', 'ENVIAR A CAJA →', '#2563eb')}`)}
        ${toque(62, 146, T_PROD[0])}${toque(165, 146, T_PROD[1])}${toque(268, 146, T_PROD[2])}${toque(165, 466, F.mostrador + 1.2)}</div>
      <div class="ui" data-a="pagina,${F.caja - 0.2},.4">${a390(`${encabezado('Vender', '● Caja 1', '#f0fdf4', '#bbf7d0', '#166534')}
        <div style="background:#dbeafe;color:#1e40af;padding:12px 16px;font-size:14px;font-weight:700">Cobrando el pedido de Luis · Constructora Díaz</div>
        ${rejillaFerre('c', true)}${EJEMPLO}${totalFerre('c', 'COBRAR', '#15803d')}
        <div style="position:absolute;inset:0;background:rgba(15,23,42,.45)" data-a="ver,${F.caja + 0.75},.15"></div>
        <div style="position:absolute;left:24px;right:24px;top:170px;background:#fff;border-radius:22px;padding:26px;text-align:center" data-a="pop,${F.caja + 0.75},.35"><div style="width:76px;height:76px;border-radius:50%;background:#15803d;margin:0 auto 12px;display:grid;place-items:center"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div style="font-size:22px;font-weight:800">Venta cobrada</div><div class="num" style="font-size:32px;font-weight:800;color:#166534;margin-top:4px">RD$ 18,450</div></div>`)}
        ${toque(165, 466, F.caja + 0.3)}</div>
      <div class="ui" data-a="pagina,${F.despacho - 0.2},.4">${a390(`${encabezado('Pedidos', 'Por entregar', '#eff6ff', '#bfdbfe', '#1e40af')}
        <div style="margin:14px 16px;background:#fff;border:2px solid #2563eb;border-radius:16px;padding:16px"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:18px;font-weight:700">Constructora Díaz</span><span class="chip verde" style="font-size:14px;padding:4px 12px">Pagado</span></div>
          <div style="font-size:14px;color:#475569;margin:6px 0 12px">Marca lo que va saliendo.</div>
          ${[['40', 'Cemento gris 42.5 kg', 'Patio · fila 3'], ['10', 'Varilla 3/8 × 20 pies', 'Patio · varillas'], ['2', 'Pintura Tropical galón', 'Tienda · pasillo 4']].map(([q, n, w], i) => `<div id="fila${i}" style="display:flex;align-items:center;gap:13px;padding:13px;border-radius:12px;margin-bottom:7px"><span id="check${i}" style="width:32px;height:32px;border-radius:9px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:20px;flex:none">✓</span><div><div style="font-size:16px"><b>${q}</b> · ${n}</div><div style="font-size:13px;color:#64748b">${w}</div></div></div>`).join('')}
          <div id="entregar" style="height:54px;border-radius:13px;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14.5px;font-weight:800;margin-top:12px"></div></div>${EJEMPLO}`)}
        ${toque(42, 154, F.despacho + 0.3)}${toque(42, 213, F.despacho + 0.55)}${toque(42, 272, F.despacho + 0.8)}</div>`, 636)}`)}
  ${escena(c[3], dura + 0.1, `${titular('Pruébala\n*gratis.*', F.prueba - 0.15, { tam: 128, top: 310 })}
    <div class="abs" style="left:72px;top:630px;background:#fff;color:#0f172a;border-radius:30px;padding:28px 40px 28px 30px;display:flex;align-items:center;gap:24px;font-size:42px;font-weight:800;line-height:1.15;letter-spacing:-1px;box-shadow:0 18px 40px rgba(15,31,77,.35)" data-a="pop,${F.ayuda},.5"><svg width="82" height="82" viewBox="0 0 24 24" style="flex:none"><path d="M12 2.5a9.3 9.3 0 0 0-8 14L2.6 21.4l5-1.3A9.3 9.3 0 1 0 12 2.5z" fill="#15803d"/><path d="M8 10.2h8M8 13.6h5.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg><div>Y si quieres, te ayudamos<br>por WhatsApp</div></div>
    ${calleFerre('calleFin', `<img id="botFin" class="abs" src="${BOT('exito')}" style="width:500px;left:560px;top:956px">`)}
    <div class="abs" style="left:0;right:0;top:1578px;text-align:center;color:#fff;font-size:44px;font-weight:800" data-a="sube,${F.ayuda + 0.9}">pymefacil.com.do<div style="font-size:32px;font-weight:500;color:#dbeafe;margin-top:4px">y en Google Play para Android</div></div>`)}`,
  reloj(t) {
    marca('formaB', t > F.adapta - 0.55);
    flota('botA', t); flota('botFin', t);
    let total = 0, piezas = 0;
    T_PROD.forEach((t0, j) => {
      const q = Math.round(FERRE[j][6] * suave(tramo(t, t0 + 0.2, 0.25)));
      total += q * FERRE[j][1]; piezas += q;
      el(`mq${j}`).textContent = q; el(`mq${j}`).style.opacity = q ? 1 : 0;
      el(`mp${j}`).style.outline = q ? '2px solid #15803d' : '1px solid #e2e8f0';
    });
    el('mt').textContent = RD(total); el('mn').textContent = `${piezas} artículos`;
    presiona('mb', t, F.mostrador + 1.45); presiona('cb', t, F.caja + 0.55);
    const paso = t < F.caja ? 0 : t < F.despacho ? 1 : 2;
    PASOS.forEach((_, i) => { const n = el(`paso${i}`); n.style.background = i === paso ? '#fff' : 'rgba(255,255,255,.18)'; n.style.color = i === paso ? '#1d4ed8' : '#fff'; });
    el('tramo1').style.width = tramo(t, F.caja - 0.35, 0.35) * 100 + '%'; el('tramo2').style.width = tramo(t, F.despacho - 0.35, 0.35) * 100 + '%';
    let hechas = 0;
    [0.55, 0.8, 1.05].map((d) => F.despacho + d).forEach((t0, i) => {
      const si = t > t0; hechas += si;
      el(`fila${i}`).style.background = si ? '#f0fdf4' : '#f8fafc';
      el(`check${i}`).style.background = si ? '#15803d' : '#fff'; el(`check${i}`).style.boxShadow = `inset 0 0 0 2px ${si ? '#15803d' : '#94a3b8'}`;
    });
    el('entregar').textContent = ENTREGA(hechas); el('entregar').style.background = hechas === 3 ? '#15803d' : '#b45309';
  },
  };
};

const RITMO = [{ gancho: 0.2, eliges: 2.9, adapta: 4.4, negocios: 6.75, materiales: 7.9, almacen: 9.85, mostrador: 11.85, caja: 13.8, despacho: 15.15, prueba: 17.35, ayuda: 18.45 }, [2.5, 6.5, 11.5, 17], 21.5];
for (const [nombre, voz] of [['ferreteria', 'ferreteria'], ['ferreteria-mujer', 'ferreteria-mujer'], ['ferreteria-chatterbox-hombre', 'chatterbox-hombre'], ['ferreteria-chatterbox-mujer', 'chatterbox-mujer'], ['ferreteria-voz1', 'chatterbox-voz1']])
  GUIONES[nombre] = ferreteria(voz, ...RITMO);
// La voz 2 habla más pausado.
GUIONES['ferreteria-voz2'] = ferreteria('chatterbox-voz2', { gancho: 0.2, eliges: 2.9, adapta: 4.95, negocios: 7.75, materiales: 9.25, almacen: 11.35, mostrador: 13.8, caja: 15.95, despacho: 17.3, prueba: 19.35, ayuda: 20.75 }, [2.5, 7.5, 13.5, 19], 24);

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
