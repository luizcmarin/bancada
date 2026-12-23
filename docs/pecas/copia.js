// A peça da cópia: o caderno e a cópia nos três momentos, na primeira e na segunda vez do mesmo dia. As linhas são as que o
// `copia` escreveu, compilado e rodado duas vezes seguidas sobre o caderno da lição 18 em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const CADERNO = ['jangbu.sqlite', { pt: 'o caderno: 영희 → ninguém → 영희', ko: '장부: 영희 → 아무도 없음 → 영희' }];

const VEZES = [
  {
    rotulo: { pt: 'A primeira vez do dia', ko: '그날 처음' },
    linhas: ['사본을 만들었어요: jangbu-2026-12-18.sqlite', '실수한 뒤: 0명', '되살렸어요: 1명'],
    arquivos: [CADERNO, ['jangbu-2026-12-18.sqlite', { pt: 'a cópia, nova: 영희', ko: '새 사본: 영희' }]],
    nota: {
      pt: 'A cópia nasce com a Younghee. O acidente a apaga do caderno, e ela volta da cópia.',
      ko: '사본은 영희와 함께 태어나요. 사고가 장부에서 영희를 지우고, 영희는 사본에서 돌아와요.',
    },
  },
  {
    rotulo: { pt: 'A segunda vez, no mesmo dia', ko: '같은 날 두 번째' },
    linhas: ['사본을 만들지 못했어요 (코드 14)', '실수한 뒤: 0명', '되살렸어요: 1명'],
    arquivos: [CADERNO, ['jangbu-2026-12-18.sqlite', { pt: 'a cópia da manhã, intocada: 영희', ko: '손대지 않은 아침의 사본: 영희' }]],
    nota: {
      pt: 'A cópia de hoje já existe, e a nova não escreve por cima. A Younghee volta da cópia da manhã.',
      ko: '오늘의 사본이 이미 있어서, 새것은 덮어쓰지 않아요. 영희는 아침의 사본에서 돌아와요.',
    },
  },
];

const TITULOS = { pt: 'O caderno e a cópia', ko: '장부와 사본' };

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

const arquivos = (lista, l) => lista.map(([nome, conteudo]) => `<div><dt><code>${nome}</code></dt><dd>${escapar(conteudo[l])}</dd></div>`).join('');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const [primeira] = VEZES;
  return `<div class="estados copia"><h3>${TITULOS[l]}</h3>
<p class="botoes">${VEZES.map(({ rotulo }, i) => `<button type="button" data-vez="${i}" aria-pressed="${i === 0}">${escapar(rotulo[l])}</button>`).join(' ')}</p>
<dl class="caixas">${arquivos(primeira.arquivos, l)}</dl>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeira.linhas.join('\n'))}</pre>
<p class="nota">${escapar(primeira.nota[l])}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-vez]');
    if (botao === null) return;
    const vez = VEZES[Number(botao.dataset.vez)];
    for (const outro of peca.querySelectorAll('[data-vez]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.caixas').innerHTML = arquivos(vez.arquivos, l);
    peca.querySelector('.programa').textContent = vez.linhas.join('\n');
    peca.querySelector('.nota').textContent = vez.nota[l];
  });
}
