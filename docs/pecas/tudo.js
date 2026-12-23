// A peça do tudo ou nada: a mesma queda de luz no horário da Jisu, com o 거래 e sem ele. As linhas são as que o `tudo` e o
// `adivinhe` da lição escreveram, compilados e rodados em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const ACONTECE = [
  ['끝내기오류.정전으로 실패한다', { pt: 'a luz cai aqui', ko: '여기서 전기가 나가요' }],
  ['돈기록들에 추가할 행의 …', { pt: 'nunca chega a acontecer', ko: '끝내 일어나지 않아요' }],
];

const JEITOS = [
  {
    rotulo: { pt: 'Com o 거래', ko: '거래와 함께' },
    caminhos: [['약속들을 줄로 수정할 때 … 끝남', { pt: 'gravou, e foi desfeita', ko: '적었다가, 되돌렸어요' }], ...ACONTECE],
    tela: '영희: 끝, 30000원 받음\n지수: 정전! 되돌렸어요\n10시 영희: 끝남\n14시 지수: 예정\n받은 돈: 30000원',
    nota: {
      pt: 'A Jisu continua marcada, e o caixa não tem o dinheiro dela: nada ficou pela metade.',
      ko: '지수는 그대로 예정이고, 현금에는 지수의 돈이 없어요. 반쯤 남은 건 없어요.',
    },
  },
  {
    rotulo: { pt: 'Sem o 거래', ko: '거래 없이' },
    caminhos: [['약속들을 줄로 수정할 때 … 끝남', { pt: 'gravou, e ficou', ko: '적었고, 남았어요' }], ...ACONTECE],
    tela: '영희: 끝, 30000원 받음\n지수: 정전! 되돌렸어요\n10시 영희: 끝남\n14시 지수: 끝남\n받은 돈: 30000원',
    nota: {
      pt: 'A Jisu aparece terminada, e os 15.000 dela não estão no caixa. A tela diz “desfeito”, mas nada foi desfeito.',
      ko: '지수는 끝난 걸로 나오는데, 15,000원은 현금에 없어요. 화면은 “되돌렸어요”라고 하지만, 되돌린 건 없어요.',
    },
  },
];

const TITULOS = { pt: 'A luz cai no meio do horário da Jisu', ko: '지수의 예약 중간에 전기가 나가요' };

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

const caminhos = (lista, l) =>
  lista.map(([codigo, sentido], i) => `<li${i === 1 ? ' class="vale"' : ''}><code lang="ko">${escapar(codigo)}</code><span>${escapar(sentido[l])}</span></li>`).join('');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const [primeiro] = JEITOS;
  return `<div class="estados tudo"><h3>${TITULOS[l]}</h3>
<p class="botoes">${JEITOS.map(({ rotulo }, i) => `<button type="button" data-jeito="${i}" aria-pressed="${i === 0}">${escapar(rotulo[l])}</button>`).join(' ')}</p>
<ol class="caminhos">${caminhos(primeiro.caminhos, l)}</ol>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeiro.tela)}</pre>
<p class="nota">${escapar(primeiro.nota[l])}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-jeito]');
    if (botao === null) return;
    const jeito = JEITOS[Number(botao.dataset.jeito)];
    for (const outro of peca.querySelectorAll('[data-jeito]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.caminhos').innerHTML = caminhos(jeito.caminhos, l);
    peca.querySelector('.programa').textContent = jeito.tela;
    peca.querySelector('.nota').textContent = jeito.nota[l];
  });
}
