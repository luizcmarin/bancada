---
titulo: Nove linguagens depois, a HMJE
resposta: Comparei a HMJE com as nove linguagens por onde passei, de BASIC a Kotlin. Ela nasceu em outubro já com muito do que as outras levaram anos para juntar, e retoma uma ideia de 1960: programar com frases.
resumo: COBOL, BASIC, Clipper, Clarion, Visual Basic, Delphi, PHP, C# e Kotlin ao lado da HMJE, com a linha do tempo, o mesmo programa nas dez e o que eu medi.
---

Comecei na informática em 1983. De lá para cá passei por BASIC, COBOL, Clipper, Clarion, Delphi, Visual Basic, PHP, Kotlin e C#. A HMJE é a
décima. Cada uma dessas linguagens pôs alguma coisa ao alcance de quem programa, e eu quis saber quanto disso já está na mais nova.

## A linha do tempo

::peca evolucao::

A primeira versão de COBOL é de 1960. A primeira versão pública da HMJE é de 9 de outubro de 2026. São 66 anos de um lado e dois meses do outro, e por isso
a linha dela ainda é um ponto.

Chegar por último tem uma vantagem: dá para começar de onde as outras pararam.

## O que cada uma trouxe, e onde isso está na HMJE

| Linguagem | O que ela trouxe para perto | Na HMJE |
| --- | --- | --- |
| COBOL | O programa escrito com frases, em inglês | Frases em coreano, com o verbo no fim e ponto final |
| BASIC | Programar sem ser especialista | Nasceu da mesma vontade: que o iniciante programe na língua dele |
| Clipper | O banco de dados dentro da linguagem | A tabela se declara como uma classe (`저장되는 클래스`), e a consulta é escrita na linguagem |
| Clarion | O banco e a tela descritos no próprio código | Os dois também |
| Visual Basic | Escrever o que acontece no clique | O clique é uma palavra da linguagem, `누르면`: "ao tocar" |
| Delphi | Um executável que não pede mais nada | Também, e isso eu medi mais abaixo |
| PHP | A página que o servidor monta na hora | O servidor e os endereços dele (`라우트`) se declaram no código |
| C# | Esperar uma resposta sem travar o programa | Tarefas assíncronas (`비동기`), com cancelamento e prazo |
| Kotlin, com o KMP | Uma linguagem para o celular, o computador e o servidor | Windows, macOS, Linux, Android e iOS |

A coluna da HMJE vem da documentação da beta 3. As telas, o clique e o executável eu já usei nos meus programas. O banco, o servidor e o celular eu li e ainda
não testei.

[deduzido] O que me chama a atenção é que a tela, a tabela e o endereço do servidor são frases da linguagem, e não um pacote à parte com regras próprias.
Clipper fazia isso com os dados, e Clarion, com os dados e a tela. A HMJE leva a mesma ideia ao resto do programa.

## A volta das frases

COBOL foi pensado para ser lido. Um trecho dele diz `SUBTRACT 3 FROM DINHEIRO`, "subtraia 3 de dinheiro", e o ponto final encerra a frase. Depois
disso, boa parte das linguagens foi para o outro lado: menos palavras, mais sinais.

A HMJE volta às frases, com três diferenças:

- **A língua é outra.** Quem fala coreano lê o programa na língua em que pensa.
- **Não há cerimônia.** O programa abaixo tem 15 linhas em COBOL e 8 em HMJE.
- **O recuo marca o bloco.** Não é preciso escrever onde ele termina.

É o mesmo programa nas dez: tenho 10 moedas, cada pão custa 3, quantos eu compro?

::peca pao::

[medido] A HMJE pede 18 sinais, o mesmo que COBOL e Clarion. C# e Delphi pedem 34, e PHP, 39. Dos 18 da HMJE, seis servem só para pôr os dois números dentro
do texto que aparece no fim.

A conta tem limites. É um programa só, pequeno, e outra pessoa o escreveria um pouco diferente. Contei os sinais, e não as letras, porque uma sílaba coreana
ocupa um caractere e a comparação ficaria injusta com as outras. Compilei o de HMJE e o de C#. Os outros oito escrevi e não rodei, porque não tenho os
compiladores deles aqui.

## Os três sistemas

Delphi, C# e Kotlin começaram num lugar e foram crescendo. A HMJE saiu com os três sistemas na primeira versão.

::peca sistemas::

- **Delphi** nasceu no Windows em 1995, chegou ao Mac em 2011 e ao Linux em 2017, para servidores. Em 2001 saiu o Kylix, um produto à parte para o Linux, que não seguiu.
- **C#** saiu em 2002 para rodar sobre o .NET. O executável nativo veio em 2022, no Windows e no Linux, e em 2023 no macOS.
- **Kotlin** foi apresentado em 2011 para a máquina virtual do Java. O compilador nativo, ainda em teste, atendeu os três em 2017.

As outras ficam fora do gráfico porque a pergunta não serve para elas. COBOL e BASIC têm muitas versões, de muitos fabricantes. Clipper, Clarion e o Visual
Basic clássico são do DOS e do Windows. PHP roda nos três, mas é interpretado.

