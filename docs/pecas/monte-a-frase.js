// A peça da primeira frase: pôr os quatro pedaços na ordem do coreano. Certa, a frase mostra na tela de baixo o que o
// programa `jangbu.hmje` escreveu de verdade. Sem JavaScript, fica a frase pronta.

/** Na ordem certa: o pedaço e, em cada língua, o que ele quer dizer e a dica para quem o pôs fora do lugar. */
const PEDACOS = [
  ['"오늘 장부"', { pt: ['“caderno de hoje”', 'A frase começa pelo texto que você quer ver na tela.'], ko: ['화면에 쓸 글', '문장은 화면에 보여 줄 글로 시작해요.'] }],
  ['를', { pt: ['isto', 'O 를 gruda no fim do texto, para dizer “é isto aqui”.'], ko: ['조사', '를은 글 끝에 붙어서 “이것을”이라고 알려 줘요.'] }],
  ['출력한다', { pt: ['escreve', 'Em coreano o verbo espera: ele vem depois do que vai ser escrito.'], ko: ['화면에 쓴다', '한국어처럼 동사는 끝에 와요. 쓸 글 다음이에요.'] }],
  ['.', { pt: ['ponto final', 'O ponto é sempre o último.'], ko: ['마침표', '마침표는 언제나 맨 끝이에요.'] }],
];
const EMBARALHADOS = [2, 3, 0, 1];
const SAIDA = '오늘 장부';
const TEXTOS = {
  pt: {
    titulo: 'Monte a frase',
    sua: 'A sua frase',
    pedacos: 'Os pedaços',
    inicio: 'A frase pronta: “caderno de hoje”, isto, escreve.',
    pronta: 'É isso! “Caderno de hoje”, isto, escreve. E na tela aparece:',
    tirar: 'Toque nele para tirar.',
    vazia: 'Toque num pedaço para pôr na frase.',
    certo: 'Até aqui, certo. O que vem depois?',
    recomecar: 'Recomeçar',
  },
  ko: {
    titulo: '문장 만들기',
    sua: '내 문장',
    pedacos: '조각',
    inicio: '완성된 문장: "오늘 장부"를 출력한다.',
    pronta: '맞아요! 컴퓨터는 이 문장을 읽고 화면에 이렇게 써요:',
    tirar: '누르면 빠져요.',
    vazia: '조각을 눌러 문장에 넣어 보세요.',
    certo: '여기까지 맞아요. 다음은 뭘까요?',
    recomecar: '다시 하기',
  },
};

const botao = (i, l) =>
  `<button type="button" data-pedaco="${i}"><b lang="ko">${PEDACOS[i][0].replaceAll('"', '&quot;')}</b><small>${PEDACOS[i][1][l][0]}</small></button>`;

export function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  return `<div class="monte pronta"><h3>${t.titulo}</h3>
<div class="frase-montada" role="group" aria-label="${t.sua}">${PEDACOS.map((_, i) => botao(i, l)).join('')}</div>
<div class="pedacos" role="group" aria-label="${t.pedacos}"></div>
<p class="nota" aria-live="polite">${t.inicio}</p>
<pre class="programa" lang="ko">${SAIDA}</pre>
<button type="button" class="recomecar" hidden>${t.recomecar}</button></div>`;
}

export function ligar(peca) {
  const l = peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const frase = peca.querySelector('.frase-montada');
  const soltos = peca.querySelector('.pedacos');
  const nota = peca.querySelector('.nota');
  const tela = peca.querySelector('.programa');
  const recomecar = peca.querySelector('.recomecar');
  let postos = [];

  const mostrar = () => {
    frase.innerHTML = postos.map((i) => botao(i, l)).join('');
    soltos.innerHTML = EMBARALHADOS.filter((i) => !postos.includes(i))
      .map((i) => botao(i, l))
      .join('');
    const errado = postos.findIndex((pedaco, lugar) => pedaco !== lugar);
    const pronta = errado < 0 && postos.length === PEDACOS.length;
    if (pronta) nota.textContent = t.pronta;
    else if (errado >= 0) nota.textContent = `${PEDACOS[postos[errado]][1][l][1]} ${t.tirar}`;
    else nota.textContent = postos.length === 0 ? t.vazia : t.certo;
    peca.querySelector('.monte').classList.toggle('pronta', pronta);
    tela.textContent = pronta ? SAIDA : ' ';
    recomecar.hidden = postos.length === 0;
  };

  peca.addEventListener('click', ({ target }) => {
    const tocado = target.closest('button');
    if (tocado === null) return;
    if (tocado === recomecar) postos = [];
    else {
      const pedaco = Number(tocado.dataset.pedaco);
      postos = postos.includes(pedaco) ? postos.filter((i) => i !== pedaco) : [...postos, pedaco];
    }
    mostrar();
    // O botão tocado foi refeito: o teclado continua do próximo.
    (soltos.querySelector('button') ?? recomecar).focus({ preventScroll: true });
  });
  mostrar();
}
