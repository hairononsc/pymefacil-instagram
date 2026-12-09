#!/usr/bin/env python3
"""Genera las imágenes de Instagram de PymeFácil (JPEG, 1080x1350 y portadas de destacados 1080x1920).

Usa los tokens de la marca (azul #2563EB, verde #15803d, Inter) y renderiza HTML con Chrome headless.
Uso:  python3 build/build_media.py
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "media"
OUT.mkdir(exist_ok=True)

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{width:%(w)dpx;height:%(h)dpx;font-family:'Inter',sans-serif;color:#0f172a;
 background:linear-gradient(165deg,#f8fafc 0%%,#e8f0fe 55%%,#dbeafe 100%%);position:relative;overflow:hidden}
.top{position:absolute;top:64px;left:72px;right:72px;display:flex;justify-content:space-between;align-items:center}
.brand{font-size:44px;font-weight:800;color:#0f1f4d;letter-spacing:-1px}
.count{font-size:28px;color:#475569;font-weight:600}
.main{position:absolute;top:190px;left:72px;right:72px}
.eyebrow{display:inline-block;background:#dbeafe;color:#1e40af;font-weight:700;font-size:26px;letter-spacing:2px;
 padding:12px 26px;border-radius:999px;margin-bottom:36px}
h1{font-size:96px;line-height:1.02;font-weight:800;letter-spacing:-3.5px;color:#0f172a}
h1 em{font-style:normal;color:#2563eb}
.sub{font-size:40px;line-height:1.35;color:#475569;font-weight:500;margin-top:32px}
.card{background:#fff;border:2px solid #e2e8f0;border-radius:36px;box-shadow:0 14px 40px rgba(37,99,235,.10);padding:48px}
.label{font-size:30px;color:#475569;font-weight:600}
.amount{font-size:104px;font-weight:800;letter-spacing:-3px;color:#0f172a;margin-top:6px;font-variant-numeric:tabular-nums}
.chip-up{display:inline-flex;align-items:center;gap:10px;background:#dcfce7;color:#166534;font-weight:700;font-size:28px;
 padding:12px 24px;border-radius:999px}
.bars{display:flex;align-items:flex-end;gap:14px;height:170px;margin-top:36px}
.bars i{flex:1;background:#bbf7d0;border-radius:8px}
.bars i.hi{background:#15803d}
.stats{display:flex;gap:24px;margin-top:36px}
.stat{flex:1;background:#f1f5f9;border-radius:24px;padding:28px 32px}
.stat b{display:block;font-size:44px;font-weight:800;margin-top:6px;font-variant-numeric:tabular-nums}
.row{display:flex;align-items:center;gap:28px;padding:30px 0;border-top:2px solid #e2e8f0}
.row:first-of-type{border-top:0}
.ico{width:88px;height:88px;border-radius:24px;display:flex;align-items:center;justify-content:center;flex:none}
.ico.red{background:#fee2e2}.ico.amber{background:#fef3c7}.ico.blue{background:#dbeafe}.ico.green{background:#dcfce7}
.row .t{font-size:36px;font-weight:700}
.row .s{font-size:25px;color:#475569;margin-top:6px}
.row .r{margin-left:auto;font-size:36px;font-weight:800;color:#b91c1c;white-space:nowrap;font-variant-numeric:tabular-nums}
.row .r.amb{color:#92400e}
.btn{display:flex;align-items:center;justify-content:center;gap:24px;background:#15803d;color:#fff;font-size:54px;font-weight:800;
 border-radius:32px;height:170px;box-shadow:0 14px 30px rgba(21,128,61,.30)}
.chips{display:flex;flex-wrap:wrap;gap:22px}
.chip{background:#fff;border:3px solid #cbd5e1;color:#1d4ed8;font-weight:700;font-size:40px;padding:22px 40px;border-radius:999px}
.note{position:absolute;bottom:56px;left:72px;font-size:24px;color:#475569;font-weight:500}
.dots{position:absolute;bottom:60px;right:72px;display:flex;gap:12px}
.dots b{width:14px;height:14px;border-radius:50%%;background:#bfdbfe}
.dots b.on{background:#2563eb;width:40px;border-radius:999px}
.cta{display:inline-block;background:#2563eb;color:#fff;font-size:48px;font-weight:800;padding:34px 64px;border-radius:28px;margin-top:56px}
.cover{display:flex;align-items:center;justify-content:center;flex-direction:column;height:%(h)dpx;
 background:linear-gradient(160deg,#3b82f6 0%%,#1d4ed8 100%%)}
.cover .circle{width:420px;height:420px;border-radius:50%%;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center}
.cover p{color:#fff;font-size:76px;font-weight:800;margin-top:70px;letter-spacing:-1px}
"""

ICON = {
    "arrow": '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#166534" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    "alert": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M12 7v5M12 15.5v.5"/></svg>',
    "box": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    "cart": '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"/></svg>',
    "cash": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/></svg>',
    "ticket": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M9 9h6M9 15h6"/></svg>',
    "scan": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M10 8v8M14 8v8M17 8v8"/></svg>',
    "user": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    "truck": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13v10H1zM14 10h4l3 3v3h-7z"/><circle cx="5.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
    "tag": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',
    "calendar": '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
}

COVER_ICONS = {
    "Novedades": '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
    "Cómo funciona": '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    "Punto de venta": '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"/>',
    "Cobros": '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    "Inventario": '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
}


FONT = ("<link rel='preconnect' href='https://fonts.gstatic.com' crossorigin>"
        "<link href='https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=block' rel='stylesheet'>")


ASSETS = ROOT / "build" / "assets"


def asset(name):
    """Imagen de marca (logo, FacilBot) incrustada como data URI."""
    import base64
    return "data:image/png;base64," + base64.b64encode((ASSETS / name).read_bytes()).decode()


def page(body, w=1080, h=1350):
    return f"<!doctype html><html><head><meta charset='utf-8'>{FONT}<style>{CSS % {'w': w, 'h': h}}</style></head><body>{body}</body></html>"


def top(n=None, total=None):
    c = f"<div class='count'>{n}/{total}</div>" if n else ""
    return f"<div class='top'><div class='brand' style='display:flex;align-items:center;gap:16px'><img src='{asset('logo-pf.png')}' style='width:64px;height:64px;border-radius:16px;box-shadow:0 4px 12px rgba(15,23,42,.12)'>PymeFácil</div>{c}</div>"


def dots(n, total):
    return "<div class='dots'>" + "".join(f"<b class='{'on' if i == n else ''}'></b>" for i in range(1, total + 1)) + "</div>"


EXAMPLE = "<div class='note'>Datos de ejemplo</div>"

