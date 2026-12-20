// O saldo do fiado da Younghee, linha por linha do caderno. Os valores são os que o programa da lição escreveu quando
// pedimos que mostrasse o 잔액 depois de cada linha, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Quanto a Younghee deve, linha por linha?',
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
    { linha: 0, valores: { 잔액: '30000' }, nota: 'Fiado da Younghee: soma. Ela fez um corte de 30.000 e não pagou.' },
    { linha: 1, nota: 'Linha do Minsu: não é da Younghee, e o saldo não muda.' },
    { linha: 2, valores: { 잔액: '20000' }, nota: 'A Younghee pagou 10.000 do fiado (갚음): subtrai.' },
    { linha: 3, nota: 'O xampu que se comprou: é gasto, não é dela.' },
    { linha: 4, valores: { 잔액: '5000' }, nota: 'Mais 15.000 pagos: subtrai de novo.' },
    { linha: 5, tela: '영희 외상: 5000원', nota: 'O fiado é da Jisu. Acabou a lista: a Younghee deve 5.000.' },
  ],
});

export { html, ligar };
