// A peça do menu: o caderno em miniatura. O leitor escolhe o que digitar e vê o que o programa responde. As respostas são
// as que o `menu.hmje` escreveu, compilado e rodado com cada uma destas entradas em 2026-12-17.

const MENU = ['1. 오늘 손님', '2. 오늘 받은 돈', '번호를 고르세요.'];
/** O que se digita e a resposta do programa; em cada língua, o botão e o que a resposta quer dizer. */
const ENTRADAS = [
  ['1', '영희, 민수, 지수', { pt: ['Digitar 1', 'Os clientes de hoje.'], ko: ['1 입력', '오늘 온 손님이에요.'] }],
  ['2', '95000원', { pt: ['Digitar 2', 'O que entrou hoje.'], ko: ['2 입력', '오늘 받은 돈이에요.'] }],
  [
    '7',
    '7번은 없어요.',
    {
      pt: ['Digitar 7', '“Não existe o número 7.” Veio um número, mas não um dos dois.'],
      ko: ['7 입력', '번호는 왔지만, 메뉴에 있는 둘 중 하나가 아니에요.'],
    },
  ],
  [
    'abc',
    '번호를 읽지 못했어요.',
    {
      pt: ['Digitar abc', '“Não consegui ler o número.” O que veio não é número: 없음.'],
      ko: ['abc 입력', '들어온 것이 숫자가 아니에요. 그래서 없음이에요.'],
    },
  ],
  [
    '',
    '번호를 읽지 못했어요.',
    { pt: ['Só apertar Enter', 'Nada digitado também é 없음, e o programa não quebra.'], ko: ['Enter만 누르기', '아무것도 안 쳐도 없음이에요. 프로그램은 멈추지 않아요.'] },
  ],
];
const TEXTOS = {
  pt: { titulo: 'O que você digita?', espera: 'O caderno mostra o menu e espera.' },
  ko: { titulo: '무엇을 입력할까요?', espera: '장부가 메뉴를 보여 주고 기다려요.' },
};

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  return `<div class="terminal"><h3>${t.titulo}</h3>
<pre class="programa" lang="ko" aria-live="polite">${MENU.join('\n')}\n<span class="cursor">▌</span></pre>
<p class="nota traducao">${t.espera}</p>
<p class="botoes">${ENTRADAS.map(([, , textos], i) => `<button type="button" data-entrada="${i}">${textos[l][0]}</button>`).join(' ')}</p></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const tela = peca.querySelector('.programa');
  const traducao = peca.querySelector('.traducao');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-entrada]');
    if (botao === null) return;
    const [digitado, resposta, textos] = ENTRADAS[Number(botao.dataset.entrada)];
    const eco = document.createElement('b');
    eco.textContent = digitado;
    tela.replaceChildren(`${MENU.join('\n')}\n`, eco, `\n${resposta}`);
    traducao.textContent = textos[l][1];
  });
}