BARS = "".join(f"<i class='{'hi' if i == 4 else ''}' style='height:{v}%'></i>" for i, v in enumerate([30, 38, 52, 60, 100, 70, 58, 44, 50, 62, 56, 48]))


def card_ventas(compact=False):
    stats = '' if compact else "<div class='stats'><div class='stat'><div class='label'>Ventas</div><b>23</b></div><div class='stat'><div class='label'>Ticket promedio</div><b>RD$ 802.17</b></div></div>"
    return f"""<div class='card'>
      <div style='display:flex;justify-content:space-between;align-items:center'>
        <div class='label'>Vendido hoy</div><div class='chip-up'>{ICON['arrow']}12% vs. domingo pasado</div></div>
      <div class='amount'>RD$ 18,450.00</div>
      <div class='bars'>{BARS}</div>
      {stats}</div>"""


def card_atencion(extra=False):
    rows = f"""<div class='row'><div class='ico red'>{ICON['alert']}</div><div><div class='t'>4 facturas vencidas</div>
      <div class='s'>Más vieja: Ferretería Peña, 38 días</div></div><div class='r'>RD$ 12,300.00</div></div>
      <div class='row'><div class='ico amber'>{ICON['box']}</div><div><div class='t'>6 productos con stock bajo</div>
      <div class='s'>Aceite Crisol 1 L, Arroz La Garza 5 lb…</div></div><div class='r amb'>Revisar</div></div>"""
    return f"<div class='card' style='padding:20px 48px'>{rows}</div>"


SLIDES = {}

# ---------- Carrusel: Nuevo Inicio (6 láminas) ----------
T = 6
SLIDES["carrusel-inicio-01"] = page(f"""{top(1, T)}<div class='main' style='top:230px'>
  <span class='eyebrow'>NOVEDAD</span><h1>Tu negocio,<br><em>de un vistazo.</em></h1>
  <p class='sub'>Estrenamos un Inicio nuevo en PymeFácil.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:650px'>{card_ventas(True)}</div>{EXAMPLE}{dots(1, T)}""")

SLIDES["carrusel-inicio-02"] = page(f"""{top(2, T)}<div class='main'>
  <h1>Lo que vendiste hoy, <em>primero.</em></h1>
  <p class='sub'>Abres la app y ves cuánto llevas y cómo vas frente al mismo día de la semana pasada.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:580px'>{card_ventas()}</div>{EXAMPLE}{dots(2, T)}""")

SLIDES["carrusel-inicio-03"] = page(f"""{top(3, T)}<div class='main'>
  <h1>Lo que necesita tu <em>atención,</em> a la vista.</h1>
  <p class='sub'>Facturas vencidas y productos por agotarse, sin tener que buscarlos.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:760px'>{card_atencion()}</div>{EXAMPLE}{dots(3, T)}""")

SLIDES["carrusel-inicio-04"] = page(f"""{top(4, T)}<div class='main'>
  <h1>Nueva venta en <em>un toque.</em></h1>
  <p class='sub'>El botón que más usas, siempre a mano para vender rápido.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:790px'><div class='btn'>{ICON['cart']}Nueva venta</div></div>{dots(4, T)}""")

SLIDES["carrusel-inicio-05"] = page(f"""{top(5, T)}<div class='main'>
  <h1>Todo en una <em>sola app.</em></h1>
  <p class='sub'>Vende, cobra, compra y controla tu dinero.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:700px'><div class='chips'>
  {''.join(f"<span class='chip'>{c}</span>" for c in ['Punto de venta','Facturas','Cobros','Inventario','Compras','Clientes','Comisiones','Finanzas'])}
  </div></div>{dots(5, T)}""")

SLIDES["carrusel-inicio-06"] = page(f"""{top(6, T)}<div class='main' style='top:330px'>
  <h1>Actualiza y míralo <em>en tu pyme.</em></h1>
  <p class='sub'>Cuéntanos qué te parece el Inicio nuevo. Escríbenos por mensaje directo.</p>
  <div class='cta'>Link en la bio</div></div>{dots(6, T)}""")

# ---------- Publicaciones sueltas ----------
SLIDES["post-facturas-vencidas"] = page(f"""{top()}<div class='main'>
  <span class='eyebrow'>COBROS</span><h1>Sabe quién te debe, <em>sin buscar.</em></h1>
  <p class='sub'>Tus facturas vencidas aparecen en el Inicio: cuántas son, cuál es la más vieja y cuánto suman.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:860px'>{card_atencion()}</div>{EXAMPLE}""")

SLIDES["post-stock-bajo"] = page(f"""{top()}<div class='main'>
  <span class='eyebrow'>INVENTARIO</span><h1>Que no se te acabe <em>lo que más vendes.</em></h1>
  <p class='sub'>PymeFácil te avisa cuando un producto está por agotarse, antes de que pierdas la venta.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:900px'><div class='card' style='padding:20px 48px'>
  <div class='row'><div class='ico amber'>{ICON['box']}</div><div><div class='t'>6 productos con stock bajo</div>
  <div class='s'>Aceite Crisol 1 L, Arroz La Garza 5 lb…</div></div><div class='r amb'>Revisar</div></div></div></div>{EXAMPLE}""")


def rows_card(rows):
    """rows: lista de (icono, color, título, subtítulo, valor_derecha, clase_valor)."""
    html = "".join(
        f"<div class='row'><div class='ico {c}'>{ICON[i]}</div><div><div class='t'>{t}</div><div class='s'>{s}</div></div>"
        f"<div class='r {rc}' style='{'' if rc else 'color:#0f172a'}'>{r}</div></div>"
        for i, c, t, s, r, rc in rows)
    return f"<div class='card' style='padding:20px 48px'>{html}</div>"


def step(n):
    return f"<span class='eyebrow'>PASO {n} DE 4</span>"


# ---------- Carrusel: Tu primera venta (6 láminas) ----------
T = 6
SLIDES["carrusel-primera-venta-01"] = page(f"""{top(1, T)}<div class='main' style='top:230px'>
  <span class='eyebrow'>CÓMO SE USA</span><h1>Tu primera venta, <em>en 4 pasos.</em></h1>
  <p class='sub'>Desde que abres PymeFácil hasta que cobras. Desliza.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:820px'><div class='btn'>{ICON['cart']}Nueva venta</div></div>{dots(1, T)}""")

SLIDES["carrusel-primera-venta-02"] = page(f"""{top(2, T)}<div class='main'>
  {step(1)}<h1>Toca <em>Nueva venta.</em></h1>
  <p class='sub'>Está en el Inicio, siempre a mano. Es el botón verde.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:800px'><div class='btn'>{ICON['cart']}Nueva venta</div></div>{dots(2, T)}""")

