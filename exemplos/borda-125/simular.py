# SPDX-License-Identifier: MIT-0
"""Simula "calcular a borda em pontos e esticar até os pixels" e compara com a forma em quartos da foto.

    python simular.py foto.png        (precisa de numpy e Pillow)
"""

import sys

import numpy as np
from PIL import Image

ESCALA = 1.25
foto = 1 - np.asarray(Image.open(sys.argv[1]).convert('L')).astype(float) / 255
# o canto de cada círculo da segunda linha da janela, em pixels, e o raio dele em pontos
CIRCULOS = [(199, 75, 6), (194, 125, 10), (184, 185, 18), (169, 265, 30)]


def em_pontos(raio, partes=16):
    """Quanto o círculo cobre de cada quadradinho de um ponto."""
    eixo = (np.arange(2 * raio * partes) + 0.5) / partes - raio
    dentro = eixo[None, :] ** 2 + eixo[:, None] ** 2 <= raio**2
    return dentro.reshape(2 * raio, partes, 2 * raio, partes).mean((1, 3))


def esticar(grade, comeco):
    """Cada quadradinho vai da sua borda arredondada até a do seguinte, como em 125%."""
    bordas = [int((i + comeco) * ESCALA + 0.5) - int(comeco * ESCALA + 0.5) for i in range(len(grade) + 1)]
    vezes = np.diff(bordas)
    return np.repeat(np.repeat(grade, vezes, axis=0), vezes, axis=1)


for topo, esquerda, raio in CIRCULOS:
    diferencas = []
    for comeco in range(4):  # o desenho pode começar em qualquer um dos quatro pontos do ciclo
        simulado = esticar(em_pontos(raio), comeco)
        lado = len(simulado)
        for dy in range(-2, 3):
            for dx in range(-2, 3):
                real = foto[topo + 2 + dy : topo + 2 + dy + lado, esquerda + 2 + dx : esquerda + 2 + dx + lado]
                borda = ((simulado > 0) & (simulado < 1)) | ((real > 0.004) & (real < 0.996))
                diferencas.append(np.abs(simulado - real).sum() / borda.sum())
    print(f'raio {raio:2} pontos   diferença entre a simulação e a foto {min(diferencas) * 100:5.1f}%')
