// A peça do caderno da loja: os cinco pedidos da tia, a regra do atraso (a primeira ideia, "o que não foi enviado", ou a da
// lição, "pago e não enviado") e o botão de enviar de cada um. A conta repete a do `규칙.hmje` da lição (o 늦었나 e o 보내기, com
// o estado olhado antes do código de rastreio), compilada e rodada em 2026-12-18 com o 장부.txt da tia: com 2 dias, a regra da
// lição dá só o 2번, e a primeira ideia dá o 2번 e o 5번.

import { escapar } from './janelinha.js';

/** O número, o cliente, o produto, o estado e os dias desde a última mudança, como no 주문.hmje. */
const PEDIDOS = [
  [1, '준호', '모자', '발송', 1, '6894-1234-5678'],
  [2, '수진', '목도리', '입금', 4, ''],
  [3, '민지', '장갑', '입금', 1, ''],
  [4, '태호', '목도리', '입금전', 2, ''],
  [5, '서연', '모자', '취소', 3, ''],
];
const ESTADOS = { 입금전: 'não pagou', 입금: 'pagou', 발송: 'enviado', 취소: 'cancelado' };
const RECUSAS = { 입금전: '아직 입금 전이에요', 발송: '벌써 보낸 주문이에요', 취소: '취소된 주문이에요' };

const comeco = () => PEDIDOS.map(([numero, cliente, produto, estado, dias, codigo]) => ({ numero, cliente, produto, estado, dias, codigo }));

function atrasado(pedido, { daTia, prazo }) {
  const conta = daTia ? pedido.estado === '입금' : pedido.estado !== '발송';
  return conta && pedido.dias > prazo;
}

/** O 보내기 da lição: o estado primeiro, e só no pedido pago, o código. */
function enviar(pedido, codigo) {
  if (pedido.estado !== '입금') return RECUSAS[pedido.estado];
  if (codigo === '') return '운송장 번호가 없어요';
  Object.assign(pedido, { estado: '발송', dias: 0, codigo });
  return `${pedido.cliente}님, 주문하신 ${pedido.produto}, 오늘 보냈어요. 운송장 번호는 ${codigo}입니다.`;
}

const saida = (pedidos, regra, ultimo) =>
  [
    `[챙길 것] ${regra.daTia ? '입금하고 ' : ''}${regra.prazo}일 넘게 안 보낸 주문`,
    ...pedidos.filter((pedido) => atrasado(pedido, regra)).map(({ numero, cliente, dias }) => `  ${numero}번 ${cliente}: ${dias}일`),
    ...(ultimo === '' ? [] : ['[보내기]', `  ${ultimo}`]),
  ].join('\n');

const linhas = (pedidos, regra) =>
  pedidos
    .map(
      (pedido) => `<tr${atrasado(pedido, regra) ? ' class="marcada"' : ''}><th scope="row">${pedido.numero}번 <span lang="ko">${pedido.cliente}</span></th><td lang="ko">${pedido.produto}</td><td><span lang="ko">${pedido.estado}</span>, ${ESTADOS[pedido.estado]}</td><td>${pedido.dias}</td>
<td class="envio"><input type="text" data-codigo="${pedido.numero}" value="${escapar(pedido.codigo)}" placeholder="운송장 번호" aria-label="O código de rastreio do ${pedido.numero}번"${pedido.estado === '발송' ? ' disabled' : ''}> <button type="button" data-enviar="${pedido.numero}">보내기</button></td></tr>`,
    )
    .join('');

export function html() {
  const regra = { daTia: true, prazo: 2 };
  const pedidos = comeco();
  return `<div class="terminal ritmo loja"><h3>Envie os pedidos e veja o que a regra avisa</h3>
<p class="botoes"><button type="button" data-regra="ideia" aria-pressed="false">A primeira ideia: não enviado</button> <button type="button" data-regra="tia" aria-pressed="true">A regra da tia: pago e não enviado</button></p>
<p class="botoes"><label><span lang="ko">보낼 날</span> <input type="number" class="prazo" min="0" max="30" value="2"></label> <button type="button" class="recomecar">Recomeçar</button></p>
<table class="freguesas"><thead><tr><th scope="col">Pedido</th><th scope="col">O quê</th><th scope="col">Estado</th><th scope="col">Dias</th><th scope="col">Enviar</th></tr></thead><tbody>${linhas(pedidos, regra)}</tbody></table>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(pedidos, regra, ''))}</pre>
<p class="nota">A linha marcada é o pedido que a regra põe no 챙길 것. Tente enviar o 3번 sem código, e o 4번, que ainda não foi pago.</p></div>`;
}

export function ligar(peca) {
  const prazo = peca.querySelector('.prazo');
  let pedidos = comeco();
  let daTia = true;
  let ultimo = '';
  const desenhar = () => {
    const valor = Math.trunc(Number(prazo.value));
    const regra = { daTia, prazo: Number.isFinite(valor) && valor >= 0 ? valor : 2 };
    for (const botao of peca.querySelectorAll('[data-regra]')) botao.setAttribute('aria-pressed', String((botao.dataset.regra === 'tia') === daTia));
    peca.querySelector('tbody').innerHTML = linhas(pedidos, regra);
    peca.querySelector('.programa').textContent = saida(pedidos, regra, ultimo);
  };
  prazo.addEventListener('input', desenhar);
  // O que se digita fica no pedido, para não sumir quando a tabela se redesenha.
  peca.addEventListener('input', ({ target }) => {
    const pedido = pedidos.find(({ numero }) => String(numero) === target.dataset.codigo);
    if (pedido !== undefined && pedido.estado !== '발송') pedido.codigo = target.value;
  });
  peca.addEventListener('click', ({ target }) => {
    const regra = target.closest('[data-regra]');
    const envio = target.closest('[data-enviar]');
    if (regra !== null) daTia = regra.dataset.regra === 'tia';
    else if (envio !== null) {
      const pedido = pedidos.find(({ numero }) => String(numero) === envio.dataset.enviar);
      ultimo = `${pedido.numero}번: ${enviar(pedido, pedido.codigo.trim())}`;
    } else if (target.closest('.recomecar') !== null) {
      pedidos = comeco();
      ultimo = '';
    } else return;
    desenhar();
  });
}