SLIDES["carrusel-primera-venta-03"] = page(f"""{top(3, T)}<div class='main'>
  {step(2)}<h1>Toca o <em>escanea</em> los productos.</h1>
  <p class='sub'>Cada toque suma uno al carrito. Con lector de código o sin él.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:760px'>{rows_card([
      ('scan', 'blue', 'Arroz La Garza 5 lb', 'Escaneado', '× 2', ''),
      ('box', 'amber', 'Aceite Crisol 1 L', 'Tocado en la lista', '× 1', ''),
      ('tag', 'blue', 'Café Santo Domingo 1 lb', 'Tocado en la lista', '× 1', '')])}</div>{EXAMPLE}{dots(3, T)}""")

SLIDES["carrusel-primera-venta-04"] = page(f"""{top(4, T)}<div class='main'>
  {step(3)}<h1>¿Para <em>quién</em> es la venta?</h1>
  <p class='sub'>Déjala en Consumidor final o elige un cliente de tu lista.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:820px'><div class='card' style='display:flex;align-items:center;gap:28px'>
  <div class='ico blue'>{ICON['user']}</div><div class='t' style='font-size:40px;font-weight:700'>Consumidor final</div>
  <div style='margin-left:auto;font-size:38px;font-weight:700;color:#2563eb'>Elegir</div></div></div>{dots(4, T)}""")

SLIDES["carrusel-primera-venta-05"] = page(f"""{top(5, T)}<div class='main'>
  {step(4)}<h1><em>Cobra</em> y listo.</h1>
  <p class='sub'>Si te pagan justo en efectivo, toca Exacto y la venta queda hecha.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:760px'><div class='card'>
  <div style='display:flex;justify-content:space-between;align-items:baseline'><div class='label'>4 artículos</div>
  <div style='font-size:60px;font-weight:800;letter-spacing:-1.5px;font-variant-numeric:tabular-nums'>RD$ 1,135.00</div></div>
  <div style='display:flex;gap:24px;margin-top:40px'>
   <div style='flex:1;border:3px solid #15803d;border-radius:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;height:150px;color:#15803d'>
    <b style='font-size:40px'>Exacto</b><span style='font-size:28px'>en efectivo</span></div>
   <div class='btn' style='flex:2;height:150px;font-size:50px'>COBRAR</div></div></div></div>{EXAMPLE}{dots(5, T)}""")

SLIDES["carrusel-primera-venta-06"] = page(f"""{top(6, T)}<div class='main' style='top:330px'>
  <h1>Guárdalo para <em>tu primera venta.</em></h1>
  <p class='sub'>¿Te trabaste en algún paso? Escríbenos por mensaje directo y te ayudamos.</p>
  <div class='cta'>Link en la bio</div></div>{dots(6, T)}""")

# ---------- Post: los 3 números de cada día ----------
SLIDES["post-tres-numeros"] = page(f"""{top()}<div class='main'>
  <span class='eyebrow'>TIPS PARA TU PYME</span><h1>Los 3 números que <em>debes mirar</em> cada día.</h1></div>
  <div style='position:absolute;left:72px;right:72px;top:625px'>{rows_card([
      ('cash', 'green', 'Vendido hoy', 'Cómo vas frente a la semana pasada', 'RD$ 18,450.00', ''),
      ('ticket', 'blue', 'Ticket promedio', 'Cuánto te compra cada cliente', 'RD$ 802.17', ''),
      ('alert', 'red', 'Facturas vencidas', 'El dinero que está en la calle', 'RD$ 12,300.00', '')])}
  <p class='sub' style='margin-top:32px;font-size:32px'>Los tres están en el Inicio de PymeFácil, apenas abres la app.</p></div>{EXAMPLE}""")

# ---------- Carrusel: Tu pyme en PymeFácil (6 láminas) ----------
T = 6
SLIDES["carrusel-tu-pyme-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  <span class='eyebrow'>NEGOCIOS RD</span><h1>Hecha para <em>tu pyme.</em></h1>
  <p class='sub'>Colmado, ferretería, boutique o salón: así te ayuda PymeFácil. Desliza.</p></div>
  <div style='position:absolute;left:72px;right:72px;top:860px'><div class='chips'>
  {''.join(f"<span class='chip'>{c}</span>" for c in ['Colmado', 'Ferretería', 'Boutique', 'Salón'])}</div></div>{dots(1, T)}""")

SLIDES["carrusel-tu-pyme-02"] = page(f"""{top(2, T)}<div class='main'>
  <span class='eyebrow'>COLMADO</span><h1>Despacha rápido, <em>sin que falte nada.</em></h1></div>
  <div style='position:absolute;left:72px;right:72px;top:640px'>{rows_card([
      ('scan', 'blue', 'Venta en segundos', 'Toca o escanea y cobra', '', ''),
      ('box', 'amber', 'Aviso de stock bajo', 'Antes de quedarte sin arroz o aceite', '', ''),
      ('cash', 'green', 'Vendido hoy', 'Lo ves al abrir la app', '', '')])}</div>{dots(2, T)}""")

SLIDES["carrusel-tu-pyme-03"] = page(f"""{top(3, T)}<div class='main'>
  <span class='eyebrow'>FERRETERÍA</span><h1>Cobra a tiempo <em>a tus clientes.</em></h1></div>
  <div style='position:absolute;left:72px;right:72px;top:640px'>{rows_card([
      ('alert', 'red', 'Facturas vencidas', 'Quién te debe y desde cuándo', '', ''),
      ('truck', 'blue', 'Compras a suplidores', 'Lo que pediste y cuándo llega', '', ''),
      ('box', 'amber', 'Inventario al día', 'Cada venta descuenta del stock', '', '')])}</div>{dots(3, T)}""")

SLIDES["carrusel-tu-pyme-04"] = page(f"""{top(4, T)}<div class='main'>
  <span class='eyebrow'>BOUTIQUE</span><h1>Tu catálogo, <em>ordenado.</em></h1></div>
  <div style='position:absolute;left:72px;right:72px;top:640px'>{rows_card([
      ('tag', 'blue', 'Por categorías', 'Hombre, mujer, accesorios…', '', ''),
      ('scan', 'blue', 'Con lector de código', 'O tocando el producto', '', ''),
      ('box', 'amber', 'Cuántos te quedan', 'Lo ves en cada producto', '', '')])}</div>{dots(4, T)}""")

SLIDES["carrusel-tu-pyme-05"] = page(f"""{top(5, T)}<div class='main'>
  <span class='eyebrow'>SALÓN</span><h1>Tu agenda de citas, <em>en una vista.</em></h1></div>
  <div style='position:absolute;left:72px;right:72px;top:640px'>{rows_card([
      ('calendar', 'blue', 'Citas por día', 'Toda la semana a la vista', '', ''),
      ('user', 'blue', 'Por estilista', 'Cada quien con su columna', '', ''),
      ('ticket', 'blue', 'Paquetes de servicios', 'Ej.: manicure, sesión 7 de 10', '', '')])}</div>{dots(5, T)}""")

SLIDES["carrusel-tu-pyme-06"] = page(f"""{top(6, T)}<div class='main' style='top:330px'>
  <h1>¿Cuál es <em>tu negocio?</em></h1>
  <p class='sub'>Cuéntanos en los comentarios y te decimos cómo usarlo en tu pyme.</p>
  <div class='cta'>Link en la bio</div></div>{dots(6, T)}""")


# ================= Serie: Tips para tu pyme (basada en libros de finanzas) =================
# Fuentes: Gitman, Principios de administración financiera (12a ed.); Block, Hirt y Danielsen,
# Fundamentos de administración financiera (14a ed.); Van Horne y Wachowicz, Fundamentos de
# administración financiera (13a ed.). Todos los montos son de ejemplo.

TIP = "<span class='eyebrow'>TIPS PARA TU PYME</span>"


def at(top_px, inner):
    return f"<div style='position:absolute;left:72px;right:72px;top:{top_px}px'>{inner}</div>"


def money_rows(rows):
    """rows: lista de (etiqueta, subtítulo, monto, color). Tarjeta simple de montos alineados."""
    html = "".join(
        f"<div class='row'><div><div class='t'>{t}</div>{f'<div class=s>{s}</div>' if s else ''}</div>"
        f"<div class='r' style='color:{c}'>{m}</div></div>" for t, s, m, c in rows)
    return f"<div class='card' style='padding:20px 48px'>{html}</div>"


def total_line(label, amount, color="#0f172a"):
    return (f"<div style='display:flex;justify-content:space-between;align-items:baseline;margin-top:28px;padding:0 8px'>"
            f"<div class='label' style='font-size:34px;color:#0f172a;font-weight:700'>{label}</div>"
            f"<div style='font-size:60px;font-weight:800;letter-spacing:-1.5px;color:{color};font-variant-numeric:tabular-nums'>{amount}</div></div>")


INK, GREEN, RED, AMBER, BLUE = "#0f172a", "#15803d", "#b91c1c", "#92400e", "#2563eb"

# ---------- Carrusel: Vender no es lo mismo que tener dinero (5) ----------
T = 5
SLIDES["carrusel-vender-no-es-dinero-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  {TIP}<h1>Vender no es lo mismo que <em>tener dinero.</em></h1>
  <p class='sub'>Por qué un negocio que vende bien se puede quedar sin efectivo. Desliza.</p></div>{dots(1, T)}""")

