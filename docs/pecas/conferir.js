// A peça da conferência: a mesma lista de testes contra três versões das regras, a certa e duas com um defeito cada. As
// saídas são as que cada versão do `conferir.hmje` escreveu, compilada e rodada em 2026-12-17.

/** Em cada língua, como aparece no botão e o que mudou na regra; e a saída. */
const VERSOES = [
  [
    { pt: ['A regra certa', 'As tarefas da lição 11, sem mudar nada.'], ko: ['맞는 규칙', '11강의 일 그대로예요.'] },
    '통과: 영희 외상\n통과: 지수 외상\n통과: 모르는 사람\n통과: 오늘 현금\n통과: 빈 장부\n모두 통과',
  ],
  [
    {
      pt: ['O pagamento somado', 'No 외상잔액, o 갚음 soma em vez de subtrair: 잔액 + 줄.금액.'],
      ko: ['더해 버린 갚음', '외상잔액에서 갚음을 빼지 않고 더해요. 잔액 + 줄.금액.'],
    },
    '실패: 영희 외상, 나온 값 55000, 기대 5000\n통과: 지수 외상\n통과: 모르는 사람\n통과: 오늘 현금\n통과: 빈 장부\n1개 실패',
  ],
  [
    {
      pt: ['O caixa sem o pagamento', 'No 현금, o 갚음 ficou de fora: só 받음 entra no caixa.'],
      ko: ['갚음이 빠진 현금', '현금에서 갚음이 빠졌어요. 받음만 현금에 들어가요.'],
    },
    '통과: 영희 외상\n통과: 지수 외상\n통과: 모르는 사람\n실패: 오늘 현금, 나온 값 38000, 기대 63000\n통과: 빈 장부\n1개 실패',
  ],
];

const TITULOS = { pt: 'Estrague uma regra e veja quem avisa', ko: '규칙을 망가뜨리고 누가 알려 주는지 보세요' };

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const [textos, saida] = VERSOES[0];
  return `<div class="terminal conferir"><h3>${TITULOS[l]}</h3>
<p class="botoes">${VERSOES.map(([t], i) => `<button type="button" data-versao="${i}" aria-pressed="${i === 0}">${t[l][0]}</button>`).join(' ')}</p>
<p class="nota mudou">${textos[l][1]}</p>
<pre class="programa" lang="ko" aria-live="polite">${saida}</pre></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-versao]');
    if (botao === null) return;
    const [textos, saida] = VERSOES[Number(botao.dataset.versao)];
    for (const outro of peca.querySelectorAll('[data-versao]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.mudou').textContent = textos[l][1];
    peca.querySelector('.programa').textContent = saida;
  });
}
