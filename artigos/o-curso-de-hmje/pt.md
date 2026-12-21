---
titulo: O caderno da família: começa o curso de HMJE
resposta: Começa hoje, aqui no blog, um curso de HMJE para quem nunca programou. Cada lição acrescenta um pedaço ao 가족장부, o caderno de quem vive do próprio trabalho; saem a abertura e a primeira lição, e depois uma por semana.
resumo: Um curso em lições curtas, em português e em coreano, que termina com o caderno da sua família funcionando numa janela do computador.
---

Até aqui, os artigos sobre a [HMJE](/hmje-lancamento/) eram para quem já programa: o que medi, o que quebrou, o que construí. Faltava o outro lado. Uma linguagem
escrita em coreano tem tudo para ser a primeira de muita gente, e quem chega sem saber programar precisa de um caminho, não de uma referência.

Por isso o blog ganha um curso: **O caderno da família**. Ele está no menu, em [Aprenda](/aprenda/).

![O Gureum](gureum-ola.png "O Gureum, o professor do curso")

## A promessa

> Você começa sem saber programar e termina com o caderno da sua família funcionando: numa janela do computador, com as palavras e as regras do seu ofício.

O curso não ensina a linguagem por listas de comandos. Ele constrói um programa de verdade, do primeiro dia ao último, e cada lição termina com o caderno um pouco
maior do que estava.

## O programa: 가족장부

가족장부 quer dizer "o caderno da família". É o caderno de quem trabalha por conta própria e atende gente conhecida: o salão, a marmita, a aula particular, o conserto.
Ele guarda quatro coisas:

| Palavra | O que guarda |
| --- | --- |
| **사람**, pessoa | o nome, o telefone e o que só a família sabe ("sem açúcar", "deixar na porta") |
| **약속**, compromisso | o dia, a hora, o combinado e como terminou |
| **돈**, dinheiro | o que entrou, o que saiu, o fiado e o fiado pago |
| **메모**, anotação | o detalhe de cada ofício |

E tem quatro telas: **오늘** (quem vem hoje), **사람** (a ficha de cada um), **돈** (o dia, a semana e o mês) e **챙길 것** (quem sumiu, quem deve, o que vence).

O exemplo que atravessa o curso é o salão da mãe. Todo mundo já marcou um horário, e o salão usa as quatro palavras desde o primeiro dia. Na parte final, o mesmo
caderno vira o de outros ofícios: a loja pela internet, o restaurante, as aulas, os consertos e o corretor. O que muda de um para outro são as palavras e as regras,
e elas ficam num arquivo de texto, fora do código.

## Como é uma lição

Uma ideia por lição, cerca de dez minutos de leitura, sempre na mesma ordem: a cena da família, o que o caderno ganha hoje, o código em pedaços curtos, o que fazer
na IDE e o que costuma dar errado. No fim, um exercício com a resposta escondida.

- **Toda lição se mexe.** Antes de escrever código, o leitor mexe numa peça da página e vê a ideia funcionar. A saída que a peça mostra foi gravada de um programa
  que rodou de verdade: o site não compila HMJE.
- **Aprende-se pela IDE.** Escrever, rodar e ler o erro, tudo na 훈민정음 IDE. Quem ainda não instalou começa por
  [Instalar a HMJE, do zero à primeira frase](/instalar-a-hmje/).
- **O professor é o [Gureum](/gureum/).** Ele abre cada parte, avisa onde é fácil tropeçar e fecha a lição com um resumo de três frases.
- **Cada exemplo foi compilado e rodado** na versão que a ficha da lição diz. Quando sair uma versão nova, repito, e a lição muda junto.

## A primeira frase

A primeira lição dá ao caderno um título. O programa inteiro tem quatro linhas:

```hmje jangbu.hmje
# 오늘 장부
함수 앱시작은
    "오늘 장부"를 출력한다.
    "영희, 세 시"를 출력한다.
```

E escreve "Caderno de hoje" e "Younghee, três horas", a primeira cliente do dia. O verbo, 출력한다 (escreve), vem no fim, como no coreano falado. É a maior
diferença entre as duas línguas, e a lição a ensina com uma peça em que se montam as palavras na ordem.

## Para quem não lê coreano

O curso em português tem um leitor a mais: quem estuda coreano. 사람, 약속, 돈 e 오늘 estão no começo de qualquer curso da língua, e aqui elas fazem alguma coisa
acontecer na tela.

- **As letras em meia hora.** Uma lição da abertura ensina a ler as palavras do caderno. O 한글 foi feito para ser aprendido depressa.
- **Tocar na palavra.** Em todo código do curso, tocar numa palavra mostra como se lê e o que quer dizer.
- **Copiar é permitido.** Digitar em coreano tem uma aula própria, mas não é condição para seguir.

## Por onde começar

| Quem chega | Por onde entra |
| --- | --- |
| Nunca programou | Pelo começo, em [O caderno pronto](/aprenda/o-caderno-pronto/): o programa do fim, para mexer antes da primeira linha |
| Já programa | Pela parte 3, quando ela sair. Até lá, cada lição tem a caixa "Se você já programa", com a comparação e o link da documentação |
| Só quer o caderno | Pela parte 5, quando ela sair: o programa pronto, que se adapta mudando um arquivo de texto |

## O que vem

| Parte | | No fim dela |
| --- | --- | --- |
| Abertura | O caderno pronto, as letras e a IDE | o primeiro projeto criado |
| 1 | A página de hoje (오늘 한 쪽) | o caderno de um dia funciona |
| 2 | As quatro palavras (네 낱말) | as regras prontas e conferidas |
| 3 | O caderno que não esquece (잊지 않는 장부) | os dados guardados de um dia para o outro |
| 4 | A janela (창) | um programa de verdade, no computador da família |
| 5 | O caderno da minha casa (우리 집 장부) | o caderno com as palavras do seu ofício |
| 6 | O caderno sem fim (끝없는 장부) | temporadas curtas, sem ordem obrigatória |

Hoje saem a abertura e a [primeira lição](/aprenda/a-primeira-frase/). Depois, uma lição por semana, sem atropelar os artigos do blog.

## O que este curso não é

- **Não é o curso oficial.** É pessoal, sem vínculo com a Semtle. A documentação oficial da HMJE está em coreano e em inglês, em
  [hmje.semtle.net/docs](https://hmje.semtle.net/docs), e cada lição tem o link dela.
- **Não é a versão final da linguagem.** Tudo foi feito na HMJE 1.0.0-beta.3, no Windows 11. Ainda não testei no Mac nem no Linux.
- **O caderno é seu.** O programa sai em MIT-0: dá para adaptar, usar e até vender sem dever crédito. Como pede a licença da HMJE, todo caderno mostra
  "Built with HMJE" no "sobre", e uma lição da parte 4 explica por quê.

O seu progresso fica só no seu navegador. Sem cadastro, sem contador.

Achou uma lição difícil, ou um erro? Os Issues do repositório estão no pé da página. Onde alguém trava, a lição muda.
