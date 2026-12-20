// A peça da tela que lembra: o campo, o botão e as duas caixas do `추적 대상`. Imita o `lembra` da lição, compilado e rodado
// em 2026-12-18 (as fotos antes.png, digitado.png e depois.png são dele).

import { escapar, janelinha } from './janelinha.js';

const lista = (nomes) => `[${nomes.map((n) => `"${escapar(n)}"`).join(', ')}]`;

const corpo = (nomes) => `<span class="grande">오늘 ${nomes.length}명</span>${nomes.map((n) => `<span>${escapar(n)}</span>`).join('')}
<span class="linha-mini"><input type="text" class="campo-mini" placeholder="14시 지수" aria-label="Novo horário"><button type="button" class="nu" data-acao="추가">추가</button></span>`;

export function html() {
  const nomes = ['10시 영희'];
  return `<div class="janela-viva lembra"><h3>Escreva e aperte 추가</h3>
${janelinha(corpo(nomes))}
<dl class="caixas"><div><dt>추적 대상 손님들</dt><dd class="v-lista" lang="ko">${lista(nomes)}</dd></div><div><dt>추적 대상 새손님</dt><dd class="v-novo" lang="ko">""</dd></div></dl>
<p class="botoes"><button type="button" data-acao="recomecar">Recomeçar</button></p></div>`;
}

export function ligar(peca) {
  let nomes = ['10시 영희'];
  const desenhar = () => {
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(nomes);
    peca.querySelector('.v-lista').textContent = lista(nomes);
    peca.querySelector('.v-novo').textContent = '""';
  };
  peca.addEventListener('input', ({ target }) => {
    if (target.classList.contains('campo-mini')) peca.querySelector('.v-novo').textContent = `"${target.value}"`;
  });
  peca.addEventListener('click', ({ target }) => {
    const acao = target.closest('[data-acao]')?.dataset.acao;
    if (acao === '추가') {
      nomes = [...nomes, peca.querySelector('.campo-mini').value];
      desenhar();
      peca.querySelector('.campo-mini').focus();
    } else if (acao === 'recomecar') {
      nomes = ['10시 영희'];
      desenhar();
    }
  });
}
