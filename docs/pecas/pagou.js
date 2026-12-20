// A peça do fiado: arrastar o que a cliente pagou e ver qual dos dois caminhos acontece. As saídas são as que o
// `fiado.hmje` escreveu, compilado e rodado com cada um dos nove valores em 2026-12-17.

const PRECO = 30000;
const PASSO = 5000;
const COMECO = 10000;
const SAIDAS = [
  '영희: 외상 30000원',
  '영희: 외상 25000원',
  '영희: 외상 20000원',
  '영희: 외상 15000원',
  '영희: 외상 10000원',
  '영희: 외상 5000원',
  '영희: 다 받음',
  '영희: 다 받음',
  '영희: 다 받음',
];

const milhar = (valor) => String(valor).replace(/\B(?=(\d{3})+$)/g, '.');

/** O que muda com o valor: a pergunta respondida, o caminho, a saída e a tradução dela. */
function caso(valor) {
  const fiado = valor < PRECO;
  return {
    fiado,
    pergunta: `${milhar(valor)} é menor do que ${milhar(PRECO)}? ${fiado ? 'Sim: vale o primeiro caminho.' : 'Não: vale o segundo caminho.'}`,
    saida: SAIDAS[valor / PASSO],
    traducao: fiado ? `“Younghee: fiado, ${milhar(PRECO - valor)} won”` : '“Younghee: recebido tudo”',
  };
}

export function html() {
  const { pergunta, saida, traducao } = caso(COMECO);
  return `<div class="pagou"><h3>O corte custa ${milhar(PRECO)} won. Quanto a Younghee pagou?</h3>
<label class="deslizar"><input type="range" min="0" max="${(SAIDAS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="Quanto ela pagou, em won"><output>${milhar(COMECO)}</output></label>
<p class="nota pergunta" aria-live="polite">${pergunta}</p>
<ol class="caminhos">
<li class="vale"><code lang="ko">만약 받은돈이 값보다 작으면</code><span>se o recebido for menor do que o preço, anota o fiado</span></li>
<li><code lang="ko">아니면</code><span>se não for, anota “recebido tudo”</span></li>
</ol>
<pre class="programa" lang="ko">${saida}</pre>
<p class="nota traducao">${traducao}</p></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const [sim, nao] = peca.querySelectorAll('.caminhos li');
  const mostrar = () => {
    const valor = Number(controle.value);
    const { fiado, pergunta, saida, traducao } = caso(valor);
    peca.querySelector('output').textContent = milhar(valor);
    peca.querySelector('.pergunta').textContent = pergunta;
    peca.querySelector('.programa').textContent = saida;
    peca.querySelector('.traducao').textContent = traducao;
    sim.classList.toggle('vale', fiado);
    nao.classList.toggle('vale', !fiado);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
