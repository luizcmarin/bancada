// A peça do arquivo: cada vez que o leitor roda o programa, o caderno anota mais uma Younghee, e o arquivo cresce. As linhas
// são as que o `guardar` escreveu, compilado e rodado três vezes seguidas numa pasta vazia em 2026-12-17.

const LINHA = (n) => `${n}번 영희: 커피는 설탕 없이`;

export function html() {
  return `<div class="terminal guardar"><h3>O programa e o arquivo</h3>
<p class="botoes"><button type="button" data-fazer="rodar">Rodar o programa</button> <button type="button" data-fazer="apagar">Apagar o jangbu.sqlite</button></p>
<pre class="programa" lang="ko" aria-live="polite"> </pre>
<p class="nota">Ainda não rodou. A pasta está vazia: não há <code>jangbu.sqlite</code>.</p></div>`;
}

export function ligar(peca) {
  let linhas = 0;
  let vezes = 0;
  const tela = peca.querySelector('.programa');
  const nota = peca.querySelector('.nota');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-fazer]');
    if (botao === null) return;
    if (botao.dataset.fazer === 'apagar') {
      linhas = 0;
      tela.textContent = ' ';
      nota.textContent = vezes === 0 ? 'Não havia arquivo para apagar.' : 'Arquivo apagado. Na próxima vez, o caderno começa do zero.';
      return;
    }
    vezes += 1;
    linhas += 1;
    tela.textContent = Array.from({ length: linhas }, (_, i) => LINHA(i + 1)).join('\n');
    nota.textContent =
      linhas === 1
        ? 'O arquivo nasceu com uma linha. Feche, rode de novo e veja.'
        : `O arquivo tem ${linhas} linhas: as de antes ficaram, e o programa anotou mais uma Younghee.`;
  });
}
