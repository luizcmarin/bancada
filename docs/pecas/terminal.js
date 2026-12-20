// A peça do menu: o caderno em miniatura. O leitor escolhe o que digitar e vê o que o programa responde. As respostas são
// as que o `menu.hmje` escreveu, compilado e rodado com cada uma destas entradas em 2026-12-17.

const MENU = ['1. 오늘 손님', '2. 오늘 받은 돈', '번호를 고르세요.'];
/** O que se digita, como aparece no botão, a resposta e a tradução dela. */
const ENTRADAS = [
  ['1', 'Digitar 1', '영희, 민수, 지수', 'Os clientes de hoje.'],
  ['2', 'Digitar 2', '95000원', 'O que entrou hoje.'],
  ['7', 'Digitar 7', '7번은 없어요.', '“Não existe o número 7.” Veio um número, mas não um dos dois.'],
  ['abc', 'Digitar abc', '번호를 읽지 못했어요.', '“Não consegui ler o número.” O que veio não é número: 없음.'],
  ['', 'Só apertar Enter', '번호를 읽지 못했어요.', 'Nada digitado também é 없음, e o programa não quebra.'],
];

export function html() {
  return `<div class="terminal"><h3>O que você digita?</h3>
<pre class="programa" lang="ko" aria-live="polite">${MENU.join('\n')}\n<span class="cursor">▌</span></pre>
<p class="nota traducao">O caderno mostra o menu e espera.</p>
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
    tela.replaceChildren(`${MENU.join('\n')}\n`, eco, `\n${resposta}`);
    traducao.textContent = sentido;
  });
}
