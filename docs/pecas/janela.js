// A peça da primeira janela: a pilha, o espaço e a margem mudam, e a janelinha muda junto. O programa e as fotos da lição
// (janela.png e adivinhe.png) são do `janela` e do `adivinhe`, compilados e rodados em 2026-12-18.

import { escapar, janelinha } from './janelinha.js';

const LINHAS = ['10시 영희', '14시 지수', '16시 수아'];
const ESCOLHAS = {
  pilha: [['수직배치', 'Vertical'], ['수평배치', 'Horizontal']],
  간격: [['4', '4'], ['12', '12'], ['24', '24']],
  패딩: [['0', '0'], ['24', '24']],
};

function codigo({ pilha, 간격, 패딩 }) {
  const linhas = [`        ${pilha}의`, `            간격은 ${간격}이고,`];
  if (pilha === '수직배치') linhas.push('            정렬은 왼쪽이고,');
  linhas.push(`            패딩은 ${패딩}이고,`);
  return linhas.join('\n');
}

function corpo({ pilha, 간격, 패딩 }) {
  const vertical = pilha === '수직배치';
  const estilo = `flex-direction:${vertical ? 'column' : 'row'};align-items:${vertical ? 'flex-start' : 'center'};gap:${Number(간격) * 0.08}rem;padding:${Number(패딩) * 0.08}rem`;
  return `<div class="pilha-mini" style="${estilo}"><span class="grande">오늘</span>${LINHAS.map((l) => `<span>${l}</span>`).join('')}</div>`;
}

const grupo = (nome, opcoes, escolhida) =>
  `<fieldset><legend>${nome === 'pilha' ? 'Pilha' : `<span lang="ko">${nome}</span>`}</legend>${opcoes
    .map(([valor, rotulo]) => `<label><input type="radio" name="${nome}" value="${valor}"${valor === escolhida ? ' checked' : ''}><span>${escapar(rotulo)}</span></label>`)
    .join('')}</fieldset>`;

const INICIO = { pilha: '수직배치', 간격: '12', 패딩: '24' };

export function html() {
  return `<div class="janela-viva"><h3>Caixas dentro de caixas</h3>
${Object.entries(ESCOLHAS).map(([nome, opcoes]) => grupo(nome, opcoes, INICIO[nome])).join('')}
<pre class="programa" lang="ko">${escapar(codigo(INICIO))}</pre>
${janelinha(corpo(INICIO))}
<p class="nota" aria-live="polite">Um embaixo do outro, encostados à esquerda.</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('change', () => {
    const escolha = Object.fromEntries(Object.keys(ESCOLHAS).map((nome) => [nome, peca.querySelector(`input[name="${nome}"]:checked`).value]));
    peca.querySelector('.programa').textContent = codigo(escolha);
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(escolha);
    peca.querySelector('.nota').textContent =
      escolha.pilha === '수직배치'
        ? 'Um embaixo do outro, encostados à esquerda.'
        : 'Um ao lado do outro. Na janela de verdade, a linha fica no meio da altura, porque a pilha ocupa a janela inteira.';
  });
}
