// A peça do separador de milhar: o leitor escolhe um valor e vê cada volta do `동안` tirar três algarismos da direita. A
// conta das voltas é a do `묶어쓰기`; a linha de baixo é a que o `peca.hmje` da aula R3 escreveu para cada valor,
// compilado e rodado em 2026-12-18.

const VALORES = [5, 999, 1000, 1005, 35000, 1250000, 1005000, 123456789];
const SAIDAS = ['5원', '999원', '1,000원', '1,005원', '35,000원', '1,250,000원', '1,005,000원', '123,456,789원'];
const COMECO = 5;

const tres = (numero) => String(numero).padStart(3, '0');

/** As voltas da repetição: o 앞 antes, o pedaço tirado com os zeros da frente, e o 글 depois. */
function voltas(valor) {
  const lista = [];
  let frente = valor;
  let texto = '';
  while (frente >= 1000) {
    const pedaco = tres(frente % 1000);
    texto = `,${pedaco}${texto}`;
    lista.push({ frente, resto: frente % 1000, pedaco, texto, depois: Math.floor(frente / 1000) });
    frente = Math.floor(frente / 1000);
  }
  return { lista, frente, texto };
}

function corpo(indice) {
  const valor = VALORES[indice];
  const { lista, frente, texto } = voltas(valor);
  const linhas = lista
    .map(
      ({ frente: antes, resto, pedaco, texto: depois, depois: sobra }, i) =>
        `<tr><th scope="row">${i + 1}ª</th><td><code>${antes}</code></td><td><code>${resto}</code> → <code>${pedaco}</code></td><td><code>"${depois}"</code></td><td><code>${sobra}</code></td></tr>`,
    )
    .join('');
  const nenhuma = lista.length === 0 ? `<p class="nota">${valor} é menor que 1000: a repetição nem começa, e o número sai como está.</p>` : '';
  const tabela =
    lista.length === 0
      ? ''
      : `<div class="tabela"><table><thead><tr><th scope="col">Volta</th><th scope="col">앞</th><th scope="col">앞 % 1000 → 세자리</th><th scope="col">글</th><th scope="col">앞 / 1000</th></tr></thead><tbody>${linhas}</tbody></table></div>`;
  return `${tabela}${nenhuma}<p class="nota">No fim, junta o que sobrou na frente, <code>${frente}</code>, com o <code>"${texto}"</code>.</p>
<pre class="programa" lang="ko">${SAIDAS[indice]}</pre>`;
}

export function html() {
  return `<div class="milhar"><h3>Escolha um valor e veja a repetição tirar três algarismos por volta</h3>
<label class="deslizar"><input type="range" min="0" max="${VALORES.length - 1}" step="1" value="${COMECO}" aria-label="O valor, em won"><output>${VALORES[COMECO]}</output></label>
<div class="voltas" aria-live="polite">${corpo(COMECO)}</div></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const indice = Number(controle.value);
    peca.querySelector('output').textContent = String(VALORES[indice]);
    peca.querySelector('.voltas').innerHTML = corpo(indice);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
