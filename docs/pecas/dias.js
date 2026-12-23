// A peça das datas: o dia como número. O leitor escolhe quando a Younghee veio pela última vez e vê os dois números, a
// conta e o aviso. Os números são os que `날짜일수` devolveu, e as linhas as que o programa da lição escreveu com cada
// data, compilados e rodados em 2026-12-17.

const HOJE = 20804;
/** A data em português e em coreano, o número dela e as linhas da tela. */
const DATAS = [
  [{ pt: '15 de outubro', ko: '10월 15일' }, 20741, '10월 15일: 63일 전에 왔어요\n영희에게 연락하세요'],
  [{ pt: '2 de novembro', ko: '11월 2일' }, 20759, '11월 02일: 45일 전에 왔어요\n영희에게 연락하세요'],
  [{ pt: '3 de novembro', ko: '11월 3일' }, 20760, '11월 03일: 44일 전에 왔어요'],
  [{ pt: '20 de novembro', ko: '11월 20일' }, 20777, '11월 20일: 27일 전에 왔어요'],
  [{ pt: '10 de dezembro', ko: '12월 10일' }, 20797, '12월 10일: 7일 전에 왔어요'],
  [{ pt: '16 de dezembro', ko: '12월 16일' }, 20803, '12월 16일: 1일 전에 왔어요'],
];
const COMECO = 1;

const conta = (numero) => `${HOJE} − ${numero} = ${HOJE - numero}`;

const TEXTOS = {
  pt: {
    titulo: 'Hoje é 17 de dezembro de 2026. Quando a Younghee veio?',
    quando: 'O dia em que ela veio',
    entra: 'Os dois dias, como números',
    dentro: 'A conta',
    sai: 'Dias',
    numeros: (numero) => `hoje ${HOJE}, ela ${numero}`,
    aviso: (dias) => (dias >= 45 ? `${dias} é 45 ou mais: o caderno avisa.` : `${dias} é menos que 45: nada a avisar.`),
  },
  ko: {
    titulo: '오늘은 2026년 12월 17일이에요. 영희는 언제 왔나요?',
    quando: '영희가 온 날',
    entra: '두 날을 수로',
    dentro: '계산',
    sai: '지난 날',
    numeros: (numero) => `오늘 ${HOJE}, 영희 ${numero}`,
    aviso: (dias) => (dias >= 45 ? `${dias}일이 지났어요. 45일 이상이라 장부가 알려 줘요.` : `${dias}일이 지났어요. 45일이 안 돼서 알릴 게 없어요.`),
  },
};

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const [data, numero, tela] = DATAS[COMECO];
  return `<div class="dias"><h3>${t.titulo}</h3>
<label class="deslizar"><input type="range" min="0" max="${DATAS.length - 1}" step="1" value="${COMECO}" aria-label="${t.quando}"><output>${data[l]}</output></label>
<div class="engrenagem"><p class="entra"><small>${t.entra}</small><code>${t.numeros(numero)}</code></p>
<p class="dentro"><small>${t.dentro}</small><span>${conta(numero)}. ${t.aviso(HOJE - numero)}</span></p>
<p class="sai"><small>${t.sai}</small><code aria-live="polite">${HOJE - numero}</code></p></div>
<pre class="programa" lang="ko">${tela}</pre></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const [data, numero, tela] = DATAS[Number(controle.value)];
    peca.querySelector('output').textContent = data[l];
    peca.querySelector('.entra code').textContent = t.numeros(numero);
    peca.querySelector('.dentro span').textContent = `${conta(numero)}. ${t.aviso(HOJE - numero)}`;
    peca.querySelector('.sai code').textContent = String(HOJE - numero);
    peca.querySelector('.programa').textContent = tela;
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