[deduzido] Parte disso é mérito da época. A HMJE usa o LLVM, um gerador de código que já atende os três sistemas e que não existia em 1995. Mas a escolha de
sair assim, desde o primeiro dia, foi dela.

## O programa pronto

O Delphi acostumou muita gente a isto: copiar um arquivo para outro computador, e ele abrir. Na HMJE também é assim.

::peca tamanho::

[medido] O executável da HMJE tem 679.424 bytes e só usa bibliotecas que já vêm no Windows 11. O menor de C# que também não pede nada instalado tem
1.121.280, ou 65% a mais. Se o outro computador já tiver o .NET 11, o C# pode ser bem menor: 73.728 bytes o executável e 4.096 a biblioteca.

## Como cada uma funciona

| Linguagem | Vira programa como | Tipos | Onde o bloco termina |
| --- | --- | --- | --- |
| COBOL | compilada | declarados | `END-IF`, `END-PERFORM` |
| BASIC | interpretada, nos micros dos anos 80 | pelo nome da variável | no fim da linha, ou no `WEND` |
| Clipper | compilada | conferidos só ao rodar | `ENDIF`, `ENDDO` |
| Clarion | compilada | declarados | `END` |
| Visual Basic 6 | compilada, com a biblioteca da Microsoft ao lado | declarados ou livres | `End If`, `Loop` |
| Delphi | executável próprio | declarados | `end` |
| PHP | interpretada | conferidos ao rodar; declarar é opcional | chaves |
| C# | sobre o .NET, ou executável próprio | conferidos ao compilar | chaves |
| Kotlin | sobre o Java, ou executável próprio | conferidos ao compilar | chaves |
| **HMJE** | **executável próprio** | **conferidos ao compilar** | **no recuo** |

Na HMJE, como em C# e Kotlin, quase nunca é preciso escrever o tipo: `변수 돈은 10이다.` diz "a variável dinheiro é 10", e o compilador entende que é um número
inteiro.

## O que falta

O que as outras nove têm e a HMJE ainda não tem é idade. Há muito mais biblioteca, livro e resposta pronta para C# do que para uma linguagem de dois meses. Ela é uma
beta, a gramática ainda pode mudar, e as notas da primeira versão avisam que no Windows e no Linux a ferramenta foi menos testada do que no Mac.

Isso o tempo resolve. O que não se acrescenta depois é a ideia do começo, e a dela é boa: **uma linguagem de hoje, compilada e com tipos, que se lê como uma
frase.** Em 1960, COBOL fez a parte das frases, em inglês. Agora ela existe em coreano.

A cada versão nova eu volto a esta página, repito as medidas e ponho a data.

## De onde vem cada fato

- HMJE: [as notas de cada versão](https://github.com/Semtle-Inc/hmje/releases) e [a documentação](https://hmje.semtle.net/docs). A vontade do começo está em
  [a história dela](/historia-da-hmje/).
- COBOL: [a IBM](https://www.ibm.com/think/topics/cobol) e [o INCITS](https://incits.org/news-events/news-coverage/available-now-2023-edition-of-isoiec-1989-cobol), sobre a norma de 2023.
- BASIC: [o Dartmouth College](https://www.dartmouth.edu/basicfifty/basic.html), onde ele nasceu.
- Clipper: [a Wikipédia em inglês](https://en.wikipedia.org/wiki/Clipper_(programming_language)).
- Clarion: [a SoftVelocity](https://softvelocity.com/) e [a Wikipédia em inglês](https://en.wikipedia.org/wiki/Clarion_(programming_language)), para as datas.
- Visual Basic: [a Microsoft](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy), sobre o 6, e
  [a Wikipédia em inglês](https://en.wikipedia.org/wiki/Visual_Basic_(classic)), para as datas.
- Delphi: [a Embarcadero](https://delphi.embarcadero.com/) e [a Wikipédia em inglês](https://en.wikipedia.org/wiki/History_of_Delphi_(software)), para o Mac, o Linux e o Kylix.
- PHP: [a história](https://www.php.net/manual/en/history.php.php), [os tipos do PHP 7](https://www.php.net/manual/en/migration70.new-features.php) e
  [a versão 8.6](https://www.php.net/releases/8.6/).
- C#: [as versões da linguagem](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history) e o executável nativo no
  [.NET 7](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-7) e no [.NET 8](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-8/runtime).
- Kotlin: [a apresentação](https://blog.jetbrains.com/kotlin/2011/07/hello-world-2/), [a 1.0](https://blog.jetbrains.com/kotlin/2016/02/kotlin-1-0-released-pragmatic-language-for-jvm-and-android/),
  [o compilador nativo](https://blog.jetbrains.com/kotlin/2017/11/kotlinnative-v0-4-released-objective-c-interop-webassembly-and-more/) e
  [o KMP](https://blog.jetbrains.com/kotlin/2023/11/kotlin-multiplatform-stable/).

Errei alguma data? Me avise que eu corrijo.
