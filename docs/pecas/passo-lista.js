// A peça da lista: avançar o `lista.hmje` uma linha por vez e ver a repetição passar por cada cliente e somar cada
// pagamento. As linhas da tela são as que o programa escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Linha por linha: a repetição',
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
    { linha: 1, nota: 'Nasce a lista dos clientes: três nomes numa caixa só, em ordem.' },
    { linha: 2, nota: 'E a lista do que cada um pagou, na mesma ordem.' },
    { linha: 3, tela: '오늘 손님: 3명', nota: 'A lista sabe o próprio tamanho: 3 pessoas (명).' },
    { linha: 4, valores: { 손님: '영희' }, nota: 'A repetição começa. Na primeira volta, a caixa 손님 recebe o primeiro nome.' },
    { linha: 5, tela: '- 영희', nota: 'A linha de dentro acontece com 영희.' },
    { linha: 4, valores: { 손님: '민수' }, nota: 'Volta para cima: agora 손님 é o segundo nome.' },
    { linha: 5, tela: '- 민수', nota: 'A mesma linha, com outro nome.' },
    { linha: 4, valores: { 손님: '지수' }, nota: 'Terceira e última volta.' },
    { linha: 5, tela: '- 지수', nota: 'Acabaram os nomes, e a repetição termina.' },
    { linha: 6, valores: { 합계: '0' }, nota: 'A caixa da soma começa vazia: zero.' },
    { linha: 7, valores: { 돈: '30000' }, nota: 'Outra repetição, agora pela lista do dinheiro. Primeira volta: 30000.' },
    { linha: 8, valores: { 합계: '30000' }, nota: '0 + 30000: a soma guarda 30000.' },
    { linha: 7, valores: { 돈: '50000' }, nota: 'Segunda volta: 50000.' },
    { linha: 8, valores: { 합계: '80000' }, nota: '30000 + 50000 = 80000.' },
    { linha: 7, valores: { 돈: '15000' }, nota: 'Terceira volta: 15000.' },
    { linha: 8, valores: { 합계: '95000' }, nota: '80000 + 15000 = 95000. Acabou a lista.' },
    { linha: 9, tela: '오늘 받은 돈: 95000원', nota: 'Fora da repetição, a frase acontece uma vez só, com a soma pronta.' },
  ],
});

export { html, ligar };
