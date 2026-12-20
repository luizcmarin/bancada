// A peça do desenho antes do código: o fluxograma de "a freguesa chegou" ao lado da função 손님맞기, que faz o mesmo caminho.
// O leitor escolhe a cliente e avança um passo por vez; acendem juntos a caixa do desenho, a seta por onde passou e a linha do
// código. As linhas de saída são as que o `atender.hmje` da lição escreveu, compilado e rodado em 2026-12-18.

import { escapar } from './janelinha.js';

const LINHAS = [
  '함수 손님맞기는 (이름: 문자열, 예약: 참거짓, 빈자리: 참거짓, 값: 정수, 받은돈: 정수)를 받아',
  '    변수 길은 "\\(이름):"이고, 문자열이다.',
  '    만약 예약이면',
  '        길은 "\\(길) 예약 있음"이다.',
  '    그렇지 않고 빈자리이면',
  '        길은 "\\(길) 빈자리에"이다.',
  '    아니면',
  '        "\\(길) 다른 날로"를 문자열로 반환한다.',
  '    만약 받은돈이 값보다 작으면',
  '        "\\(길) → 받음 \\(받은돈)원, 외상 \\(값 - 받은돈)원"을 문자열로 반환한다.',
  '    "\\(길) → 받음 \\(값)원"을 문자열로 반환한다.',
];

/** As caixas do desenho: a forma, o centro, o texto (uma linha por item) e as linhas do código que fazem o mesmo. */
const CAIXAS = {
  chega: { forma: 'oval', x: 120, y: 36, texto: ['A freguesa chega'], linhas: [0, 1] },
  horario: { forma: 'losango', x: 120, y: 132, texto: ['Tem horário', 'marcado?'], linhas: [2] },
  vago: { forma: 'losango', x: 330, y: 132, texto: ['Tem lugar', 'vago?'], linhas: [4] },
  outroDia: { forma: 'caixa', x: 540, y: 132, texto: ['Marcar', 'outro dia'], linhas: [6, 7] },
  marcado: { forma: 'caixa', x: 120, y: 240, texto: ['Anotar: com', 'horário'], linhas: [3] },
  encaixe: { forma: 'caixa', x: 330, y: 240, texto: ['Anotar: no', 'lugar vago'], linhas: [5] },
  menos: { forma: 'losango', x: 120, y: 350, texto: ['Pagou menos', 'que o preço?'], linhas: [8] },
  fiado: { forma: 'caixa', x: 330, y: 350, texto: ['Anotar o que pagou', 'e o fiado do resto'], linhas: [9] },
  tudo: { forma: 'caixa', x: 120, y: 456, texto: ['Anotar o', 'preço inteiro'], linhas: [10] },
  fim: { forma: 'oval', x: 330, y: 456, texto: ['Fim'], linhas: [] },
};

/** As setas: de onde, para onde, o caminho no desenho e o rótulo. */
const SETAS = [
  ['chega', 'horario', 'M120 58V82'],
  ['horario', 'marcado', 'M120 182V218', 'sim', 132, 202],
  ['horario', 'vago', 'M205 132H245', 'não', 225, 124],
  ['vago', 'encaixe', 'M330 182V218', 'sim', 342, 202],
  ['vago', 'outroDia', 'M415 132H450', 'não', 432, 124],
  ['marcado', 'menos', 'M120 262V300'],
  ['encaixe', 'menos', 'M330 262V281H120V300'],
  ['menos', 'fiado', 'M205 350H240', 'sim', 222, 342],
  ['menos', 'tudo', 'M120 400V434', 'não', 132, 420],
  ['fiado', 'fim', 'M330 372V434'],
  ['tudo', 'fim', 'M210 456H260'],
  ['outroDia', 'fim', 'M540 154V456H400'],
];

