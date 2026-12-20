// A peça das peças vestidas: o mesmo botão e os mesmos cartões, com e sem a roupa. As cores e os textos são os do `pecas`
// da lição, compilado e rodado em 2026-12-18 (antes.png, por-cima.png e depois.png).

import { janelinha } from './janelinha.js';

const CLIENTES = [
  [10, '영희', '커피는 설탕 없이'],
  [14, '지수', '두피가 예민해요'],
  [16, '수아', '오후만 돼요'],
];

const corpo = (vestida, vez) =>
  `<span class="grande">오늘</span>${CLIENTES.map(
    ([hora, nome, memo], i) =>
      `<span class="${vestida ? `cartao-mini${i === vez ? ' vez' : ''}` : 'sem-roupa'}"><b>${hora}시 ${nome}</b><small>${memo}</small></span>`,
  ).join('')}<button type="button" class="${vestida ? 'botao-mini' : 'nu'}" data-acao="proxima">다음 손님</button>`;

export function html() {
  return `<div class="janela-viva vestir"><h3>A mesma peça, com e sem roupa</h3>
<fieldset><legend>Roupa</legend><label><input type="radio" name="roupa" value="sem"><span>Sem</span></label><label><input type="radio" name="roupa" value="com" checked><span>Com</span></label></fieldset>
${janelinha(corpo(true, 0))}
<p class="nota" aria-live="polite">É a vez da Younghee.</p></div>`;
}

export function ligar(peca) {
  let vez = 0;
  const NOMES = ['da Younghee', 'da Jisu', 'da Sua'];
  const desenhar = () => {
    const vestida = peca.querySelector('input[name="roupa"]:checked').value === 'com';
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(vestida, vez);
    peca.querySelector('.nota').textContent = vestida
      ? vez < 3
        ? `É a vez ${NOMES[vez]}.`
        : 'Depois da Sua, nenhum cartão fica verde: o 지금 passou de 2.'
      : 'Sem roupa, o botão é só um texto, e a vez não aparece: nada diz quem é a próxima.';
  };
  peca.addEventListener('change', desenhar);
  peca.addEventListener('click', ({ target }) => {
    if (target.closest('[data-acao="proxima"]') === null) return;
    vez += 1;
    desenhar();
  });
}
