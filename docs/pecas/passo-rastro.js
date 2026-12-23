// O defeito achado pelo rastro: a mesma lista da lição 11, na tarefa que esqueceu de perguntar de quem é a linha. As
// linhas da tela são as que o `rastro.hmje` escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: { pt: 'Siga o rastro: em que linha o saldo errou?', ko: '흔적을 따라가 보세요. 잔액은 어느 줄에서 틀렸나요?' },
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
    { linha: 0, valores: { 잔액: '30000' }, tela: '  영희 30000 → 잔액 30000', nota: { pt: 'Fiado da Younghee: 30.000. Certo até aqui.', ko: '영희의 외상 30,000원이에요. 여기까지는 맞아요.' } },
    { linha: 1, tela: '  민수 50000 → 잔액 30000', nota: { pt: 'O Minsu pagou à vista. Não é fiado, e o saldo fica.', ko: '민수는 그 자리에서 냈어요. 외상이 아니라서 잔액은 그대로예요.' } },
    { linha: 2, valores: { 잔액: '20000' }, tela: '  영희 10000 → 잔액 20000', nota: { pt: 'A Younghee pagou 10.000: 20.000. Certo.', ko: '영희가 10,000원을 갚았어요. 20,000원이에요. 맞아요.' } },
    { linha: 3, tela: '  샴푸 12000 → 잔액 20000', nota: { pt: 'Um gasto. Nada muda.', ko: '쓴 돈이에요. 바뀌는 건 없어요.' } },
    { linha: 4, valores: { 잔액: '5000' }, tela: '  영희 15000 → 잔액 5000', nota: { pt: 'Mais 15.000 pagos: 5.000. É o que ela diz que deve.', ko: '15,000원을 더 갚았어요. 5,000원이에요. 영희가 말한 외상이에요.' } },
    { linha: 5, valores: { 잔액: '20000' }, tela: '  지수 15000 → 잔액 20000\n영희 외상: 20000원', nota: {
        pt: 'Achou! O fiado da Jisu entrou na conta da Younghee. A tarefa soma todo 외상, sem perguntar de quem é.',
        ko: '찾았어요! 지수의 외상이 영희의 계산에 들어갔어요. 일이 누구의 것인지 묻지 않고 모든 외상을 더해요.',
      } },
  ],
});

export { html, ligar };
