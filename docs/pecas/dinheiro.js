// A peça da tela do dinheiro: as três vistas e a conta de cada barra. Os números são os do `dinheiro` da lição, compilado e
// rodado em 2026-12-18 (as fotos dia.png, semana.png e mes.png), conferidos pela mesma conta fora do programa.

import { janelinha } from './janelinha.js';

const VISTAS = {
  일: [['12/12', 30000], ['12/13', 0], ['12/14', 35000], ['12/15', 60000], ['12/16', 40000], ['12/17', 65000], ['12/18', 45000]],
  주: [['11/21~', 275000], ['11/28~', 290000], ['12/05~', 305000], ['12/12~', 275000]],
  월: [['10월', 1320000], ['11월', 1260000], ['12월', 785000]],
};

const largura = (valor, maior) => Math.floor((valor * 240) / maior);

const corpo = (vista) => {
  const linhas = VISTAS[vista];
  const maior = Math.max(...linhas.map(([, v]) => v));
  return `<span class="grande">받은 돈</span>
<span class="linha-mini">${Object.keys(VISTAS)
    .map((v) => `<button type="button" class="botao-mini${v === vista ? '' : ' apagado'}" data-vista="${v}" aria-pressed="${v === vista}">${v}</button>`)
    .join('')}</span>
${linhas
  .map(
    ([nome, valor], i) =>
      `<button type="button" class="nu linha-mini barra-linha" data-barra="${i}"><span class="rotulo-mini">${nome}</span>${
        valor > 0 ? `<span class="barra-mini" style="width: ${(largura(valor, maior) / 240) * 12}rem"></span>` : ''
      }<span>${valor}원</span></button>`,
  )
  .join('')}`;
};

const conta = (vista, i) => {
  const linhas = VISTAS[vista];
  const maior = Math.max(...linhas.map(([, v]) => v));
  const [nome, valor] = linhas[i];
  if (valor === 0) return `${nome}: 0원, e nenhuma barra (o 만약 줄.금액 > 0 não deixa desenhar)`;
  return `${nome}: ${valor} × 240 ÷ ${maior} = ${largura(valor, maior)}`;
};

export function html() {
  return `<div class="janela-viva dinheiro"><h3>Troque a vista e aperte uma barra</h3>
${janelinha(corpo('일'))}
<p class="conta-da-barra">Aperte uma barra para ver a conta da largura.</p></div>`;
}

export function ligar(peca) {
  let vista = '일';
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-vista]');
    const barra = target.closest('[data-barra]');
    if (botao !== null) {
      vista = botao.dataset.vista;
      peca.querySelector('.corpo-da-janela').innerHTML = corpo(vista);
      peca.querySelector('.conta-da-barra').textContent = 'Aperte uma barra para ver a conta da largura.';
    } else if (barra !== null) {
      peca.querySelector('.conta-da-barra').textContent = conta(vista, Number(barra.dataset.barra));
    }
  });
}
