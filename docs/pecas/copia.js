// A peça da cópia: o caderno e a cópia nos três momentos, na primeira e na segunda vez do mesmo dia. As linhas são as que o
// `copia` escreveu, compilado e rodado duas vezes seguidas sobre o caderno da lição 18 em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const VEZES = [
  {
    rotulo: 'A primeira vez do dia',
    linhas: ['사본을 만들었어요: jangbu-2026-12-18.sqlite', '실수한 뒤: 0명', '되살렸어요: 1명'],
    arquivos: [
      ['jangbu.sqlite', 'o caderno: 영희 → ninguém → 영희'],
      ['jangbu-2026-12-18.sqlite', 'a cópia, nova: 영희'],
    ],
    nota: 'A cópia nasce com a Younghee. O acidente a apaga do caderno, e ela volta da cópia.',
  },
  {
    rotulo: 'A segunda vez, no mesmo dia',
    linhas: ['사본을 만들지 못했어요 (코드 14)', '실수한 뒤: 0명', '되살렸어요: 1명'],
    arquivos: [
      ['jangbu.sqlite', 'o caderno: 영희 → ninguém → 영희'],
      ['jangbu-2026-12-18.sqlite', 'a cópia da manhã, intocada: 영희'],
    ],
    nota: 'A cópia de hoje já existe, e a nova não escreve por cima. A Younghee volta da cópia da manhã.',
  },
];

const arquivos = (lista) => lista.map(([nome, conteudo]) => `<div><dt><code>${nome}</code></dt><dd>${escapar(conteudo)}</dd></div>`).join('');

export function html() {
  const [primeira] = VEZES;
  return `<div class="estados copia"><h3>O caderno e a cópia</h3>
<p class="botoes">${VEZES.map(({ rotulo }, i) => `<button type="button" data-vez="${i}" aria-pressed="${i === 0}">${escapar(rotulo)}</button>`).join(' ')}</p>
<dl class="caixas">${arquivos(primeira.arquivos)}</dl>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeira.linhas.join('\n'))}</pre>
<p class="nota">${escapar(primeira.nota)}</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-vez]');
    if (botao === null) return;
    const vez = VEZES[Number(botao.dataset.vez)];
    for (const outro of peca.querySelectorAll('[data-vez]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.caixas').innerHTML = arquivos(vez.arquivos);
    peca.querySelector('.programa').textContent = vez.linhas.join('\n');
    peca.querySelector('.nota').textContent = vez.nota;
  });
}
