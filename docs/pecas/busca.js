// A peça da busca: o leitor escolhe o que procurar e vê o que o caderno acha. As respostas são as que o `busca.hmje`
// escreveu, compilado e rodado com cada uma destas entradas em 2026-12-17.

const PERGUNTA = '무엇을 찾을까요?';
/** O que se digita, o botão e o sentido em cada língua, e a resposta. */
const ENTRADAS = [
  [
    '염색',
    { pt: '염색 (tintura)', ko: '염색' },
    '영희: 염색은 7번, 30분\n수아: 염색 알레르기 있음',
    { pt: 'Duas anotações. A segunda é a mais importante: a Suah tem alergia.', ko: '메모 두 개예요. 더 중요한 건 두 번째예요. 수아는 알레르기가 있어요.' },
  ],
  [
    '예민',
    { pt: '예민 (sensível)', ko: '예민' },
    '지수: 두피가 예민해요',
    { pt: 'Basta um pedaço da palavra: 예민 está dentro de 예민해요.', ko: '낱말의 한 조각이면 돼요. 예민해요 안에 예민이 들어 있어요.' },
  ],
  ['목요일', { pt: '목요일 (quinta)', ko: '목요일' }, '영희: 목요일 오후만 돼요', { pt: '“Younghee: só quinta à tarde.”', ko: '날짜가 아닌 글도 똑같이 찾아요.' }],
  [
    '영희',
    { pt: '영희 (um nome)', ko: '영희' },
    '찾지 못했어요',
    { pt: '“Não achei.” O nome está na ficha, mas a busca só olha o texto da anotação.', ko: '이름은 카드에 있지만, 찾기는 메모의 글만 봐요.' },
  ],
  [
    '',
    { pt: 'Só apertar Enter', ko: 'Enter만 누르기' },
    '영희: 염색은 7번, 30분\n민수: 커트는 짧게\n지수: 두피가 예민해요\n영희: 목요일 오후만 돼요\n수아: 염색 알레르기 있음',
    {
      pt: 'Nada digitado é um texto vazio, e o vazio está dentro de qualquer texto: vem tudo.',
      ko: '아무것도 안 쓰면 빈 글이에요. 빈 글은 어떤 글 안에도 들어 있어서, 모두 나와요.',
    },
  ],
];

const TEXTOS = {
  pt: { titulo: 'O que você procura?', espera: 'O caderno pergunta “o que procuro?” e espera.' },
  ko: { titulo: '무엇을 찾나요?', espera: '장부가 묻고 기다려요.' },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const l = lingua(qual);
  return `<div class="terminal"><h3>${TEXTOS[l].titulo}</h3>
<pre class="programa" lang="ko" aria-live="polite">${PERGUNTA}\n<span class="cursor">▌</span></pre>
<p class="nota traducao">${TEXTOS[l].espera}</p>
<p class="botoes">${ENTRADAS.map(([, rotulo], i) => `<button type="button" data-entrada="${i}">${rotulo[l]}</button>`).join(' ')}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  const tela = peca.querySelector('.programa');
  const traducao = peca.querySelector('.traducao');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-entrada]');
    if (botao === null) return;
    const [digitado, , resposta, sentido] = ENTRADAS[Number(botao.dataset.entrada)];
    const eco = document.createElement('b');
    eco.textContent = digitado;
    tela.replaceChildren(`${PERGUNTA}\n`, eco, `\n${resposta}`);
    traducao.textContent = sentido[l];
  });
}
