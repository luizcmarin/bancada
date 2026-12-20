// A peça do caderno dos consertos: o orçamento de uma obra e as porcentagens do 장부.txt, e as três partes do dinheiro. A conta
// repete a do `규칙.hmje` da lição (a divisão inteira do 선금액 e do 중도금액, e o 잔금액 como o que falta, ou, na primeira ideia, como
// mais uma porcentagem), compilada e rodada em 2026-12-18: com 999999 e 30 e 40, a primeira ideia soma 999997, e a do primo, 999999.

import { escapar } from './janelinha.js';

/** A divisão inteira joga fora o que sobra, como o Math.trunc com números positivos. */
const porcento = (valor, parte) => Math.trunc((valor * parte) / 100);

function partes({ orcamento, sinal, meio, doPrimo }) {
  const primeira = porcento(orcamento, sinal);
  const segunda = porcento(orcamento, meio);
  const ultima = doPrimo ? orcamento - primeira - segunda : porcento(orcamento, 100 - sinal - meio);
  return [primeira, segunda, ultima];
}

function saida(conta) {
  const [primeira, segunda, ultima] = partes(conta);
  const soma = primeira + segunda + ultima;
  const falta = conta.orcamento - soma;
  return [
    `견적 ${conta.orcamento}원`,
    `  선금 ${conta.sinal}%: ${primeira}원`,
    `  중도금 ${conta.meio}%: ${segunda}원`,
    `  잔금${conta.doPrimo ? ', 남은 것' : ` ${100 - conta.sinal - conta.meio}%`}: ${ultima}원`,
    `세 번 합: ${soma}원${falta === 0 ? '' : `, ${falta}원 모자람`}`,
  ].join('\n');
}

const campo = (classe, rotulo, valor, maximo) =>
  `<label><span lang="ko">${rotulo}</span> <input type="number" class="${classe}" min="0" max="${maximo}" value="${valor}"></label>`;

export function html() {
  const conta = { orcamento: 999999, sinal: 30, meio: 40, doPrimo: true };
  return `<div class="terminal ritmo consertos"><h3>Divida a obra em três e some</h3>
<p class="botoes"><button type="button" data-regra="ideia" aria-pressed="false">A primeira ideia: o acerto é uma porcentagem</button> <button type="button" data-regra="primo" aria-pressed="true">A regra do primo: o acerto é o que falta</button></p>
<p class="botoes">${campo('orcamento', '견적', conta.orcamento, 100000000)} ${campo('sinal', '선금 %', conta.sinal, 100)} ${campo('meio', '중도금 %', conta.meio, 100)}</p>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(conta))}</pre>
<p class="nota">모자람 quer dizer "falta". Tente 1.000.000, que divide certinho, e depois 999.999 ou 1.234.567.</p></div>`;
}

export function ligar(peca) {
  let doPrimo = true;
  const ler = (classe, maximo, comeco) => {
    const valor = Math.trunc(Number(peca.querySelector(`.${classe}`).value));
    return Number.isFinite(valor) && valor >= 0 && valor <= maximo ? valor : comeco;
  };
  const desenhar = () => {
    const sinal = ler('sinal', 100, 30);
    const conta = { orcamento: ler('orcamento', 100000000, 999999), sinal, meio: Math.min(ler('meio', 100, 40), 100 - sinal), doPrimo };
    for (const botao of peca.querySelectorAll('[data-regra]')) botao.setAttribute('aria-pressed', String((botao.dataset.regra === 'primo') === doPrimo));
    peca.querySelector('.programa').textContent = saida(conta);
  };
  for (const entrada of peca.querySelectorAll('input')) entrada.addEventListener('input', desenhar);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-regra]');
    if (botao === null) return;
    doPrimo = botao.dataset.regra === 'primo';
    desenhar();
  });
}
