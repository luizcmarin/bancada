// A peça da função: o 외상 como uma máquina. Entram o preço e o que a cliente pagou, sai o que ficou devendo. Os onze
// resultados são os que a função `외상`, a mesma do `funcao.hmje`, devolveu ao ser chamada com cada valor em 2026-12-17.

const PRECO = 30000;
const PASSO = 5000;
const COMECO = 10000;
const DEVOLVIDOS = [30000, 25000, 20000, 15000, 10000, 5000, 0, 0, 0, 0, 0];

/** O separador de milhar de cada língua: o ponto no português, a vírgula no coreano. */
const milhar = (valor, l) => String(valor).replace(/\B(?=(\d{3})+$)/g, l === 'ko' ? ',' : '.');

const TEXTOS = {
  pt: {
    titulo: `O preço é ${milhar(PRECO, 'pt')} won. Quanto ela pagou?`,
    quanto: 'Quanto ela pagou, em won',
    entra: 'Entra',
    dentro: 'Lá dentro',
    sai: 'Sai',
    menor: (p) => `${milhar(p, 'pt')} é menor do que ${milhar(PRECO, 'pt')}: a função devolve a diferença.`,
    naoMenor: (p) => `${milhar(p, 'pt')} não é menor do que ${milhar(PRECO, 'pt')}: a função devolve zero.`,
  },
  ko: {
    titulo: `값은 ${milhar(PRECO, 'ko')}원이에요. 손님은 얼마를 냈나요?`,
    quanto: '낸 돈, 원',
    entra: '들어가는 것',
    dentro: '안에서',
    sai: '나오는 것',
    menor: (p) => `${milhar(p, 'ko')}이 ${milhar(PRECO, 'ko')}보다 작아요. 함수는 차이를 돌려줘요.`,
    naoMenor: (p) => `${milhar(p, 'ko')}은 ${milhar(PRECO, 'ko')}보다 작지 않아요. 함수는 0을 돌려줘요.`,
  },
};

const chamada = (pago) => `외상(${PRECO}, ${pago})`;
const explicar = (pago, t) => (pago < PRECO ? t.menor(pago) : t.naoMenor(pago));

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  return `<div class="maquina"><h3>${t.titulo}</h3>
<label class="deslizar"><input type="range" min="0" max="${(DEVOLVIDOS.length - 1) * PASSO}" step="${PASSO}" value="${COMECO}" aria-label="${t.quanto}"><output>${milhar(COMECO, l)}</output></label>
<div class="engrenagem"><p class="entra"><small>${t.entra}</small><code lang="ko">${chamada(COMECO)}</code></p>
<p class="dentro"><small>${t.dentro}</small><span>${explicar(COMECO, t)}</span></p>
<p class="sai"><small>${t.sai}</small><code lang="ko" aria-live="polite">${DEVOLVIDOS[COMECO / PASSO]}</code></p></div></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const pago = Number(controle.value);
    peca.querySelector('output').textContent = milhar(pago, l);
    peca.querySelector('.entra code').textContent = chamada(pago);
    peca.querySelector('.dentro span').textContent = explicar(pago, t);
    peca.querySelector('.sai code').textContent = String(DEVOLVIDOS[pago / PASSO]);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
