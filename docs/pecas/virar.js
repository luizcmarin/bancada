// A lista de hoje passando pelo 반복 수식어 da lição: o leitor avança e vê quando o 수식어 entra (o título antes da primeira
// volta, a conta depois da última) e quanto vale o 위치 a cada volta. A tela é a do `넘기며.hmje`, compilado e rodado em
// 2026-12-18.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Quando o 수식어 escreve?',
  linhas: [
    '오늘손님들의 각 손님에 대해 (제목: "오늘 오는 손님")으로 장부를 넘기며',
    '    "  \\(손님)"을 출력한다.',
    '시작할 때: "[\\(제목)]"을 출력한다.',
    '끝날 때: "  모두 \\(위치)명"을 출력한다.',
  ],
  caixas: [{ nome: '제목', fixa: true }, { nome: '손님' }, { nome: '위치' }],
  passos: [
    {
      linha: 2,
      valores: { 제목: '오늘 오는 손님' },
      tela: '[오늘 오는 손님]',
      nota: 'Antes da primeira volta, o 수식어 recebe o título e o escreve: é o 시작할 때, “quando começar”.',
    },
    { linha: 0, valores: { 손님: '영희' }, nota: 'A primeira volta: 손님 é a Younghee.' },
    { linha: 1, valores: { 위치: '1' }, tela: '  영희', nota: 'O corpo escreve o nome. A volta acabou, e o 위치 conta 1.' },
    { linha: 0, valores: { 손님: '수아' }, nota: 'A segunda volta: a Suah.' },
    { linha: 1, valores: { 위치: '2' }, tela: '  수아', nota: 'Mais um nome, e o 위치 vai a 2. O corpo não sabe que o 수식어 existe.' },
    { linha: 0, valores: { 손님: '민지' }, nota: 'A terceira volta: a Minji.' },
    { linha: 1, valores: { 위치: '3' }, tela: '  민지', nota: 'O último nome. O 위치 conta 3.' },
    {
      linha: 3,
      tela: '  모두 3명',
      nota: 'A lista acabou, e o 수식어 volta: é o 끝날 때, “quando terminar”. Ele escreve a conta com o 위치, que contou as três voltas.',
    },
  ],
});

export { html, ligar };
