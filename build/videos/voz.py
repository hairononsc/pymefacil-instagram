#!/usr/bin/env python3
"""Genera las frases de voz de los videos (español latino neutro) con Kokoro-82M, licencia Apache 2.0.

Los .wav ya están en voz/: solo hace falta correrlo si cambia un texto.
Necesita: pip install onnxruntime phonemizer-fork espeakng-loader numpy
y el modelo kokoro-multi-lang-v1_0 (https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models).
Uso: python3 voz.py CARPETA_DEL_MODELO [ruda|hombre|mujer]
"ruda" mezcla el hombre en español (29) con el más grave del modelo (17), la baja un poco y le da cuerpo con ffmpeg.
"""
import subprocess
import sys
import wave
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
    "ferreteria-1": "Pime Fácil te lo hace fácil.",
    "ferreteria-2": "Elige cómo quieres vender, y la app se adapta a tu forma de trabajar.",
    "ferreteria-3": "¿Tienes una ferretería, vendes materiales de construcción, o manejas un almacén grande?",
    "ferreteria-4": "El mostrador arma el pedido,",
    "ferreteria-5": "la caja cobra,",
    "ferreteria-6": "y despacho entrega.",
    "ferreteria-7": "Pruébala gratis. Y si quieres, te ayudamos por guátsap.",
}

modelo = Path(sys.argv[1])
voz = sys.argv[2] if len(sys.argv) > 2 else "ruda"
MEZCLA = {"ruda": {29: 0.5, 17: 0.5}, "hombre": {29: 1.0}, "mujer": {28: 1.0}}[voz]
CUERPO = ("rubberband=pitch=0.93,highpass=f=60,bass=g=4:f=130,equalizer=f=2800:t=q:w=1:g=3,"
          "acompressor=threshold=-20dB:ratio=4:attack=5:release=90:makeup=3,asoftclip=type=tanh:threshold=0.7")
salida = Path(__file__).parent / "voz"
salida.mkdir(exist_ok=True)

fichas = {}
for linea in (modelo / "tokens.txt").read_text(encoding="utf8").splitlines():
    simbolo, numero = linea.rsplit(" ", 1)
    fichas[simbolo or " "] = int(numero)
estilos = np.fromfile(modelo / "voices.bin", dtype=np.float32).reshape(-1, 510, 1, 256)
red = ort.InferenceSession(str(modelo / "model.onnx"))
espeak = EspeakBackend("es-419", preserve_punctuation=True, with_stress=True)

for nombre, texto in FRASES.items():
    fonemas = espeak.phonemize([texto])[0].strip().replace("tʃ", "ʧ").replace("dʒ", "ʤ")
    ids = [fichas[c] for c in fonemas if c in fichas]
    x = red.run(None, {"tokens": np.array([[0, *ids, 0]], dtype=np.int64), "style": sum(estilos[v][len(ids)] * p for v, p in MEZCLA.items()).astype(np.float32),
                       "speed": np.array([1.12 if voz == "ruda" else 1.0], dtype=np.float32)})[0].ravel()
    if voz == "ruda":
        x = np.frombuffer(subprocess.run(
            ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", CUERPO, "-f", "f32le", "-ar", str(SR), "-"],
            input=(x / np.abs(x).max() * 0.8).astype("<f4").tobytes(), stdout=subprocess.PIPE, check=True).stdout, "<f4")
    suena = np.flatnonzero(np.abs(x) > 0.01)
    x = x[max(0, suena[0] - 480):suena[-1] + 2400]
    x = x / np.abs(x).max() * 0.9
    with wave.open(str(salida / f"{nombre}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
    print(nombre, round(len(x) / SR, 2), fonemas)