SLIDES["carrusel-vender-no-es-dinero-02"] = page(f"""{top(2, T)}<div class='main'>
  <h1>La venta se anota hoy. <em>El dinero llega cuando te pagan.</em></h1></div>
  {at(700, money_rows([
      ('Vendido este mes', '', 'RD$ 250,000', INK),
      ('Ya cobrado', 'Contado, tarjeta y transferencias', 'RD$ 160,000', GREEN),
      ('Fiado por cobrar', 'Dinero que todavía está en la calle', 'RD$ 90,000', RED)]))}{EXAMPLE}{dots(2, T)}""")

SLIDES["carrusel-vender-no-es-dinero-03"] = page(f"""{top(3, T)}<div class='main'>
  <h1>Y las cuentas <em>no esperan.</em></h1>
  <p class='sub'>El alquiler, la nómina y el suplidor se pagan en su fecha, hayas cobrado o no.</p></div>
  {at(640, rows_card([
      ('calendar', 'blue', 'Alquiler', 'Día 1', 'RD$ 25,000', ''),
      ('user', 'blue', 'Nómina', 'Días 15 y 30', 'RD$ 56,000', ''),
      ('truck', 'blue', 'Suplidor', 'Vence el día 20', 'RD$ 70,000', '')]))}{EXAMPLE}{dots(3, T)}""")

SLIDES["carrusel-vender-no-es-dinero-04"] = page(f"""{top(4, T)}<div class='main'>
  <h1>Haz tu <em>presupuesto de caja</em> cada mes.</h1>
  <p class='sub'>Lo que va a entrar, lo que va a salir y cuánto te queda. Así ves el hueco antes de caer en él.</p></div>
  {at(720, money_rows([
      ('Va a entrar', 'Ventas de contado + fiado que vas a cobrar', '+ RD$ 210,000', GREEN),
      ('Va a salir', 'Alquiler, nómina, suplidores, luz…', '− RD$ 175,000', RED)]) + total_line('Te queda', 'RD$ 35,000', GREEN))}
  {EXAMPLE}{dots(4, T)}""")

SLIDES["carrusel-vender-no-es-dinero-05"] = page(f"""{top(5, T)}<div class='main' style='top:300px'>
  <h1>Mira tu dinero <em>de verdad.</em></h1>
  <p class='sub'>En PymeFácil ves lo que vendiste, lo que ya cobraste y lo que te deben, en un solo lugar. Y ten un colchón de 1 a 3 meses de gastos fijos.</p>
  <div class='cta'>Link en la bio</div></div>{dots(5, T)}""")

# ---------- Carrusel: Punto de equilibrio (6) ----------
T = 6


def paso(n, total=3):
    return f"<span class='eyebrow'>PASO {n} DE {total}</span>"


