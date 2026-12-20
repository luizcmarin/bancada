// A peça das datas: o dia como número. O leitor escolhe quando a Younghee veio pela última vez e vê os dois números, a
// conta e o aviso. Os números são os que `날짜일수` devolveu, e as linhas as que o programa da lição escreveu com cada
// data, compilados e rodados em 2026-12-17.

const HOJE = 20804;
/** A data em português, o número dela e as linhas da tela. */
const DATAS = [
  ['15 de outubro', 20741, '10월 15일: 63일 전에 왔어요\n영희에게 연락하세요'],
  ['2 de novembro', 20759, '11월 02일: 45일 전에 왔어요\n영희에게 연락하세요'],
  ['3 de novembro', 20760, '11월 03일: 44일 전에 왔어요'],
  ['20 de novembro', 20777, '11월 20일: 27일 전에 왔어요'],
  ['10 de dezembro', 20797, '12월 10일: 7일 전에 왔어요'],
  ['16 de dezembro', 20803, '12월 16일: 1일 전에 왔어요'],
];
const COMECO = 1;

const conta = (numero) => `${HOJE} − ${numero} = ${HOJE - numero}`;
const aviso = (numero) =>
  HOJE - numero >= 45 ? `${HOJE - numero} é 45 ou mais: o caderno avisa.` : `${HOJE - numero} é menos que 45: nada a avisar.`;

export function html() {
  const [data, numero, tela] = DATAS[COMECO];
  return `<div class="dias"><h3>Hoje é 17 de dezembro de 2026. Quando a Younghee veio?</h3>
<label class="deslizar"><input type="range" min="0" max="${DATAS.length - 1}" step="1" value="${COMECO}" aria-label="O dia em que ela veio"><output>${data}</output></label>
<div class="engrenagem"><p class="entra"><small>Os dois dias, como números</small><code>hoje ${HOJE}, ela ${numero}</code></p>
<p class="dentro"><small>A conta</small><span>${conta(numero)}. ${aviso(numero)}</span></p>
<p class="sai"><small>Dias</small><code aria-live="polite">${HOJE - numero}</code></p></div>
<pre class="programa" lang="ko">${tela}</pre></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const [data, numero, tela] = DATAS[Number(controle.value)];
    peca.querySelector('output').textContent = data;
    peca.querySelector('.entra code').textContent = `hoje ${HOJE}, ela ${numero}`;
    peca.querySelector('.dentro span').textContent = `${conta(numero)}. ${aviso(numero)}`;
    peca.querySelector('.sai code').textContent = String(HOJE - numero);
    peca.querySelector('.programa').textContent = tela;
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
