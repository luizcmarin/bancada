---
titulo: Criar o jogo das frutas em HMJE, passo a passo
resposta: Frutas caem numa caixa, e duas iguais que se tocam viram a fruta seguinte. Você constrói esse jogo em quatro programas pequenos. Cada um continua o anterior, e cada um já roda sozinho.
resumo: A queda, o choque, a junção e um fim que avisa antes de acabar. Quatro programas em HMJE, do primeiro círculo a um jogo de verdade.
---

O Frutas é um jogo meu. Uma fruta cai de cada vez, e **duas iguais que se tocam viram a seguinte**: da jabuticaba à melancia, são dez. A partida acaba
quando a pilha passa da linha e não desce mais.

![Duas janelas do jogo: na primeira, a caixa com frutas empilhadas e a fruta da mão no alto; na segunda, a linha vermelha e um aviso com o número 3](jogo.png "O jogo completo, em HMJE. À direita, a pilha passou da linha, e a contagem começou.")

Ele nasceu na web, no [Kobi Jogos](https://jogos.luizcmarin.com.br), e eu o levei para a HMJE, a linguagem de programação escrita em coreano. Aqui a
gente refaz o caminho, em quatro etapas:

1. A janela, e uma fruta que cai.
2. Várias frutas, que se empurram.
3. Duas iguais viram uma: a mão, os pontos e a próxima fruta.
4. Um fim que avisa antes de acabar.

Você precisa da HMJE [instalada](/instalar-a-hmje/) e de alguma prática com ela. Quando aparecer uma ideia que o curso ensina, eu ponho o link da
lição. As quatro etapas estão prontas na pasta do exemplo, na ficha deste artigo. O texto mostra só os trechos que importam.

## Etapa 1: a janela e uma fruta que cai

A caixa tem 100 unidades de largura e 140 de altura. As contas do jogo usam essas unidades, e só na hora de desenhar cada uma vira 4 pontos da
tela. Assim dá para mudar o tamanho da janela sem mexer nas regras.

A fruta, por enquanto, é um círculo:

```hmje a laranja, desenhada
둥근사각형의
    색상은 색상HEX("#F5821F")이고,
    너비는 화소(반지름 * 2.0)이고,
    높이는 화소(반지름 * 2.0)이고,
    반경은 화소(반지름)이고,
    오프셋은 (화소(50.0 - 반지름), 화소(y - 반지름))이다.
```

- `둥근사각형` é um retângulo de cantos redondos. Com o canto (`반경`) do tamanho da metade do lado, ele vira um círculo.
- `너비` é a largura, e `높이`, a altura.
- `오프셋` é o deslocamento: quanto andar a partir do canto de cima da caixa. Ele leva o canto do desenho, e não o centro. Por isso a conta tira o
  raio (`반지름`).
- `화소` é uma função nossa, a que troca unidades por pontos.

Quem muda de lugar é o `y`, a altura da fruta. Ele é declarado assim:

```hmje o que a janela acompanha
추적 대상 y는 11.0이고, 실수이다.
추적 대상 속도는 0.0이고, 실수이다.
```

`추적 대상` quer dizer "valor acompanhado". Quando ele muda, a janela se redesenha sozinha. Não existe uma ordem de "pinte de novo".

Falta alguém que mude o `y`. É um trabalho que anda ao lado da janela, sem travá-la, como na lição [Esperar sem travar](/aprenda/esperar-sem-travar/):

```hmje o relógio do jogo
비동기 작업은
    변수 모은시간은 0.0이고, 실수이다.
    변수 앞시각은 현재밀리초()이고, 정수이다.
    참일 동안
        16밀리초 기다린다.
        상수 지금은 현재밀리초()이고, 정수이다.
        모은시간은 모은시간 + 실수(지금 - 앞시각)이다.
        앞시각은 지금이다.
        모은시간 >= 걸음일 동안
            모은시간은 모은시간 - 걸음이다.
            속도는 속도 + (중력 * 걸음)이다.
            y는 y + (속도 * 걸음)이다.
            만약 y > 상자높이 - 반지름이면
                y는 상자높이 - 반지름이다.
                속도는 0.0이다.
```

- `참일 동안` repete enquanto a janela estiver aberta.
- `16밀리초 기다린다.` espera 16 milésimos de segundo. Dá umas 60 voltas por segundo.
- `현재밀리초()` diz que horas são, em milésimos.
- `중력` é a gravidade. A cada passo, ela aumenta um pouco a velocidade (`속도`), e a velocidade muda o lugar.
- O `만약` do fim é o chão: quem passou dele volta e para.

O relógio não acorda sempre na hora. Às vezes passam 16 milésimos, às vezes 30. Se cada volta andasse o tempo que passou, a mesma queda sairia diferente
em cada computador. Por isso o tempo vai para um cofrinho (`모은시간`), e o mundo só anda em **passos de 5 milésimos** (`걸음`). O que
sobra no cofrinho fica para a volta seguinte.

![Duas janelas com uma laranja: no meio da queda e no chão](etapa1.png "A etapa 1, no meio da queda e no fim. O espaço solta a fruta de novo.")

## Etapa 2: as frutas se empurram

Agora cada clique solta uma fruta. Cada uma precisa lembrar o tamanho, o lugar e a velocidade, e isso é [uma ficha](/aprenda/a-ficha/):

```hmje a ficha de uma fruta
구조체 과일의
    변수 종류는 정수이고,
    # 지금의 반지름과 자리.
    변수 r는 실수이고,
    변수 x는 실수이고,
    변수 y는 실수이고,
    # 걸음을 떼기 전의 자리.
    변수 앞x는 실수이고,
    변수 앞y는 실수이고,
    # 밀리초마다 움직이는 거리.
    변수 vx는 실수이고,
    변수 vy는 실수이다.
```

- `종류` é o tipo da fruta, e `r`, o raio.
- `x` e `y` são o lugar do centro.
- `앞x` e `앞y` guardam onde a fruta estava antes do passo. Já vão fazer falta.
- `vx` e `vy` são a velocidade para o lado e para baixo.

Dois círculos estão um dentro do outro quando a distância entre os centros é menor que a soma dos raios. O que falta para a soma é o quanto eles entraram
(`겹침`), e é isso que temos de desfazer:

```hmje o choque
만약 겹침 > 0.0 그리고 거리 > 0.0이면
    상수 갑무게는 갑.r * 갑.r이고, 실수이다.
    상수 을무게는 을.r * 을.r이고, 실수이다.
    상수 갑몫은 겹침 * 을무게 / (갑무게 + 을무게)이고, 실수이다.
    상수 을몫은 겹침 - 갑몫이고, 실수이다.
    상수 nx는 (갑.x - 을.x) / 거리이고, 실수이다.
    상수 ny는 (갑.y - 을.y) / 거리이고, 실수이다.
    갑.x는 갑.x + (nx * 갑몫)이다.
    갑.y는 갑.y + (ny * 갑몫)이다.
    을.x는 을.x - (nx * 을몫)이다.
    을.y는 을.y - (ny * 을몫)이다.
```

- `갑` e `을` são as duas frutas. É como o coreano chama as duas partes de um contrato: "a primeira" e "a segunda".
- O peso (`무게`) é o raio vezes o raio.
- A parte de cada uma (`몫`) depende do peso **da outra**. A fruta leve recua muito, e a pesada quase não sai do lugar.
- `nx` e `ny` são a direção de uma para a outra.

Experimente aqui. A conta da figura é a mesma do programa:

::peca choque::

Separar duas frutas pode empurrar uma delas para dentro de uma terceira. Então repetimos a volta inteira seis vezes por passo, e no fim perguntamos quanto
cada fruta andou **de verdade**:

```hmje a velocidade nova
열매.vx는 (열매.x - 열매.앞x) / 걸음이다.
열매.vy는 (열매.y - 열매.앞y) / 걸음이다.
```

Essas duas linhas resolvem quase tudo. A fruta que bateu no chão não andou, e a velocidade dela vira zero sozinha. A que foi empurrada para o lado sai andando
para o lado. Não precisei escrever uma regra para cada caso.

![Duas janelas com oito frutas coloridas: na primeira, uma ainda cai; na segunda, todas estão paradas](etapa2.png "A etapa 2. A fruta que caía se encaixou entre as outras.")

## Etapa 3: duas iguais viram uma

Agora vira jogo. A partida inteira cabe numa ficha só, chamada `판`: as frutas, a que está na mão, a próxima e os pontos. Cada
[tarefa com nome](/aprenda/uma-tarefa-com-nome/) recebe uma partida e devolve a partida mudada.

**A junção.** A cada passo, o programa procura duas frutas do mesmo tipo que se tocam:

```hmje duas iguais
만약 갑.종류 == 을.종류 그리고 사이거리(갑, 을) <= 갑.r + 을.r + 0.15이면
    결과.점수는 결과.점수 + 짝점수(갑.종류)이다.
    결과.과일들은 둘빼기(결과.과일들, i, k)이다.
    # 수박 둘은 사라진다.
    만약 갑.종류 < 9이면
        결과.과일들에 새과일(갑.종류 + 1, 갑.r, (갑.x + 을.x) / 2.0, (갑.y + 을.y) / 2.0)을 추가한다.
    결과를 판으로 반환한다.
```

- `종류` é o tipo, de 0 (jabuticaba) a 9 (melancia).
- `0.15` é uma folga. Depois de separadas, as frutas ficam encostadas, e sem a folga a conta às vezes diria que não se tocam.
- `둘빼기` tira as duas da caixa, e `새과일` põe a seguinte no meio do caminho. Duas melancias somem.

A fruta nova nasce do tamanho das antigas (`갑.r`) e cresce um pouco a cada passo. Se nascesse já grande, jogaria as vizinhas longe. Há também um
limite: por mais forte que seja o empurrão, nenhuma fruta passa da `최대속도`, a velocidade máxima.

Os pontos sobem com o tamanho: 1, 3, 6, 10... Duas melancias valem 100.

**A próxima fruta.** O sorteio só dá as cinco menores. Quem quer uma maior tem de juntar:

```hmje o sorteio
함수 뽑기는 (개수: 자연수)를 받아
    상수 난수는 보안난수64()이고, 자연수?이다.
    만약 난수가 없으면
        0을 정수로 반환한다.
    정수(난수! % 개수)를 정수로 반환한다.
```

`보안난수64()` devolve um número enorme, ao acaso. O `%` é o resto da divisão: dividindo por 5, sobra de 0 a 4. O `자연수?`, com a interrogação, avisa que o número
pode não vir, e o `만약` cuida desse caso.

**A mão.** O teclado se escreve quase como se fala: "apertando a tecla da esquerda...".

```hmje as teclas
왼쪽키를 누르면
    놀이판은 손옮기기(놀이판, 놀이판.손x - 4.0)이다.
오른쪽키를 누르면
    놀이판은 손옮기기(놀이판, 놀이판.손x + 4.0)이다.
공백키를 누르면
    놀이판은 놓기(놀이판)이다.
```

`손옮기기` leva a mão, sem deixar que ela saia da caixa, e `놓기` solta a fruta. O mouse usa as mesmas duas tarefas:

```hmje o mouse
포인터 입력은 표본을 받아
    놀이판은 손옮기기(놀이판, 실수(표본.x) / 배율)이다.
    만약 표본.단계 == 포인터단계의 뗌이면
        놀이판은 놓기(놀이판)이다.
```

O `표본` é cada notícia que o mouse manda. A mão segue o `x` dele, e quando o botão é solto (`뗌`) a fruta cai. Depois de cada fruta, a mão descansa meio segundo.

![Duas janelas: na primeira, uma laranja cai perto de outra, com 107 pontos; na segunda, no lugar delas há um coco, com 171 pontos](etapa3.png "A etapa 3, com um instante entre as duas fotos. A laranja encostou na outra e virou goiaba, que encostou na goiaba e virou pitaia, que virou coco: 15 + 21 + 28 pontos.")

## Etapa 4: um fim que avisa

Falta o fim. O jeito fácil é este: passou da linha por um tempo, acabou. O meu jogo era assim, com 1,6 segundo, e era injusto. A partida acabava com as frutas ainda
rolando, sem tempo de se ajeitarem.

[medido] Pus o computador para jogar 40 partidas ao acaso com a regra antiga, na versão da web. Em 33 delas, a partida acabou com alguma fruta em
movimento.

A regra nova é mais paciente:

1. Passou da linha: a contagem de 3 segundos aparece na tela.
2. Enquanto as frutas se mexem, o tempo corre pela metade.
3. No zero, a caixa se sacode sozinha, uma vez. É a última chance.
4. Se depois disso ainda houver fruta acima da linha, a partida acaba, mas só com tudo parado.

```hmje a decisão
만약 멈춤이면
    결과.위시간은 결과.위시간 + 걸음이다.
아니면
    결과.위시간은 결과.위시간 + (걸음 / 2.0)이다.
# 시간이 다 되어도 멈출 때까지 기다린다. 다만 세 배를 넘기지는 않는다.
만약 결과.위시간 < 허용시간 또는 (멈춤 == 거짓 그리고 결과.위시간 < 허용시간 * 3.0)이면
    결과를 판으로 반환한다.
만약 결과.구했나이면
    결과.끝났나는 참이다.
아니면
    # 마지막 기회: 상자가 스스로 한 번 흔든다.
    결과.구했나는 참이다.
    결과.위시간은 0.0이다.
    결과.흔들림은 흔드는시간이다.
```

- `위시간` é o tempo acima da linha, e `허용시간`, o tempo permitido.
- `멈춤` diz se está tudo parado.
- `구했나` lembra se a caixa já deu a última chance.
- `끝났나` é o fim.
- O `* 3.0` é uma garantia. Se alguma fruta nunca parar, o jogo acaba mesmo assim, com três vezes o tempo.

Sacudir é empurrar todas as frutas para um lado e para o outro, com um seno, que é a conta que vai e volta:

```hmje o vaivém
함수 흔들방향은 (흔들림: 실수)를 받아
    만약 흔들림 == 0.0이면
        0.0을 실수로 반환한다.
    사인((1.0 - (흔들림 / 흔드는시간)) * 원주율 * 8.0)을 실수로 반환한다.
```

O jogador também pode sacudir, com a tecla S. Depois, precisa soltar 12 frutas para poder de novo.

![Três janelas: a contagem com o número 1, o aviso da última chance e o aviso de caixa cheia](etapa4.png "A etapa 4: a contagem, a última chance (마지막 기회!) e o fim (상자가 가득 찼습니다, a caixa está cheia).")

[medido] Com a regra nova, a web jogou as mesmas 40 partidas, e nenhuma acabou com fruta em movimento. Depois fiz o teste no jogo em HMJE, com outras 40: todas
acabaram com tudo parado. A caixa se sacudiu sozinha 56 vezes, e em 16 delas a partida continuou.

## O que o jogo completo tem a mais

A etapa 4 já é um jogo, com umas 400 linhas. O completo passa do dobro disso, e o que ele ganha é acabamento:

- **As frutas desenhadas**, em imagens PNG no lugar dos círculos.
- **O giro.** O atrito faz a fruta rolar, em vez de escorregar. O desenho gira com ela, e para isso são precisos
  [dois elementos](/deslocar-e-girar/), um que leva ao lugar e outro que gira.
- **O descanso.** Quando tudo para, o jogo deixa de fazer contas até a próxima fruta.
- **A partida guardada.** Feche a janela no meio e continue depois.
- **O teste das regras**, um programa sem janela que joga sozinho e confere o resultado.

## Da web para a HMJE

As regras passaram quase linha por linha. O que mudou foi o que está em volta delas:

- **O desenho das frutas.** Na web elas são SVG, desenhado na hora. Na beta 3, as imagens são PNG ou JPEG, e eu gerei os dez PNG a partir dos mesmos
  desenhos.
- **Os nomes.** Uma função não pode se chamar `큰정수`: é o nome de um tipo de número da linguagem. A minha virou `더큰점수`.
- **O que ficou na web:** o som, a festa das junções grandes e a inclinação da caixa quando ela se sacode.

E as contas, dão o mesmo resultado? Joguei as mesmas 40 partidas nas duas versões, com 60 frutas em cada uma, e comparei a caixa depois de cada fruta.

[medido] As duas começam iguais. A primeira diferença aparece entre a quarta e a sexta fruta, na última casa de um número. O empurrão seguinte aumenta a diferença, e a
partir da 16ª fruta ela já pode aparecer na tela.

[medido] A causa são a raiz quadrada e o seno, que o navegador e a HMJE calculam com fórmulas diferentes. Troquei as do navegador pelas da HMJE, e as 2.400 caixas
ficaram idênticas, até o último dígito.

Nenhuma das duas está errada. Só não dá para começar a partida numa versão e esperar o mesmo fim na outra.

## O código inteiro

As quatro etapas estão na pasta do exemplo, livres para copiar. O jogo completo está no [hmje-frutas](https://github.com/luizcmarin/hmje-frutas), em MIT.

Para continuar sozinho, mexa primeiro nos números do alto da etapa 4: a gravidade, a altura da linha, o tempo da contagem. É o jeito mais rápido de sentir o que cada um faz.
