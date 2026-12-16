---
titulo: hmje-svg: um motor SVG escrito em coreano
resposta: Eu queria usar ícones SVG num aplicativo feito em HMJE e escrevi um motor pequeno para desenhá-los. Ele está pronto para usar, com o código aberto, e o resultado quase não se distingue do Chrome.
resumo: O que ele desenha, como se usa, como sei que está certo e o que ainda falta.
---

A HMJE (훈민정음) é uma linguagem de programação escrita em coreano. Eu estava levando para ela uns componentes que fiz para a web, e os ícones
deles são SVG: desenhos guardados como texto, que servem para qualquer tamanho. Na beta 3, as imagens de um aplicativo são PNG ou JPEG.

Escrevi então o [hmje-svg](https://github.com/luizcmarin/hmje-svg), um motor que lê o SVG e o desenha. São cerca de 3.600 linhas, todas em HMJE.

![Janela com corações de vários tamanhos, uma flor, uma paisagem, um velocímetro, um gráfico e 33 ícones](galeria.png "A demonstração do motor. Tudo nesta janela, menos os textos soltos, é SVG.")

## Como se usa

Copie a pasta `Sources/SvgEngine` para o seu projeto e acrescente o módulo ao `Project.hmjep`. Depois, basta o texto do SVG:

```hmje um quadrado de cantos redondos, girado
SvgEngine를 가져온다.

SVG화면의
    svg는 "<svg viewBox='0 0 24 24'><rect x='5' y='5' width='14' height='14' rx='3' fill='currentColor'/></svg>"이고,
    크기는 24이고,
    색은 색상HEX("#C2255C")이고,
    회전각도는 45.0이다.
```

Só o `svg` é obrigatório. O `크기` é o tamanho, o `색` é a cor e o `회전각도` é o giro, em graus.

## O que ele desenha

- As formas, as curvas e o texto, com as letras que vêm com a HMJE, inclusive o coreano.
- Gradientes, transparência, recortes, linhas tracejadas, pontas e cantos.
- Os estilos em CSS e a repetição de desenhos com `use`.

A lista inteira está no repositório.

## Como funciona

1. Lê o texto do SVG e monta a árvore dos elementos, cada um com o seu estilo.
2. Transforma cada forma, linha e letra em polígonos.
3. Leva os polígonos para os pixels da tela, já na escala do Windows.
4. Calcula quanto cada pixel é coberto, com 16 linhas de amostra na vertical e a área exata na horizontal, e pinta.

O giro acontece nos polígonos, antes de pintar. Por isso o ícone girado continua liso.

## Como sei que está certo

Um desenho errado pode parecer certo. Por isso comparo o motor com o Chrome: os dois desenham o mesmo arquivo, e um programa compara as duas
imagens pixel a pixel.

![Duas linhas de figuras em três colunas: as do motor, as do Chrome, iguais à vista, e a diferença, com contornos muito claros](chrome.png "À esquerda, o hmje-svg; no meio, o Chrome; à direita, a diferença entre os dois, quatro vezes mais forte.")

[medido] Os 13 desenhos do teste passaram. Conto como muito diferente o pixel em que alguma cor se afasta mais de um quarto da escala. Em nove desenhos, eles não chegam a 0,01%. O
pior é o das linhas tracejadas, com 0,82% dos pixels pintados. O do texto tem 0,31%.

[medido] Fiz também a prova ao contrário, com um recurso que o motor não conhece, a máscara. O teste reprovou, com 33% dos pixels muito diferentes. O mesmo
desenho sem a máscara deu 0%. Ou seja: o teste enxerga o erro quando ele existe.

## E se o arquivo estiver quebrado?

Um ícone com defeito não pode derrubar o aplicativo. O segundo teste entrega ao motor arquivos cortados ao meio, números absurdos, desenhos que chamam a si mesmos e cópias
estragadas ao acaso.

[medido] Foram 288 arquivos, e o motor terminou todos sem cair, cada um dentro do limite de 5 segundos. O que ele desenha nesses casos não é conferido.

## É rápido?

[medido] No meu notebook, ler e desenhar um ícone de 30 pixels leva cerca de 0,25 milissegundo. Um gráfico de 480 por 320 leva 20.

Para um desenho grande, dá para ler uma vez só e guardar. A explicação está no repositório.

## O que falta

- Filtros, máscaras, padrões, animação, itálico e emoji. O que ele não conhece, ele pula, e desenha o resto.
- Testar no Mac. Só tenho Windows.

O código é MIT: use, mude e leve. Se um SVG seu sair errado, me mande por um [Issue](https://github.com/luizcmarin/hmje-svg/issues).
