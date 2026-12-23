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

/** O separador de milhar de cada língua: o ponto no português, a vírgula no coreano. */
const milhar = (valor, l) => String(valor).replace(/\B(?=(\d{3})+$)/g, l === 'ko' ? ',' : '.');
/** Qual caminho vale: 0 a falha do zero, 1 a do excesso, 2 a conta. */
const caminho = (valor) => (valor <= 0 ? 0 : valor > FIADO ? 1 : 2);

const TEXTOS = {
  pt: {
    titulo: `A Younghee deve ${milhar(FIADO, 'pt')} won. Quanto ela entrega?`,
    quanto: 'Quanto ela entrega, em won',
    caminhos: ['se não veio nada, falha', 'se veio mais do que o fiado, falha', 'se não, devolve o que resta'],
    // A tradução da saída: o leitor de português não lê o coreano da tela.
    traducoes: [
      () => '“Não veio dinheiro.” A tarefa falhou com 돈없음.',
      (valor) => `“${milhar(valor, 'pt')} é demais. O fiado que resta é 20.000.” A tarefa falhou com 너무많음, e levou junto o valor certo.`,
      (valor) => `“Recebi ${milhar(valor, 'pt')}, resta ${milhar(FIADO - valor, 'pt')} de fiado.” Nada falhou.`,
    ],
  },
  ko: {
    titulo: `영희의 외상은 ${milhar(FIADO, 'ko')}원이에요. 얼마를 낼까요?`,
    quanto: '내는 돈, 원',
    caminhos: ['아무것도 안 왔으면 실패해요', '외상보다 많이 왔으면 실패해요', '아니면 남은 것을 돌려줘요'],
    traducoes: [() => '', () => '', () => ''],
  },
};

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  return `<div class="pagou"><h3>${t.titulo}</h3>
<label class="deslizar"><input type="range" min="0" max="${(SAIDAS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="${t.quanto}"><output>${milhar(COMECO, l)}</output></label>
<ol class="caminhos">
<li><code lang="ko">갚기오류.돈없음으로 실패한다.</code><span>${t.caminhos[0]}</span></li>
<li><code lang="ko">갚기오류.너무많음(남은외상: 외상)으로 실패한다.</code><span>${t.caminhos[1]}</span></li>
<li class="vale"><code lang="ko">(외상 - 낸돈)을 정수로 반환한다.</code><span>${t.caminhos[2]}</span></li>
</ol>
<pre class="programa" lang="ko" aria-live="polite">${SAIDAS[COMECO / PASSO]}</pre>
<p class="nota traducao"${l === 'ko' ? ' hidden' : ''}>${t.traducoes[2](COMECO)}</p></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const controle = peca.querySelector('input');
  const caminhos = peca.querySelectorAll('.caminhos li');
  const mostrar = () => {
    const valor = Number(controle.value);
    const vale = caminho(valor);
    peca.querySelector('output').textContent = milhar(valor, l);
    for (const [i, li] of caminhos.entries()) li.classList.toggle('vale', i === vale);
    peca.querySelector('.programa').textContent = SAIDAS[valor / PASSO];
    peca.querySelector('.traducao').textContent = t.traducoes[vale](valor);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
