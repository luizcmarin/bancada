// A peça da agenda: a mesma pergunta, sem ordem, na ordem do relógio e na inversa. As linhas são as que o `adivinhe`, o
// `agenda` e a `resposta` da lição escreveram, compilados e rodados em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const ORDENS = [
  ['Sem pedir ordem', '찾음!의 각 약속에 대해', '14시 지수\n10시 영희\n16시 수아', 'Na ordem em que foram anotados: a Jisu foi a primeira.'],
  ['Pela hora', '목록을 시로 정렬한 것이다', '10시 영희\n14시 지수\n16시 수아', 'Do menor para o maior: a ordem do relógio.'],
  ['Pela hora, de trás para a frente', '목록을 시로 내림차순 정렬한 것이다', '16시 수아\n14시 지수\n10시 영희', 'Com 내림차순, a última cliente vem primeiro.'],
];

export function html() {
  const [, codigo, tela, nota] = ORDENS[1];
  return `<div class="estados agenda"><h3>Quem vem hoje?</h3>
<p class="botoes">${ORDENS.map(([rotulo], i) => `<button type="button" data-ordem="${i}" aria-pressed="${i === 1}">${escapar(rotulo)}</button>`).join(' ')}</p>
<pre class="programa codigo-da-ordem" lang="ko">${escapar(codigo)}</pre>
<pre class="programa tela" lang="ko" aria-live="polite">${escapar(tela)}</pre>
<p class="nota">${escapar(nota)} O Minsu não aparece em nenhuma: o horário dele é amanhã, e o filtro o deixou de fora.</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-ordem]');
    if (botao === null) return;
    const [, codigo, tela, nota] = ORDENS[Number(botao.dataset.ordem)];
    for (const outro of peca.querySelectorAll('[data-ordem]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.codigo-da-ordem').textContent = codigo;
    peca.querySelector('.tela').textContent = tela;
    peca.querySelector('.nota').textContent = `${nota} O Minsu não aparece em nenhuma: o horário dele é amanhã, e o filtro o deixou de fora.`;
  });
}
