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
  fila: { rotulo: 'Em fila', total: '7,1', nota: 'Uma depois da outra: 3 + 1 + 2 segundos de espera, e mais 1 para ler o fiado.' },
  juntas: { rotulo: 'Juntas, com 동시 작업은', total: '4,1', nota: 'As três esperam ao mesmo tempo: o bloco acaba com a mais demorada, a da Younghee.' },
};

function tela(jeito) {
  const linhas = [...ENVIOS].sort((a, b) => a[2][jeito] - b[2][jeito]).map(([nome]) => `${nome}님께 보냄`);
  return ['보내기 시작', ...linhas, '모두 보냄', '영희 외상: 20000원'].join('\n');
}

const barras = (jeito) =>
  ENVIOS.map(([nome, segundos, quando]) => {
    const inicio = quando[jeito] - segundos;
    return `<li><span lang="ko">${nome}</span><svg viewBox="0 0 6 1" preserveAspectRatio="none" aria-hidden="true"><rect x="${inicio}" y="0.15" width="${segundos}" height="0.7"/></svg><small>do segundo ${inicio} ao ${quando[jeito]}</small></li>`;
  }).join('');

export function html() {
  return `<div class="estados esperar"><h3>Três mensagens: em fila ou juntas?</h3>
<p class="botoes">${Object.entries(JEITOS)
    .map(([chave, { rotulo }], i) => `<button type="button" data-jeito="${chave}" aria-pressed="${i === 0}">${escapar(rotulo)}</button>`)
    .join(' ')}</p>
<ol class="barras">${barras('fila')}</ol>
<pre class="programa" lang="ko" aria-live="polite">${escapar(tela('fila'))}</pre>
<p class="nota"><b>${JEITOS.fila.total} s</b> no total. ${escapar(JEITOS.fila.nota)}</p></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-jeito]');
    if (botao === null) return;
    const jeito = botao.dataset.jeito;
    for (const outro of peca.querySelectorAll('[data-jeito]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.barras').innerHTML = barras(jeito);
    peca.querySelector('.programa').textContent = tela(jeito);
    const { total, nota } = JEITOS[jeito];
    peca.querySelector('.nota').innerHTML = `<b>${total} s</b> no total. ${escapar(nota)}`;
  });
}
