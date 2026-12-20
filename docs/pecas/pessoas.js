// A peça da tela das pessoas: a lista, a busca, a ficha e a pilha de telas ao lado. Imita o `pessoas` da lição, compilado
// e rodado em 2026-12-18 (as fotos lista.png, busca.png, ficha.png e de-volta.png são dele).

import { escapar, janelinha } from './janelinha.js';

const PESSOAS = [
  [1, '영희', '010-1111-2222', '커피는 설탕 없이'],
  [2, '지수', '010-5555-6666', '두피가 예민해요'],
  [3, '수아', '010-7777-8888', '오후만 돼요'],
  [4, '민수', '010-3333-4444', '염색 알레르기 있음'],
];

const lista = (busca) => `<span class="grande">사람</span>
<input type="text" class="campo-mini" placeholder="이름이나 메모로 찾기" aria-label="Buscar" value="${escapar(busca)}">
${PESSOAS.filter(([, nome, , memo]) => busca === '' || nome.includes(busca) || memo.includes(busca))
  .map(([n, nome, tel]) => `<button type="button" class="nu" data-abrir="${n}">${nome}  ${tel}</button>`)
  .join('')}`;

const ficha = (n) => {
  const [, nome, tel, memo] = PESSOAS.find(([numero]) => numero === n);
  return `<button type="button" class="nu" data-voltar>← 사람</button><span class="grande">${nome}</span><span>전화 ${tel}</span><span>${memo}</span>`;
};

const pilha = (aberta) =>
  ['목록화면', ...(aberta === null ? [] : [`상세화면 (번호: ${aberta})`])].map((tela) => `<li lang="ko">${tela}</li>`).join('');

export function html() {
  return `<div class="janela-viva pessoas"><h3>Busque, abra uma ficha e volte</h3>
${janelinha(lista(''))}
<p>A pilha de telas, de baixo para cima:</p><ol class="pilha-de-telas">${pilha(null)}</ol></div>`;
}

export function ligar(peca) {
  let busca = '';
  let aberta = null;
  const corpo = peca.querySelector('.corpo-da-janela');
  const desenhar = () => {
    corpo.innerHTML = aberta === null ? lista(busca) : ficha(aberta);
    peca.querySelector('.pilha-de-telas').innerHTML = pilha(aberta);
  };
  peca.addEventListener('input', ({ target }) => {
    if (!target.classList.contains('campo-mini')) return;
    busca = target.value;
    const posicao = target.selectionStart;
    desenhar();
    const campo = corpo.querySelector('.campo-mini');
    campo.focus();
    campo.setSelectionRange(posicao, posicao);
  });
  peca.addEventListener('click', ({ target }) => {
    const abrir = target.closest('[data-abrir]');
    if (abrir !== null) {
      aberta = Number(abrir.dataset.abrir);
      desenhar();
    } else if (target.closest('[data-voltar]') !== null) {
      aberta = null;
      desenhar();
    }
  });
}
