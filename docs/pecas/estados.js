// A peça do 종류: o horário da Jisu termina de um dos quatro jeitos, e só um caminho do 경우 acontece. As linhas são as
// que o `combinado.hmje` escreveu para o mesmo horário em cada um dos quatro estados, compilado e rodado em 2026-12-17.

/** O estado, o caminho e a linha da tela. */
const ESTADOS = [
  ['예정', '예정인 경우', '14시 지수: 기다려요'],
  ['끝남', '끝남인 경우', '14시 지수: 끝, 15000원'],
  ['안옴', '안옴인 경우', '14시 지수: 안 왔어요'],
  ['취소', '취소인 경우', '14시 지수: 취소'],
];

/** Na língua: o título, o rótulo de cada botão, o que cada caminho quer dizer e a tradução da linha (o coreano não precisa dela). */
const TEXTOS = {
  pt: {
    titulo: 'Como terminou o horário da Jisu, às 14h?',
    rotulos: ['Marcado', 'Terminado', 'Não veio', 'Cancelado'],
    sentidos: ['ainda vai acontecer', 'aconteceu, e o dinheiro entra', 'a cliente faltou', 'desmarcado antes'],
    traducao: ['“14h, Jisu: esperando”', '“14h, Jisu: terminado, 15.000 won”', '“14h, Jisu: não veio”', '“14h, Jisu: cancelado”'],
  },
  ko: {
    titulo: '14시 지수의 예약은 어떻게 끝났나요?',
    rotulos: ['예정', '끝남', '안옴', '취소'],
    sentidos: ['아직 남았어요', '끝났고, 돈이 들어와요', '손님이 오지 않았어요', '미리 취소했어요'],
    traducao: ['', '', '', ''],
  },
};

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  return `<div class="estados"><h3>${t.titulo}</h3>
<p class="botoes">${t.rotulos.map((rotulo, i) => `<button type="button" data-estado="${i}" aria-pressed="${i === 0}">${rotulo}</button>`).join(' ')}</p>
<ol class="caminhos">${ESTADOS.map(([, caso], i) => `<li${i === 0 ? ' class="vale"' : ''}><code lang="ko">${caso}</code><span>${t.sentidos[i]}</span></li>`).join('')}</ol>
<pre class="programa" lang="ko" aria-live="polite">${ESTADOS[0][2]}</pre>
<p class="nota traducao">${t.traducao[0]}</p></div>`;
}

export function ligar(peca) {
  const t = TEXTOS[peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt'];
  const caminhos = peca.querySelectorAll('.caminhos li');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-estado]');
    if (botao === null) return;
    const escolhido = Number(botao.dataset.estado);
    for (const outro of peca.querySelectorAll('[data-estado]')) outro.setAttribute('aria-pressed', String(outro === botao));
    for (const [i, li] of caminhos.entries()) li.classList.toggle('vale', i === escolhido);
    peca.querySelector('.programa').textContent = ESTADOS[escolhido][2];
    peca.querySelector('.traducao').textContent = t.traducao[escolhido];
  });
}
