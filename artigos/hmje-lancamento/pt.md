---
titulo: HMJE, a linguagem de programação escrita em coreano
resposta: Em 9 de outubro de 2026, a Semtle abriu ao público a HMJE (훈민정음), uma linguagem em que o código são frases em coreano. Este blog começa por ela, e daqui para a frente eu acompanho cada versão.
resumo: O que foi lançado em outubro, como é um programa feito de frases e o que eu vou acompanhar daqui para a frente.
---

Na Coreia, 9 de outubro é o Dia do Hangul, o alfabeto coreano. Em 2026 a data fez cem anos, e foi nesse dia que a Semtle
[apresentou](https://semtle.net/newsroom/hunminjeongeum-programming-language) a linguagem de programação 훈민정음, "Hunminjeongeum", e o
ambiente de desenvolvimento dela. O nome é o mesmo que o alfabeto recebeu do rei Sejong no século 15. A sigla é HMJE.
Em uma semana, segundo a Semtle, 31 veículos da imprensa deram a notícia.

Eu sou brasileiro e não leio coreano. Mesmo assim, já fiz um jogo e um motor de desenho com ela, com a ajuda de uma IA para ler e escrever.

## O que é

- **Compilada e de tipos estáticos.** O compilador confere os tipos e, pelo LLVM, gera um executável do próprio sistema.
- **Escrita nela mesma.** A parte do compilador que lê o código e confere os tipos é feita em HMJE. O ambiente de desenvolvimento também.
- **Para quase tudo.** A proposta é fazer aplicativos de celular, programas de computador e servidores. As ferramentas rodam em macOS, Windows 11 e Linux.
- **Gratuita, com o código à vista.** Dá para ler, modificar e usar no trabalho, mas a licença não deixa redistribuir as ferramentas, e ela mesma avisa que não
  é uma licença de código aberto. O código do ambiente de desenvolvimento é fechado.

## Como é um programa

Tenho 10 moedas e cada pão custa 3. Quantos pães eu compro?

```hmje pao.hmje
함수 앱시작은
    변수 돈은 10이다.
    변수 빵은 0이다.
    돈 >= 3일 동안
        돈은 돈 - 3이다.
        빵은 빵 + 1이다.
    만약 빵이 3이면
        "빵 \(빵)개, 남은 돈 \(돈)"을 출력한다.
```

Linha por linha, quase ao pé da letra:

| Em HMJE | Em português |
| --- | --- |
| `함수 앱시작은` | A função "início do aplicativo" é: |
| `변수 돈은 10이다.` | A variável dinheiro é 10. |
| `변수 빵은 0이다.` | A variável pão é 0. |
| `돈 >= 3일 동안` | Enquanto dinheiro for maior ou igual a 3: |
| `돈은 돈 - 3이다.` | O dinheiro é dinheiro menos 3. |
| `빵은 빵 + 1이다.` | O pão é pão mais 1. |
| `만약 빵이 3이면` | Se o pão for 3: |
| `"…"을 출력한다.` | Escreve "…". |

Não há chaves nem ponto e vírgula. O recuo marca os blocos, o ponto final encerra a frase, e o verbo vem no fim, como no coreano falado.

[medido] O programa compila e escreve `빵 3개, 남은 돈 1`: três pães, sobra 1. O executável tem 679.424 bytes.

## E se a frase tiver um erro de coreano?

Em coreano, pedacinhos chamados partículas grudam na palavra e dizem o papel dela na frase. Alguns mudam conforme o som: depois de
consoante se escreve `은`, e depois de vogal, `는`. Quem está aprendendo troca. Eu quis saber se o compilador se importa, e fiz duas cópias erradas do
programa.

[medido] O resultado das três versões:

| Versão | Compila | Aviso | Saída |
| --- | --- | --- | --- |
| certa | sim | nenhum | `빵 3개, 남은 돈 1` |
| duas partículas trocadas (`돈는` e `"…"를`) | sim | nenhum | igual |
| sem o ponto final na última frase | sim | falta o ponto, com a linha já corrigida | igual |

A falta do ponto está na documentação: é obrigatório, mas por enquanto o compilador só avisa e segue. Sobre a partícula trocada, não achei nada
escrito.

[deduzido] Para quem não fala coreano, isso ajuda: uma troca típica de iniciante não impediu o programa de rodar. Testei só esses dois casos, e
não sei se vale para toda partícula e para todo tipo de frase.

## Dois meses, três versões

| Versão | Data | O que trouxe |
| --- | --- | --- |
| beta 1 | 2026‑10‑09 | a primeira versão pública |
| beta 2 | 2026‑10‑27 | o tratamento de falhas, o depurador e o servidor de linguagem para editores |
| beta 3 | 2026‑11‑30 | o compilador refeito por dentro, uma revisão de segurança de memória e bibliotecas já compiladas no ambiente de desenvolvimento |

É uma beta, e as notas de cada versão dizem isso com clareza. A gramática ainda pode mudar, e há uma seção do que não funciona e outra de como
adaptar o código antigo. Um exemplo do que vem: chamar uma função solta, como `표시(3).`, hoje dá aviso e na próxima versão será erro.

## O que eu vou acompanhar

A cada versão nova, quero responder aqui:

1. **O que eu já fiz ainda compila?** E o que precisei mudar.
2. **Como está no Windows 11?** É o que eu uso. Na beta 3, as próprias notas avisam que o pacote do Windows ainda vem sem as bibliotecas já
   compiladas, por isso a primeira compilação demora mais do que no Mac, e sem assinatura digital, por isso o sistema mostra um alerta ao abrir.
3. **O que mudou na escrita?** Uma frase que ficou mais natural, ou uma regra que ficou mais firme.
4. **O que eu relatei foi resolvido?** Repito o teste e atualizo o artigo, com a data.

Não vou adivinhar para onde ela vai. Conto o que saiu, o que testei e o que ainda não sei. Quando o engano for meu, ele fica à vista.

O próximo artigo volta no tempo: conta de onde veio essa ideia. E traz um convidado azul.

## Para saber mais

- [O anúncio da Semtle](https://semtle.net/newsroom/hunminjeongeum-programming-language) e [as reportagens que ela reuniu](https://semtle.net/newsroom/hunminjeongeum-in-the-press).
- [O código, as notas de cada versão e os instaladores](https://github.com/Semtle-Inc/hmje).
