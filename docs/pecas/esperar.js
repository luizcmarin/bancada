// A peça da espera: as três mensagens em fila ou juntas. As linhas e os tempos são os do `fila.hmje` e do `esperar.hmje`,
// compilados e rodados em 2026-12-17 (7,1 s e 4,1 s, com o segundo da leitura do fiado).

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Quem, quantos segundos espera, e em que segundo a linha aparece em cada jeito. */
const ENVIOS = [
  ['영희', 3, { fila: 3, juntas: 3 }],
  ['민수', 1, { fila: 4, juntas: 1 }],
  ['지수', 2, { fila: 6, juntas: 2 }],
];
const JEITOS = {
  fila: {
    rotulo: { pt: 'Em fila', ko: '줄지어' },
    total: { pt: '7,1 s', ko: '7.1초' },
    nota: { pt: 'Uma depois da outra: 3 + 1 + 2 segundos de espera, e mais 1 para ler o fiado.', ko: '하나씩 차례로요. 3 + 1 + 2초를 기다리고, 외상을 읽는 데 1초 더요.' },
  },
  juntas: {
    rotulo: { pt: 'Juntas, com 동시 작업은', ko: '동시 작업은으로 함께' },
    total: { pt: '4,1 s', ko: '4.1초' },
    nota: { pt: 'As três esperam ao mesmo tempo: o bloco acaba com a mais demorada, a da Younghee.', ko: '셋이 한꺼번에 기다려요. 블록은 가장 오래 걸리는 영희의 것과 함께 끝나요.' },
  },
};

const TEXTOS = {
  pt: { titulo: 'Três mensagens: em fila ou juntas?', trecho: (de, ate) => `do segundo ${de} ao ${ate}`, total: 'no total.' },
  ko: { titulo: '메시지 세 개: 줄지어, 아니면 함께?', trecho: (de, ate) => `${de}초부터 ${ate}초까지`, total: '걸렸어요.' },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');
const nota = (jeito, l) => `<b>${JEITOS[jeito].total[l]}</b> ${TEXTOS[l].total} ${escapar(JEITOS[jeito].nota[l])}`;

function tela(jeito) {
  const linhas = [...ENVIOS].sort((a, b) => a[2][jeito] - b[2][jeito]).map(([nome]) => `${nome}님께 보냄`);
  return ['보내기 시작', ...linhas, '모두 보냄', '영희 외상: 20000원'].join('\n');
}

const barras = (jeito, l) =>
  ENVIOS.map(([nome, segundos, quando]) => {
    const inicio = quando[jeito] - segundos;
    return `<li><span lang="ko">${nome}</span><svg viewBox="0 0 6 1" preserveAspectRatio="none" aria-hidden="true"><rect x="${inicio}" y="0.15" width="${segundos}" height="0.7"/></svg><small>${TEXTOS[l].trecho(inicio, quando[jeito])}</small></li>`;
  }).join('');

export function html(qual = 'pt') {
  const l = lingua(qual);
  return `<div class="estados esperar"><h3>${TEXTOS[l].titulo}</h3>
<p class="botoes">${Object.entries(JEITOS)
    .map(([chave, { rotulo }], i) => `<button type="button" data-jeito="${chave}" aria-pressed="${i === 0}">${escapar(rotulo[l])}</button>`)
    .join(' ')}</p>
<ol class="barras">${barras('fila', l)}</ol>
<pre class="programa" lang="ko" aria-live="polite">${escapar(tela('fila'))}</pre>
<p class="nota">${nota('fila', l)}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-jeito]');
    if (botao === null) return;
    const jeito = botao.dataset.jeito;
    for (const outro of peca.querySelectorAll('[data-jeito]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.barras').innerHTML = barras(jeito, l);
    peca.querySelector('.programa').textContent = tela(jeito);
    peca.querySelector('.nota').innerHTML = nota(jeito, l);
  });
}
