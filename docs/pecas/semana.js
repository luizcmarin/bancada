// A peça da primeira semana: o que aconteceu no salão, um dia de cada vez, e o leitor escolhe onde cada coisa muda. O plano de
// baixo vai se enchendo na ordem do que custa menos, como o 한주.hmje da lição escreve: o 장부.txt hoje, o 규칙.hmje e a tela na
// próxima versão, e o que não se programa. O desenho é o da peça de separar, da lição 33.

import { escapar } from './janelinha.js';

/** Os lugares: o rótulo do botão e o grupo do plano. */
const LUGARES = {
  palavra: ['Uma palavra do 장부.txt', 'hoje'],
  numero: ['Um número do 장부.txt', 'hoje'],
  regra: ['Uma regra do 규칙.hmje', 'regra'],
  tela: ['Uma tela', 'tela'],
  nada: ['Nada a programar', 'nada'],
};
/** Os grupos do plano, na ordem do que custa menos. */
const GRUPOS = [
  ['hoje', 'Hoje, no 장부.txt, sem compilar'],
  ['regra', 'Na próxima versão: o 규칙.hmje, com a conferência antes'],
  ['tela', 'Na próxima versão: a tela'],
  ['nada', 'Não programar'],
];

/** O que aconteceu, onde muda e por quê. */
const NOTAS = [
  ['Segunda. A mãe leu 시술비 na tela e disse “요금”, que é como ela fala com as freguesas.', 'palavra', 'É a palavra da casa. Muda numa linha do 장부.txt, hoje mesmo, como na lição 35.'],
  ['Segunda. O pai abriu a tela de hoje, não achou o telefone da Jisu e foi buscar o caderno de papel.', 'tela', 'Falta um dado na tela, e isso é código da parte 4. Vai para a próxima versão.'],
  ['Terça. “Cinquenta mil de fiado é muito. Com trinta eu já me preocupo.”', 'numero', 'É o 외상 한도 da lição 30. Um número da casa: muda no 장부.txt, hoje.'],
  ['Quarta. “Quem vem pela primeira vez, eu queria lembrar de mandar mensagem duas semanas depois.”', 'regra', 'É uma conta nova, feita para cada freguesa. Vai para o 규칙.hmje, com o caso escrito antes na conferência, como na lição 36.'],
  ['Quarta. O pai continua escrevendo primeiro no papel, e passa para o computador à noite.', 'nada', 'É o costume dele, e o caderno funciona assim também. Se daqui a um mês ele ainda fizer isso, pergunte por quê.'],
  ['Quinta. De novo: o telefone que não está na tela de hoje.', 'tela', 'Voltou. O que se repete pesa mais, e é a primeira mudança da próxima versão.'],
  ['Sábado. “A letra é pequena.” O botão da letra grande, da lição 31, já está lá.', 'nada', 'Já existe: mostre o botão a ela. Programar de novo o que já está pronto é o erro mais comum da primeira semana.'],
  ['Sábado. “O computador está lento.”', 'nada', 'Ainda não se sabe se é o caderno. Anote com um “?”, veja se acontece só com ele, e decida no domingo.'],
];

export function html() {
  return `<div class="separar semana"><h3>Onde muda o que aconteceu na semana?</h3>
<p class="contador">Anotação 1 de ${NOTAS.length}</p>
<blockquote class="ouvida">${escapar(NOTAS[0][0])}</blockquote>
<p class="botoes lugares">${Object.entries(LUGARES).map(([chave, [rotulo]]) => `<button type="button" data-lugar="${chave}">${escapar(rotulo)}</button>`).join(' ')}</p>
<p class="nota" aria-live="polite"></p>
<p class="botoes"><button type="button" data-ir="proxima" hidden>Próxima anotação</button> <button type="button" data-ir="recomecar" hidden>Recomeçar</button></p>
<div class="folha"><h4>O plano do domingo</h4><p class="vazia">Ainda vazio.</p><dl></dl></div></div>`;
}

export function ligar(peca) {
  const nota = peca.querySelector('.nota');
  const lugares = peca.querySelectorAll('[data-lugar]');
  const proxima = peca.querySelector('[data-ir="proxima"]');
  const recomecar = peca.querySelector('[data-ir="recomecar"]');
  let agora = 0;
  /** O que já foi separado, na ordem. */
  let separadas = [];

  const desenharPlano = () => {
    const grupos = GRUPOS.map(([chave, titulo]) => [titulo, separadas.filter((i) => LUGARES[NOTAS[i][1]][1] === chave)]).filter(([, notas]) => notas.length > 0);
    peca.querySelector('.folha dl').innerHTML = grupos
      .map(([titulo, notas]) => `<dt>${escapar(titulo)}</dt>${notas.map((i) => `<dd>${escapar(NOTAS[i][0])}</dd>`).join('')}`)
      .join('');
    peca.querySelector('.vazia').textContent = separadas.length === 0 ? 'Ainda vazio.' : '';
  };

  const mostrar = () => {
    peca.querySelector('.contador').textContent = `Anotação ${agora + 1} de ${NOTAS.length}`;
    peca.querySelector('.ouvida').textContent = NOTAS[agora][0];
    for (const botao of lugares) {
      botao.disabled = false;
      botao.removeAttribute('aria-pressed');
    }
    nota.textContent = '';
    proxima.hidden = true;
    recomecar.hidden = true;
  };

  peca.addEventListener('click', ({ target }) => {
    const escolhido = target.closest('[data-lugar]');
    if (escolhido !== null) {
      const [, certo, porque] = NOTAS[agora];
      if (escolhido.dataset.lugar !== certo) {
        escolhido.disabled = true;
        nota.textContent = 'Ainda não. Pense no que precisa mudar para isso não acontecer de novo, e tente outro lugar.';
        return;
      }
      escolhido.setAttribute('aria-pressed', 'true');
      for (const botao of lugares) botao.disabled = botao !== escolhido;
      nota.textContent = `Isso. ${porque}`;
      separadas = [...separadas, agora];
      desenharPlano();
      const ultima = agora === NOTAS.length - 1;
      proxima.hidden = ultima;
      recomecar.hidden = !ultima;
      (ultima ? recomecar : proxima).focus({ preventScroll: true });
      return;
    }
    const botao = target.closest('[data-ir]');
    if (botao === null) return;
    if (botao.dataset.ir === 'recomecar') {
      agora = 0;
      separadas = [];
      desenharPlano();
    } else agora += 1;
    mostrar();
    lugares[0].focus({ preventScroll: true });
  });
}
