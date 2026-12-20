// A peça da entrevista: as frases que a mãe disse, uma por vez, e o leitor escolhe onde cada uma mora no caderno. A folha de
// baixo vai se enchendo com o que ele separou, e a frase que não se anota fica de fora dela.

import { escapar } from './janelinha.js';

/** Os lugares: o rótulo do botão e o título na folha. */
const LUGARES = {
  pessoa: ['사람, a pessoa', 'Na ficha da pessoa (사람)'],
  compromisso: ['약속, o compromisso', 'Nos compromissos (약속)'],
  dinheiro: ['돈, o dinheiro', 'No dinheiro (돈)'],
  anotacao: ['메모, a anotação', 'Nas anotações (메모)'],
  regra: ['Uma regra da casa', 'Nas regras do 장부.txt'],
  palavra: ['Uma palavra da casa', 'Nas palavras do 장부.txt'],
  fora: ['Não anotar', ''],
};

/** O que a mãe disse, onde mora e por quê. */
const FRASES = [
  ['“Aqui é freguesa. Cliente é coisa de banco.”', 'palavra', 'É o nome que a casa dá às pessoas. Vai para o arquivo do ofício, e toda tela passa a dizer “freguesa”.'],
  ['“A Younghee vem toda terça, às dez.”', 'compromisso', 'Um horário que se repete. O caderno marca as terças sozinho, e ninguém digita de novo toda semana.'],
  ['“O telefone do Minsu é o da esposa: ele nunca atende.”', 'pessoa', 'O telefone é da ficha dele. O “ligar para a esposa” vai junto, porque é o que faz a mensagem chegar.'],
  ['“A dona Sua pagou metade da escova; o resto, na sexta.”', 'dinheiro', 'Duas linhas de dinheiro: o que entrou hoje e o fiado do resto. Na sexta, uma terceira: o fiado pago.'],
  ['“A Jisu usa a tinta 6.1, com água de 20 volumes.”', 'anotacao', 'O detalhe do ofício, que só a casa sabe. Na próxima tinta, está escrito.'],
  ['“Quem some há mais de um mês, eu mando mensagem.”', 'regra', 'Um número que a casa decide: 30 dias. Vai para o arquivo, como o “안 온 날” da lição 30.'],
  ['“Fiado acima de 50 mil, eu não deixo.”', 'regra', 'Outro número da casa, o limite do fiado: o “외상 한도”.'],
  ['“A dona Sua está se separando do marido, coitada.”', 'fora', 'É a vida dela, não o serviço. O caderno não guarda conversa de cadeira, e quem abrir o computador não vai ler isso.'],
  ['“A dona Kim vai à missa de manhã, por isso só vem à tarde.”', 'anotacao', 'Anota-se “só à tarde”, que é o que o horário precisa. A missa fica de fora: a religião dela não é assunto do caderno.'],
];

export function html() {
  return `<div class="separar"><h3>Onde mora o que a mãe disse?</h3>
<p class="contador">Frase 1 de ${FRASES.length}</p>
<blockquote class="ouvida">${escapar(FRASES[0][0])}</blockquote>
<p class="botoes lugares">${Object.entries(LUGARES).map(([chave, [rotulo]]) => `<button type="button" data-lugar="${chave}">${escapar(rotulo)}</button>`).join(' ')}</p>
<p class="nota" aria-live="polite"></p>
<p class="botoes"><button type="button" data-ir="proxima" hidden>Próxima frase</button> <button type="button" data-ir="recomecar" hidden>Recomeçar</button></p>
<div class="folha"><h4>A folha da entrevista</h4><p class="vazia">Ainda vazia.</p><dl></dl></div></div>`;
}

export function ligar(peca) {
  const nota = peca.querySelector('.nota');
  const lugares = peca.querySelectorAll('[data-lugar]');
  const proxima = peca.querySelector('[data-ir="proxima"]');
  const recomecar = peca.querySelector('[data-ir="recomecar"]');
  let agora = 0;
  /** O que já foi separado, na ordem. */
  let separadas = [];

  const desenharFolha = () => {
    const grupos = Object.entries(LUGARES)
      .filter(([chave]) => chave !== 'fora')
      .map(([chave, [, titulo]]) => [titulo, separadas.filter((i) => FRASES[i][1] === chave)])
      .filter(([, frases]) => frases.length > 0);
    peca.querySelector('.folha dl').innerHTML = grupos
      .map(([titulo, frases]) => `<dt>${escapar(titulo)}</dt>${frases.map((i) => `<dd>${escapar(FRASES[i][0])}</dd>`).join('')}`)
      .join('');
    const fora = separadas.filter((i) => FRASES[i][1] === 'fora').length;
    peca.querySelector('.vazia').textContent = separadas.length === 0 ? 'Ainda vazia.' : fora === 0 ? '' : `E ${fora === 1 ? 'uma frase ficou' : `${fora} frases ficaram`} de fora.`;
  };

  const mostrar = () => {
    peca.querySelector('.contador').textContent = `Frase ${agora + 1} de ${FRASES.length}`;
    peca.querySelector('.ouvida').textContent = FRASES[agora][0];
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
      const [, certo, porque] = FRASES[agora];
      if (escolhido.dataset.lugar !== certo) {
        escolhido.disabled = true;
        nota.textContent = 'Ainda não. Pense no que a família vai precisar disso depois, e tente outro lugar.';
        return;
      }
      escolhido.setAttribute('aria-pressed', 'true');
      for (const botao of lugares) botao.disabled = botao !== escolhido;
      nota.textContent = `Isso. ${porque}`;
      separadas = [...separadas, agora];
      desenharFolha();
      const ultima = agora === FRASES.length - 1;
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
      desenharFolha();
    } else agora += 1;
    mostrar();
    lugares[0].focus({ preventScroll: true });
  });
}
