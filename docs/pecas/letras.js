// A peça das letras: as quatro palavras do caderno abertas em letras, e a montagem de uma sílaba com a conta do Unicode
// (o bloco de sílabas começa em 0xAC00: (inicial × 21 + vogal) × 28 + final). Sem JavaScript, ficam as palavras abertas.

/** As letras da lição: o som, e a posição de cada uma na conta do Unicode. */
const INICIAIS = [
  ['ㅅ', 's', 9],
  ['ㅈ', 'j', 12],
  ['ㄷ', 'd', 3],
  ['ㅂ', 'b', 7],
  ['ㅁ', 'm', 6],
  ['ㄴ', 'n', 2],
  ['ㄹ', 'r', 5],
  ['ㅇ', 'muda', 11],
];
const VOGAIS = [
  ['ㅏ', 'a', 0, 'ao lado'],
  ['ㅗ', 'o', 8, 'embaixo'],
  ['ㅜ', 'u', 13, 'embaixo'],
  ['ㅡ', 'eu', 18, 'embaixo'],
];
const FINAIS = [
  ['', 'nada', 0],
  ['ㄴ', 'n', 4],
  ['ㄹ', 'l', 8],
  ['ㅁ', 'm', 16],
  ['ㅇ', 'ng', 21],
];
/** As quatro palavras, sílaba por sílaba: a inicial, a vogal e a final. */
const PALAVRAS = [
  ['장부', 'caderno de contas', [['ㅈ', 'ㅏ', 'ㅇ'], ['ㅂ', 'ㅜ', '']]],
  ['사람', 'pessoa', [['ㅅ', 'ㅏ', ''], ['ㄹ', 'ㅏ', 'ㅁ']]],
  ['돈', 'dinheiro', [['ㄷ', 'ㅗ', 'ㄴ']]],
  ['오늘', 'hoje', [['ㅇ', 'ㅗ', ''], ['ㄴ', 'ㅡ', 'ㄹ']]],
];

const som = (lista, letra) => lista.find(([l]) => l === letra)?.[1] ?? '';
const silaba = (inicial, vogal, final) => String.fromCodePoint(0xac00 + (inicial * 21 + vogal) * 28 + final);
const leitura = (i, v, f) => `${INICIAIS[i][1] === 'muda' ? '' : INICIAIS[i][1]}${VOGAIS[v][1]}${FINAIS[f][1] === 'nada' ? '' : FINAIS[f][1]}`;

function aberta([palavra, quer, silabas]) {
  const partes = silabas.map(([inicial, vogal, final], i) => {
    const letras = [[inicial, som(INICIAIS, inicial)], [vogal, som(VOGAIS, vogal)], ...(final === '' ? [] : [[final, som(FINAIS, final)]])];
    return `<span class="silaba"><b lang="ko">${palavra[i]}</b><span>${letras.map(([l, s]) => `<span lang="ko">${l}</span> <small>${s}</small>`).join(' + ')}</span></span>`;
  });
  const lida = silabas.map(([inicial, vogal, final]) => `${som(INICIAIS, inicial) === 'muda' ? '' : som(INICIAIS, inicial)}${som(VOGAIS, vogal)}${final === '' ? '' : som(FINAIS, final)}`);
  return `<li><p class="palavra-aberta"><b lang="ko">${palavra}</b> <span>${lida.join('-')}</span> <small>${quer}</small></p><div class="silabas">${partes.join('')}</div></li>`;
}

const grupo = (nome, legenda, lista, escolhida) =>
  `<fieldset><legend>${legenda}</legend>${lista
    .map(([letra, s], i) => `<label><input type="radio" name="${nome}" value="${i}"${i === escolhida ? ' checked' : ''}><span><b lang="ko">${letra || '–'}</b> <small>${s}</small></span></label>`)
    .join('')}</fieldset>`;

const INICIO = [1, 0, 4];

export function html() {
  const [i, v, f] = INICIO;
  return `<div class="letras"><h3>As quatro palavras, letra por letra</h3>
<ul class="abertas">${PALAVRAS.map(aberta).join('')}</ul>
<h3>Monte uma sílaba</h3>
${grupo('inicial', 'A primeira letra', INICIAIS, i)}${grupo('vogal', 'A vogal', VOGAIS, v)}${grupo('final', 'A de baixo', FINAIS, f)}
<p class="montada"><b lang="ko">${silaba(INICIAIS[i][2], VOGAIS[v][2], FINAIS[f][2])}</b> <span>${leitura(i, v, f)}</span></p>
<p class="nota" aria-live="polite">A vogal ㅏ fica ao lado da primeira letra; a de baixo, embaixo das duas.</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('change', () => {
    const [i, v, f] = ['inicial', 'vogal', 'final'].map((nome) => Number(peca.querySelector(`input[name="${nome}"]:checked`).value));
    const montada = peca.querySelector('.montada');
    montada.querySelector('b').textContent = silaba(INICIAIS[i][2], VOGAIS[v][2], FINAIS[f][2]);
    montada.querySelector('span').textContent = leitura(i, v, f);
    const onde = VOGAIS[v][3] === 'ao lado' ? `A vogal ${VOGAIS[v][0]} fica ao lado da primeira letra` : `A vogal ${VOGAIS[v][0]} fica embaixo da primeira letra`;
    peca.querySelector('.nota').textContent =
      `${onde}${f === 0 ? '.' : `; a de baixo, ${FINAIS[f][0]}, embaixo de tudo.`}${INICIAIS[i][1] === 'muda' ? ' O ㅇ no começo não soa: está ali para a sílaba não começar vazia.' : ''}`;
  });
}
