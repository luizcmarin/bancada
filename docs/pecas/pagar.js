// A peça da falha: a Younghee deve 20.000 e entrega um valor. O leitor arrasta e vê qual dos três caminhos acontece. As
// linhas são as que o `falha.hmje` escreveu com cada um dos onze valores, compilado e rodado em 2026-12-17.

const FIADO = 20000;
const PASSO = 5000;
const COMECO = 10000;
const SAIDAS = [
  '받은 돈이 없어요',
  '5000원 받음, 남은 외상 15000원',
  '10000원 받음, 남은 외상 10000원',
  '15000원 받음, 남은 외상 5000원',
  '20000원 받음, 남은 외상 0원',
  '25000원은 너무 많아요. 남은 외상은 20000원',
  '30000원은 너무 많아요. 남은 외상은 20000원',
  '35000원은 너무 많아요. 남은 외상은 20000원',
  '40000원은 너무 많아요. 남은 외상은 20000원',
  '45000원은 너무 많아요. 남은 외상은 20000원',
  '50000원은 너무 많아요. 남은 외상은 20000원',
];

const milhar = (valor) => String(valor).replace(/\B(?=(\d{3})+$)/g, '.');
/** Qual caminho vale: 0 a falha do zero, 1 a do excesso, 2 a conta. */
const caminho = (valor) => (valor <= 0 ? 0 : valor > FIADO ? 1 : 2);
const TRADUCOES = [
  () => '“Não veio dinheiro.” A tarefa falhou com 돈없음.',
  (valor) => `“${milhar(valor)} é demais. O fiado que resta é 20.000.” A tarefa falhou com 너무많음, e levou junto o valor certo.`,
  (valor) => `“Recebi ${milhar(valor)}, resta ${milhar(FIADO - valor)} de fiado.” Nada falhou.`,
];

export function html() {
  return `<div class="pagou"><h3>A Younghee deve ${milhar(FIADO)} won. Quanto ela entrega?</h3>
<label class="deslizar"><input type="range" min="0" max="${(SAIDAS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="Quanto ela entrega, em won"><output>${milhar(COMECO)}</output></label>
<ol class="caminhos">
<li><code lang="ko">갚기오류.돈없음으로 실패한다.</code><span>se não veio nada, falha</span></li>
<li><code lang="ko">갚기오류.너무많음(남은외상: 외상)으로 실패한다.</code><span>se veio mais do que o fiado, falha</span></li>
<li class="vale"><code lang="ko">(외상 - 낸돈)을 정수로 반환한다.</code><span>se não, devolve o que resta</span></li>
</ol>
<pre class="programa" lang="ko" aria-live="polite">${SAIDAS[COMECO / PASSO]}</pre>
<p class="nota traducao">${TRADUCOES[2](COMECO)}</p></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const caminhos = peca.querySelectorAll('.caminhos li');
  const mostrar = () => {
    const valor = Number(controle.value);
    const vale = caminho(valor);
    peca.querySelector('output').textContent = milhar(valor);
    for (const [i, li] of caminhos.entries()) li.classList.toggle('vale', i === vale);
    peca.querySelector('.programa').textContent = SAIDAS[valor / PASSO];
    peca.querySelector('.traducao').textContent = TRADUCOES[vale](valor);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