SLIDES["carrusel-punto-equilibrio-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  {TIP}<h1>¿Cuánto tienes que vender <em>para no perder?</em></h1>
  <p class='sub'>Se llama punto de equilibrio y se saca en 3 pasos. Ejemplo: un salón de belleza.</p></div>{dots(1, T)}""")

SLIDES["carrusel-punto-equilibrio-02"] = page(f"""{top(2, T)}<div class='main'>
  {paso(1)}<h1>Suma tus <em>gastos fijos</em> del mes.</h1>
  <p class='sub'>Los que pagas vendas o no vendas.</p></div>
  {at(680, money_rows([
      ('Alquiler', '', 'RD$ 25,000', INK),
      ('Sueldos fijos', '', 'RD$ 28,000', INK),
      ('Luz, agua e internet', '', 'RD$ 7,000', INK)]) + total_line('Gastos fijos', 'RD$ 60,000'))}{EXAMPLE}{dots(2, T)}""")

SLIDES["carrusel-punto-equilibrio-03"] = page(f"""{top(3, T)}<div class='main'>
  {paso(2)}<h1>Calcula lo que te <em>deja cada venta.</em></h1>
  <p class='sub'>Precio menos lo que gastas en esa venta: productos, materiales, comisión.</p></div>
  {at(720, money_rows([
      ('Precio del servicio', '', 'RD$ 700', INK),
      ('Productos y comisión', '', '− RD$ 300', RED)]) + total_line('Te deja', 'RD$ 400', GREEN))}{EXAMPLE}{dots(3, T)}""")

SLIDES["carrusel-punto-equilibrio-04"] = page(f"""{top(4, T)}<div class='main'>
  {paso(3)}<h1><em>Divide</em> uno entre el otro.</h1></div>
  {at(560, f'''<div class='card' style='text-align:center;padding:64px 48px'>
    <div class='label'>RD$ 60,000 ÷ RD$ 400</div>
    <div class='amount' style='font-size:150px;color:{BLUE}'>150</div>
    <div style='font-size:44px;font-weight:700'>servicios al mes</div>
    <div class='label' style='margin-top:18px;font-size:34px'>unos 6 por día, solo para no perder</div></div>''')}
  {EXAMPLE}{dots(4, T)}""")

SLIDES["carrusel-punto-equilibrio-05"] = page(f"""{top(5, T)}<div class='main'>
  <h1>Desde el servicio 151, <em>empiezas a ganar.</em></h1>
  <p class='sub'>¿Quieres llegar antes? Tienes tres palancas:</p></div>
  {at(700, rows_card([
      ('calendar', 'blue', 'Baja tus gastos fijos', 'Revisa lo que pagas cada mes', '', ''),
      ('tag', 'blue', 'Ajusta el precio', 'Aunque sea un poco', '', ''),
      ('box', 'amber', 'Baja el costo de cada venta', 'Compra mejor tus productos', '', '')]))}{dots(5, T)}""")

SLIDES["carrusel-punto-equilibrio-06"] = page(f"""{top(6, T)}<div class='main' style='top:330px'>
  <h1>Tus números, <em>sin calculadora.</em></h1>
  <p class='sub'>En PymeFácil anotas tus gastos y ves cuánto te deja cada venta. ¿Ya sabes cuál es tu punto de equilibrio?</p>
  <div class='cta'>Link en la bio</div></div>{dots(6, T)}""")

# ---------- Carrusel: Las 5 C antes de fiar (4) ----------
T = 4
SLIDES["carrusel-cinco-c-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  {TIP}<h1>Antes de fiar, <em>revisa las 5 C.</em></h1>
  <p class='sub'>Lo que miran los bancos para dar crédito, en versión de tu negocio. Desliza.</p></div>{dots(1, T)}""")


def c_row(letter, title, question):
    return (f"<div class='row' style='padding:24px 0'><div class='ico blue' style='font-size:44px;font-weight:800;color:{BLUE}'>{letter}</div>"
            f"<div><div class='t'>{title}</div><div class='s'>{question}</div></div></div>")


SLIDES["carrusel-cinco-c-02"] = page(f"""{top(2, T)}<div class='main'>
  <h1>Las <em>5 C</em> del crédito</h1></div>
  {at(400, "<div class='card' style='padding:16px 48px'>" + c_row('C', 'Carácter', '¿Te ha pagado antes a tiempo?')
      + c_row('C', 'Capacidad', '¿Le entra dinero suficiente para pagarte?')
      + c_row('C', 'Capital', '¿Debe más de lo que tiene?')
      + c_row('C', 'Colateral', '¿Hay algo que respalde la deuda?')
      + c_row('C', 'Condiciones', '¿Cómo le va ahora en su trabajo o negocio?') + "</div>")}{dots(2, T)}""")

SLIDES["carrusel-cinco-c-03"] = page(f"""{top(3, T)}<div class='main'>
  <h1>Y ponle <em>reglas</em> al fiao.</h1></div>
  {at(520, rows_card([
      ('tag', 'blue', 'Un límite por cliente', 'Hasta cuánto le fías', '', ''),
      ('calendar', 'blue', 'Un plazo claro', '15 o 30 días, dicho desde el principio', '', ''),
      ('user', 'blue', 'Empieza con poco', 'Sube el límite a quien cumple', '', ''),
      ('alert', 'red', 'Cobra temprano', 'Mientras más vieja la deuda, más difícil', '', '')]))}{dots(3, T)}""")

SLIDES["carrusel-cinco-c-04"] = page(f"""{top(4, T)}<div class='main' style='top:330px'>
  <h1>Sabe quién te debe <em>y desde cuándo.</em></h1>
  <p class='sub'>En PymeFácil ves las facturas vencidas de cada cliente y le mandas su estado de cuenta.</p>
  <div class='cta'>Link en la bio</div></div>{dots(4, T)}""")

# ---------- Post: Cuándo volver a pedir (punto de reorden) ----------
SLIDES["post-cuando-pedir"] = page(f"""{top()}<div class='main'>
  {TIP}<h1>¿Cuándo <em>volver a pedir?</em></h1>
  <p class='sub'>No esperes a que se acabe. Saca tu punto de pedido:</p></div>
  {at(640, money_rows([
      ('Vendes al día', 'Fardos de agua', '10', INK),
      ('El suplidor tarda', 'En entregarte', '× 3 días', INK),
      ('Colchón por si se atrasa', 'Inventario de seguridad', '+ 10', AMBER)]) + total_line('Pide cuando te queden', '40 fardos', BLUE))}
  {EXAMPLE}""")

