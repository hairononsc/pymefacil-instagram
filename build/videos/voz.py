#!/usr/bin/env python3
"""Genera las frases de voz de los videos (español latino neutro) con Kokoro-82M, licencia Apache 2.0.

Los .wav ya están en voz/: solo hace falta correrlo si cambia un texto.
Necesita: pip install onnxruntime phonemizer-fork espeakng-loader numpy
y el modelo kokoro-multi-lang-v1_0 (https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models).
Uso: python3 voz.py CARPETA_DEL_MODELO
Saca cada frase en dos voces de vendedor: hombre (ferreteria-N) y mujer (ferreteria-mujer-N).
"""
import subprocess
import sys
import wave
from itertools import product
from pathlib import Path

import espeakng_loader
import numpy as np
import onnxruntime as ort
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper

EspeakWrapper.set_library(espeakng_loader.get_library_path())
EspeakWrapper.data_path = espeakng_loader.get_data_path()

SR = 24000
# "Pime" y "guátsap" van como suenan, para que la voz los diga bien.
FRASES = {
    "1": "¡Pime Fácil te lo hace fácil!",
    "2": "Elige cómo quieres vender, y la app se adapta a tu forma de trabajar!",
    "3": "¿Tienes una ferretería, vendes materiales de construcción, o manejas un almacén grande?",
    "4": "El mostrador arma el pedido,",
    "5": "la caja cobra,",
    "6": "y despacho entrega.",
    "7": "¡Pruébala gratis! Y si quieres, te ayudamos por guátsap.",
}

modelo = Path(sys.argv[1])
# prefijo del archivo: (mezcla de voces del modelo, velocidad)
VOCES = {"ferreteria": ({29: 0.6, 14: 0.4}, 1.18), "ferreteria-mujer": ({28: 1.0}, 1.13)}
BRILLO = ("highpass=f=80,equalizer=f=3200:t=q:w=1:g=3,treble=g=2:f=8000,"
          "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,alimiter=limit=0.95:level=0")
salida = Path(__file__).parent / "voz"
salida.mkdir(exist_ok=True)

fichas = {}
for linea in (modelo / "tokens.txt").read_text(encoding="utf8").splitlines():
    simbolo, numero = linea.rsplit(" ", 1)
    fichas[simbolo or " "] = int(numero)
estilos = np.fromfile(modelo / "voices.bin", dtype=np.float32).reshape(-1, 510, 1, 256)
red = ort.InferenceSession(str(modelo / "model.onnx"))
espeak = EspeakBackend("es-419", preserve_punctuation=True, with_stress=True)

for (prefijo, (mezcla, velocidad)), (nombre, texto) in product(VOCES.items(), FRASES.items()):
    fonemas = espeak.phonemize([texto])[0].strip().replace("tʃ", "ʧ").replace("dʒ", "ʤ")
    if fonemas.startswith("elˈ"):      # si no, a esta velocidad se come la "E" de "Elige"
        fonemas = "ˈeː" + fonemas[1:]
    ids = [fichas[c] for c in fonemas if c in fichas]
    estilo = sum(estilos[v][len(ids)] * p for v, p in mezcla.items()).astype(np.float32)
    x = red.run(None, {"tokens": np.array([[0, *ids, 0]], dtype=np.int64), "style": estilo,
                       "speed": np.array([velocidad], dtype=np.float32)})[0].ravel()
    crudo = ["-f", "f32le", "-ar", str(SR), "-ac", "1"]
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", *crudo, "-i", "-", "-af", BRILLO, *crudo, "-"],
                                     input=(x / np.abs(x).max() * 0.8).astype("<f4").tobytes(), stdout=subprocess.PIPE, check=True).stdout, "<f4")
    suena = np.flatnonzero(np.abs(x) > 0.01)
    x = x[max(0, suena[0] - 480):suena[-1] + 2400]
    x = x / np.abs(x).max() * 0.9
    with wave.open(str(salida / f"{prefijo}-{nombre}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
    print(prefijo, nombre, round(len(x) / SR, 2))
