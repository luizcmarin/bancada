// A peça da agenda: a mesma pergunta, sem ordem, na ordem do relógio e na inversa. As linhas são as que o `adivinhe`, o
// `agenda` e a `resposta` da lição escreveram, compilados e rodados em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** O botão em cada língua, o código, a tela e a nota em cada língua. */
const ORDENS = [
  [
    { pt: 'Sem pedir ordem', ko: '순서 없이' },
    '찾음!의 각 약속에 대해',
    '14시 지수\n10시 영희\n16시 수아',
    { pt: 'Na ordem em que foram anotados: a Jisu foi a primeira.', ko: '적은 순서로 와요. 지수가 첫 번째였어요.' },
  ],
  [{ pt: 'Pela hora', ko: '시간 순서로' }, '목록을 시로 정렬한 것이다', '10시 영희\n14시 지수\n16시 수아', { pt: 'Do menor para o maior: a ordem do relógio.', ko: '작은 것부터 큰 것으로요. 시계 순서예요.' }],
  [
    { pt: 'Pela hora, de trás para a frente', ko: '시간 순서를 거꾸로' },
    '목록을 시로 내림차순 정렬한 것이다',
    '16시 수아\n14시 지수\n10시 영희',
    { pt: 'Com 내림차순, a última cliente vem primeiro.', ko: '내림차순이면 마지막 손님이 먼저 와요.' },
  ],
];

const TEXTOS = {
  pt: { titulo: 'Quem vem hoje?', minsu: 'O Minsu não aparece em nenhuma: o horário dele é amanhã, e o filtro o deixou de fora.' },
  ko: { titulo: '오늘 누가 오나요?', minsu: '민수는 어디에도 나오지 않아요. 민수의 예약은 내일이라서, 거르기가 뺐어요.' },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const [, codigo, tela, nota] = ORDENS[1];
  return `<div class="estados agenda"><h3>${TEXTOS[l].titulo}</h3>
<p class="botoes">${ORDENS.map(([rotulo], i) => `<button type="button" data-ordem="${i}" aria-pressed="${i === 1}">${escapar(rotulo[l])}</button>`).join(' ')}</p>
<pre class="programa codigo-da-ordem" lang="ko">${escapar(codigo)}</pre>
<pre class="programa tela" lang="ko" aria-live="polite">${escapar(tela)}</pre>
<p class="nota">${escapar(nota[l])} ${escapar(TEXTOS[l].minsu)}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-ordem]');
    if (botao === null) return;
    const [, codigo, tela, nota] = ORDENS[Number(botao.dataset.ordem)];
    for (const outro of peca.querySelectorAll('[data-ordem]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.codigo-da-ordem').textContent = codigo;
    peca.querySelector('.tela').textContent = tela;
    peca.querySelector('.nota').textContent = `${nota[l]} ${TEXTOS[l].minsu}`;
  });
}
