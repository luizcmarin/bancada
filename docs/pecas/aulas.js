// A peça do caderno das aulas: o pacote de 8 aulas da Hayun e as aulas dela, cada uma com o estado, que se troca com um toque.
// A conta repete a do `규칙.hmje` da lição (o 남은수: o pacote menos as aulas que o 세나 conta, com a primeira ideia, "toda aula que
// não está por vir", ou a da vizinha, que não conta a cancelada), compilada e rodada em 2026-12-18 com o 장부.txt da vizinha: a
// Hayun fica com 3 aulas na regra da vizinha e com 2 na primeira ideia.

import { escapar } from './janelinha.js';

/** O dia de dezembro, o estado e onde a aula parou, como as aulas da Hayun no 수업.hmje. */
const AULAS = [
  [2, '끝남', '영어 1과'],
  [4, '안옴', ''],
  [9, '끝남', '영어 2과'],
  [11, '취소', ''],
  [16, '끝남', '영어 3과 단어'],
  [18, '끝남', '영어 3과 본문'],
  [23, '예정', ''],
];
const PACOTE = 8;
const ESTADOS = ['예정', '끝남', '안옴', '취소'];
const DITO = { 예정: 'ainda vai ter', 끝남: 'teve', 안옴: 'faltou sem avisar', 취소: 'a professora cancelou' };

/** O 세나: a primeira ideia conta tudo o que não é 예정; a da vizinha, só o 끝남 e o 안옴. */
const conta = (estado, daVizinha) => (daVizinha ? estado === '끝남' || estado === '안옴' : estado !== '예정');

function saida(estados, daVizinha) {
  const contadas = estados.filter((estado) => conta(estado, daVizinha)).length;
  const sobra = PACOTE - contadas;
  const linhas = [`묶음 ${PACOTE}회, 센 수업 ${contadas}회`];
  if (sobra < 0) linhas.push('[챙길 것] 낸 것보다 수업이 많은 학생', `  하윤: ${-sobra}회 넘음`);
  else if (sobra <= 2) linhas.push('[챙길 것] 남은 수업이 2회 이하인 학생', `  하윤: ${sobra}회 남음`);
  else linhas.push(`하윤: 남은 수업 ${sobra}회`);
  return linhas.join('\n');
}

const linhas = (estados, daVizinha) =>
  AULAS.map(
    ([dia, , onde], i) => `<tr${conta(estados[i], daVizinha) ? ' class="marcada"' : ''}><th scope="row">12월 ${dia}일</th>
<td><button type="button" data-aula="${i}" aria-label="12월 ${dia}일: ${estados[i]}, ${DITO[estados[i]]}. Trocar o estado"><span lang="ko">${estados[i]}</span></button> ${DITO[estados[i]]}</td><td lang="ko">${escapar(onde)}</td></tr>`,
  ).join('');

export function html() {
  const estados = AULAS.map(([, estado]) => estado);
  return `<div class="terminal ritmo aulas"><h3>Troque o estado das aulas e conte o que sobra</h3>
<p class="botoes"><button type="button" data-regra="ideia" aria-pressed="false">A primeira ideia: toda aula que já foi</button> <button type="button" data-regra="vizinha" aria-pressed="true">A regra da vizinha: a cancelada não conta</button></p>
<table class="freguesas"><thead><tr><th scope="col">A aula</th><th scope="col">O estado (toque para trocar)</th><th scope="col">Onde parou</th></tr></thead><tbody>${linhas(estados, true)}</tbody></table>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(estados, true))}</pre>
<p class="nota">A linha marcada é a aula que a regra tira do pacote de ${PACOTE}. Ponha mais faltas e veja a Hayun passar do pacote.</p></div>`;
}

export function ligar(peca) {
  const estados = AULAS.map(([, estado]) => estado);
  let daVizinha = true;
  const desenhar = () => {
    for (const botao of peca.querySelectorAll('[data-regra]')) botao.setAttribute('aria-pressed', String((botao.dataset.regra === 'vizinha') === daVizinha));
    peca.querySelector('tbody').innerHTML = linhas(estados, daVizinha);
    peca.querySelector('.programa').textContent = saida(estados, daVizinha);
  };
  peca.addEventListener('click', ({ target }) => {
    const regra = target.closest('[data-regra]');
    const aula = target.closest('[data-aula]');
    if (regra !== null) daVizinha = regra.dataset.regra === 'vizinha';
    else if (aula !== null) {
      const i = Number(aula.dataset.aula);
      estados[i] = ESTADOS[(ESTADOS.indexOf(estados[i]) + 1) % ESTADOS.length];
    } else return;
    desenhar();
    peca.querySelector(`[data-aula="${aula?.dataset.aula}"]`)?.focus();
  });
}
