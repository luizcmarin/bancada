// O mapa da IDE: o esquema da janela, desenhado por nós (a licença não deixa mostrar a IDE, nem em foto), com as áreas que as
// lições usam. Tocar numa área diz para que serve. Não copia ícone, logo nem desenho dela: são retângulos e nomes.

/** As áreas: o nome na IDE e, em cada língua, o rótulo e para que serve. */
const AREAS = [
  {
    id: 'barra',
    ide: '실행',
    pt: ['Rodar', 'No meio do alto, o triângulo roda o programa: compila e abre. O atalho é Ctrl+R. A primeira vez leva alguns segundos, porque o computador traduz tudo antes de rodar.'],
    ko: ['', '위쪽 가운데의 삼각형이 프로그램을 실행해요. 컴파일하고 열어 주지요. 단축키는 Ctrl+R이에요. 처음에는 몇 초 걸려요. 실행하기 전에 컴퓨터가 전부 번역하거든요.'],
  },
  {
    id: 'arquivos',
    ide: '개요',
    pt: ['Os arquivos e o resumo', 'À esquerda, a árvore do projeto: o Project.hmjep, que diz o nome e as partes do programa, e a pasta Sources, com o código. Embaixo dela, o 개요, o resumo do arquivo aberto: as telas e as funções, com a linha de cada uma. A lição 13 separa o código em várias pastas.'],
    ko: ['파일과 개요', '왼쪽은 프로젝트의 파일 트리예요. 프로그램의 이름과 구성을 적은 Project.hmjep, 그리고 코드가 든 Sources 폴더가 있어요. 그 아래 개요에는 열린 파일의 화면과 함수가 줄 번호와 함께 나와요. 13강에서 코드를 여러 폴더로 나눠요.'],
  },
  {
    id: 'codigo',
    ide: '',
    pt: ['O código', 'No meio, o arquivo aberto. É onde se escreve. As palavras ganham cores conforme o papel delas na frase.'],
    ko: ['코드', '가운데는 열린 파일이에요. 여기에 코드를 써요. 낱말은 문장 속 역할에 따라 색이 달라져요.'],
  },
  {
    id: 'problemas',
    ide: '문제',
    pt: ['Os problemas', 'A primeira aba do painel de baixo: os erros e avisos, com o arquivo e a linha. É o primeiro lugar de olhar quando algo dá errado.'],
    ko: ['', '아래 패널의 첫 번째 탭이에요. 오류와 경고가 파일, 줄 번호와 함께 나와요. 뭔가 잘못되면 가장 먼저 볼 곳이에요.'],
  },
  {
    id: 'saida',
    ide: '출력',
    pt: ['A saída', 'A aba ao lado, no mesmo painel: o que o programa escreveu. Nas partes 1 a 3, o caderno aparece aqui.'],
    ko: ['', '같은 패널의 옆 탭이에요. 프로그램이 쓴 글이 나와요. 1부부터 3부까지는 장부가 여기에 나타나요.'],
  },
  {
    id: 'previa',
    ide: '미리보기',
    pt: ['A prévia', 'À direita do código, de alto a baixo, a prévia da tela, enquanto se escreve. Só serve aos programas de janela, a partir da lição 25.'],
    ko: ['', '코드 오른쪽에 위아래로 길게, 쓰는 동안 화면이 어떻게 보일지 나와요. 창이 있는 프로그램에만 쓰여요. 25강부터예요.'],
  },
  {
    id: 'propriedades',
    ide: '',
    pt: ['As propriedades', 'Na ponta direita, as propriedades do que se escolhe: tocar numa linha do código ou numa camada da prévia mostra aqui as do elemento.'],
    ko: ['속성', '오른쪽 끝에는 고른 것의 속성이 나와요. 코드의 한 줄이나 미리보기의 한 레이어를 누르면 그 요소의 속성이 여기에 보여요.'],
  },
];

const TEXTOS = {
  pt: {
    titulo: 'A bancada de trabalho, em esquema',
    grupo: 'As áreas da janela da IDE',
    nota: 'Toque numa área para ver para que serve. O desenho é nosso: só os lugares são os da janela de verdade.',
  },
  ko: {
    titulo: '작업실 구조도',
    grupo: 'IDE 창의 영역',
    nota: '영역을 눌러 무엇을 하는 곳인지 보세요. 그림은 직접 그린 것이고, 자리만 실제 창과 같아요.',
  },
};

const lingua = (peca) => (peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt');

/** O rótulo da área: o nome da IDE em destaque e, embaixo, o da língua (no coreano, só quando diz mais que o da IDE). */
function area({ id, ide, ...ditos }, l) {
  const [rotulo] = ditos[l];
  return `<button type="button" class="area area-${id}" data-area="${id}" aria-pressed="false">${ide === '' ? '' : `<b lang="ko">${ide}</b>`}${rotulo === '' ? '' : `<span>${rotulo}</span>`}</button>`;
}

export function html(l = 'pt') {
  const t = TEXTOS[l] ?? TEXTOS.pt;
  return `<div class="mapa-ide"><h3>${t.titulo}</h3>
<div class="ide-esquema" role="group" aria-label="${t.grupo}">${AREAS.map((a) => area(a, l === 'ko' ? 'ko' : 'pt')).join('')}</div>
<p class="nota" aria-live="polite">${t.nota}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca);
  peca.addEventListener('click', ({ target }) => {
    const tocada = target.closest('[data-area]');
    if (tocada === null) return;
    for (const outra of peca.querySelectorAll('[data-area]')) outra.setAttribute('aria-pressed', String(outra === tocada));
    const { ide, ...ditos } = AREAS.find(({ id }) => id === tocada.dataset.area);
    const [rotulo, serve] = ditos[l];
    const nome = l === 'ko' ? rotulo || ide : `${rotulo}${ide === '' ? '' : ` (${ide})`}`;
    peca.querySelector('.nota').textContent = `${nome}: ${serve}`;
  });
}
