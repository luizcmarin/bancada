// O saldo do fiado da Younghee, linha por linha do caderno. Os valores são os que o programa da lição escreveu quando
// pedimos que mostrasse o 잔액 depois de cada linha, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: { pt: 'Quanto a Younghee deve, linha por linha?', ko: '영희의 외상은 한 줄마다 얼마인가요?' },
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
    { linha: 0, valores: { 잔액: '30000' }, nota: { pt: 'Fiado da Younghee: soma. Ela fez um corte de 30.000 e não pagou.', ko: '영희의 외상이에요. 더해요. 30,000원짜리 커트를 하고 돈을 내지 않았어요.' } },
    { linha: 1, nota: { pt: 'Linha do Minsu: não é da Younghee, e o saldo não muda.', ko: '민수의 줄이에요. 영희 것이 아니라서 잔액은 그대로예요.' } },
    { linha: 2, valores: { 잔액: '20000' }, nota: { pt: 'A Younghee pagou 10.000 do fiado (갚음): subtrai.', ko: '영희가 외상 중 10,000원을 갚았어요(갚음). 빼요.' } },
    { linha: 3, nota: { pt: 'O xampu que se comprou: é gasto, não é dela.', ko: '산 샴푸예요. 쓴 돈이고, 영희 것이 아니에요.' } },
    { linha: 4, valores: { 잔액: '5000' }, nota: { pt: 'Mais 15.000 pagos: subtrai de novo.', ko: '15,000원을 더 갚았어요. 다시 빼요.' } },
    { linha: 5, tela: '영희 외상: 5000원', nota: { pt: 'O fiado é da Jisu. Acabou a lista: a Younghee deve 5.000.', ko: '지수의 외상이에요. 목록이 끝났어요. 영희의 외상은 5,000원이에요.' } },
  ],
});

export { html, ligar };
