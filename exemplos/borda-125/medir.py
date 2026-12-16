# SPDX-License-Identifier: MIT-0
"""Compara cada círculo da foto com o círculo perfeito do mesmo tamanho.

    python medir.py foto.png        (precisa de numpy e Pillow)

O erro de um pixel é a diferença entre o quanto ele foi pintado e o quanto o círculo perfeito o
cobre, de 0 a 100%. A média é só dos pixels da borda: o miolo e o fundo estão sempre certos e
diluiriam o número. O centro é o que dá o menor erro, para um deslocamento não contar como defeito.
"""

import sys
from collections import deque

import numpy as np
from PIL import Image

ESCALA = 1.25
LINHAS = ['forma', 'forma em quartos', 'hmje-svg']

foto = 1 - np.asarray(Image.open(sys.argv[1]).convert('L')).astype(float) / 255
foto = foto[45:-12, 12:-12]  # sem o título e a moldura da janela


def manchas(tinta):
    vista = np.zeros_like(tinta)
    for y, x in zip(*np.nonzero(tinta)):
        if vista[y, x]:
            continue
        fila, pontos = deque([(y, x)]), []
        vista[y, x] = True
        while fila:
            b, a = fila.popleft()
            pontos.append((b, a))
            for j in range(max(b - 1, 0), min(b + 2, tinta.shape[0])):
                for i in range(max(a - 1, 0), min(a + 2, tinta.shape[1])):
                    if tinta[j, i] and not vista[j, i]:
                        vista[j, i] = True
                        fila.append((j, i))
        if len(pontos) > 60:
            yield np.array(pontos)


def circulo(lado, x, y, raio, partes):
    """Quanto o círculo cobre de cada pixel, com `partes` x `partes` amostras."""
    eixo = (np.arange(lado * partes) + 0.5) / partes
    dentro = (eixo[None, :] - x) ** 2 + (eixo[:, None] - y) ** 2 <= raio**2
    return dentro.reshape(lado, partes, lado, partes).mean((1, 3))


achados = []
for pontos in manchas(foto > 0.02):
    topo, esquerda = pontos.min(0) - 2
    lado = int((pontos.max(0) - pontos.min(0)).max()) + 5
    real = foto[topo : topo + lado, esquerda : esquerda + lado]
    grade = np.arange(lado) + 0.5
    x, y = (real * grade[None, :]).sum() / real.sum(), (real * grade[:, None]).sum() / real.sum()
    pontos_do_raio = round(np.sqrt(real.sum() / np.pi) / ESCALA)
    raio = pontos_do_raio * ESCALA
    passos = np.arange(-0.5, 0.51, 0.125)
    _, dx, dy = min((np.abs(circulo(lado, x + a, y + b, raio, 8) - real).sum(), a, b) for a in passos for b in passos)
    certo = circulo(lado, x + dx, y + dy, raio, 16)
    tons = (real > 0.004) & (real < 0.996)
    erro = np.abs(certo - real)
    borda = tons | ((certo > 0) & (certo < 1)) | (erro > 0.004)
    achados.append((y + topo, pontos_do_raio, erro[borda].mean(), len(np.unique(np.round(real[tons] * 255)))))

achados.sort()
for i, nome in enumerate(LINHAS):
    for _, raio, erro, tons in sorted(achados[i * 4 : i * 4 + 4], key=lambda a: a[1]):
        print(f'{nome:17} raio {raio:2} pontos   erro na borda {erro * 100:5.1f}%   tons de cinza {tons}')