/** As quatro clientes do `atender.hmje`: o que se sabe dela, o caminho e a linha que o programa escreveu. */
const CLIENTES = [
  {
    nome: 'Younghee',
    dados: 'tem horário; o corte é 30000, e ela paga 30000',
    caminho: ['chega', 'horario', 'marcado', 'menos', 'tudo', 'fim'],
    saida: '영희: 예약 있음 → 받음 30000원',
  },
  {
    nome: 'Minsu',
    dados: 'tem horário; a tinta é 50000, e ele paga 20000',
    caminho: ['chega', 'horario', 'marcado', 'menos', 'fiado', 'fim'],
    saida: '민수: 예약 있음 → 받음 20000원, 외상 30000원',
  },
  {
    nome: 'Jisu',
    dados: 'não tem horário, mas há lugar vago; a escova é 15000, e ela paga 15000',
    caminho: ['chega', 'horario', 'vago', 'encaixe', 'menos', 'tudo', 'fim'],
    saida: '지수: 빈자리에 → 받음 15000원',
  },
  {
    nome: 'Sua',
    dados: 'não tem horário, e não há lugar vago',
    caminho: ['chega', 'horario', 'vago', 'outroDia', 'fim'],
    saida: '수아: 다른 날로',
  },
];

/** O que o passo diz, em português, para a cliente que está passando. */
function nota(caixa, cliente, proxima) {
  const resposta = (sim) => (sim ? 'sim' : 'não');
  switch (caixa) {
    case 'chega':
      return `${cliente.nome} chegou. A tarefa começa, e o caminho dela ainda está vazio.`;
    case 'horario':
      return `Tem horário marcado? Para ${cliente.nome}, ${resposta(proxima === 'marcado')}. O losango é o 만약: só uma das duas setas acontece.`;
    case 'vago':
      return `Tem lugar vago? Para ${cliente.nome}, ${resposta(proxima === 'encaixe')}. Esta pergunta só se faz para quem não tinha horário: é o 그렇지 않고.`;
    case 'outroDia':
      return 'Sem horário e sem lugar: marcar outro dia. O 반환한다 encerra a tarefa aqui, e o resto do desenho não acontece.';
    case 'marcado':
    case 'encaixe':
      return 'Uma caixa de fazer: anotar como ela entrou. Depois, os dois caminhos se juntam na mesma pergunta.';
    case 'menos':
      return `Pagou menos que o preço? Para ${cliente.nome}, ${resposta(proxima === 'fiado')}.`;
    case 'fiado':
      return 'Anota o que recebeu e o fiado do resto, e a tarefa devolve o caminho inteiro.';
    case 'tudo':
      return 'Anota o preço inteiro como recebido, e a tarefa devolve o caminho inteiro.';
    default:
      return 'Fim. A linha de baixo é o que o programa escreveu para ela.';
  }
}

function forma({ forma: tipo, x, y }) {
  if (tipo === 'losango') return `<path d="M${x} ${y - 50}L${x + 85} ${y}L${x} ${y + 50}L${x - 85} ${y}Z"/>`;
  const largura = tipo === 'oval' ? 140 : 180;
  return `<rect x="${x - largura / 2}" y="${y - 22}" width="${largura}" height="44" rx="${tipo === 'oval' ? 22 : 3}"/>`;
}

function texto({ x, y, texto: linhas }) {
  const primeira = y - ((linhas.length - 1) * 17) / 2;
  return `<text x="${x}" y="${primeira}">${linhas.map((linha, i) => `<tspan x="${x}" dy="${i === 0 ? 5 : 17}">${escapar(linha)}</tspan>`).join('')}</text>`;
}

const desenho = () => `<svg class="fluxograma" viewBox="0 0 640 486" role="img" aria-label="O fluxograma: a freguesa chega; tem horário marcado? Se sim, anotar com horário. Se não, tem lugar vago? Se sim, anotar no lugar vago; se não, marcar outro dia, e fim. Os dois caminhos de quem entrou chegam a: pagou menos que o preço? Se sim, anotar o que pagou e o fiado do resto; se não, anotar o preço inteiro. Depois, fim.">
<defs><marker id="ponta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" class="ponta"/></marker>
<marker id="ponta-acesa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" class="ponta-acesa"/></marker></defs>
${SETAS.map(([de, para, caminho, rotulo, rx, ry]) => `<g class="seta" data-seta="${de}-${para}"><path d="${caminho}" marker-end="url(#ponta)"/>${rotulo === undefined ? '' : `<text x="${rx}" y="${ry}">${rotulo}</text>`}</g>`).join('')}
${Object.entries(CAIXAS).map(([nome, caixa]) => `<g class="no ${caixa.forma}" data-caixa="${nome}">${forma(caixa)}${texto(caixa)}</g>`).join('')}
</svg>`;

