// A peça do tudo ou nada: a mesma queda de luz no horário da Jisu, com o 거래 e sem ele. As linhas são as que o `tudo` e o
// `adivinhe` da lição escreveram, compilados e rodados em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const JEITOS = [
  {
    rotulo: 'Com o 거래',
    caminhos: [
      ['약속들을 줄로 수정할 때 … 끝남', 'gravou, e foi desfeita'],
      ['끝내기오류.정전으로 실패한다', 'a luz cai aqui'],
      ['돈기록들에 추가할 행의 …', 'nunca chega a acontecer'],
    ],
    tela: '영희: 끝, 30000원 받음\n지수: 정전! 되돌렸어요\n10시 영희: 끝남\n14시 지수: 예정\n받은 돈: 30000원',
    nota: 'A Jisu continua marcada, e o caixa não tem o dinheiro dela: nada ficou pela metade.',
  },
  {
    rotulo: 'Sem o 거래',
    caminhos: [
      ['약속들을 줄로 수정할 때 … 끝남', 'gravou, e ficou'],
      ['끝내기오류.정전으로 실패한다', 'a luz cai aqui'],
      ['돈기록들에 추가할 행의 …', 'nunca chega a acontecer'],
    ],
    tela: '영희: 끝, 30000원 받음\n지수: 정전! 되돌렸어요\n10시 영희: 끝남\n14시 지수: 끝남\n받은 돈: 30000원',
    nota: 'A Jisu aparece terminada, e os 15.000 dela não estão no caixa. A tela diz “desfeito”, mas nada foi desfeito.',
  },
];

const caminhos = (lista) => lista.map(([codigo, sentido], i) => `<li${i === 1 ? ' class="vale"' : ''}><code lang="ko">${escapar(codigo)}</code><span>${escapar(sentido)}</span></li>`).join('');

export function html() {
  const [primeiro] = JEITOS;
  return `<div class="estados tudo"><h3>A luz cai no meio do horário da Jisu</h3>
<p class="botoes">${JEITOS.map(({ rotulo }, i) => `<button type="button" data-jeito="${i}" aria-pressed="${i === 0}">${escapar(rotulo)}</button>`).join(' ')}</p>
<ol class="caminhos">${caminhos(primeiro.caminhos)}</ol>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeiro.tela)}</pre>
<p class="nota">${escapar(primeiro.nota)}</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-jeito]');
    if (botao === null) return;
    const jeito = JEITOS[Number(botao.dataset.jeito)];
    for (const outro of peca.querySelectorAll('[data-jeito]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.caminhos').innerHTML = caminhos(jeito.caminhos);
    peca.querySelector('.programa').textContent = jeito.tela;
    peca.querySelector('.nota').textContent = jeito.nota;
  });
}
