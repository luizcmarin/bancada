// A peça da mudança de tipo: o leitor escolhe o que estava escrito no 외상 antigo e vê o que vira na tabela nova, pelo
// CAST da receita e pela tabela STRICT do exercício. Cada linha saiu de um programa HMJE que gravou o valor das duas
// maneiras no SQLite e leu de volta (aula R8, compilado e rodado em 2026-12-19); o 19 é o código de recusa do SQLite.

const AMOSTRAS = [
  { texto: '30000', perde: false, cast: 30000, strict: 30000 },
  { texto: '0', perde: false, cast: 0, strict: 0 },
  { texto: '-500', perde: false, cast: -500, strict: -500 },
  { texto: ' 2000', perde: false, cast: 2000, strict: 2000 },
  { texto: '15000.0', perde: false, cast: 15000, strict: 15000 },
  { texto: '1만5천', perde: true, cast: 1, strict: null },
  { texto: '3만', perde: true, cast: 3, strict: null },
  { texto: '15,000', perde: true, cast: 15, strict: null },
  { texto: '1.5', perde: true, cast: 1, strict: null },
  { texto: '', perde: true, cast: 0, strict: null },
  { texto: 'abc', perde: true, cast: 0, strict: null },
];
const COMECO = 5;

const mostrado = (texto) => `<code>'${texto.replaceAll(' ', '␣')}'</code>`;

function corpo(indice) {
  const { cast, strict, perde } = AMOSTRAS[indice];
  const castNota = perde
    ? `O número saiu, sem aviso, e não é o que estava escrito: o CAST lê do começo e para na primeira coisa que não é algarismo.`
    : `O número é o que estava escrito.`;
  const strictNota =
    strict === null
      ? `A tabela recusa a linha (código 19), o <code>거래</code> volta atrás, e o caderno fica como estava, esperando o conserto.`
      : `A tabela aceita, porque o texto vira esse número sem perder nada.`;
  return `<div class="tabela"><table><thead><tr><th scope="col">Caminho</th><th scope="col">Na tabela nova</th><th scope="col">O que houve</th></tr></thead><tbody>
<tr><th scope="row"><code>CAST</code></th><td><code>${cast}</code></td><td>${castNota}</td></tr>
<tr><th scope="row"><code>STRICT</code></th><td>${strict === null ? '<strong>recusa</strong>' : `<code>${strict}</code>`}</td><td>${strictNota}</td></tr>
</tbody></table></div>`;
}

export function html() {
  const botoes = AMOSTRAS.map(
    ({ texto }, i) => `<label><input type="radio" name="tipo-amostra" value="${i}"${i === COMECO ? ' checked' : ''}> ${mostrado(texto)}</label>`,
  ).join('');
  return `<div class="tipo-campo"><h3>O que estava escrito no 외상 antigo?</h3>
<div class="servicos" role="radiogroup" aria-label="O texto guardado">${botoes}</div>
<div class="destino" aria-live="polite">${corpo(COMECO)}</div></div>`;
}

export function ligar(peca) {
  const mostrar = () => {
    const marcado = peca.querySelector('input:checked');
    peca.querySelector('.destino').innerHTML = corpo(Number(marcado?.value ?? COMECO));
  };
  for (const botao of peca.querySelectorAll('input')) botao.addEventListener('change', mostrar);
  mostrar(); // o navegador lembra a escolha de antes ao recarregar
}