# ---------- Carrusel: Descuento del suplidor (4) ----------
T = 4
SLIDES["carrusel-descuento-suplidor-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  {TIP}<h1>El descuento del suplidor que vale <em>casi 37 % al año.</em></h1>
  <p class='sub'>Qué significa "2/10, neto 30" y por qué te conviene. Desliza.</p></div>{dots(1, T)}""")

SLIDES["carrusel-descuento-suplidor-02"] = page(f"""{top(2, T)}<div class='main'>
  <h1>"2/10, neto 30" <em>quiere decir:</em></h1>
  <p class='sub'>2 % de descuento si pagas en 10 días. Si no, pagas completo a los 30. En una factura de RD$&nbsp;10,000:</p></div>
  {at(760, money_rows([
      ('Pagas el día 10', 'Con el descuento', 'RD$ 9,800', GREEN),
      ('Pagas el día 30', 'Sin descuento', 'RD$ 10,000', RED)]))}{EXAMPLE}{dots(2, T)}""")

SLIDES["carrusel-descuento-suplidor-03"] = page(f"""{top(3, T)}<div class='main'>
  <h1>Esos RD$ 200 de más <em>son un interés.</em></h1>
  <p class='sub'>Pagas 2 % por quedarte el dinero 20 días más. Un año tiene más de 18 tramos de 20 días: es como un préstamo de casi 37 % al año.</p></div>
  {at(860, "<div class='card'><div class='t' style='font-size:40px;font-weight:700'>Si consigues dinero más barato que eso, toma el descuento.</div></div>")}{dots(3, T)}""")

SLIDES["carrusel-descuento-suplidor-04"] = page(f"""{top(4, T)}<div class='main' style='top:330px'>
  <h1>Paga a tiempo: <em>ni antes, ni tarde.</em></h1>
  <p class='sub'>Sin descuento, paga el último día del plazo. En PymeFácil ves cuánto le debes a cada suplidor y cuándo vence.</p>
  <div class='cta'>Link en la bio</div></div>{dots(4, T)}""")

# ---------- Carrusel: El 5 % mensual (5) ----------
T = 5
SLIDES["carrusel-cinco-mensual-01"] = page(f"""{top(1, T)}<div class='main' style='top:260px'>
  {TIP}<h1>El "5 % mensual" <em>no es poquito.</em></h1>
  <p class='sub'>Cuánto te cuesta de verdad un préstamo. Desliza.</p></div>{dots(1, T)}""")

SLIDES["carrusel-cinco-mensual-02"] = page(f"""{top(2, T)}<div class='main'>
  <h1>5 % al mes es <em>60 % al año.</em></h1>
  <p class='sub'>Con un préstamo de RD$ 50,000:</p></div>
  {at(620, money_rows([
      ('Interés de cada mes', '5 % de RD$ 50,000', 'RD$ 2,500', INK),
      ('Meses', '', '× 12', INK)]) + total_line('Pagas de interés en un año', 'RD$ 30,000', RED))}{EXAMPLE}{dots(2, T)}""")

SLIDES["carrusel-cinco-mensual-03"] = page(f"""{top(3, T)}<div class='main'>
  <h1>Si se te acumula, <em>sale en casi 80 %.</em></h1>
  <p class='sub'>Cuando no pagas el interés, se suma a la deuda y el mes siguiente pagas interés sobre interés.</p></div>
  {at(720, money_rows([
      ('Te prestaron', '', 'RD$ 50,000', INK),
      ('Debes a los 12 meses', 'Sin abonar nada, al 5 % mensual', 'RD$ 89,793', RED)]))}{EXAMPLE}{dots(3, T)}""")

SLIDES["carrusel-cinco-mensual-04"] = page(f"""{top(4, T)}<div class='main'>
  <h1>Antes de firmar, <em>pregunta:</em></h1></div>
  {at(480, rows_card([
      ('tag', 'blue', '¿Cuál es la tasa al año?', 'No te quedes solo con la cuota', '', ''),
      ('alert', 'red', '¿Qué cargos tiene?', 'Comisiones, seguros, gastos de cierre', '', ''),
      ('cash', 'green', '¿Cuánto pago en total?', 'Suma todas las cuotas', '', ''),
      ('box', 'amber', '¿Me deja más de lo que cuesta?', 'Si no produce, no conviene', '', '')]))}{dots(4, T)}""")

SLIDES["carrusel-cinco-mensual-05"] = page(f"""{top(5, T)}<div class='main' style='top:330px'>
  <h1>Guárdalo para cuando <em>te ofrezcan un préstamo.</em></h1>
  <p class='sub'>Y compártelo con ese amigo que está por coger uno.</p>
  <div class='cta'>Link en la bio</div></div>{dots(5, T)}""")


# ---------- Historias 1080x1920 (también sirven para estados de WhatsApp) ----------
# Zona segura: Instagram tapa ~250 px arriba y abajo con su interfaz, por eso la marca y el pie van más adentro.
def story(name, eyebrow, title, sub, card, example=True, card_top=1000):
    body = f"""<div class='top' style='top:250px'><div class='brand' style='display:flex;align-items:center;gap:16px'><img src='{asset('logo-pf.png')}' style='width:64px;height:64px;border-radius:16px;box-shadow:0 4px 12px rgba(15,23,42,.12)'>PymeFácil</div></div>
  <div class='main' style='top:400px'><span class='eyebrow'>{eyebrow}</span><h1 style='font-size:100px'>{title}</h1>
  <p class='sub'>{sub}</p></div>
  {at(card_top, card)}
  <div style='position:absolute;left:72px;right:72px;bottom:290px;display:flex;justify-content:space-between;align-items:center'>
   <span style='font-size:30px;font-weight:700;color:#1d4ed8'>Más tips en @pymefacil.do</span>
   <span style='font-size:24px;color:#475569;font-weight:500'>{'Datos de ejemplo' if example else ''}</span></div>"""
    SLIDES[f"historia-{name}"] = (page(body, 1080, 1920), 1920)


story("vender-no-es-dinero", "TIPS PARA TU PYME", "Vender no es lo mismo que <em>tener dinero.</em>",
      "La venta se anota hoy; el dinero llega cuando te pagan.",
      money_rows([('Vendido este mes', '', 'RD$ 250,000', INK),
                  ('Ya cobrado', '', 'RD$ 160,000', GREEN),
                  ('Fiado por cobrar', '', 'RD$ 90,000', RED)]))
story("punto-equilibrio", "TIPS PARA TU PYME", "¿Cuánto vender <em>para no perder?</em>",
      "Gastos fijos ÷ lo que te deja cada venta.",
      f"""<div class='card' style='text-align:center;padding:64px 48px'>
    <div class='label'>RD$ 60,000 ÷ RD$ 400</div>
    <div class='amount' style='font-size:150px;color:{BLUE}'>150</div>
    <div style='font-size:44px;font-weight:700'>servicios al mes</div></div>""")
story("cinco-c", "TIPS PARA TU PYME", "Antes de fiar, <em>revisa las 5 C.</em>",
      "Lo que miran los bancos, en versión de tu negocio.",
      "<div class='card' style='padding:16px 48px'>" + c_row('C', 'Carácter', '¿Te ha pagado antes a tiempo?')
      + c_row('C', 'Capacidad', '¿Le entra dinero para pagarte?')
      + c_row('C', 'Capital', '¿Debe más de lo que tiene?')
      + c_row('C', 'Colateral', '¿Hay algo que respalde la deuda?')
      + c_row('C', 'Condiciones', '¿Cómo le va ahora?') + "</div>", example=False, card_top=860)
story("cuando-pedir", "TIPS PARA TU PYME", "¿Cuándo <em>volver a pedir?</em>",
      "Venta diaria × días que tarda el suplidor + un colchón.",
      money_rows([('Vendes al día', '', '10', INK), ('El suplidor tarda', '', '× 3 días', INK),
                  ('Colchón', '', '+ 10', AMBER)]) + total_line('Pide al llegar a', '40', BLUE))
story("descuento-suplidor", "TIPS PARA TU PYME", "\"2/10, neto 30\" vale <em>casi 37 % al año.</em>",
      "No tomar ese descuento es como pagar un préstamo caro.",
      money_rows([('Pagas el día 10', 'Con el descuento', 'RD$ 9,800', GREEN),
                  ('Pagas el día 30', 'Sin descuento', 'RD$ 10,000', RED)]))
story("cinco-mensual", "TIPS PARA TU PYME", "5 % al mes es <em>60 % al año.</em>",
      "Y si el interés se acumula, casi 80 %.",
      money_rows([('Te prestaron', '', 'RD$ 50,000', INK),
                  ('Interés en 12 meses', 'Pagando el interés cada mes', 'RD$ 30,000', RED),
                  ('Debes a los 12 meses', 'Si no abonas nada', 'RD$ 89,793', RED)]))


# ---------- Promoción de fiestas: 50 % en todos los planes (3 meses) ----------
PROMO_HASTA = "31 de diciembre"   # confirmado por Hairo (9 dic 2026); solo plan mensual, 3 meses
PROMO_PLANES = [("Starter", "150 ventas al mes · 3 usuarios", "RD$ 750", "RD$ 375"),
                ("Profesional", "600 ventas al mes · 5 usuarios", "RD$ 1,800", "RD$ 900"),
                ("Negocio", "Ilimitado · facturación electrónica", "RD$ 3,500", "RD$ 1,750")]

HERO_CSS = """<style>
.hero{position:absolute;left:0;right:0;top:0;background:linear-gradient(160deg,#3b82f6 0%,#2563eb 45%,#1d4ed8 100%);overflow:hidden}
.hero .dot{position:absolute;border-radius:50%}
.hero h1{color:#fff;letter-spacing:-3px}
.hero h1 em{color:#bbf7d0}
.hero .sub{color:#dbeafe}
.hero .eyebrow{background:rgba(255,255,255,.18);color:#fff}
.wbrand{display:flex;align-items:center;gap:18px}
.wbrand img{width:76px;height:76px;border-radius:20px;box-shadow:0 6px 18px rgba(15,23,42,.25)}
.wbrand b{font-size:44px;font-weight:800;color:#fff;letter-spacing:-1px}
.pill50{display:inline-flex;align-items:baseline;gap:14px;background:#15803d;color:#fff;border-radius:28px;padding:10px 30px 14px;
 box-shadow:0 14px 30px rgba(21,128,61,.35)}
.pill50 b{font-size:120px;font-weight:800;letter-spacing:-5px;line-height:1}
.pill50 span{font-size:34px;font-weight:700;line-height:1.1}
.plan{display:flex;align-items:center;padding:24px 0;border-top:2px solid #e2e8f0}
.plan:first-child{border-top:0}
.plan .n{font-size:38px;font-weight:800}
.plan .d{font-size:24px;color:#475569;margin-top:4px}
.plan .p{margin-left:auto;text-align:right;white-space:nowrap}
.plan .old{font-size:26px;color:#94a3b8;text-decoration:line-through;font-weight:600}
.plan .new{font-size:50px;font-weight:800;color:#15803d;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.plan .new small{font-size:24px;color:#475569;font-weight:600;letter-spacing:0}
</style>"""


def dots_deco(seed_positions):
    return "".join(f"<i class='dot' style='left:{x}px;top:{y}px;width:{s}px;height:{s}px;background:{c}'></i>"
                   for x, y, s, c in seed_positions)


DECO = dots_deco([(40, 300, 18, 'rgba(255,255,255,.35)'), (980, 90, 26, '#86efac'), (900, 320, 12, 'rgba(255,255,255,.5)'),
                  (520, 60, 14, '#86efac'), (160, 520, 10, 'rgba(255,255,255,.4)'), (1010, 540, 16, 'rgba(255,255,255,.3)'),
                  (-60, -60, 260, 'rgba(255,255,255,.06)'), (780, 430, 380, 'rgba(255,255,255,.07)')])


def promo_plans():
    rows = "".join(f"<div class='plan'><div><div class='n'>{n}</div><div class='d'>{d}</div></div><div class='p'>"
                   f"<div class='old'>{a}/mes</div><div class='new'>{b} <small>/mes</small></div></div></div>"
                   for n, d, a, b in PROMO_PLANES)
    return (f"<div class='card' style='padding:16px 48px 28px'>{rows}"
            "<div style='margin-top:10px;background:#f1f5f9;border-radius:18px;padding:16px 22px;font-size:25px;color:#334155;font-weight:600'>"
            "Pagas la mitad los primeros 3 meses. Después, el precio normal del plan.</div></div>")


SLIDES["post-promo-fiestas"] = page(f"""{HERO_CSS}
  <div class='hero' style='height:720px'>{DECO}
   <div style='position:absolute;top:56px;left:72px' class='wbrand'><img src='{asset("logo-pf.png")}'><b>PymeFácil</b></div>
   <div style='position:absolute;top:190px;left:72px;width:620px'>
    <span class='eyebrow'>OFERTA DE FIESTAS</span>
    <div class='pill50'><b>50%</b><span>de descuento<br>en todos los planes</span></div>
    <p class='sub' style='font-size:34px;margin-top:28px'>Empieza el año nuevo con tu negocio en orden.</p></div>
   <img src='{asset("facilbot-exito.png")}' style='position:absolute;right:-10px;top:250px;width:350px'></div>
  {at(650, promo_plans())}
  <div style='position:absolute;left:40px;right:40px;bottom:46px;text-align:center;font-size:28px;font-weight:700;white-space:nowrap'>
   Escríbenos por WhatsApp o comenta "OFERTA" · <span style='color:#1d4ed8'>Hasta el {PROMO_HASTA}</span></div>""")

SLIDES["historia-promo-fiestas"] = (page(f"""{HERO_CSS}
  <div class='hero' style='height:1060px'>{DECO}
   <div style='position:absolute;top:250px;left:72px' class='wbrand'><img src='{asset("logo-pf.png")}'><b>PymeFácil</b></div>
   <div style='position:absolute;top:400px;left:72px;right:72px'>
    <span class='eyebrow'>OFERTA DE FIESTAS</span>
    <div class='pill50'><b>50%</b><span>de descuento<br>en todos los planes</span></div>
    <p class='sub' style='margin-top:28px;width:560px'>Empieza el año nuevo con tu negocio en orden.</p></div>
   <img src='{asset("facilbot-exito.png")}' style='position:absolute;right:20px;top:600px;width:340px'></div>
  {at(1000, promo_plans())}
  <div style='position:absolute;left:72px;right:72px;bottom:250px;text-align:center'>
   <div style='font-size:32px;font-weight:800'>Responde esta historia o escríbenos por WhatsApp</div>
   <div style='font-size:28px;font-weight:600;color:#475569;margin-top:12px'>Hasta el {PROMO_HASTA} · @pymefacil.do</div></div>""", 1080, 1920), 1920)


# ---------- WhatsApp: estados (1080x1920) "Consejo de FacilBot" ----------
WA_TIPS = [
    ("vender-no-es-dinero", "Vender no es lo mismo que <em>tener dinero.</em>",
     ["La venta se anota hoy; el dinero llega cuando te pagan.", "El alquiler, la nómina y el suplidor no esperan.",
      "Haz cada mes tu presupuesto de caja: lo que entra, lo que sale y lo que queda."],
     "Ten un colchón de 1 a 3 meses de gastos fijos."),
    ("punto-equilibrio", "¿Cuánto vender <em>para no perder?</em>",
     ["Suma tus gastos fijos del mes.", "Calcula lo que te deja cada venta: precio menos lo que te cuesta.",
      "Divide: gastos fijos ÷ lo que te deja cada venta."],
     "RD$ 60,000 ÷ RD$ 400 = 150 ventas al mes para no perder."),
    ("cinco-c", "Antes de fiar, <em>revisa las 5 C.</em>",
     ["Carácter y capacidad: ¿paga a tiempo y le entra dinero?", "Capital y colateral: ¿cuánto debe y qué lo respalda?",
      "Condiciones: ¿cómo le va ahora en su trabajo o negocio?"],
     "Pon un límite por cliente y un plazo claro desde el principio."),
    ("cuando-pedir", "¿Cuándo <em>volver a pedir?</em>",
     ["Mira cuánto vendes al día.", "Multiplícalo por los días que tarda el suplidor.", "Súmale un colchón por si se atrasa."],
     "10 al día × 3 días + 10 de colchón: pide al llegar a 40."),
    ("descuento-suplidor", "El descuento del suplidor <em>vale oro.</em>",
     ["\"2/10, neto 30\": 2 % menos si pagas en 10 días.", "No tomarlo es como pagar casi 37 % al año por ese dinero.",
      "Si no hay descuento, paga el último día del plazo."],
     "Factura de RD$ 10,000: RD$ 9,800 el día 10 o RD$ 10,000 el día 30."),
    ("cinco-mensual", "El \"5 % mensual\" <em>no es poquito.</em>",
     ["5 % al mes son 60 % al año.", "Si el interés se acumula, sale en casi 80 %.",
      "Pregunta la tasa al año y el total a pagar antes de firmar."],
     "RD$ 50,000 sin abonar al 5 % mensual: debes RD$ 89,793 en un año."),
]


def wa_status(name, title, bullets, ejemplo):
    items = "".join(f"<div style='display:flex;gap:24px;align-items:flex-start;padding:30px 0;border-top:{'0' if i == 0 else '2px solid #e2e8f0'}'>"
                    f"<div style='flex:none;width:58px;height:58px;border-radius:50%;background:#dbeafe;color:#1d4ed8;font-size:32px;font-weight:800;"
                    f"display:flex;align-items:center;justify-content:center'>{i + 1}</div>"
                    f"<div style='font-size:42px;font-weight:600;line-height:1.3'>{b}</div></div>" for i, b in enumerate(bullets))
    body = f"""{HERO_CSS}
  <div class='hero' style='height:960px'>{DECO}
   <div style='position:absolute;top:200px;left:72px' class='wbrand'><img src='{asset("logo-pf.png")}'><b>PymeFácil</b></div>
   <div style='position:absolute;top:340px;left:72px;width:620px'>
    <span class='eyebrow'>CONSEJO PARA TU NEGOCIO</span>
    <h1 style='font-size:92px;line-height:1.05'>{title}</h1></div>
   <img src='{asset("facilbot-sugerencia.png")}' style='position:absolute;right:20px;top:440px;width:360px'></div>
  {at(880, f"<div class='card' style='padding:14px 48px 30px'>{items}"
           f"<div style='margin-top:12px;background:#dcfce7;border-radius:20px;padding:28px 30px;font-size:36px;color:#166534;font-weight:700'>{ejemplo}</div></div>")}
  <div style='position:absolute;left:72px;right:72px;bottom:150px;display:flex;justify-content:space-between;align-items:center'>
   <span style='font-size:28px;font-weight:700;color:#1d4ed8'>Más consejos en Instagram: @pymefacil.do</span>
   <span style='font-size:22px;color:#475569;font-weight:500'>Datos de ejemplo</span></div>"""
    SLIDES[f"whatsapp-{name}"] = (page(body, 1080, 1920), 1920)


for _t in WA_TIPS:
    wa_status(*_t)


def cover(label):
    svg = f"<svg width='230' height='230' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'>{COVER_ICONS[label]}</svg>"
    return page(f"<div class='cover'><div class='circle'>{svg}</div><p>{label}</p></div>", 1080, 1920)


for name in COVER_ICONS:
    slug = name.lower().replace("ó", "o").replace(" ", "-")
    SLIDES[f"destacado-{slug}"] = (cover(name), 1920)


def chrome() -> str:
    """Ruta de Chrome: variable CHROME, o la habitual en Linux/Windows/macOS."""
    import os
    import shutil
    cands = [os.environ.get("CHROME"), shutil.which("google-chrome"), shutil.which("chrome"),
             r"C:\Program Files\Google\Chrome\Application\chrome.exe",
             r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
             "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
    for c in cands:
        if c and Path(c).exists():
            return c
    raise SystemExit("No encuentro Chrome: define la variable CHROME con su ruta")


def render(name, html, h=1350):
    with tempfile.TemporaryDirectory() as td:
        f = Path(td) / "s.html"
        f.write_text(html, encoding="utf-8")
        png = Path(td) / "s.png"
        subprocess.run(
            [chrome(), "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
             "--force-device-scale-factor=1", "--virtual-time-budget=8000", f"--window-size=1080,{h}",
             f"--screenshot={png}", f.as_uri()],
            check=True, capture_output=True, timeout=90)
        im = Image.open(png).convert("RGB").crop((0, 0, 1080, h))
        out = OUT / f"{name}.jpg"
        im.save(out, "JPEG", quality=92, optimize=True)  # Instagram API: solo JPEG, máx. 8 MB
        print(f"{out.name}  {im.size}  {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    only = sys.argv[1:]
    for name, spec in SLIDES.items():
        if only and not any(o in name for o in only):
            continue
        html, h = spec if isinstance(spec, tuple) else (spec, 1350)
        render(name, html, h)
