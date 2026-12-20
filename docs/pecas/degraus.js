// A peça dos degraus: o caderno da lição 18 aberto pelo programa novo, uma vez e outra, e um computador sem caderno. As linhas
// são as que o `campo` escreveu, compilado e rodado em 2026-12-17: duas vezes sobre o caderno da lição 18, e uma numa pasta vazia.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const SITUACOES = [
  {
    rotulo: 'Abrir o caderno velho',
    degrau: 'nenhum → 판 1',
    tela: '새 칸 1개, 이미 있던 칸 0개\n영희: 전화 없음\n영희: 010-1234-5678',
    nota: 'O caderno não tinha subido nenhum degrau: sobe o 1, e a Younghee ganha a gaveta vazia, que depois recebe o telefone.',
  },
  {
    rotulo: 'Abrir de novo',
    degrau: '판 1 → 판 1',
    tela: '새 칸 0개, 이미 있던 칸 1개\n영희: 010-1234-5678\n영희: 010-1234-5678',
    nota: 'O degrau 1 está anotado no arquivo: o caderno pula, e o telefone continua lá.',
  },
  {
    rotulo: 'Um computador novo',
    degrau: 'sem arquivo → forma da lição 18 → 판 1',
    tela: '새 칸 1개, 이미 있던 칸 0개',
    nota: 'A primeira forma cria a tabela velha, e o degrau 1 a leva até a nova. Não há clientes ainda.',
  },
];

export function html() {
  const [primeira] = SITUACOES;
  return `<div class="estados degraus"><h3>Em que degrau está o caderno?</h3>
<p class="botoes">${SITUACOES.map(({ rotulo }, i) => `<button type="button" data-situacao="${i}" aria-pressed="${i === 0}">${escapar(rotulo)}</button>`).join(' ')}</p>
<dl class="caixas"><div><dt>O degrau</dt><dd class="degrau">${escapar(primeira.degrau)}</dd></div></dl>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeira.tela)}</pre>
<p class="nota">${escapar(primeira.nota)}</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-situacao]');
    if (botao === null) return;
    const situacao = SITUACOES[Number(botao.dataset.situacao)];
    for (const outro of peca.querySelectorAll('[data-situacao]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.degrau').textContent = situacao.degrau;
    peca.querySelector('.programa').textContent = situacao.tela;
    peca.querySelector('.nota').textContent = situacao.nota;
  });
}
