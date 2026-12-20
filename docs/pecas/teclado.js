// A peça do teclado coreano: o desenho de duas fileiras (두벌식), o padrão do Windows, com as consoantes à esquerda e as
// vogais à direita. O leitor aperta as teclas, na tela ou no teclado dele, e vê as letras se juntarem em sílabas como o
// editor do Windows junta: a consoante que sobra desce para baixo da sílaba e pula para a próxima quando vem uma vogal.
// Não há HMJE aqui: a montagem é a do Unicode (a sílaba é 44032 + (inicial × 21 + vogal) × 28 + final).

const FILEIRAS = [
  [['q', 'ㅂ', 'ㅃ'], ['w', 'ㅈ', 'ㅉ'], ['e', 'ㄷ', 'ㄸ'], ['r', 'ㄱ', 'ㄲ'], ['t', 'ㅅ', 'ㅆ'], ['y', 'ㅛ'], ['u', 'ㅕ'], ['i', 'ㅑ'], ['o', 'ㅐ', 'ㅒ'], ['p', 'ㅔ', 'ㅖ']],
  [['a', 'ㅁ'], ['s', 'ㄴ'], ['d', 'ㅇ'], ['f', 'ㄹ'], ['g', 'ㅎ'], ['h', 'ㅗ'], ['j', 'ㅓ'], ['k', 'ㅏ'], ['l', 'ㅣ']],
  [['z', 'ㅋ'], ['x', 'ㅌ'], ['c', 'ㅊ'], ['v', 'ㅍ'], ['b', 'ㅠ'], ['n', 'ㅜ'], ['m', 'ㅡ']],
];
const INICIAIS = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const VOGAIS = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const FINAIS = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const VOGAL_DUPLA = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' };
const FINAL_DUPLA = { ㄱㅅ: 'ㄳ', ㄴㅈ: 'ㄵ', ㄴㅎ: 'ㄶ', ㄹㄱ: 'ㄺ', ㄹㅁ: 'ㄻ', ㄹㅂ: 'ㄼ', ㄹㅅ: 'ㄽ', ㄹㅌ: 'ㄾ', ㄹㅍ: 'ㄿ', ㄹㅎ: 'ㅀ', ㅂㅅ: 'ㅄ' };
const SEPARA = Object.fromEntries(Object.entries(FINAL_DUPLA).map(([par, junta]) => [junta, [...par]]));
const PALAVRAS = [
  ['장부', 'wkdqn'],
  ['사람', 'tkfka'],
  ['돈', 'ehs'],
  ['오늘', 'dhsmf'],
  ['약속', 'dirthr'],
];

const TECLAS = Object.fromEntries(FILEIRAS.flat().flatMap(([tecla, letra, comShift]) => [[tecla, letra], ...(comShift ? [[tecla.toUpperCase(), comShift]] : [])]));
const ehVogal = (letra) => VOGAIS.includes(letra);

/** A sílaba de agora, com a inicial, a vogal e a final que ela já tem. */
const silaba = ({ inicial, vogal, final }) => {
  if (vogal === '') return inicial;
  if (inicial === '') return vogal;
  return String.fromCharCode(44032 + (INICIAIS.indexOf(inicial) * 21 + VOGAIS.indexOf(vogal)) * 28 + FINAIS.indexOf(final));
};

