// A peça da ficha: escolher a cliente e ver a ficha dela, o código que a cria e a linha que o programa escreve. As linhas
// são as que o `ficha.hmje` escreveu, compilado e rodado em 2026-12-17.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** O nome em português, os três campos e a linha da tela. */
const FICHAS = [
  ['Younghee', '영희', '010-1111-2222', '20000', '영희 010-1111-2222 외상 20000원'],
  ['Minsu', '민수', '010-3333-4444', '0', '민수 010-3333-4444 외상 0원'],
  ['Jisu', '지수', '010-5555-6666', '10000', '지수 010-5555-6666 외상 10000원'],
];

const codigo = ([, nome, telefone, fiado]) => `사람(이름: "${nome}", 전화: "${telefone}", 외상: ${fiado})`;

export function html() {
  const [primeira] = FICHAS;
  return `<div class="ficha-viva"><h3>Escolha a ficha</h3>
<p class="botoes">${FICHAS.map(([rotulo], i) => `<button type="button" data-ficha="${i}" aria-pressed="${i === 0}">${rotulo}</button>`).join(' ')}</p>
<p class="nota">O código que cria a ficha:</p>
<pre class="programa" lang="ko">${escapar(codigo(primeira))}</pre>
<dl class="caixas">${['이름', '전화', '외상'].map((campo, i) => `<div><dt lang="ko">${campo}</dt><dd lang="ko">${escapar(primeira[i + 1])}</dd></div>`).join('')}</dl>
<p class="nota">O que o programa escreve:</p>
<pre class="programa tela" lang="ko" aria-live="polite">${escapar(primeira[4])}</pre></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-ficha]');
    if (botao === null) return;
    const ficha = FICHAS[Number(botao.dataset.ficha)];
    for (const outro of peca.querySelectorAll('[data-ficha]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.programa').textContent = codigo(ficha);
    for (const [i, dd] of peca.querySelectorAll('.caixas dd').entries()) dd.textContent = ficha[i + 1];
    peca.querySelector('.tela').textContent = ficha[4];
  });
}
