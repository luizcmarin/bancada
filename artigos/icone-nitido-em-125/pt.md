---
titulo: Um ícone nítido em 125%: o motor SVG que escrevi em HMJE
resposta: Eu precisava de ícones SVG num aplicativo feito em HMJE e escrevi um motor para desenhá-los. O que mais melhorou a imagem foi calcular a borda direto nos pixels da tela, e não nos pontos do layout.
resumo: A tela de muitos notebooks com Windows 11 usa 125%. Um desenho calculado antes dessa escala perde a forma no caminho. Medi quanto.
---

A HMJE (훈민정음) é uma linguagem de programação escrita em coreano. Eu estava levando para ela uns componentes que fiz para a web, e os
ícones deles são SVG. Na beta 3, as imagens de um aplicativo são PNG ou JPEG. Escrevi então o
[hmje-svg](https://github.com/luizcmarin/hmje-svg), um motor pequeno que lê o SVG e o desenha, todo em HMJE.

![Janela com corações de vários tamanhos, uma flor, uma paisagem, um velocímetro, um gráfico e 33 ícones](galeria.png "A demonstração do motor, em 125%. Tudo nesta janela, menos os textos soltos, é SVG.")

## Por que 125% é difícil

O programa pensa em **pontos**, e a tela tem **pixels**. Em 100%, um ponto é um pixel. Em 125%, quatro pontos ocupam cinco pixels, e a
conta deixa de ser redonda: um ícone de 24 pontos ocupa 30 pixels.

Há dois jeitos de desenhar. Um calcula a borda na grade de pontos e depois estica cada quadradinho até os pixels. O outro pergunta a
escala primeiro e calcula a borda já na grade de pixels. Mexa na escala e compare:

::peca escala::

Em 125%, de cada quatro quadradinhos esticados, um fica com dois pixels de largura e os outros três com um. Por isso a linha engrossa e afina.

## O que medimos

Desenhei os mesmos quatro círculos de três jeitos, na mesma janela, e comparei cada um com o círculo perfeito:

1. **Forma:** o `도형` da biblioteca, com as coordenadas em pontos inteiros.
2. **Forma em quartos:** o mesmo `도형`, com o ajuste que divide cada ponto em quatro (`도형배율지정`).
3. **hmje-svg:** o motor.

![Três círculos pretos ampliados: o primeiro em degraus, o segundo com a borda irregular, o terceiro com a borda lisa](circulos.png "O círculo de 18 pontos de raio: a forma, a forma em quartos e o hmje-svg. Foto em 125%, ampliada cinco vezes.")

[medido] O número é o erro médio nos pixels da borda. Zero seria cada pixel pintado exatamente o quanto o círculo o cobre.

| Raio | Forma | Forma em quartos | hmje-svg |
| --- | --- | --- | --- |
| 6 pontos | 35% | 22% | 3% |
| 10 pontos | 45% | 23% | 3% |
| 18 pontos | 43% | 22% | 3% |
| 30 pontos | 37% | 22% | 3% |

A comparação justa é com a segunda coluna: a primeira nem tenta suavizar a borda.

## O que achamos que é

[deduzido] A borda da forma em quartos é calculada na grade de pontos e esticada depois. Para testar a ideia, simulei esse caminho e
comparei a simulação com a foto.

[medido] A diferença entre a simulação e a foto ficou entre 8% e 11%, contra os 22% da diferença entre a foto e o círculo perfeito. A explicação cobre
a maior parte do que se vê, mas não tudo.

## Como o motor faz

1. Lê o SVG e transforma cada forma, curva e linha em polígonos.
2. Pergunta a escala da janela e leva os pontos dos polígonos para a grade de pixels.
3. Calcula quanto cada pixel é coberto: 16 linhas de amostra na vertical e a área exata na horizontal.
4. Entrega uma imagem do tamanho exato em pixels. Ninguém a estica depois.

O giro segue a mesma ideia: giram os pontos, antes do passo 2, e não a imagem pronta. O ícone girado continua liso.

Para usar, basta o texto do SVG e o tamanho em pontos:

```hmje um círculo numa tela em HMJE
SvgEngine를 가져온다.

SVG화면의
    svg는 "<svg viewBox='0 0 24 24'><circle cx='12' cy='12' r='8' fill='#C2255C'/></svg>"이고,
    크기는 24이다.
```

[medido] Quando preparei a versão 0.2, ler e desenhar um ícone de 30 pixels levou cerca de 0,2 milissegundo no meu notebook. Um desenho de 480 por 320 levou de 10 a 30.

## O que ainda não sabemos

- Não testei no Mac. Numa tela de 200% os quadradinhos esticados ficariam todos iguais, e o defeito seria outro: metade do detalhe possível.
- Só medi círculos pretos em fundo branco, e só em 125%.
- Não sei o que explica o resto da diferença entre a simulação e a foto.

O motor também não lê tudo do SVG: faltam filtros, máscaras, padrões e animação. A lista está no repositório.
