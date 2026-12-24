#!/usr/bin/env python3
"""Genera las frases del reel de ferreterías con Chatterbox Multilingual (Resemble AI, licencia MIT).

Los .wav ya están en voz/: solo hace falta correrlo si cambia un texto.
Necesita Python 3.11, ffmpeg y: pip install chatterbox-tts==0.1.7 "setuptools<81" soundfile
La primera vez baja el modelo (3 GB) de huggingface.co. Sin GPU tarda unos 40 s por frase.
Uso: python3.11 voz_chatterbox.py

Las voces parten de voz/referencia-*.wav, que son sintéticas (Kokoro): no se clona a ninguna persona.
La semilla de cada frase es la toma que mejor quedó de varias.
"""
import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

VOZ = Path(__file__).parent / "voz"
FRASES = [
    "¡Pyme Fácil te lo hace fácil!",
    "¡Elige cómo quieres vender, y la app se adapta a tu forma de trabajar!",
    "¿Tienes una ferretería, vendes materiales de construcción, o manejas un almacén grande?",
    "El mostrador arma el pedido.",
    "La caja cobra.",
    "Y despacho entrega.",
    "¡Pruébala gratis! Y si quieres, te ayudamos por WhatsApp.",
]
SEMILLAS = {"hombre": [2, 2, 1, 1, 3, 2, 2], "mujer": [1, 2, 1, 1, 2, 2, 1],
            "voz1": [3, 2, 1, 1, 1, 1, 2], "voz2": [2, 1, 1, 5, 1, 1, 1]}
# Serie «Elige cómo quieres vender» (serie.js), con la voz 1: frases propias de cada negocio y su toma.
SERIE = {
    "comida": (["¿Cuánto le ganas de verdad a cada plato?", "¿Tienes fritura, cafetería, repostería o comedor? La app se adapta a ti.", "Pones tu receta, y te dice cuánto te cuesta.", "¡Cobras rápido, y sabes lo que te queda!"],
        [1, 1, 1, 1]),
    "ropa": (["¡Apártame eso, que te abono el viernes!", "¿Vendes ropa, zapatos, carteras o accesorios? Elige cómo quieres vender.", "Te piden desde tu catálogo, por WhatsApp.", "¡Y cada apartado lleva sus abonos en orden!"],
        [5, 1, 1, 1]),
    "talleres": (["¿Y en cuánto me sale ese trabajo?", "¿Tienes un taller, ebanistería, imprenta o lavandería? Elige cómo quieres trabajar.", "Mandas la cotización por WhatsApp.", "¡Te la aprueban, la facturas con un toque, y cobras!"],
        [1, 1, 1, 1]),
    "celulares": (["¿Tienes cargador para este?", "¿Vendes celulares, accesorios o computadoras? Elige cómo quieres vender.", "Escaneas, cobras, y el recibo se va por WhatsApp.", "¡Y el inventario baja solo!"],
        [1, 1, 1, 1]),
    "colmado": (["¡Anótame eso, que te pago el sábado!", "¿Tienes un colmado, un drink, un minimarket o una bodega? Elige cómo quieres vender.", "Anotas lo que te deben, en segundos.", "¡Y les recuerdas por WhatsApp, sin pena!"],
        [5, 1, 1, 1]),
    "belleza": (["¿Tienes un espacio para mí hoy?", "¿Tienes un salón, barbería, uñas, o un spa? Elige cómo quieres atender.", "Tus clientas reservan en línea, a la hora que esté libre.", "¡Y sabes la comisión de cada quien!"],
        [1, 2, 1, 2]),
    "repuestos": (["¿Tendrás la pieza para mi motor?", "¿Vendes repuestos, gomas o lubricantes? Elige cómo quieres vender.", "Escribes el código, y sale la pieza, el precio y cuántas quedan.", "¡Y le pides a tu suplidor antes de que se acabe!"],
        [1, 1, 1, 3]),
    "mayorista": (["¿Y por caja, a cómo me sale?", "¿Tienes una distribuidora, un almacén, o vendes al por mayor? Elige cómo quieres vender.", "El precio por mayor sale solo, según el cliente.", "¡Y tus vendedores cobran en la calle, desde su celular!"],
        [2, 1, 2, 1]),
}
BRILLO = ("highpass=f=80,equalizer=f=3200:t=q:w=1:g=2,"
          "acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,alimiter=limit=0.95:level=0")


def termina(x, sr, destino):
    """Quita el silencio de los lados, da presencia y deja todas las frases al mismo nivel."""
    crudo = ["-f", "f32le", "-ar", str(sr), "-ac", "1"]
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", *crudo, "-i", "-", "-af", BRILLO, *crudo, "-"],
                                     input=(x / np.abs(x).max() * 0.8).astype("<f4").tobytes(), stdout=subprocess.PIPE, check=True).stdout, "<f4")
    nivel = np.sqrt(np.convolve(x ** 2, np.ones(sr // 50) / (sr // 50), "same"))
    suena = np.flatnonzero(nivel > 0.12 * nivel.max())   # deja fuera la respiración del final
    x = x[max(0, suena[0] - sr // 25):suena[-1] + sr // 12].copy()
    x[-sr // 25:] *= np.linspace(1, 0, sr // 25)
    fuerte = np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2))
    x = np.clip(x * 0.2 / fuerte, -0.95, 0.95)
    sf.write(destino, x, sr, subtype="PCM_16")


def duraciones():
    """Escribe voz/duraciones.js: cuánto dura cada frase y en qué segundo de la segunda empieza «Elige…»."""
    out = {}
    for negocio in SERIE:
        for i in range(1, 5):
            x, sr = sf.read(VOZ / f"{negocio}-{i}.wav")
            out[f"{negocio}-{i}"] = round(len(x) / sr, 2)
            if i == 2:  # la pausa más larga después de la mitad
                paso = sr // 100
                callado = [np.abs(x[k:k + paso]).max() < 0.04 for k in range(0, len(x) - paso, paso)]
                mejor, largo = 0, 0
                for k, c in enumerate(callado):
                    largo = largo + 1 if c else 0
                    if len(callado) * 0.45 < k < len(callado) * 0.85 and largo > mejor:
                        mejor, corte = largo, k
                out[f"{negocio}-elige"] = round((corte + 1) / 100, 2)
    (VOZ / "duraciones.js").write_text("const DURA_VOZ = " + json.dumps(out, indent=1) + ";\n")


if __name__ == "__main__":
    modelo = ChatterboxMultilingualTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
    for quien, semillas in SEMILLAS.items():
        modelo.prepare_conditionals(str(VOZ / f"referencia-{quien}.wav"), exaggeration=0.7)
        for i, (texto, semilla) in enumerate(zip(FRASES, semillas), 1):
            torch.manual_seed(semilla)
            x = modelo.generate(texto, language_id="es", exaggeration=0.7, cfg_weight=0.4, temperature=0.7)
            termina(x.squeeze(0).numpy(), modelo.sr, VOZ / f"chatterbox-{quien}-{i}.wav")
    modelo.prepare_conditionals(str(VOZ / "referencia-voz1.wav"), exaggeration=0.7)
    for negocio, (frases, semillas) in SERIE.items():
        for i, (texto, semilla) in enumerate(zip(frases, semillas), 1):
            torch.manual_seed(semilla)
            x = modelo.generate(texto, language_id="es", exaggeration=0.7, cfg_weight=0.4, temperature=0.7)
            termina(x.squeeze(0).numpy(), modelo.sr, VOZ / f"{negocio}-{i}.wav")
    duraciones()
