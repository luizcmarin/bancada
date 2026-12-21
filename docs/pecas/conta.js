// A peça das contas: marcar o que a Younghee fez no salão e ver o total, o desconto e o que cobrar. As oito saídas são as
// que o `total.hmje` escreveu, compilado e rodado com cada combinação dos três serviços em 2026-12-17.

const SERVICOS = [
  ['커트', 30000, 'corte'],
  ['염색', 50000, 'tintura'],
  ['샴푸', 15000, 'xampu'],
];
/** Pelo número da combinação: o bit 1 é o corte, o 2 a tintura e o 4 o xampu. */
const SAIDAS = [
  ['영희: 0원', '단골 할인: 0원', '받을 돈: 0원'],
  ['영희: 30000원', '단골 할인: 3000원', '받을 돈: 27000원'],
  ['영희: 50000원', '단골 할인: 5000원', '받을 돈: 45000원'],
  ['영희: 80000원', '단골 할인: 8000원', '받을 돈: 72000원'],
  ['영희: 15000원', '단골 할인: 1500원', '받을 돈: 13500원'],
  ['영희: 45000원', '단골 할인: 4500원', '받을 돈: 40500원'],
  ['영희: 65000원', '단골 할인: 6500원', '받을 돈: 58500원'],
  ['영희: 95000원', '단골 할인: 9500원', '받을 돈: 85500원'],
];
const COMECO = 3;

const TEXTOS = {
  pt: {
    titulo: 'O que a Younghee fez hoje?',
    servicos: 'Os serviços',
    preco: (pt, valor) => ` ${pt}, ${String(valor).replace(/\B(?=(\d{3})+$)/g, '.')} won`,
    nota: 'O desconto de freguês é o total dividido por 10, e o que cobrar é o total menos o desconto.',
  },
  ko: {
    titulo: '영희는 오늘 무엇을 했나요?',
    servicos: '서비스',
    preco: (_, valor) => ` ${String(valor).replace(/\B(?=(\d{3})+$)/g, ',')}원`,
    nota: '단골 할인은 합계를 10으로 나눈 값이고, 받을 돈은 합계에서 할인을 뺀 값이에요.',
  },
};

export function html(lingua = 'pt') {
  const t = TEXTOS[lingua === 'ko' ? 'ko' : 'pt'];
  return `<div class="conta"><h3>${t.titulo}</h3>
<div class="servicos" role="group" aria-label="${t.servicos}">${SERVICOS.map(
    ([ko, preco, pt], i) =>
      `<label><input type="checkbox" value="${2 ** i}"${COMECO & (2 ** i) ? ' checked' : ''}> <b lang="ko">${ko}</b>${t.preco(pt, preco)}</label>`,
  ).join('')}</div>
<ol class="contas" lang="ko">${SERVICOS.map(([ko], i) => `<li${COMECO & (2 ** i) ? ' class="vale"' : ''}><code>합계는 합계 + ${ko}이다.</code></li>`).join('')}</ol>
<pre class="programa" lang="ko" aria-live="polite">${SAIDAS[COMECO].join('\n')}</pre>
<p class="nota">${t.nota}</p></div>`;
}

export function ligar(peca) {
  const marcas = [...peca.querySelectorAll('input')];
  const linhas = peca.querySelectorAll('.contas li');
  const mostrar = () => {
    const combinacao = marcas.reduce((soma, marca) => soma + (marca.checked ? Number(marca.value) : 0), 0);
    for (const [i, linha] of linhas.entries()) linha.classList.toggle('vale', marcas[i].checked);
    peca.querySelector('.programa').textContent = SAIDAS[combinacao].join('\n');
  };
  for (const marca of marcas) marca.addEventListener('change', mostrar);
  mostrar(); // o navegador lembra as marcas de antes ao recarregar
}
