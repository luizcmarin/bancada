// A peça do caderno do restaurante: os dias de 21 a 31 de dezembro de 2026, e o leitor escolhe qual é hoje. A conta repete a do
// `규칙.hmje` da lição (o 평일인가 com o (날 + 4) % 7, o 오늘인가 da marmita dos dias úteis, o 마감날 da véspera e o
// 선금필요한가), compilada e rodada em 2026-12-18 com o 장부.txt do tio: no dia 23, com 20, o 챙길 것 dá 교회 e 동창회.

import { escapar } from './janelinha.js';

/** O dia do mês, a hora, o nome, mesa ou para levar, quantos, o sinal e se repete nos dias úteis, como no 예약.hmje. */
const PEDIDOS = [
  [1, 12, '회사', '포장', 10, 0, true],
  [23, 12, '영숙', '자리', 4, 0, false],
  [23, 19, '민호', '자리', 2, 0, false],
  [24, 11, '교회', '포장', 30, 0, false],
  [24, 18, '지영', '포장', 5, 0, false],
  [31, 18, '동창회', '포장', 25, 0, false],
  [31, 19, '가족 모임', '포장', 20, 100000, false],
];
const MEMOS = { 영숙: '! 땅콩 알레르기, 창가 자리', 민호: '덜 맵게' };
// 1º de dezembro de 2026 é uma terça: o (날 + 4) % 7 do 날짜일수 dá 2.
const SEMANA = ['일', '월', '화', '수', '목', '금', '토'];
const diaDaSemana = (dia) => (dia + 1) % 7;
const util = (dia) => diaDaSemana(dia) >= 1 && diaDaSemana(dia) <= 5;

const deHoje = ([dia, , , , , , repete], hoje) => (repete ? hoje >= dia && util(hoje) : dia === hoje);
const oQue = ([, , , tipo, quantos]) => (tipo === '자리' ? `자리 ${quantos}명` : `포장 ${quantos}개`);
const precisaSinal = ([, , , tipo, quantos, sinal], grande) => tipo === '포장' && quantos >= grande && sinal === 0;
const data = (dia) => `12월 ${dia}일`;

function saida(hoje, grande) {
  const linhas = [`[오늘] ${data(hoje)}의 예약`];
  for (const pedido of PEDIDOS.filter((pedido) => deHoje(pedido, hoje))) {
    let linha = `  ${pedido[1]}시 ${oQue(pedido)}, ${pedido[2]}`;
    if (pedido[6]) linha += ' (평일마다)';
    if (MEMOS[pedido[2]] !== undefined) linha += `: ${MEMOS[pedido[2]]}`;
    linhas.push(linha);
  }
  if (hoje < 31) {
    linhas.push(`[내일 마감] ${data(hoje + 1)}의 포장, 오늘까지 바꿀 수 있어요`);
    for (const pedido of PEDIDOS.filter(([dia, , , tipo, , , repete]) => tipo === '포장' && !repete && dia - 1 === hoje)) {
      linhas.push(`  ${pedido[1]}시 ${oQue(pedido)}, ${pedido[2]}`);
    }
  }
  linhas.push(`[챙길 것] ${grande}개 이상인데 선금이 없는 예약`);
  for (const pedido of PEDIDOS.filter((pedido) => precisaSinal(pedido, grande) && pedido[0] >= hoje)) {
    linhas.push(`  ${data(pedido[0])} ${pedido[2]}: ${pedido[4]}개`);
  }
  return linhas.join('\n');
}

const dias = (hoje) =>
  Array.from({ length: 11 }, (_, i) => 21 + i)
    .map((dia) => `<button type="button" data-dia="${dia}" aria-pressed="${dia === hoje}"><span lang="ko">${SEMANA[diaDaSemana(dia)]}</span> ${dia}</button>`)
    .join(' ');

export function html() {
  return `<div class="terminal ritmo"><h3>Escolha qual dia é hoje</h3>
<p class="botoes" aria-label="Dezembro de 2026">${dias(23)}</p>
<p class="botoes"><label><span lang="ko">큰 주문</span> <input type="number" class="grande" min="1" max="100" value="20"></label></p>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(23, 20))}</pre>
<p class="nota">월 a 금 são de segunda a sexta. A marmita do 회사 só aparece nesses dias, e o pedido de um dia fecha na véspera. Tente o sábado 26 e o dia 30.</p></div>`;
}

export function ligar(peca) {
  const grande = peca.querySelector('.grande');
  let hoje = 23;
  const desenhar = () => {
    const valor = Math.trunc(Number(grande.value));
    for (const botao of peca.querySelectorAll('[data-dia]')) botao.setAttribute('aria-pressed', String(Number(botao.dataset.dia) === hoje));
    peca.querySelector('.programa').textContent = saida(hoje, Number.isFinite(valor) && valor >= 1 ? valor : 20);
  };
  grande.addEventListener('input', desenhar);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-dia]');
    if (botao === null) return;
    hoje = Number(botao.dataset.dia);
    desenhar();
  });
}
