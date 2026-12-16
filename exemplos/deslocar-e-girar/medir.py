# SPDX-License-Identifier: MIT-0
"""Compara o centro de cada quadrado da foto com o que a regra prevê.

    python medir.py foto.png        (precisa de numpy e Pillow)

A regra: o elemento é deslocado e, depois, girado em volta do centro do lugar que ele tinha no layout.
"""

import math
import sys

import numpy as np
from PIL import Image

ESCALA = 1.25
QUADRADOS = [('vermelho', (192, 32, 32), 40, 0), ('verde', (27, 127, 59), 100, 45), ('azul', (32, 64, 192), 160, 90)]

foto = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int)
cinza = np.abs(foto - 230).max(2) <= 1
cinza[:50] = False  # o título da janela
meio = foto.shape[1] // 2

for caixa, inicio, fim in [('no mesmo elemento', 0, meio), ('em dois elementos', meio, foto.shape[1])]:
    ys, xs = np.nonzero(cinza[:, inicio:fim])
    canto_x, canto_y = xs.min() + inicio, ys.min()
    for nome, cor, x, graus in QUADRADOS:
        ys, xs = np.nonzero(np.abs(foto[:, inicio:fim] - np.array(cor)).max(2) < 12)
        giro = math.radians(graus) if caixa == 'no mesmo elemento' else 0
        # 30 de margem, mais 15 até o centro do quadrado, mais o deslocamento (x, 20) já girado
        previsto = (
            canto_x + (45 + x * math.cos(giro) - 20 * math.sin(giro)) * ESCALA,
            canto_y + (45 + x * math.sin(giro) + 20 * math.cos(giro)) * ESCALA,
        )
        visto = (xs.mean() + inicio + 0.5, ys.mean() + 0.5)
        print(f'{caixa:18} {nome:9} {graus:3} graus   previsto {previsto[0]:6.1f} {previsto[1]:6.1f}   na foto {visto[0]:6.1f} {visto[1]:6.1f}')
