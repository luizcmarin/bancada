// A peça do caderno do salão: as seis freguesas da lição, cada uma com o serviço dela, e a seção 시술 do 장부.txt para mexer. A
// conta repete a do `규칙.hmje` da lição (o dobro do 평소간격 para quem tem costume, e o número do serviço para quem veio uma vez
// só), compilado e rodado em 2026-12-18 com o 장부.txt da mãe: com 45, 28 e 21, aparecem 영희 e 하나.

import { escapar } from './janelinha.js';

/** O nome, o serviço e os dias atrás em que veio, do mais perto para o mais longe, como no 사람.hmje. */
const FREGUESAS = [
  ['영희', '머리', [20, 27, 34, 41]],
  ['지수', '피부', [12, 26, 40, 54]],
  ['수아', '머리', [40, 100, 160]],
  ['민수', '머리', [10]],
  ['보라', '머리', [35]],
  ['유나', '네일', [25]],
];
const SERVICOS = [
  ['머리', 'cabelo', 45],
  ['피부', 'pele', 28],
  ['네일', 'unha', 21],
];

/** O 평소간격: a distância média entre as visitas, com a divisão inteira; 0 para quem veio uma vez só. */
const costume = (dias) => (dias.length < 2 ? 0 : Math.trunc((dias.at(-1) - dias[0]) / (dias.length - 1)));

function sumiu([, servico, dias], diasDo) {
  const ritmo = costume(dias);
  return ritmo === 0 ? dias[0] > diasDo[servico] : dias[0] > ritmo * 2;
}

const saida = (diasDo) =>
  [
    '[챙길 것] 평소의 두 배(처음이면 시술마다 정한 날) 넘게 안 온 단골',
    ...FREGUESAS.filter((freguesa) => sumiu(freguesa, diasDo)).map(([nome, , dias]) => `  ${nome}: ${dias[0]}일`),
  ].join('\n');

const linhas = (diasDo) =>
  FREGUESAS.map((freguesa) => {
    const [nome, servico, dias] = freguesa;
    const ritmo = costume(dias);
    const conta = ritmo === 0 ? `veio uma vez: vale o ${servico}, ${diasDo[servico]}` : `a cada ${ritmo} dias: vale o dobro, ${ritmo * 2}`;
    return `<tr${sumiu(freguesa, diasDo) ? ' class="marcada"' : ''}><th scope="row" lang="ko">${nome}</th><td lang="ko">${servico}</td><td>${dias[0]}</td><td>${conta}</td></tr>`;
  }).join('');

const comeco = () => Object.fromEntries(SERVICOS.map(([nome, , dias]) => [nome, dias]));

export function html() {
  const diasDo = comeco();
  const campos = SERVICOS.map(
    ([nome, pt, dias]) => `<label><span lang="ko">${nome}</span> = <input type="number" data-servico="${nome}" min="1" max="200" value="${dias}" aria-label="${nome}, ${pt}: em quantos dias volta quem veio uma vez"></label>`,
  ).join(' ');
  return `<div class="terminal ritmo"><h3>Mude os dias de cada serviço no 장부.txt</h3>
<p class="nota" lang="ko"># 시술: 처음 온 단골이 다시 올 날</p>
<p class="botoes">${campos}</p>
<table class="freguesas"><thead><tr><th scope="col">Quem</th><th scope="col">O serviço</th><th scope="col">Sem vir (dias)</th><th scope="col">A conta</th></tr></thead><tbody>${linhas(diasDo)}</tbody></table>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(diasDo))}</pre>
<p class="nota">A linha marcada é quem a regra põe no 챙길 것. Quem tem costume não muda com os números: só quem veio uma vez. Apague um número, e o serviço fica com o 안 온 날 da casa, 30.</p></div>`;
}

export function ligar(peca) {
  const desenhar = () => {
    const diasDo = comeco();
    for (const campo of peca.querySelectorAll('[data-servico]')) {
      const valor = Math.trunc(Number(campo.value));
      // Como o 수읽기 da lição: o que não for número fica com o 안 온 날 da casa, 30.
      diasDo[campo.dataset.servico] = campo.value.trim() !== '' && Number.isFinite(valor) && valor >= 1 ? valor : 30;
    }
    peca.querySelector('tbody').innerHTML = linhas(diasDo);
    peca.querySelector('.programa').textContent = saida(diasDo);
  };
  for (const campo of peca.querySelectorAll('[data-servico]')) campo.addEventListener('input', desenhar);
}
