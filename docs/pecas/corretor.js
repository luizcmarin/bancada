// A peça do caderno do corretor: o dia de hoje e o 알림 do 장부.txt, e os contratos que vencem dentro dele. A conta repete a do
// `규칙.hmje` da lição (os dias que faltam são o 만기 menos hoje; a regra da tia pede de 0 ao 알림, e a primeira ideia, só até o
// 알림), compilada e rodada em 2026-12-18: em 2026-12-23 com 90, a primeira ideia mostra também 수아, com -22일 남음.

import { escapar } from './janelinha.js';

/** O 날짜일수 da HMJE: os dias desde 1970-01-01. */
const dias = (ano, mes, dia) => Date.UTC(ano, mes - 1, dia) / 86400000;

/** O 날글 da lição, "%Y.%m.%d", sem Intl. */
function data(numero) {
  const dia = new Date(numero * 86400000);
  const dois = (valor) => String(valor).padStart(2, '0');
  return `${dia.getUTCFullYear()}.${dois(dia.getUTCMonth() + 1)}.${dois(dia.getUTCDate())}`;
}

const CONTRATOS = [
  { nome: '서준', endereco: '망원동 빌라 2층', fim: dias(2027, 2, 10) },
  { nome: '민지', endereco: '합정동 오피스텔 804호', fim: dias(2027, 3, 23) },
  { nome: '도윤', endereco: '연남동 아파트 1102호', fim: dias(2027, 8, 31) },
  { nome: '수아', endereco: '상수동 원룸 3층', fim: dias(2026, 12, 1) },
];

const HOJE = dias(2026, 12, 23);

function saida({ hoje, alerta, daTia }) {
  const linhas = [`[오늘] ${data(hoje)}`, `[챙길 것] ${alerta}일 안에 만기인 계약`];
  for (const contrato of CONTRATOS) {
    const faltam = contrato.fim - hoje;
    if (faltam <= alerta && (!daTia || faltam >= 0)) linhas.push(`  ${contrato.nome}, ${contrato.endereco}: ${data(contrato.fim)} 만기, ${faltam}일 남음`);
  }
  return linhas.join('\n');
}

/** "2026-12-23", do input de data, em dias; o que não se lê fica no dia da lição. */
function lerDia(texto) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  return partes === null ? HOJE : dias(Number(partes[1]), Number(partes[2]), Number(partes[3]));
}

export function html() {
  return `<div class="terminal ritmo corretor"><h3>Mude o dia de hoje e veja quem vence</h3>
<p class="botoes"><button type="button" data-regra="ideia" aria-pressed="false">A primeira ideia: até o 알림</button> <button type="button" data-regra="tia" aria-pressed="true">A regra da tia: de hoje até o 알림</button></p>
<p class="botoes"><label><span lang="ko">오늘</span> <input type="date" class="hoje" min="2026-01-01" max="2028-12-31" value="2026-12-23"></label> <label><span lang="ko">알림</span> <input type="number" class="alerta" min="0" max="730" value="90"></label></p>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida({ hoje: HOJE, alerta: 90, daTia: true }))}</pre>
<p class="nota">Os quatro contratos da tia: 서준 vence em 2027.02.10, 민지 em 2027.03.23, 도윤 em 2027.08.31, e o de 수아 já venceu, em 2026.12.01. Ande o dia para a frente e veja quem entra e quem sai.</p></div>`;
}

export function ligar(peca) {
  let daTia = true;
  const desenhar = () => {
    const alerta = Math.trunc(Number(peca.querySelector('.alerta').value));
    const conta = { hoje: lerDia(peca.querySelector('.hoje').value), alerta: Number.isFinite(alerta) && alerta >= 0 && alerta <= 730 ? alerta : 90, daTia };
    for (const botao of peca.querySelectorAll('[data-regra]')) botao.setAttribute('aria-pressed', String((botao.dataset.regra === 'tia') === daTia));
    peca.querySelector('.programa').textContent = saida(conta);
  };
  for (const entrada of peca.querySelectorAll('input')) entrada.addEventListener('input', desenhar);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-regra]');
    if (botao === null) return;
    daTia = botao.dataset.regra === 'tia';
    desenhar();
  });
}
