// O fiado da Suah guardado num 저장 수식어: o leitor avança e vê cada desconto passar pelo 쓸 때, que decide o que fica no 칸, e
// cada leitura passar pelo 읽을 때. A tela é a do `지키는칸.hmje`, compilado e rodado em 2026-12-18.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'O que fica no 칸?',
  linhas: [
    '지키는 칸 변수 수아외상은 20000이고, 정수이다.',
    '수아외상은 수아외상 - 낸돈이다.',
    '쓸 때 (새값: 정수): 만약 새값이 0보다 작으면 … 칸은 0이다.',
    '"수아 외상 \\(수아외상)원"을 출력한다.',
  ],
  caixas: [{ nome: '낸돈' }, { nome: '새값' }, { nome: '칸' }],
  passos: [
    {
      linha: 0,
      valores: { 칸: '20000' },
      nota: 'O 시작할 때 cria o 칸, a casa onde o valor mora de verdade, com os 20000 do começo. 수아외상 é só o nome pelo qual o programa chega a ela.',
    },
    { linha: 1, valores: { 낸돈: '5000', 새값: '15000' }, nota: 'A Suah paga 5000. A conta dá 15000, que não vai direto para o 칸: vai para o 쓸 때, como 새값.' },
    { linha: 2, valores: { 칸: '15000' }, nota: '15000 não é menor que zero, e o 쓸 때 guarda o valor.' },
    { linha: 3, tela: '수아 외상 15000원', nota: 'Para escrever, o programa lê 수아외상, e quem responde é o 읽을 때, com o que está no 칸.' },
    { linha: 1, valores: { 낸돈: '10000', 새값: '5000' }, nota: 'Mais 10000. A conta dá 5000.' },
    { linha: 2, valores: { 칸: '5000' }, nota: 'Ainda não é negativo: o 칸 guarda 5000.' },
    { linha: 3, tela: '수아 외상 5000원', nota: 'Faltam 5000.' },
    { linha: 1, valores: { 낸돈: '10000', 새값: '-5000' }, nota: 'Ela paga 10000 de uma vez. A conta dá −5000: um fiado negativo, que não existe.' },
    {
      linha: 2,
      valores: { 칸: '0' },
      tela: '  (0원 밑으로는 안 돼요: -5000원)',
      nota: 'O 쓸 때 não deixa: avisa, e guarda 0 no lugar. A linha do desconto nem sabe que foi corrigida.',
    },
    { linha: 3, tela: '수아 외상 0원', nota: 'O fiado acabou. A sobra de 5000 é troco, e a regra do fiado ficou num lugar só: no 수식어.' },
  ],
});

export { html, ligar };
