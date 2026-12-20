// A peça do 종류: o horário da Jisu termina de um dos quatro jeitos, e só um caminho do 경우 acontece. As linhas são as
// que o `combinado.hmje` escreveu para o mesmo horário em cada um dos quatro estados, compilado e rodado em 2026-12-17.

/** O estado, como aparece no botão, o caminho, o que ele quer dizer e a linha da tela. */
const ESTADOS = [
  ['예정', 'Marcado', '예정인 경우', 'ainda vai acontecer', '14시 지수: 기다려요'],
  ['끝남', 'Terminado', '끝남인 경우', 'aconteceu, e o dinheiro entra', '14시 지수: 끝, 15000원'],
  ['안옴', 'Não veio', '안옴인 경우', 'a cliente faltou', '14시 지수: 안 왔어요'],
  ['취소', 'Cancelado', '취소인 경우', 'desmarcado antes', '14시 지수: 취소'],
];
const TRADUCAO = ['“14h, Jisu: esperando”', '“14h, Jisu: terminado, 15.000 won”', '“14h, Jisu: não veio”', '“14h, Jisu: cancelado”'];

export function html() {
  return `<div class="estados"><h3>Como terminou o horário da Jisu, às 14h?</h3>
<p class="botoes">${ESTADOS.map(([, rotulo], i) => `<button type="button" data-estado="${i}" aria-pressed="${i === 0}">${rotulo}</button>`).join(' ')}</p>
<ol class="caminhos">${ESTADOS.map(([, , caso, sentido], i) => `<li${i === 0 ? ' class="vale"' : ''}><code lang="ko">${caso}</code><span>${sentido}</span></li>`).join('')}</ol>
<pre class="programa" lang="ko" aria-live="polite">${ESTADOS[0][4]}</pre>
<p class="nota traducao">${TRADUCAO[0]}</p></div>`;
}

export function ligar(peca) {
  const caminhos = peca.querySelectorAll('.caminhos li');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-estado]');
    if (botao === null) return;
    const escolhido = Number(botao.dataset.estado);
    for (const outro of peca.querySelectorAll('[data-estado]')) outro.setAttribute('aria-pressed', String(outro === botao));
    for (const [i, li] of caminhos.entries()) li.classList.toggle('vale', i === escolhido);
    peca.querySelector('.programa').textContent = ESTADOS[escolhido][4];
    peca.querySelector('.traducao').textContent = TRADUCAO[escolhido];
  });
}
