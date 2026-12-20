// A peça da partícula: o leitor escolhe uma palavra e vê a conta inteira, dos três bytes da última letra ao 받침 e à
// partícula. Os bytes e o 받침 são os que o `peca.hmje` da aula R4 escreveu, e as frases as do `particula.hmje` e do
// `resposta.hmje`, compilados e rodados em 2026-12-18.

const PALAVRAS = [
  { palavra: '손님', bytes: [235, 139, 152], fim: 16, frase: '손님을 찾기, 손님이 없어요', ro: '손님으로 찾기' },
  { palavra: '학생', bytes: [236, 131, 157], fim: 21, frase: '학생을 찾기, 학생이 없어요', ro: '학생으로 찾기' },
  { palavra: '단골', bytes: [234, 179, 168], fim: 8, frase: '단골을 찾기, 단골이 없어요', ro: '단골로 찾기' },
  { palavra: '아이', bytes: [236, 157, 180], fim: 0, frase: '아이를 찾기, 아이가 없어요', ro: '아이로 찾기' },
  { palavra: '수강료', bytes: [235, 163, 140], fim: 0, frase: '수강료를 찾기, 수강료가 없어요', ro: '수강료로 찾기' },
  { palavra: 'VIP', bytes: [86, 73, 80], fim: -1, frase: 'VIP을(를) 찾기, VIP이(가) 없어요', ro: 'VIP(으)로 찾기' },
];
const NOMES = { 0: 'nenhuma: a sílaba acaba na vogal', 8: 'ㄹ', 16: 'ㅁ', 21: 'ㅇ' };
const COMECO = 0;

function conta({ palavra, bytes: [um, dois, tres], fim }) {
  if (fim < 0) {
    return `<li>Os três últimos bytes são <code>${um} ${dois} ${tres}</code>, as letras V, I e P.</li>
<li>O primeiro não está entre 234 e 237, onde começa toda letra do 한글: não é 한글.</li>
<li>A tarefa devolve <code>-1</code>, e a frase usa a forma dupla, como se escreve à mão quando não se sabe.</li>`;
  }
  const numero = (um - 224) * 4096 + (dois - 128) * 64 + (tres - 128);
  const distancia = numero - 44032;
  return `<li>A última letra, <b lang="ko">${[...palavra].at(-1)}</b>, ocupa três bytes: <code>${um} ${dois} ${tres}</code>.</li>
<li>O número dela: <code>(${um} − 224) × 4096 + (${dois} − 128) × 64 + (${tres} − 128) = ${numero}</code>.</li>
<li>Depois do 가, que é 44032: <code>${numero} − 44032 = ${distancia}</code>, e <code>${distancia} % 28 = ${fim}</code>.</li>
<li>O 받침 de número ${fim} é <b lang="ko">${NOMES[fim]}</b>.</li>`;
}

const corpo = (indice) => {
  const escolhida = PALAVRAS[indice];
  return `<ol class="conta-passos">${conta(escolhida)}</ol>
<pre class="programa" lang="ko">${escolhida.frase}\n${escolhida.ro}</pre>`;
};

export function html() {
  return `<div class="particula"><h3>Escolha a palavra da casa e veja a partícula sair da conta</h3>
<p class="botoes" role="group" aria-label="A palavra">${PALAVRAS.map(
    ({ palavra }, i) => `<button type="button" lang="ko" data-indice="${i}" aria-pressed="${i === COMECO}">${palavra}</button>`,
  ).join(' ')}</p>
<div class="resultado" aria-live="polite">${corpo(COMECO)}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-indice]');
    if (botao === null) return;
    for (const outro of peca.querySelectorAll('[data-indice]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.resultado').innerHTML = corpo(Number(botao.dataset.indice));
  });
}
