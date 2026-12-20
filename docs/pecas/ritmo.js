// A peça de trocar uma regra: os cinco fregueses da lição, com os dias em que vieram, e a regra de antes ou a nova. A conta
// repete a do `규칙.hmje` da lição (o 평소간격 com a divisão inteira, o 0 de quem veio uma vez só e a regra da casa para ela),
// compilado e rodado em 2026-12-18 com o 장부.txt da mãe: com 30 e 두 배, a regra nova dá 영희 e 보라, e a de antes, 수아 e 보라.

import { escapar } from './janelinha.js';

/** O nome e os dias atrás em que veio, do mais perto para o mais longe, como no 사람.hmje. */
const FREGUESAS = [
  ['영희', [20, 27, 34, 41]],
  ['지수', [12, 26, 40, 54]],
  ['수아', [40, 100, 160]],
  ['민수', [10]],
  ['보라', [35]],
];
const VEZES = { 1: '한', 2: '두', 3: '세', 4: '네', 5: '다섯' };

/** O 평소간격: a distância média entre as visitas, com a divisão inteira; 0 para quem veio uma vez só. */
const costume = (dias) => (dias.length < 2 ? 0 : Math.trunc((dias.at(-1) - dias[0]) / (dias.length - 1)));

function sumiu([, dias], { nova, limite, vezes }) {
  const passou = dias[0];
  if (!nova) return passou > limite;
  const ritmo = costume(dias);
  return ritmo === 0 ? passou > limite : passou > ritmo * vezes;
}

const titulo = ({ nova, limite, vezes }) => (nova ? `평소의 ${VEZES[vezes]} 배 넘게 안 온` : `${limite}일 넘게 안 온`);

const saida = (regra) =>
  [
    `[챙길 것] ${titulo(regra)} 단골`,
    ...FREGUESAS.filter((freguesa) => sumiu(freguesa, regra)).map(([nome, dias]) => `  ${nome}: ${dias[0]}일`),
  ].join('\n');

const linhas = (regra) =>
  FREGUESAS.map((freguesa) => {
    const [nome, dias] = freguesa;
    const ritmo = costume(dias);
    return `<tr${sumiu(freguesa, regra) ? ' class="marcada"' : ''}><th scope="row" lang="ko">${nome}</th><td>${dias.join(', ')}</td><td>${ritmo === 0 ? 'veio uma vez' : `a cada ${ritmo} dias`}</td><td>${dias[0]}</td></tr>`;
  }).join('');

export function html() {
  const regra = { nova: false, limite: 30, vezes: 2 };
  return `<div class="terminal ritmo"><h3>Troque a regra e veja quem aparece</h3>
<p class="botoes"><button type="button" data-regra="antes" aria-pressed="true">A regra de antes</button> <button type="button" data-regra="nova" aria-pressed="false">A regra nova</button></p>
<p class="botoes"><label><span lang="ko">안 온 날</span> <input type="number" class="limite" min="1" max="200" value="30"></label> <label>Quantas vezes o costume <input type="number" class="vezes" min="1" max="5" value="2" disabled></label></p>
<table class="freguesas"><thead><tr><th scope="col">Quem</th><th scope="col">Veio há (dias)</th><th scope="col">O costume</th><th scope="col">Sem vir</th></tr></thead><tbody>${linhas(regra)}</tbody></table>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(regra))}</pre>
<p class="nota">A linha marcada é quem a regra põe no 챙길 것.</p></div>`;
}

export function ligar(peca) {
  const limite = peca.querySelector('.limite');
  const vezes = peca.querySelector('.vezes');
  let nova = false;
  const numero = (campo, menor, maior, comeco) => {
    const valor = Math.trunc(Number(campo.value));
    return Number.isFinite(valor) && valor >= menor && valor <= maior ? valor : comeco;
  };
  const desenhar = () => {
    const regra = { nova, limite: numero(limite, 1, 200, 30), vezes: numero(vezes, 1, 5, 2) };
    vezes.disabled = !nova;
    for (const botao of peca.querySelectorAll('[data-regra]')) botao.setAttribute('aria-pressed', String((botao.dataset.regra === 'nova') === nova));
    peca.querySelector('tbody').innerHTML = linhas(regra);
    peca.querySelector('.programa').textContent = saida(regra);
  };
  limite.addEventListener('input', desenhar);
  vezes.addEventListener('input', desenhar);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-regra]');
    if (botao === null) return;
    nova = botao.dataset.regra === 'nova';
    desenhar();
  });
}
