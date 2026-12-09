"""Prueba de punta a punta del publicador contra el servidor falso:  python3 tests/test_publisher.py"""
import json, os, subprocess, sys, tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import fake_graph

ROOT = Path(__file__).resolve().parent.parent
srv = fake_graph.start(); port = srv.server_address[1]
tmp = Path(tempfile.mkdtemp())
cal = json.loads((ROOT / "calendar.json").read_text(encoding="utf-8"))
cal["posts"] = cal["posts"][:3]  # la prueba usa las 3 piezas originales; las nuevas no cambian el escenario
for p in cal["posts"]:
    p["status"] = "approved"; p["publish_at"] = (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()  # vencidas hace 1 h
cal["posts"][0]["publish_at"] = "2099-01-01T12:00:00-04:00"                 # futura: no debe salir
cal["posts"][1]["publish_at"] = "2020-01-01T12:00:00-04:00"                 # muy atrasada: se omite
(tmp / "cal.json").write_text(json.dumps(cal))
env = dict(os.environ, IG_USER_ID="17841400000000000", IG_ACCESS_TOKEN="TOKEN_PRUEBA",
           MEDIA_BASE_URL=f"http://127.0.0.1:{port}", GRAPH_BASE_URL=f"http://127.0.0.1:{port}",
           CALENDAR_FILE=str(tmp / "cal.json"), STATE_FILE=str(tmp / "state.json"))
run = lambda *a: subprocess.run([sys.executable, str(ROOT / "publisher/publish.py"), *a], env=env, capture_output=True, text=True)
def check(cond, msg):
    print(("OK   " if cond else "FALLA"), msg)
    if not cond: sys.exit(1)

r = run("--verify"); check("@pymefacil.test" in r.stdout, "verify conecta con la cuenta")
r = run("--dry-run"); check(r.returncode == 0 and "2026-11-24-stock-bajo" in r.stdout, "dry-run valida las 3 piezas")
r = run(); st = json.loads((tmp / "state.json").read_text())
check(list(st["published"]) == ["2026-11-24-stock-bajo"], "publica solo la vencida a tiempo (no la futura ni la atrasada)")
check(sum(1 for m, e, _ in fake_graph.LOG if m == "POST" and e == "media") == 1, "imagen simple = 1 contenedor")
fake_graph.LOG.clear()
r = run("--post", "2026-11-19-nuevo-inicio", "--force")
posts = [x for x in fake_graph.LOG if x[0] == "POST"]
check(sum(1 for _, e, _ in posts if e == "media") == 7, "carrusel = 6 hijos + 1 padre")
parent = [b for _, e, b in posts if e == "media" and b.get("media_type") == "CAROUSEL"][0]
check(len(parent["children"].split(",")) == 6 and "Estrenamos Inicio nuevo" in parent["caption"], "el padre trae 6 hijos y el texto")
check(any("alt_text" in b for _, e, b in posts if e == "media"), "envía alt_text")
r = run(); check("Nada que publicar" in r.stdout, "segunda corrida no duplica")
# fallo transitorio al publicar: el segundo intento reutiliza el contenedor
cal["posts"][1]["publish_at"] = (datetime.now(timezone.utc) - timedelta(hours=2)).isoformat(); (tmp / "cal.json").write_text(json.dumps(cal))
st = json.loads((tmp / "state.json").read_text()); st["published"].pop("2026-11-21-facturas-vencidas", None)
(tmp / "state.json").write_text(json.dumps(st))
fake_graph.FAIL_PUBLISH_ONCE["on"] = True; fake_graph.LOG.clear()
r = run("--post", "2026-11-21-facturas-vencidas", "--force")
check(r.returncode == 1 and "pending" in (tmp / "state.json").read_text() and json.loads((tmp / "state.json").read_text())["pending"], "si publicar falla, guarda el contenedor pendiente")
n_before = sum(1 for m, e, _ in fake_graph.LOG if m == "POST" and e == "media")
r = run("--post", "2026-11-21-facturas-vencidas", "--force")
n_after = sum(1 for m, e, _ in fake_graph.LOG if m == "POST" and e == "media")
check(r.returncode == 0 and n_after == n_before, "reintento reutiliza el contenedor (no vuelve a subir la imagen)")
# historia: un solo contenedor con media_type=STORIES y sin texto
cal["posts"].append({"id": "prueba-historia", "status": "approved", "type": "story",
    "publish_at": (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat(), "media": cal["posts"][2]["media"]})
(tmp / "cal.json").write_text(json.dumps(cal)); fake_graph.LOG.clear()
r = run("--post", "prueba-historia", "--force")
media_posts = [b for m, e, b in fake_graph.LOG if m == "POST" and e == "media"]
check(r.returncode == 0 and len(media_posts) == 1 and media_posts[0].get("media_type") == "STORIES" and "caption" not in media_posts[0],
      "historia = 1 contenedor STORIES sin texto")

# ---------------- Facebook
fb_posts = lambda ep: [b for m, e, b in fake_graph.LOG if m == "POST" and e == ep]
r = run("--dry-run"); check("faltan" not in r.stdout and "sin FB_PAGE_ID" in r.stdout, "sin credenciales de Facebook lo avisa en dry-run")
hace1h = (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()
cal["posts"] += [
    {"id": "fb-imagen", "status": "approved", "type": "image", "publish_at": hace1h, "platforms": ["instagram", "facebook"],
     "media": cal["posts"][2]["media"], "caption": "Tip del día. Link en la bio.\n\n#PymeFácil", "alt_text": "texto alternativo"},
    {"id": "fb-carrusel", "status": "approved", "type": "carousel", "publish_at": hace1h, "platforms": ["instagram", "facebook"],
     "media": cal["posts"][0]["media"][:3], "caption": "Carrusel. Link en la bio.", "alt_text": ["a", "b", "c"]},
    {"id": "fb-historia", "status": "approved", "type": "story", "publish_at": hace1h, "platforms": ["instagram", "facebook"],
     "media": cal["posts"][2]["media"]},
    {"id": "fb-solo-mosaico", "status": "approved", "type": "image", "publish_at": hace1h, "platforms": ["facebook"],
     "media": ["media/mosaico-oferta-completo.jpg"], "caption": "Oferta completa"},
]
(tmp / "cal.json").write_text(json.dumps(cal)); fake_graph.LOG.clear()
r = run("--post", "fb-imagen", "--force"); st = json.loads((tmp / "state.json").read_text())
check(r.returncode == 0 and "fb-imagen" in st["published"] and "fb-imagen" not in st["facebook"],
      "sin credenciales de Facebook publica solo en Instagram")
r = run("--post", "fb-imagen", "--force"); check("faltan FB_PAGE_ID" in r.stdout, "y avisa que Facebook queda pendiente")
r = run("--post", "fb-solo-mosaico", "--force"); check(r.returncode == 0 and "fb-solo-mosaico" not in json.loads((tmp / "state.json").read_text())["facebook"],
      "pieza solo-Facebook no hace nada sin credenciales")
env.update(FB_PAGE_ID="1000000000000", FB_PAGE_TOKEN="TOKEN_PAGINA")
r = run("--verify"); check("Página «PymeFácil»" in r.stdout and "@pymefacil.test" in r.stdout, "verify revisa Instagram y la Página de Facebook")
fake_graph.LOG.clear()
r = run("--post", "fb-imagen", "--force"); st = json.loads((tmp / "state.json").read_text())
ph = fb_posts("photos")
check(r.returncode == 0 and st["facebook"]["fb-imagen"]["permalink"].startswith("https://www.facebook.com/")
      and len(ph) == 1 and ph[0]["published"] == "true" and not fb_posts("media"),
      "imagen ya en Instagram: solo sube a Facebook, como foto publicada")
check("Link en la bio" not in ph[0]["caption"] and "Escríbenos por mensaje" in ph[0]["caption"] and "#PymeFácil" in ph[0]["caption"],
      "en Facebook cambia 'Link en la bio' y conserva los hashtags")
check(ph[0].get("alt_text_custom") == "texto alternativo", "envía el texto alternativo a Facebook")
fake_graph.LOG.clear()
r = run("--post", "fb-carrusel", "--force"); st = json.loads((tmp / "state.json").read_text())
ph, feed = fb_posts("photos"), fb_posts("feed")
check(r.returncode == 0 and "fb-carrusel" in st["published"] and "fb-carrusel" in st["facebook"], "carrusel sale en las dos redes")
check(len(ph) == 3 and all(b["published"] == "false" for b in ph) and len(feed) == 1
      and sum(k.startswith("attached_media") for k in feed[0]) == 3, "en Facebook: 3 fotos sin publicar + 1 publicación con las 3")
fake_graph.LOG.clear()
r = run("--post", "fb-historia", "--force"); st = json.loads((tmp / "state.json").read_text())
check(r.returncode == 0 and len(fb_posts("photo_stories")) == 1 and "fb-historia" in st["facebook"], "historia también va a Facebook (photo_stories)")
fake_graph.LOG.clear()
r = run("--post", "fb-solo-mosaico", "--force"); st = json.loads((tmp / "state.json").read_text())
check(r.returncode == 0 and "fb-solo-mosaico" in st["facebook"] and "fb-solo-mosaico" not in st["published"] and not fb_posts("media"),
      "pieza solo-Facebook (mosaico completo) no toca Instagram")
fake_graph.LOG.clear()
r = run("--post", "2026-11-24-stock-bajo", "--force", "--platform", "facebook")
check(r.returncode == 0 and len(fb_posts("photos")) == 1 and not fb_posts("media"), "--platform facebook publica una pieza vieja solo en Facebook (prueba manual)")
r = run(); check("Nada que publicar" in r.stdout and r.returncode == 0, "nada se duplica en ninguna red")
env["FB_PAGE_TOKEN"] = "MAL"; r = run("--verify"); check(r.returncode != 0 and "token venció" in r.stderr, "token de Página malo da error claro")
env["FB_PAGE_TOKEN"] = "TOKEN_PAGINA"
env["IG_ACCESS_TOKEN"] = "MAL"; r = run("--verify"); check("token venció" in r.stderr or r.returncode != 0, "token malo da error claro")
print("\nTodo bien.")
