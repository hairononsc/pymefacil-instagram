#!/usr/bin/env python3
"""Mosaico de 6 posts (grilla de 3x2 en el perfil) para la oferta de fiestas.

Se dibuja una sola imagen de 3240x2700 y se corta en 6 piezas de 1080x1350 (4:5).
El perfil muestra cada post recortado a 3:4 (se pierden ~34 px a cada lado), así que
nada importante va a menos de 80 px del borde de cada pieza.

Orden en el perfil (arriba a la izquierda = lo último publicado):
  1 2 3
  4 5 6
Hay que publicar en orden inverso: 6, 5, 4, 3, 2, 1, seguidos y sin nada en medio.
Uso:  python3 build/build_mosaico.py
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
import build_media as bm  # noqa: E402  (reusa la marca: CSS, fuentes, assets y Chrome)

W, H = 3240, 2700
TW, TH = 1080, 1350
LOGO = bm.asset("logo-pf.png")
BOT = bm.asset("facilbot-exito.png")

PLANES = [("Starter", ["150 ventas al mes", "3 usuarios", "Fiao y catálogo"], "RD$ 750", "RD$ 375", False),
          ("Profesional", ["600 ventas al mes", "5 usuarios", "Reportes avanzados"], "RD$ 1,800", "RD$ 900", True),
          ("Negocio", ["Ventas ilimitadas", "Usuarios ilimitados", "Facturación electrónica"], "RD$ 3,500", "RD$ 1,750", False)]


def tile_x(col):
    return col * TW


def plan_card(col, nombre, items, antes, ahora, popular):
    x = tile_x(col) + 100
    badge = ("<div style='position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#15803d;color:#fff;"
             "font-size:30px;font-weight:800;padding:14px 34px;border-radius:999px;white-space:nowrap;letter-spacing:1px'>MÁS POPULAR</div>"
             if popular else "")
    lis = "".join(f"<div style='display:flex;align-items:center;gap:18px;font-size:36px;font-weight:600;color:#334155;margin-top:18px'>"
                  f"<span style='width:44px;height:44px;border-radius:50%;background:#dcfce7;color:#15803d;display:flex;align-items:center;"
                  f"justify-content:center;font-size:28px;font-weight:800'>✓</span>{i}</div>" for i in items)
    return f"""<div style='position:absolute;left:{x}px;top:{TH + 230}px;width:{TW - 200}px;background:#fff;border-radius:44px;
      padding:64px 56px 52px;box-shadow:0 30px 60px rgba(15,23,42,.28);{'outline:6px solid #22c55e;' if popular else ''}'>
      {badge}
      <div style='font-size:34px;font-weight:700;color:#2563eb;letter-spacing:2px'>PLAN</div>
      <div style='font-size:84px;font-weight:800;letter-spacing:-3px;line-height:1.05'>{nombre}</div>
      {lis}
      <div style='margin-top:40px;border-top:3px dashed #e2e8f0;padding-top:30px'>
        <div style='font-size:38px;color:#94a3b8;text-decoration:line-through;font-weight:700'>{antes}/mes</div>
        <div style='font-size:116px;font-weight:800;color:#15803d;letter-spacing:-4px;line-height:1.05;font-variant-numeric:tabular-nums'>{ahora}</div>
        <div style='font-size:32px;font-weight:700;color:#475569'>al mes, los primeros 3 meses</div>
      </div></div>"""


def confetti():
    pts = [(160, 520, 22, '#86efac'), (930, 160, 16, '#fff'), (1240, 1120, 20, '#86efac'), (1990, 90, 14, '#fff'),
           (2470, 640, 26, '#86efac'), (3060, 240, 18, '#fff'), (700, 1180, 14, '#fff'), (2860, 1190, 16, '#86efac'),
           (420, 2560, 18, '#86efac'), (1600, 2600, 14, '#fff'), (2700, 2580, 20, '#86efac'), (1880, 1240, 12, '#fff')]
    dots = "".join(f"<i style='position:absolute;left:{x}px;top:{y}px;width:{s}px;height:{s}px;border-radius:50%;background:{c};opacity:.85'></i>"
                   for x, y, s, c in pts)
    stars = "".join(f"<div style='position:absolute;left:{x}px;top:{y}px;font-size:{s}px;color:{c};opacity:.9'>✦</div>"
                    for x, y, s, c in [(820, 300, 54, '#fff'), (2180, 1040, 46, '#86efac'), (3080, 980, 40, '#fff'), (300, 1180, 40, '#fff')])
    return dots + stars


# Flecha verde de crecimiento (la del logo PF) que cruza el mosaico de abajo a la izquierda hasta arriba a la derecha.
ARROW = f"""<svg style='position:absolute;left:0;top:0' width='{W}' height='{H}' viewBox='0 0 {W} {H}'>
  <defs><linearGradient id='g' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='#15803d'/><stop offset='1' stop-color='#4ade80'/></linearGradient></defs>
  <path d='M -40 2520 C 900 2380, 1500 1900, 2100 1350 S 2900 520, 3000 430' fill='none' stroke='url(#g)' stroke-width='70' stroke-linecap='round' opacity='.95'/>
  <path d='M 2860 360 L 3110 330 L 3060 590 Z' fill='#4ade80'/>
