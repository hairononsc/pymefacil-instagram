#!/usr/bin/env python3
"""Música original y efectos de los videos, sintetizados (sin derechos de terceros).

Uso: python3 musica.py '<json de sonidos()>' salida.wav
120 bpm, aire de merengue suave: güira, tambora, bajo y marimba sobre Do–Lam–Fa–Sol.
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48000
ev = json.loads(sys.argv[1])
N = int(ev["dura"] * SR)
rng = np.random.default_rng(7)
seco = np.zeros((N + SR * 3, 2))
eco = np.zeros((N + SR * 3, 2))


def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def pon(x, t, vol=1.0, pan=0.0, reverb=0.0):
    i = int(t * SR)
    if i < 0 or i >= N:
        return
    st = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * vol
    seco[i:i + len(st)] += st
    eco[i:i + len(st)] += st * reverb


def tiempo(d):
    return np.arange(int(d * SR)) / SR


def banda(x, bajo, alto):
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(f / (1 + (bajo / np.maximum(fr, 1)) ** 4) / (1 + (fr / alto) ** 4), len(x))


def marimba(m, d=0.55):
    t = tiempo(d)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22)
    return x * np.minimum(1, t / 0.003) * np.minimum(1, (d - t) / 0.03)


def bajo(m, d=0.42):
    t = tiempo(d)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return x * np.exp(-t * 3.5) * np.minimum(1, t / 0.006) * np.minimum(1, (d - t) / 0.04)


def colchon(notas, d):
    t = tiempo(d)
    x = sum(np.sin(2 * np.pi * hz(m) * (1 + det) * t) for m in notas for det in (-0.0015, 0.0015))
    return x * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.3) / len(notas)


def tambor(f0, f1, d, golpe=0.0):
    t = tiempo(d)
    fase = 2 * np.pi * (f1 * t + (f0 - f1) * (1 - np.exp(-t * 30)) / 30)
    x = np.sin(fase) * np.exp(-t * 5 / d)
    if golpe:
        x += golpe * banda(rng.normal(size=len(t)), 900, 4000) * np.exp(-t * 90)
    return x * np.minimum(1, (d - t) / 0.01)


def raspa(d, cae):
    t = tiempo(d)
    return banda(rng.normal(size=len(t)), 5000, 12000) * np.exp(-t * cae) * np.minimum(1, t / 0.004)


BOMBO, TOM, PALO = tambor(130, 50, 0.3), tambor(260, 190, 0.2, 0.25), tambor(520, 430, 0.08, 0.5)
RASPA_L, RASPA_C = raspa(0.13, 22), raspa(0.05, 70)

PULSO = 0.5
FUERTE = ev.get("fuerte", False)   # más bombo y bajo, marimba grave y un golpe en cada corte
ACORDES = [(48, [64, 67, 72]), (45, [64, 69, 72]), (41, [65, 69, 72]), (43, [65, 67, 71])]  # C, Am, F, G
MELODIA = [0, None, 1, 2, None, 1, 2, None, 0, None, 2, 1, None, 2, 1, None]  # en corcheas, dos compases

final = ev["cortes"][-1]
fin = ev["dura"] - 1.0           # el último acorde queda sonando
entra = ev["cortes"][0]          # la percusión completa entra con el primer cambio
compases = int(np.ceil(ev["dura"] / 2))
for c in range(compases):
    t0 = c * 2.0
    raiz, notas = ACORDES[c % 4]
    if t0 >= fin - 0.01:
        break
    pon(colchon([n - 12 for n in notas], min(2.2, ev["dura"] - t0)), t0, 0.075, 0, 0.4)
    for k in range(16):          # semicorcheas de güira
        t = t0 + k * PULSO / 4
        if t >= fin:
            break
        if t < entra and k % 4:
            continue
        pon(RASPA_L if k % 4 == 0 else RASPA_C, t, 0.16 if k % 4 == 0 else 0.10 if k % 2 == 0 else 0.06, 0.35)
    for k in range(4):
        t = t0 + k * PULSO
        if t >= fin:
            break
        pon(BOMBO, t, (0.55 if t >= entra else 0.3) * (1.5 if FUERTE else 1))
    if t0 + 2 > entra:
        for k in (3, 6, 7, 11, 14, 15):   # tambora
            t = t0 + k * PULSO / 4
            if entra <= t < fin:
                pon(TOM if k in (7, 14, 15) else PALO, t, 0.2, -0.3, 0.15)
    for k, m in ((0, raiz - 12), (1.5, raiz - 12), (2, raiz - 5), (3.5, raiz - 5)):
        if t0 + k * PULSO < fin:
            pon(bajo(m), t0 + k * PULSO, 0.5 if FUERTE else 0.34)
    for k in range(8):
        paso = MELODIA[(c % 2) * 8 + k]
        t = t0 + k * PULSO / 2
        if paso is not None and t < fin:
            pon(marimba(notas[paso] - 12 * FUERTE), t, 0.2, -0.15, 0.5)
            if t >= final:       # el cierre sube una octava
                pon(marimba(notas[paso] + 12), t, 0.09, 0.3, 0.6)

for i, m in enumerate((48, 60, 64, 67, 72, 76)):
    pon(marimba(m, 1.0), fin + i * 0.02, 0.17, 0, 0.7)
pon(BOMBO, fin, 0.6)

for t in ev["cortes"]:            # el toldo
    d = 0.8
    x = tiempo(d)
    pon(banda(rng.normal(size=len(x)), 400, 2600) * np.sin(np.pi * x / d) ** 3, t - d / 2, 0.38, 0, 0.3)
    pon(BOMBO, t, 0.35)
if FUERTE:
    golpe = tambor(95, 36, 1.1, 0.5)
    for t in [0, *ev["cortes"], fin]:
        pon(golpe, t, 0.85, 0, 0.35)
for t in ev["paginas"]:
    x = tiempo(0.35)
    pon(banda(rng.normal(size=len(x)), 1200, 5000) * np.sin(np.pi * x / 0.35) ** 2, t, 0.12)
for t in ev["toques"]:
    pon(tambor(900, 520, 0.09, 0.4), t, 0.34)
for t in ev["listo"]:
    pon(marimba(84), t, 0.17, 0.1, 0.7)
    pon(marimba(88, 0.8), t + 0.09, 0.17, 0.1, 0.7)

# Reverberación corta por convolución.
L = int(0.9 * SR)
ir = rng.normal(size=(L, 2)) * np.exp(-np.arange(L) / SR * 6)[:, None]
ir /= np.sqrt((ir ** 2).sum(0))
M = len(eco) + L
moj = np.fft.irfft(np.fft.rfft(eco, M, axis=0) * np.fft.rfft(ir, M, axis=0), M, axis=0)[:N]
mezcla = seco[:N] + 0.45 * moj
mezcla = np.tanh(mezcla / np.abs(mezcla).max() * 1.5)

# Voz: entra al frente y la música baja mientras habla.
if ev.get("voz"):
    habla = np.zeros(N)
    baja = np.zeros(N)
    for nombre, t in ev["voz"]:
        with wave.open(str(Path(__file__).parent / "voz" / f"{nombre}.wav")) as w:
            x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
            sr = w.getframerate()
        x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
        i = int(t * SR)
        habla[i:i + len(x)] += x[:N - i]
        baja[max(0, i - SR // 10):i + len(x) + SR // 10] = 1
    k = SR // 8
    baja = np.convolve(baja, np.ones(k) / k, "same")
    mezcla = mezcla * (0.62 * (1 - 0.66 * baja))[:, None] + habla[:, None] * (0.5 if FUERTE else 0.95)   # la voz ruda ya viene comprimida
    mezcla = np.tanh(mezcla * 1.6)
mezcla *= (0.62 if FUERTE else 0.84) / np.abs(mezcla).max()
s = int(0.25 * SR)
mezcla[-s:] *= np.linspace(1, 0, s)[:, None]

with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mezcla * 32767).astype("<i2").tobytes())
