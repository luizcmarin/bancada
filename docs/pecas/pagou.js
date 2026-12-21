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

/** O separador de milhar de cada língua: o ponto no português, a vírgula no coreano. */
const milhar = (valor, l) => String(valor).replace(/\B(?=(\d{3})+$)/g, l === 'ko' ? ',' : '.');

const TEXTOS = {
  pt: {
    titulo: `O corte custa ${milhar(PRECO, 'pt')} won. Quanto a Younghee pagou?`,
    quanto: 'Quanto ela pagou, em won',
    menor: (v) => `${milhar(v, 'pt')} é menor do que ${milhar(PRECO, 'pt')}?`,
    sim: 'Sim: vale o primeiro caminho.',
    nao: 'Não: vale o segundo caminho.',
    seMenor: 'se o recebido for menor do que o preço, anota o fiado',
    seNao: 'se não for, anota “recebido tudo”',
    // A tradução da saída: o leitor de português não lê o coreano da tela.
    traducao: (fiado, v) => (fiado ? `“Younghee: fiado, ${milhar(PRECO - v, 'pt')} won”` : '“Younghee: recebido tudo”'),
  },
  ko: {
    titulo: `커트는 ${milhar(PRECO, 'ko')}원이에요. 영희는 얼마를 냈나요?`,
    quanto: '낸 돈, 원',
    menor: (v) => `${milhar(v, 'ko')}이 ${milhar(PRECO, 'ko')}보다 작나요?`,
    sim: '네. 첫 번째 길로 가요.',
    nao: '아니요. 두 번째 길로 가요.',
    seMenor: '받은 돈이 값보다 작으면 외상을 적어요',
    seNao: '아니면 “다 받음”을 적어요',
    traducao: () => '',
  },
};

/** O que muda com o valor: a pergunta respondida, o caminho, a saída e a tradução dela. */
function caso(valor, l) {
  const t = TEXTOS[l];
  const fiado = valor < PRECO;
  return {
    fiado,
    pergunta: `${t.menor(valor)} ${fiado ? t.sim : t.nao}`,
    saida: SAIDAS[valor / PASSO],
    traducao: t.traducao(fiado, valor),
  };
}

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const { pergunta, saida, traducao } = caso(COMECO, l);
  return `<div class="pagou"><h3>${t.titulo}</h3>
<label class="deslizar"><input type="range" min="0" max="${(SAIDAS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="${t.quanto}"><output>${milhar(COMECO, l)}</output></label>
<p class="nota pergunta" aria-live="polite">${pergunta}</p>
<ol class="caminhos">
<li class="vale"><code lang="ko">만약 받은돈이 값보다 작으면</code><span>${t.seMenor}</span></li>
<li><code lang="ko">아니면</code><span>${t.seNao}</span></li>
</ol>
<pre class="programa" lang="ko">${saida}</pre>
<p class="nota traducao"${l === 'ko' ? ' hidden' : ''}>${traducao}</p></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const controle = peca.querySelector('input');
  const [sim, nao] = peca.querySelectorAll('.caminhos li');
  const mostrar = () => {
    const valor = Number(controle.value);
    const { fiado, pergunta, saida, traducao } = caso(valor, l);
    peca.querySelector('output').textContent = milhar(valor, l);
    peca.querySelector('.pergunta').textContent = pergunta;
    peca.querySelector('.programa').textContent = saida;
    peca.querySelector('.traducao').textContent = traducao;
    sim.classList.toggle('vale', fiado);
    nao.classList.toggle('vale', !fiado);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
