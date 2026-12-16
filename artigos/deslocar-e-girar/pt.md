---
titulo: O defeito que não era: a ordem entre deslocar e girar
resposta: As frutas do meu jogo sumiam quando giravam, e eu relatei um defeito da HMJE. O defeito era meu: lá, o deslocamento acontece antes do giro e gira junto. Para girar no lugar, use dois elementos.
resumo: As frutas sumiam da caixa, e eu culpei a biblioteca. A resposta estava numa tabela da documentação.
---

O Frutas é um jogo que eu levei da web para a HMJE. As frutas caem numa caixa, rolam e se juntam. Na primeira versão, a pontuação subia, mas a
caixa parecia vazia.

![À esquerda, o jogo com 61 pontos e a caixa vazia; à direita, com 64 pontos e as frutas no fundo da caixa](frutas.png "O Frutas antes e depois. As frutas da esquerda existem, mas foram parar fora da caixa.")

Cada fruta era uma imagem com duas propriedades: o deslocamento (`오프셋`), que a leva ao lugar, e o giro (`회전`). Sem o giro, tudo certo. Com
ele, as frutas iam parar longe.

## O que acontece

Girar é sempre em volta de um centro. A pergunta é qual centro: o da fruta onde ela está, ou o do lugar em que ela estaria sem o deslocamento?
Na HMJE é o segundo. Arraste o giro:

::peca giro::

No painel da esquerda a fruta dá a volta em torno do lugar de origem, e quanto maior o deslocamento, maior a volta. No Frutas, uma fruta no fundo da caixa
estava a centenas de pontos da origem. Um giro de 90 graus bastava para tirá-la da tela.

## O que medimos

Fiz um programa com três quadrados. À esquerda, o deslocamento e o giro estão no mesmo elemento. À direita, um elemento de fora desloca e um
de dentro gira.

![Duas caixas cinza: na da esquerda os três quadrados estão espalhados, na da direita estão em fila](quadrados.png "Os deslocamentos e os giros são os mesmos nas duas caixas.")

Se a regra é "desloca e depois gira em volta da origem", uma conta de seno e cosseno diz onde cada quadrado deve cair.

[medido] Os centros dos quadrados da esquerda, em pixels da janela:

| Quadrado | Giro | Previsto pela regra | Na foto |
| --- | --- | --- | --- |
| vermelho | 0° | 140,2 e 144,2 | 140,5 e 144,5 |
| verde | 45° | 161,0 e 225,3 | 161,0 e 225,5 |
| azul | 90° | 65,2 e 319,2 | 65,0 e 319,0 |

A diferença fica abaixo de meio pixel. Não há defeito: a biblioteca faz exatamente o que a regra manda.

## Estava escrito

A documentação da linguagem tem uma tabela com a ordem em que as propriedades comuns se aplicam, de dentro para fora. O
deslocamento é o passo 8, e o giro é o passo 9. Ela também avisa que a ordem em que se escreve não muda o resultado.

Eu venho do CSS, e lá é ao contrário. As propriedades [`translate` e `rotate`](https://www.w3.org/TR/css-transforms-2/#individual-transforms) também têm
ordem fixa, mas nela o elemento gira no lugar, já deslocado. Levei o costume junto e não fui conferir.

## Como fazer

Separe os dois papéis. O elemento de fora leva ao lugar, e o de dentro gira em volta do próprio centro:

```hmje o quadrado verde, girando no lugar
겹침배치의
    너비는 30이고,
    높이는 30이고,
    오프셋은 (100, 20)이고,
    내용은
        직사각형의
            색상은 색상HEX("#1B7F3B")이고,
            너비는 30이고,
            높이는 30이고,
            회전은 45.0이다.
```

Quando a intenção é mesmo dar a volta em torno de um ponto, como um ponteiro de relógio, o mesmo elemento com as duas propriedades resolve.

## O que aprendi

O meu relato tinha foto, programa mínimo e até um contorno que funcionava. Faltou perguntar se o comportamento era o combinado.
Desde então, leio a documentação da propriedade antes de escrever a palavra "defeito".
