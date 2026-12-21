// A base das peças "passo a passo": o leitor avança uma linha por vez e vê cada nome guardar o valor dele, e a tela de
// baixo escrever o que o programa escreveu. Não é peça sozinha: cada lição dá o código e os passos.
//
// Um passo: a linha que acontece (contada do zero), o valor de cada caixa depois dela, o que a tela ganhou (se ganhou) e a
// nota, que diz o que aconteceu. A caixa `fixa` é a de um 상수, que não muda depois de criada.
//
// O título e a nota são o texto em português, ou `{ pt, ko }` na peça que já fala as duas línguas: sem o `ko`, a página coreana
// mostra o português.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const TEXTOS = {
  pt: { comece: 'Aperte <b>Próxima linha</b> e acompanhe o computador.', voltar: 'Voltar', proxima: 'Próxima linha', recomecar: 'Recomeçar' },
  ko: { comece: '<b>다음 줄</b>을 누르고 컴퓨터를 따라가 보세요.', voltar: '이전', proxima: '다음 줄', recomecar: '다시 하기' },
};

/** O texto na língua `l`: o simples é o português, e vale para as duas. */
const na = (texto, l) => (typeof texto === 'string' ? texto : (texto[l] ?? texto.pt));

/** @typedef {string | { pt: string, ko?: string }} Texto */
/**
 * @param {{ titulo: Texto, linhas: string[], caixas: { nome: string, fixa?: boolean }[],
 *           passos: { linha: number, valores?: Record<string, string>, tela?: string, nota: Texto }[] }} roteiro
 */
export function passoAPasso({ titulo, linhas, caixas, passos }) {
  /** O estado depois do passo `n`: os valores e as linhas da tela, somados desde o começo. */
  const estado = (n) => {
    const valores = {};
    const tela = [];
    for (const passo of passos.slice(0, n + 1)) {
      Object.assign(valores, passo.valores ?? {});
      if (passo.tela !== undefined) tela.push(passo.tela);
    }
    return { valores, tela };
  };

  const html = (lingua = 'pt') => {
    const l = lingua === 'ko' ? 'ko' : 'pt';
    const t = TEXTOS[l];
    return `<div class="passo"><h3>${escapar(na(titulo, l))}</h3>
<ol class="linhas" lang="ko">${linhas.map((linha) => `<li><code>${escapar(linha)}</code></li>`).join('')}</ol>
<dl class="caixas">${caixas.map(({ nome, fixa }) => `<div${fixa ? ' class="fixa"' : ''}><dt lang="ko">${escapar(nome)}</dt><dd lang="ko">–</dd></div>`).join('')}</dl>
<p class="nota" aria-live="polite">${t.comece}</p>
<pre class="programa" lang="ko"> </pre>
<p class="botoes"><button type="button" data-ir="-1" disabled>${t.voltar}</button> <button type="button" data-ir="1">${t.proxima}</button> <button type="button" data-ir="0" hidden>${t.recomecar}</button></p></div>`;
  };

  const ligar = (peca) => {
    const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
    const linhasNaTela = peca.querySelectorAll('.linhas li');
    const valoresNaTela = peca.querySelectorAll('.caixas dd');
    const [voltar, avancar, recomecar] = peca.querySelectorAll('[data-ir]');
    let agora = -1;

    const mostrar = () => {
      const { valores, tela } = estado(agora);
      const passo = passos[agora];
      for (const [i, li] of linhasNaTela.entries()) li.classList.toggle('agora', passo?.linha === i);
      for (const [i, { nome }] of caixas.entries()) {
        const valor = valores[nome] ?? '–';
        const dd = valoresNaTela[i];
        dd.classList.toggle('mudou', passo?.valores?.[nome] !== undefined);
        dd.textContent = valor;
      }
      peca.querySelector('.programa').textContent = tela.length === 0 ? ' ' : tela.join('\n');
      if (passo !== undefined) peca.querySelector('.nota').textContent = na(passo.nota, l);
      else peca.querySelector('.nota').innerHTML = TEXTOS[l].comece;
      voltar.disabled = agora < 0;
      avancar.disabled = agora === passos.length - 1;
      recomecar.hidden = agora < passos.length - 1;
    };

    peca.addEventListener('click', ({ target }) => {
      const botao = target.closest('[data-ir]');
      if (botao === null) return;
      const ir = Number(botao.dataset.ir);
      agora = ir === 0 ? -1 : Math.min(Math.max(agora + ir, -1), passos.length - 1);
      mostrar();
      // Quem chegou ao fim pelo teclado continua num botão que ainda funciona.
      if (avancar.disabled && ir === 1) recomecar.focus({ preventScroll: true });
      if (ir === 0) avancar.focus({ preventScroll: true });
    });
    mostrar();
  };

  return { html, ligar };
}
