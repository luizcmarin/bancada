// A peça da busca: o leitor escolhe o que procurar e vê o que o caderno acha. As respostas são as que o `busca.hmje`
// escreveu, compilado e rodado com cada uma destas entradas em 2026-12-17.

const PERGUNTA = '무엇을 찾을까요?';
/** O que se digita, como aparece no botão, a resposta e o que ela quer dizer. */
const ENTRADAS = [
  ['염색', '염색 (tintura)', '영희: 염색은 7번, 30분\n수아: 염색 알레르기 있음', 'Duas anotações. A segunda é a mais importante: a Suah tem alergia.'],
  ['예민', '예민 (sensível)', '지수: 두피가 예민해요', 'Basta um pedaço da palavra: 예민 está dentro de 예민해요.'],
  ['목요일', '목요일 (quinta)', '영희: 목요일 오후만 돼요', '“Younghee: só quinta à tarde.”'],
  ['영희', '영희 (um nome)', '찾지 못했어요', '“Não achei.” O nome está na ficha, mas a busca só olha o texto da anotação.'],
  ['', 'Só apertar Enter', '영희: 염색은 7번, 30분\n민수: 커트는 짧게\n지수: 두피가 예민해요\n영희: 목요일 오후만 돼요\n수아: 염색 알레르기 있음', 'Nada digitado é um texto vazio, e o vazio está dentro de qualquer texto: vem tudo.'],
];

export function html() {
  return `<div class="terminal"><h3>O que você procura?</h3>
<pre class="programa" lang="ko" aria-live="polite">${PERGUNTA}\n<span class="cursor">▌</span></pre>
<p class="nota traducao">O caderno pergunta “o que procuro?” e espera.</p>
<p class="botoes">${ENTRADAS.map(([, rotulo], i) => `<button type="button" data-entrada="${i}">${rotulo}</button>`).join(' ')}</p></div>`;
}

export function ligar(peca) {
  const tela = peca.querySelector('.programa');
  const traducao = peca.querySelector('.traducao');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-entrada]');
    if (botao === null) return;
    const [digitado, , resposta, sentido] = ENTRADAS[Number(botao.dataset.entrada)];
    const eco = document.createElement('b');
    eco.textContent = digitado;
    tela.replaceChildren(`${PERGUNTA}\n`, eco, `\n${resposta}`);
    traducao.textContent = sentido;
  });
}
