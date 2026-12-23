// A peça do arquivo: cada vez que o leitor roda o programa, o caderno anota mais uma Younghee, e o arquivo cresce. As linhas
// são as que o `guardar` escreveu, compilado e rodado três vezes seguidas numa pasta vazia em 2026-12-17.

const LINHA = (n) => `${n}번 영희: 커피는 설탕 없이`;

const TEXTOS = {
  pt: {
    titulo: 'O programa e o arquivo',
    rodar: 'Rodar o programa',
    apagar: 'Apagar o jangbu.sqlite',
    vazio: 'Ainda não rodou. A pasta está vazia: não há <code>jangbu.sqlite</code>.',
    semArquivo: 'Não havia arquivo para apagar.',
    apagado: 'Arquivo apagado. Na próxima vez, o caderno começa do zero.',
    nasceu: 'O arquivo nasceu com uma linha. Feche, rode de novo e veja.',
    cresceu: (linhas) => `O arquivo tem ${linhas} linhas: as de antes ficaram, e o programa anotou mais uma Younghee.`,
  },
  ko: {
    titulo: '프로그램과 파일',
    rodar: '프로그램 실행하기',
    apagar: 'jangbu.sqlite 지우기',
    vazio: '아직 실행하지 않았어요. 폴더가 비어 있어요. <code>jangbu.sqlite</code>가 없어요.',
    semArquivo: '지울 파일이 없었어요.',
    apagado: '파일을 지웠어요. 다음에는 장부가 처음부터 시작해요.',
    nasceu: '파일이 한 줄과 함께 생겼어요. 닫고, 다시 실행해 보세요.',
    cresceu: (linhas) => `파일에 ${linhas}줄이 있어요. 전의 줄은 남았고, 프로그램이 영희를 하나 더 적었어요.`,
  },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const t = TEXTOS[lingua(qual)];
  return `<div class="terminal guardar"><h3>${t.titulo}</h3>
<p class="botoes"><button type="button" data-fazer="rodar">${t.rodar}</button> <button type="button" data-fazer="apagar">${t.apagar}</button></p>
<pre class="programa" lang="ko" aria-live="polite"> </pre>
<p class="nota">${t.vazio}</p></div>`;
}

export function ligar(peca) {
  const t = TEXTOS[lingua(peca.closest('[lang]')?.lang)];
  let linhas = 0;
  let vezes = 0;
  const tela = peca.querySelector('.programa');
  const nota = peca.querySelector('.nota');
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-fazer]');
    if (botao === null) return;
    if (botao.dataset.fazer === 'apagar') {
      linhas = 0;
      tela.textContent = ' ';
      nota.textContent = vezes === 0 ? t.semArquivo : t.apagado;
      return;
    }
    vezes += 1;
    linhas += 1;
    tela.textContent = Array.from({ length: linhas }, (_, i) => LINHA(i + 1)).join('\n');
    nota.textContent = linhas === 1 ? t.nasceu : t.cresceu(linhas);
  });
}
