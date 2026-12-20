// O defeito achado pelo rastro: a mesma lista da lição 11, na tarefa que esqueceu de perguntar de quem é a linha. As
// linhas da tela são as que o `rastro.hmje` escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Siga o rastro: em que linha o saldo errou?',
  linhas: [
    '돈(누구: "영희", 구분: 외상, 금액: 30000)',
    '돈(누구: "민수", 구분: 받음, 금액: 50000)',
    '돈(누구: "영희", 구분: 갚음, 금액: 10000)',
    '돈(누구: "샴푸", 구분: 씀, 금액: 12000)',
    '돈(누구: "영희", 구분: 갚음, 금액: 15000)',
    '돈(누구: "지수", 구분: 외상, 금액: 15000)',
  ],
  caixas: [{ nome: '잔액' }],
  passos: [
    { linha: 0, valores: { 잔액: '30000' }, tela: '  영희 30000 → 잔액 30000', nota: 'Fiado da Younghee: 30.000. Certo até aqui.' },
    { linha: 1, tela: '  민수 50000 → 잔액 30000', nota: 'O Minsu pagou à vista. Não é fiado, e o saldo fica.' },
    { linha: 2, valores: { 잔액: '20000' }, tela: '  영희 10000 → 잔액 20000', nota: 'A Younghee pagou 10.000: 20.000. Certo.' },
    { linha: 3, tela: '  샴푸 12000 → 잔액 20000', nota: 'Um gasto. Nada muda.' },
    { linha: 4, valores: { 잔액: '5000' }, tela: '  영희 15000 → 잔액 5000', nota: 'Mais 15.000 pagos: 5.000. É o que ela diz que deve.' },
    { linha: 5, valores: { 잔액: '20000' }, tela: '  지수 15000 → 잔액 20000\n영희 외상: 20000원', nota: 'Achou! O fiado da Jisu entrou na conta da Younghee. A tarefa soma todo 외상, sem perguntar de quem é.' },
  ],
});

export { html, ligar };
