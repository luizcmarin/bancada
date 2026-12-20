// A peça das duas portas: o mesmo núcleo, a saída da porta de texto e a janela. A saída é a do `가족장부글자` e a janela é a
// foto hoje.png, os dois do projeto `hoje` da lição, rodados na mesma pasta em 2026-12-18.

import { escapar, janelinha } from './janelinha.js';

const LINHAS = [
  [10, '영희', '커트', 30000],
  [14, '지수', '염색', 45000],
  [16, '수아', '커트', 25000],
];
const TEXTO = `${LINHAS.map(([h, n, s, v]) => `${h}시 ${n}: ${s} ${v}원`).join('\n')}\n받을 돈: 100000원`;
const JANELA = `<span class="grande">오늘</span><span>받을 돈 100000원</span>${LINHAS.map(
  ([h, n, s, v]) => `<span class="cartao-mini"><b>${h}시 ${n}</b><small>${s} · ${v}원</small></span>`,
).join('')}`;

const PORTAS = {
  글자: ['O programa de texto, 가족장부글자', `<pre class="programa saida-mini" lang="ko">${escapar(TEXTO)}</pre>`],
  창: ['A janela, 가족장부', janelinha(JANELA)],
};

export function html() {
  return `<div class="janela-viva portas"><h3>Um núcleo, duas portas</h3>
<p class="botoes">${Object.entries(PORTAS).map(([chave, [rotulo]], i) => `<button type="button" data-porta="${chave}" aria-pressed="${i === 1}">${escapar(rotulo)}</button>`).join(' ')}</p>
<div class="nucleo-mini"><b>O núcleo, 장부</b><span lang="ko">그날목록(경로, 날)</span><span lang="ko">받을돈(줄들)</span><small>o mesmo nas duas portas</small></div>
<div class="porta-mini">${PORTAS.창[1]}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-porta]');
    if (botao === null) return;
    for (const outro of peca.querySelectorAll('[data-porta]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.porta-mini').innerHTML = PORTAS[botao.dataset.porta][1];
  });
}
