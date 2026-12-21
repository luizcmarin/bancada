// A peça da lista: avançar o `lista.hmje` uma linha por vez e ver a repetição passar por cada cliente e somar cada
// pagamento. As linhas da tela são as que o programa escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: { pt: 'Linha por linha: a repetição', ko: '한 줄씩: 되풀이' },
  linhas: [
    '함수 앱시작은',
    '    상수 손님들은 ["영희", "민수", "지수"]이다.',
    '    상수 받은돈들은 [30000, 50000, 15000]이다.',
    '    "오늘 손님: \\(손님들.길이)명"을 출력한다.',
    '    손님들의 각 손님에 대해',
    '        "- \\(손님)"을 출력한다.',
    '    변수 합계는 0이고, 정수이다.',
    '    받은돈들의 각 돈에 대해',
    '        합계는 합계 + 돈이다.',
    '    "오늘 받은 돈: \\(합계)원"을 출력한다.',
  ],
  caixas: [{ nome: '손님' }, { nome: '돈' }, { nome: '합계' }],
  passos: [
    {
      linha: 1,
      nota: { pt: 'Nasce a lista dos clientes: três nomes numa caixa só, em ordem.', ko: '손님 목록이 생겨요. 이름 셋이 상자 하나에 순서대로 들어가요.' },
    },
    { linha: 2, nota: { pt: 'E a lista do que cada um pagou, na mesma ordem.', ko: '그리고 각자 낸 돈의 목록도 같은 순서로요.' } },
    { linha: 3, tela: '오늘 손님: 3명', nota: { pt: 'A lista sabe o próprio tamanho: 3 pessoas (명).', ko: '목록은 자기 길이를 알아요. 3명이에요.' } },
    {
      linha: 4,
      valores: { 손님: '영희' },
      nota: {
        pt: 'A repetição começa. Na primeira volta, a caixa 손님 recebe o primeiro nome.',
        ko: '되풀이가 시작돼요. 첫 바퀴에서 상자 손님은 첫 번째 이름을 받아요.',
      },
    },
    { linha: 5, tela: '- 영희', nota: { pt: 'A linha de dentro acontece com 영희.', ko: '안쪽 줄이 영희로 한 번 실행돼요.' } },
    { linha: 4, valores: { 손님: '민수' }, nota: { pt: 'Volta para cima: agora 손님 é o segundo nome.', ko: '위로 돌아가요. 이제 손님은 두 번째 이름이에요.' } },
    { linha: 5, tela: '- 민수', nota: { pt: 'A mesma linha, com outro nome.', ko: '같은 줄, 다른 이름이에요.' } },
    { linha: 4, valores: { 손님: '지수' }, nota: { pt: 'Terceira e última volta.', ko: '세 번째이자 마지막 바퀴예요.' } },
    { linha: 5, tela: '- 지수', nota: { pt: 'Acabaram os nomes, e a repetição termina.', ko: '이름이 다 떨어졌으니 되풀이가 끝나요.' } },
    { linha: 6, valores: { 합계: '0' }, nota: { pt: 'A caixa da soma começa vazia: zero.', ko: '합계 상자는 비어서 시작해요. 0이에요.' } },
    {
      linha: 7,
      valores: { 돈: '30000' },
      nota: { pt: 'Outra repetição, agora pela lista do dinheiro. Primeira volta: 30000.', ko: '또 하나의 되풀이, 이번에는 돈 목록이에요. 첫 바퀴는 30000.' },
    },
    { linha: 8, valores: { 합계: '30000' }, nota: { pt: '0 + 30000: a soma guarda 30000.', ko: '0 + 30000. 합계에 30000이 들어가요.' } },
    { linha: 7, valores: { 돈: '50000' }, nota: { pt: 'Segunda volta: 50000.', ko: '두 번째 바퀴는 50000.' } },
    { linha: 8, valores: { 합계: '80000' }, nota: { pt: '30000 + 50000 = 80000.', ko: '30000 + 50000 = 80000.' } },
    { linha: 7, valores: { 돈: '15000' }, nota: { pt: 'Terceira volta: 15000.', ko: '세 번째 바퀴는 15000.' } },
    { linha: 8, valores: { 합계: '95000' }, nota: { pt: '80000 + 15000 = 95000. Acabou a lista.', ko: '80000 + 15000 = 95000. 목록이 끝났어요.' } },
    {
      linha: 9,
      tela: '오늘 받은 돈: 95000원',
      nota: {
        pt: 'Fora da repetição, a frase acontece uma vez só, com a soma pronta.',
        ko: '되풀이 밖에 있는 문장은 한 번만, 다 더한 합계로 실행돼요.',
      },
    },
  ],
});

export { html, ligar };