/** Junta uma letra no texto: devolve o texto pronto e a sílaba que ainda está sendo montada. */
function juntar(pronto, agora, letra) {
  const vazia = { inicial: '', vogal: '', final: '' };
  if (!ehVogal(letra)) {
    if (agora.inicial !== '' && agora.vogal !== '') {
      const dupla = FINAL_DUPLA[agora.final + letra];
      if (agora.final === '' && FINAIS.includes(letra)) return [pronto, { ...agora, final: letra }, `${letra} desce para baixo da sílaba: é o 받침, por enquanto.`];
      if (dupla !== undefined) return [pronto, { ...agora, final: dupla }, `${agora.final} e ${letra} viram um 받침 duplo, ${dupla}.`];
    }
    return [pronto + silaba(agora), { ...vazia, inicial: letra }, `${letra} começa uma sílaba nova.`];
  }
  if (agora.inicial !== '' && agora.vogal === '') return [pronto, { ...agora, vogal: letra }, `${letra} se junta ao ${agora.inicial}.`];
  if (agora.vogal !== '' && agora.final === '' && VOGAL_DUPLA[agora.vogal + letra] !== undefined) {
    const dupla = VOGAL_DUPLA[agora.vogal + letra];
    return [pronto, { ...agora, vogal: dupla }, `${agora.vogal} e ${letra} viram uma vogal só, ${dupla}.`];
  }
  if (agora.final !== '') {
    // A consoante de baixo pula para a sílaba nova, que precisa de uma inicial.
    const [fica, pula] = SEPARA[agora.final] ?? ['', agora.final];
    const nova = { ...vazia, inicial: pula, vogal: letra };
    return [pronto + silaba({ ...agora, final: fica }), nova, `Veio uma vogal: o ${pula} sai de baixo e começa a sílaba ${silaba(nova)}.`];
  }
  return [pronto + silaba(agora), { ...vazia, vogal: letra }, `${letra} sozinha: falta a consoante da frente.`];
}

const teclado = () =>
  FILEIRAS.map(
    (fileira) =>
      `<p class="fileira">${fileira.map(([tecla, letra]) => `<button type="button" data-tecla="${tecla}"><b lang="ko">${letra}</b><small>${tecla.toUpperCase()}</small></button>`).join('')}</p>`,
  ).join('');

export function html() {
  return `<div class="teclado"><h3>Toque nas teclas, ou digite no seu teclado, com ele em português mesmo</h3>
<p class="botoes" role="group" aria-label="Uma palavra para seguir">${PALAVRAS.map(([palavra, teclas]) => `<button type="button" data-palavra="${teclas}" lang="ko">${palavra}</button>`).join(' ')}</p>
<p class="nota alvo" aria-live="polite">Escolha uma palavra para ver as teclas dela, ou escreva o que quiser.</p>
<div class="teclas" role="group" aria-label="O teclado coreano">${teclado()}</div>
<p class="botoes"><button type="button" data-shift aria-pressed="false">Shift</button> <button type="button" data-apagar>Apagar tudo</button></p>
<pre class="programa" lang="ko" aria-live="polite"> </pre>
<p class="nota passo" aria-live="polite"> </p></div>`;
}

export function ligar(peca) {
  let pronto = '';
  let agora = { inicial: '', vogal: '', final: '' };
  let shift = false;
  const tela = peca.querySelector('.programa');
  const passo = peca.querySelector('.passo');
  const mostrar = () => {
    tela.textContent = pronto + silaba(agora) || ' ';
    peca.querySelector('[data-shift]').setAttribute('aria-pressed', String(shift));
  };
  const apertar = (tecla) => {
    const letra = TECLAS[shift ? tecla.toUpperCase() : tecla] ?? TECLAS[tecla.toLowerCase()];
    if (letra === undefined) return;
    let dito;
    [pronto, agora, dito] = juntar(pronto, agora, letra);
    passo.textContent = `${tecla.toUpperCase()} é ${letra}. ${dito}`;
    shift = false;
    mostrar();
  };
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('button');
    if (botao === null) return;
    if (botao.dataset.tecla !== undefined) apertar(botao.dataset.tecla);
    else if (botao.hasAttribute('data-shift')) {
      shift = !shift;
      mostrar();
    } else if (botao.hasAttribute('data-apagar')) {
      pronto = '';
      agora = { inicial: '', vogal: '', final: '' };
      passo.textContent = ' ';
      mostrar();
    } else if (botao.dataset.palavra !== undefined) {
      const teclas = [...botao.dataset.palavra].map((tecla) => tecla.toUpperCase()).join(' ');
      peca.querySelector('.alvo').textContent = `${botao.textContent}: ${teclas}`;
    }
  });
  peca.addEventListener('keydown', (evento) => {
    if (evento.ctrlKey || evento.altKey || evento.metaKey || evento.target.closest('.teclas') === null) return;
    if (TECLAS[evento.key] === undefined && TECLAS[evento.key.toLowerCase()] === undefined) return;
    evento.preventDefault();
    shift = evento.shiftKey;
    apertar(evento.key);
  });
}