</svg>"""

WM = "".join(f"<img src='{LOGO}' style='position:absolute;left:{tile_x(c) + TW - 150}px;top:{r * TH + TH - 150}px;width:64px;height:64px;"
             f"border-radius:16px;opacity:.95;box-shadow:0 4px 12px rgba(15,23,42,.25)'>" for r in (0,) for c in (1, 2))

BODY = f"""<div style='position:absolute;inset:0;background:linear-gradient(150deg,#3b82f6 0%,#2563eb 40%,#1d4ed8 75%,#1e3a8a 100%)'></div>
<div style='position:absolute;left:-200px;top:-200px;width:900px;height:900px;border-radius:50%;background:rgba(255,255,255,.06)'></div>
<div style='position:absolute;left:2300px;top:1700px;width:1300px;height:1300px;border-radius:50%;background:rgba(255,255,255,.05)'></div>
{ARROW}{confetti()}
<!-- Pieza 1: marca y gancho -->
<div style='position:absolute;left:100px;top:110px;display:flex;align-items:center;gap:22px'>
  <img src='{LOGO}' style='width:96px;height:96px;border-radius:24px;box-shadow:0 6px 18px rgba(15,23,42,.3)'>
  <b style='font-size:56px;font-weight:800;color:#fff;letter-spacing:-1.5px'>PymeFácil</b></div>
<div style='position:absolute;left:100px;top:330px;width:880px;color:#fff'>
  <span style='display:inline-block;background:rgba(255,255,255,.18);font-weight:700;font-size:32px;letter-spacing:3px;padding:14px 30px;border-radius:999px'>OFERTA DE FIESTAS</span>
  <div style='font-size:124px;font-weight:800;letter-spacing:-5px;line-height:1;margin-top:44px'>Tu sistema,<br><span style='color:#bbf7d0'>a mitad<br>de precio.</span></div>
  <div style='font-size:42px;font-weight:500;color:#dbeafe;margin-top:40px;line-height:1.3'>Empieza el año con tu negocio en orden.</div>
  <div style='display:flex;flex-wrap:wrap;gap:18px;margin-top:56px;width:820px'>
   {''.join(f"<span style='background:#fff;color:#1d4ed8;font-weight:700;font-size:34px;padding:16px 30px;border-radius:999px'>{c}</span>" for c in ['Punto de venta', 'Facturas', 'Inventario', 'Cobros'])}</div></div>
<!-- Pieza 2: el 50 % -->
<div style='position:absolute;left:{TW + 80}px;top:300px;width:920px;text-align:center;color:#fff'>
  <div style='font-size:400px;font-weight:800;letter-spacing:-22px;line-height:.9;text-shadow:0 20px 50px rgba(15,23,42,.35)'>50<span style='font-size:250px;letter-spacing:-8px'>%</span></div>
  <div style='display:inline-block;background:#15803d;border-radius:24px;padding:18px 40px;font-size:56px;font-weight:800;margin-top:30px;
       box-shadow:0 14px 30px rgba(21,128,61,.4)'>de descuento</div>
  <div style='font-size:46px;font-weight:700;margin-top:40px'>en todos los planes</div>
  <div style='font-size:34px;color:#dbeafe;margin-top:14px'>Starter · Profesional · Negocio</div></div>
<!-- Pieza 3: FacilBot y las condiciones -->
<img src='{BOT}' style='position:absolute;left:{2 * TW + 330}px;top:520px;width:640px;filter:drop-shadow(0 24px 40px rgba(15,23,42,.35))'>
<div style='position:absolute;left:{2 * TW + 100}px;top:130px;width:880px;color:#fff'>
  <div style='font-size:46px;font-weight:700;color:#dbeafe'>Durante</div>
  <div style='font-size:150px;font-weight:800;letter-spacing:-6px;line-height:1'>3 meses</div>
  <div style='font-size:40px;font-weight:600;color:#dbeafe;margin-top:18px;width:600px;line-height:1.3'>Después, el precio normal de tu plan.</div></div>
<div style='position:absolute;left:{2 * TW + 100}px;top:1160px;background:#fff;color:#1d4ed8;font-size:36px;font-weight:800;padding:18px 34px;border-radius:20px'>Hasta el 31 de diciembre</div>
<!-- Fila de abajo: un plan por pieza -->
{''.join(plan_card(i, *p) for i, p in enumerate(PLANES))}
{''.join(f"<div style='position:absolute;left:{tile_x(c) + 100}px;top:{2 * TH - 150}px;width:{TW - 200}px;display:flex;align-items:center;justify-content:space-between;color:#fff;font-size:32px;font-weight:700'>"
         f"<span style='display:flex;align-items:center;gap:14px'><img src='{LOGO}' style='width:56px;height:56px;border-radius:14px'>PymeFácil</span>"
         f"<span>Escríbenos por WhatsApp</span></div>" for c in range(3))}
{WM}
"""


def main():
    html = f"<!doctype html><html><head><meta charset='utf-8'>{bm.FONT}<style>*{{box-sizing:border-box;margin:0;padding:0}}body{{width:{W}px;height:{H}px;font-family:'Inter',sans-serif;color:#0f172a;position:relative;overflow:hidden}}</style></head><body>{BODY}</body></html>"
    with tempfile.TemporaryDirectory() as td:
        f = Path(td) / "m.html"
        f.write_text(html, encoding="utf-8")
        png = Path(td) / "m.png"
        subprocess.run([bm.chrome(), "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                        "--force-device-scale-factor=1", "--virtual-time-budget=8000", f"--window-size={W},{H}",
                        f"--screenshot={png}", f.as_uri()], check=True, capture_output=True, timeout=120)
        big = Image.open(png).convert("RGB").crop((0, 0, W, H))
    big.save(bm.OUT / "mosaico-oferta-completo.jpg", "JPEG", quality=90)
    n = 0
    for r in range(2):
        for c in range(3):
            n += 1
            t = big.crop((c * TW, r * TH, (c + 1) * TW, (r + 1) * TH))
            out = bm.OUT / f"mosaico-oferta-{n}.jpg"
            t.save(out, "JPEG", quality=92, optimize=True)
            print(out.name, t.size)


if __name__ == "__main__":
    main()
