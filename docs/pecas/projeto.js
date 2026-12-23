// A peça do projeto: o mapa dos três arquivos da lição. O leitor toca num arquivo e vê o que mora nele e quem o enxerga.
// O conteúdo é o do projeto da lição, que compilou e rodou em 2026-12-17.

/** O caminho e, em cada língua, o papel, o que mora ali e quem vê. */
const ARQUIVOS = [
  [
    'Project.hmjep',
    {
      pt: ['O índice do projeto', 'Diz que há dois módulos, 장부 e 글자, que o 글자 depende do 장부, e que o programa começa pelo 글자.', 'Ninguém o importa: o compilador o lê primeiro.'],
      ko: ['프로젝트의 목차', '모듈이 장부와 글자 둘이고, 글자가 장부에 기대고, 프로그램이 글자에서 시작한다고 말해요.', '아무도 가져오지 않아요. 컴파일러가 가장 먼저 읽어요.'],
    },
  ],
  [
    'Sources/장부/돈.hmje',
    {
      pt: ['O núcleo: as regras', 'O 돈구분, a ficha 돈 e as tarefas 외상잔액 e 현금. Nenhuma linha escreve na tela.', 'Só o que tem 공개 sai do módulo. O resto fica dentro dele.'],
      ko: ['중심: 규칙', '돈구분, 돈 카드, 그리고 외상잔액과 현금 일이에요. 화면에 쓰는 줄은 하나도 없어요.', '공개가 붙은 것만 모듈 밖으로 나가요. 나머지는 안에 남아요.'],
    },
  ],
  [
    'Sources/글자/main.hmje',
    {
      pt: ['A porta de texto', 'O 앱시작: as linhas do dia, as chamadas às tarefas e o 출력한다.', 'Diz 장부를 가져온다, e passa a ver o que o 장부 deixou público.'],
      ko: ['글로 보여 주는 문', '앱시작이에요. 오늘의 줄, 일을 부르는 것, 그리고 출력한다.', '장부를 가져온다라고 말하고, 장부가 공개한 것을 보게 돼요.'],
    },
  ],
];

const TEXTOS = {
  pt: { titulo: 'Toque num arquivo', arquivo: 'Arquivo', quem: 'Quem vê' },
  ko: { titulo: '파일을 눌러 보세요', arquivo: '파일', quem: '누가 보나요' },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const t = TEXTOS[l];
  const [caminho, textos] = ARQUIVOS[1];
  const [papel, mora, ve] = textos[l];
  return `<div class="projeto"><h3>${t.titulo}</h3>
<ul class="arvore" lang="ko">${ARQUIVOS.map(([nome], i) => `<li><button type="button" data-arquivo="${i}" aria-pressed="${i === 1}"><code>${nome}</code></button></li>`).join('')}</ul>
<div class="engrenagem" aria-live="polite"><p class="entra"><small>${t.arquivo}</small><code lang="ko">${caminho}</code></p>
<p class="dentro"><small>${papel}</small><span>${mora}</span></p>
<p class="sai"><small>${t.quem}</small><span>${ve}</span></p></div></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-arquivo]');
    if (botao === null) return;
    const [caminho, textos] = ARQUIVOS[Number(botao.dataset.arquivo)];
    const [papel, mora, ve] = textos[l];
    for (const outro of peca.querySelectorAll('[data-arquivo]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.entra code').textContent = caminho;
    peca.querySelector('.dentro small').textContent = papel;
    peca.querySelector('.dentro span').textContent = mora;
    peca.querySelector('.sai span').textContent = ve;
  });
}
