// A peça da função: o 외상 como uma máquina. Entram o preço e o que a cliente pagou, sai o que ficou devendo. Os onze
// resultados são os que a função `외상`, a mesma do `funcao.hmje`, devolveu ao ser chamada com cada valor em 2026-12-17.

const PRECO = 30000;
const PASSO = 5000;
const COMECO = 10000;
const DEVOLVIDOS = [30000, 25000, 20000, 15000, 10000, 5000, 0, 0, 0, 0, 0];

const milhar = (valor) => String(valor).replace(/\B(?=(\d{3})+$)/g, '.');

const chamada = (pago) => `외상(${PRECO}, ${pago})`;
const explicar = (pago) =>
  pago < PRECO
    ? `${milhar(pago)} é menor do que ${milhar(PRECO)}: a função devolve a diferença.`
    : `${milhar(pago)} não é menor do que ${milhar(PRECO)}: a função devolve zero.`;

export function html() {
  return `<div class="maquina"><h3>O preço é ${milhar(PRECO)} won. Quanto ela pagou?</h3>
<label class="deslizar"><input type="range" min="0" max="${(DEVOLVIDOS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="Quanto ela pagou, em won"><output>${milhar(COMECO)}</output></label>
<div class="engrenagem"><p class="entra"><small>Entra</small><code lang="ko">${chamada(COMECO)}</code></p>
<p class="dentro"><small>Lá dentro</small><span>${explicar(COMECO)}</span></p>
<p class="sai"><small>Sai</small><code lang="ko" aria-live="polite">${DEVOLVIDOS[COMECO / PASSO]}</code></p></div></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const pago = Number(controle.value);
    peca.querySelector('output').textContent = milhar(pago);
    peca.querySelector('.entra code').textContent = chamada(pago);
    peca.querySelector('.dentro span').textContent = explicar(pago);
    peca.querySelector('.sai code').textContent = String(DEVOLVIDOS[pago / PASSO]);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