export function html() {
  return `<div class="passo fluxo"><h3>Escolha a cliente e siga o caminho dela</h3>
<p class="botoes clientes">${CLIENTES.map(({ nome }, i) => `<button type="button" data-cliente="${i}" aria-pressed="${i === 0}">${nome}</button>`).join(' ')}</p>
<p class="nota dados">${escapar(CLIENTES[0].nome)}: ${escapar(CLIENTES[0].dados)}.</p>
${desenho()}
<ol class="linhas" lang="ko">${LINHAS.map((linha) => `<li><code>${escapar(linha)}</code></li>`).join('')}</ol>
<p class="nota passo-nota" aria-live="polite">Aperte <b>Próximo passo</b> e siga a cliente pelo desenho e pelo código.</p>
<pre class="programa" lang="ko"> </pre>
<p class="botoes"><button type="button" data-ir="-1" disabled>Voltar</button> <button type="button" data-ir="1">Próximo passo</button> <button type="button" data-ir="0" hidden>Recomeçar</button></p></div>`;
}

export function ligar(peca) {
  const linhas = peca.querySelectorAll('.linhas li');
  const [voltar, avancar, recomecar] = peca.querySelectorAll('[data-ir]');
  let cliente = CLIENTES[0];
  let agora = -1;

  const mostrar = () => {
    const andou = cliente.caminho.slice(0, agora + 1);
    const aqui = andou.at(-1);
    for (const no of peca.querySelectorAll('[data-caixa]')) {
      no.classList.toggle('passou', andou.includes(no.dataset.caixa));
      no.classList.toggle('agora', no.dataset.caixa === aqui);
    }
    const setas = new Set(andou.slice(1).map((para, i) => `${andou[i]}-${para}`));
    for (const seta of peca.querySelectorAll('[data-seta]')) {
      const acesa = setas.has(seta.dataset.seta);
      seta.classList.toggle('acesa', acesa);
      seta.querySelector('path').setAttribute('marker-end', `url(#${acesa ? 'ponta-acesa' : 'ponta'})`);
    }
    const doCodigo = aqui === undefined ? [] : CAIXAS[aqui].linhas;
    for (const [i, li] of linhas.entries()) li.classList.toggle('agora', doCodigo.includes(i));
    const texto = peca.querySelector('.passo-nota');
    if (aqui === undefined) texto.innerHTML = 'Aperte <b>Próximo passo</b> e siga a cliente pelo desenho e pelo código.';
    else texto.textContent = nota(aqui, cliente, cliente.caminho[agora + 1]);
    peca.querySelector('.programa').textContent = aqui === 'fim' ? cliente.saida : ' ';
    voltar.disabled = agora < 0;
    avancar.disabled = agora === cliente.caminho.length - 1;
    recomecar.hidden = !avancar.disabled;
  };

  peca.addEventListener('click', ({ target }) => {
    const escolhida = target.closest('[data-cliente]');
    if (escolhida !== null) {
      cliente = CLIENTES[Number(escolhida.dataset.cliente)];
      for (const outro of peca.querySelectorAll('[data-cliente]')) outro.setAttribute('aria-pressed', String(outro === escolhida));
      peca.querySelector('.dados').textContent = `${cliente.nome}: ${cliente.dados}.`;
      agora = -1;
      mostrar();
      return;
    }
    const botao = target.closest('[data-ir]');
    if (botao === null) return;
    const ir = Number(botao.dataset.ir);
    agora = ir === 0 ? -1 : Math.min(Math.max(agora + ir, -1), cliente.caminho.length - 1);
    mostrar();
    // Quem chegou ao fim pelo teclado continua num botão que ainda funciona.
    if (avancar.disabled && ir === 1) recomecar.focus({ preventScroll: true });
    if (ir === 0) avancar.focus({ preventScroll: true });
  });
  mostrar();
}
