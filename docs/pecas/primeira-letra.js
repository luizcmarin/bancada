// A peça da busca pela primeira letra: o leitor escolhe o que digitar e vê, nome por nome, o texto em que a busca olha, o
// 첫소리 e o 민글, e quem é achado. As colunas são as que o `peca.hmje` da aula R5 escreveu para cada nome, e a linha de
// baixo a que o `busca.hmje` escreveu para cada busca, compilados e rodados em 2026-12-18.

const NOMES = [
  ['김영희', 'ㄱㅇㅎ', '김영희'],
  ['이민수', 'ㅇㅁㅅ', '이민수'],
  ['김지수', 'ㄱㅈㅅ', '김지수'],
  ['정영호', 'ㅈㅇㅎ', '정영호'],
  ['João da Conceição', 'João da Conceição', 'joao da conceicao'],
  ['Maria José', 'Maria José', 'maria jose'],
];
const BUSCAS = [
  ['ㄱㅇㅎ', 'ㄱㅇㅎ → 김영희'],
  ['ㅇㅎ', 'ㅇㅎ → 김영희, 정영호'],
  ['ㄱ', 'ㄱ → 김영희, 김지수'],
  ['joao', 'joao → João da Conceição'],
  ['CONCEICAO', 'CONCEICAO → João da Conceição'],
  ['ㅂ', 'ㅂ → 없어요'],
];
const COMECO = 0;

/** Quem a saída gravada achou, e por qual dos dois caminhos: o 첫소리 ou o 민글. */
function linhas(indice) {
  const [busca, saida] = BUSCAS[indice];
  const achados = saida.split(' → ')[1].split(', ');
  const lisa = busca.toLowerCase();
  return NOMES.map(([nome, primeira, sem]) => {
    const achou = achados.includes(nome);
    const como = !achou ? '' : primeira.includes(busca) ? 'pelo 첫소리' : `pelo 민글: “${lisa}” está em “${sem}”`;
    return `<tr${achou ? ' class="achou"' : ''}><th scope="row" lang="ko">${nome}</th><td lang="ko">${primeira}</td><td>${sem}</td><td>${achou ? `achou, ${como}` : '–'}</td></tr>`;
  }).join('');
}

const corpo = (indice) =>
  `<div class="tabela"><table><thead><tr><th scope="col">O nome</th><th scope="col">첫소리</th><th scope="col">민글</th><th scope="col">A busca</th></tr></thead><tbody>${linhas(indice)}</tbody></table></div>
<pre class="programa" lang="ko">${BUSCAS[indice][1]}</pre>`;

export function html() {
  return `<div class="primeira-letra"><h3>O que a mãe digita na busca?</h3>
<p class="botoes" role="group" aria-label="O que se digita">${BUSCAS.map(
    ([busca], i) => `<button type="button" lang="ko" data-indice="${i}" aria-pressed="${i === COMECO}">${busca}</button>`,
  ).join(' ')}</p>
<div class="resultado" aria-live="polite">${corpo(COMECO)}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-indice]');
    if (botao === null) return;
    for (const outro of peca.querySelectorAll('[data-indice]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.resultado').innerHTML = corpo(Number(botao.dataset.indice));
  });
}
