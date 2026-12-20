// As palavras da casa: o leitor toca num dos quatro 수식어 da temporada e vê onde ele mora no projeto, se precisa de 공개 e se
// atravessa o 가져온다. O desenho é o da peça do projeto (lição 13). O que ela diz foi provado na beta 3, em 2026-12-18, com o
// projeto da lição.

/** O 수식어, o tipo dele, onde mora e o que acontece quando o 글자 o usa vindo do 말. */
const PALAVRAS = [
  ['장부를 넘기며', 'O de repetição (lição 44)', 'Mora no 말. Sem 공개: a gramática não prevê, e com ele a mensagem fala de parêntese.', 'Viaja. O 글자 diz 말을 가져온다, e as listas dele viram a página.'],
  ['바뀜 기록', 'O de tipo (lição 46)', 'Mora no 말, com 공개 na frente, como a biblioteca faz com os dela.', 'Viaja, com o 공개. Sem ele, o 글자 recebe “모듈 접근 거부”, com um nome que você não escreveu.'],
  ['지키는 칸', 'O de guarda (lição 47)', 'Mora no 말. Sem 공개, como o de repetição.', 'Viaja. O fiado do 글자 continua parando no zero.'],
  ['장부에 기록', 'O de função (lição 45)', 'Mora no 글자, no mesmo arquivo das tarefas de dinheiro que o usam.', 'Na beta 3, ainda não viaja: vindo do 말, o cabeçalho do 받기 não o reconhece, mesmo com 공개 e 가져온다.'],
];

export function html() {
  const [nome, tipo, mora, viaja] = PALAVRAS[0];
  return `<div class="projeto"><h3>Toque numa palavra da casa</h3>
<ul class="arvore" lang="ko">${PALAVRAS.map(([palavra], i) => `<li><button type="button" data-palavra="${i}" aria-pressed="${i === 0}"><code>${palavra}</code></button></li>`).join('')}</ul>
<div class="engrenagem" aria-live="polite"><p class="entra"><small>수식어</small><code lang="ko">${nome}</code></p>
<p class="dentro"><small>${tipo}</small><span>${mora}</span></p>
<p class="sai"><small>Vindo de outro módulo</small><span>${viaja}</span></p></div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-palavra]');
    if (botao === null) return;
    const [nome, tipo, mora, viaja] = PALAVRAS[Number(botao.dataset.palavra)];
    for (const outro of peca.querySelectorAll('[data-palavra]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.entra code').textContent = nome;
    peca.querySelector('.dentro small').textContent = tipo;
    peca.querySelector('.dentro span').textContent = mora;
    peca.querySelector('.sai span').textContent = viaja;
  });
}
