// A peça da conferência: a mesma lista de testes contra três versões das regras, a certa e duas com um defeito cada. As
// saídas são as que cada versão do `conferir.hmje` escreveu, compilada e rodada em 2026-12-17.

/** Como aparece no botão, o que mudou na regra e a saída. */
const VERSOES = [
  ['A regra certa', 'As tarefas da lição 11, sem mudar nada.', '통과: 영희 외상\n통과: 지수 외상\n통과: 모르는 사람\n통과: 오늘 현금\n통과: 빈 장부\n모두 통과'],
  ['O pagamento somado', 'No 외상잔액, o 갚음 soma em vez de subtrair: 잔액 + 줄.금액.', '실패: 영희 외상, 나온 값 55000, 기대 5000\n통과: 지수 외상\n통과: 모르는 사람\n통과: 오늘 현금\n통과: 빈 장부\n1개 실패'],
  ['O caixa sem o pagamento', 'No 현금, o 갚음 ficou de fora: só 받음 entra no caixa.', '통과: 영희 외상\n통과: 지수 외상\n통과: 모르는 사람\n실패: 오늘 현금, 나온 값 38000, 기대 63000\n통과: 빈 장부\n1개 실패'],
];

export function html() {
  const [, mudou, saida] = VERSOES[0];
  return `<div class="terminal conferir"><h3>Estrague uma regra e veja quem avisa</h3>
<p class="botoes">${VERSOES.map(([rotulo], i) => `<button type="button" data-versao="${i}" aria-pressed="${i === 0}">${rotulo}</button>`).join(' ')}</p>
<p class="nota mudou">${mudou}</p>
<pre class="programa" lang="ko" aria-live="polite">${saida}</pre></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-versao]');
    if (botao === null) return;
    const [, mudou, saida] = VERSOES[Number(botao.dataset.versao)];
    for (const outro of peca.querySelectorAll('[data-versao]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.mudou').textContent = mudou;
    peca.querySelector('.programa').textContent = saida;
  });
}
