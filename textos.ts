/** O que o site diz fora dos artigos, em cada língua, com o nome do blog. */

export const LINGUAS = ['pt', 'ko', 'en'] as const;
export type Lingua = (typeof LINGUAS)[number];

export const ENDERECO = 'https://bancada.luizcmarin.com.br/';
export const REPOSITORIO = 'https://github.com/luizcmarin/bancada';

export type Assunto = 'hmje' | 'windows' | 'graficos' | 'ferramentas';
export type Estado = 'relatado' | 'corrigido' | 'nao-era' | 'proprio' | 'acompanhando';
/** O que o painel de acessibilidade liga e desliga, além do tamanho do texto; o `tema.js` conhece os mesmos nomes. */
export type Ajuste = 'contraste' | 'espaco' | 'links' | 'parado';
export type Aparelho = 'android' | 'ios' | 'computador';
export type Tipo = 'analise' | 'construcao' | 'medida' | 'nota' | 'apresentacao' | 'historia';

interface Textos {
  readonly tag: string;
  /** O nome do blog. */
  readonly nome: string;
  readonly lingua: string;
  readonly frase: string;
  /** O título da página inicial, em duas linhas, e o que se lê em cima da régua. */
  readonly abertura: readonly [string, string];
  readonly regua: string;
  readonly temaClaro: string;
  readonly temaEscuro: string;
  readonly acessibilidade: string;
  readonly acessibilidadeAjuda: string;
  readonly tamanhoDoTexto: string;
  /** Cada ajuste: o nome e o que ele faz. */
  readonly ajustes: Readonly<Record<Ajuste, readonly [string, string]>>;
  readonly padrao: string;
  readonly fechar: string;
  readonly atalho: string;
  /** O passo a passo do atalho, para o navegador que não deixa a página oferecê-lo. */
  readonly atalhoComo: Readonly<Record<Aparelho, readonly string[]>>;
  readonly artigos: string;
  readonly maisNovo: string;
  readonly inicio: string;
  readonly gureum: string;
  /** O curso, no menu (o inglês não o tem). */
  readonly aprenda: string;
  readonly sobre: string;
  /** A assinatura no fim do artigo. */
  readonly quem: string;
  readonly maisSobre: string;
  readonly assuntos: Readonly<Record<Assunto, string>>;
  readonly estados: Readonly<Record<Estado, string>>;
  readonly tipos: Readonly<Record<Tipo, string>>;
  readonly navSite: string;
  readonly navAssuntos: string;
  readonly navLinguas: string;
  readonly pular: string;
  /** O botão que volta ao alto da página, quando ela já rolou. */
  readonly topo: string;
  readonly ficha: string;
  readonly estado: string;
  readonly tipo: string;
  readonly versoes: string;
  readonly maquina: string;
  readonly testado: string;
  readonly lido: string;
  readonly publicado: string;
  readonly revisto: string;
  readonly issue: string;
  readonly exemplo: string;
  readonly codigo: string;
  readonly documentacao: string;
  readonly daDocumentacao: string;
  readonly medido: string;
  readonly deduzido: string;
  readonly explicaMedido: string;
  readonly explicaDeduzido: string;
  readonly copiar: string;
  readonly copiado: string;
  readonly rascunho: string;
  readonly traducao: string;
  readonly original: string;
  readonly vinculo: string;
  readonly licenca: (mit: string, mit0: string) => string;
  readonly erro: string;
  readonly novidades: string;
  readonly naoAchei: string;
  readonly voltar: string;
}

export const TEXTOS: Readonly<Record<Lingua, Textos>> = {
  pt: {
    tag: 'pt-BR',
    nome: 'Minha bancada',
    lingua: 'Português',
    frase: 'Aqui eu desmonto programas até entender como funcionam, e conto o que achei.',
    abertura: ['Comecei em 1983.', 'Ainda não terminei.'],
    regua: 'O mesmo “oi”, nas linguagens por onde passei. Toque em uma.',
    temaClaro: 'Usar o tema claro',
    temaEscuro: 'Usar o tema escuro',
    acessibilidade: 'Acessibilidade',
    acessibilidadeAjuda: 'Muda na hora, vale para o site inteiro e fica só neste aparelho.',
    tamanhoDoTexto: 'Tamanho do texto',
    ajustes: {
      contraste: ['Mais contraste', 'Cores mais fortes entre o texto e o fundo.'],
      espaco: ['Mais espaço no texto', 'Linhas, palavras e letras mais afastadas.'],
      links: ['Sublinhar todos os links', 'Também os do menu e os títulos.'],
      parado: ['Parar as animações', 'A abertura da página inicial fica parada.'],
    },
    padrao: 'Voltar ao padrão',
    fechar: 'Fechar',
    atalho: 'Criar atalho na tela inicial',
    atalhoComo: {
      android: ['Abra o menu do navegador (os três pontinhos).', 'Toque em <strong>Adicionar à tela inicial</strong> e confirme.'],
      ios: [
        'Toque em <strong>Compartilhar</strong>, o quadrado com a seta para cima.',
        'Role a lista e toque em <strong>Adicionar à Tela de Início</strong>.',
        'Toque em <strong>Adicionar</strong>.',
      ],
      computador: [
        'No Chrome ou no Edge, clique no ícone de instalar, no fim da barra de endereço, e confirme.',
        'No Safari do Mac, abra o menu <strong>Arquivo</strong> e escolha <strong>Adicionar ao Dock</strong>.',
      ],
    },
    artigos: 'Artigos',
    maisNovo: 'O artigo mais novo',
    inicio: 'Início',
    gureum: 'Gureum',
    aprenda: 'Aprenda',
    sobre: 'Sobre',
    quem: 'Escrito por Luiz Marin.',
    maisSobre: 'Mais sobre mim',
    assuntos: { hmje: 'HMJE', windows: 'Windows', graficos: 'Gráficos', ferramentas: 'Ferramentas' },
    estados: {
      relatado: 'Relatado',
      corrigido: 'Corrigido',
      'nao-era': 'Não era defeito',
      proprio: 'Próprio',
      acompanhando: 'Em acompanhamento',
    },
    tipos: { analise: 'Análise', construcao: 'Construção', medida: 'Medida', nota: 'Nota', apresentacao: 'Apresentação', historia: 'História' },
    navSite: 'Páginas',
    navAssuntos: 'Assuntos',
    navLinguas: 'Idioma',
    pular: 'Ir para o texto',
    topo: 'Voltar ao topo',
    ficha: 'Ficha',
    estado: 'Estado',
    tipo: 'Tipo',
    versoes: 'Versões',
    maquina: 'Máquina',
    testado: 'Testado em',
    lido: 'Fontes lidas em',
    publicado: 'Publicado em',
    revisto: 'Revisto em',
    issue: 'Relato',
    exemplo: 'Exemplo',
    codigo: 'Código',
    documentacao: 'Documentação oficial',
    daDocumentacao: 'em coreano e inglês',
    medido: 'medido',
    deduzido: 'deduzido',
    explicaMedido: 'Rodou na minha máquina, e você pode repetir',
    explicaDeduzido: 'Leitura e raciocínio: pode estar errado',
    copiar: 'Copiar',
    copiado: 'Copiado',
    rascunho: 'Rascunho: ainda sem a sua aprovação. Não vai para o site.',
    traducao: 'Esta página é uma tradução.',
    original: 'O original está em português.',
    vinculo:
      'Página pessoal de Luiz Marin, sem vínculo com a Semtle Inc., o KAIST ou a Microsoft. HMJE é marca de 오현우. Windows é marca do grupo Microsoft.',
    licenca: (mit, mit0) =>
      `Textos, fotos de tela e código do site em <a href="${mit}">MIT</a>; os exemplos, em <a href="${mit0}">MIT-0</a>, sem obrigação de crédito. Os meus retratos e os desenhos do Gureum são meus. Texto e testes de Luiz Marin, com a ajuda de IA.`,
    erro: 'Achou um erro?',
    novidades: 'Novidades (Atom)',
    naoAchei: 'Esta página não existe.',
    voltar: 'Ver os artigos',
  },
  ko: {
    tag: 'ko',
    nome: '나의 작업대',
    lingua: '한국어',
    frase: '프로그램이 어떻게 움직이는지 알 때까지 뜯어보고, 알아낸 것을 적습니다.',
    abertura: ['1983년에 시작했습니다.', '아직 끝나지 않았습니다.'],
    regua: '제가 거쳐 온 언어로 쓴 같은 인사입니다. Oi는 포르투갈어로 안녕입니다. 하나를 눌러 보십시오.',
    temaClaro: '밝은 테마로 바꾸기',
    temaEscuro: '어두운 테마로 바꾸기',
    acessibilidade: '접근성',
    acessibilidadeAjuda: '바로 바뀌고 사이트 전체에 적용되며, 이 기기에만 저장됩니다.',
    tamanhoDoTexto: '글자 크기',
    ajustes: {
      contraste: ['대비 높이기', '글자와 배경의 색 차이를 더 크게 합니다.'],
      espaco: ['글 간격 넓히기', '줄, 낱말, 글자 사이를 넓힙니다.'],
      links: ['모든 링크에 밑줄 긋기', '메뉴와 제목의 링크에도 긋습니다.'],
      parado: ['움직임 멈추기', '첫 페이지의 애니메이션을 멈춥니다.'],
    },
    padrao: '기본값으로 되돌리기',
    fechar: '닫기',
    atalho: '홈 화면에 바로가기 만들기',
    atalhoComo: {
      android: ['브라우저 메뉴(점 세 개)를 엽니다.', '<strong>홈 화면에 추가</strong>를 누르고 확인합니다.'],
      ios: [
        '<strong>공유</strong>(위쪽 화살표가 있는 네모)를 누릅니다.',
        '목록을 내려 <strong>홈 화면에 추가</strong>를 누릅니다.',
        '<strong>추가</strong>를 누릅니다.',
      ],
      computador: [
        'Chrome이나 Edge에서는 주소 표시줄 끝의 설치 아이콘을 누르고 확인합니다.',
        'Mac의 Safari에서는 <strong>파일</strong> 메뉴에서 <strong>Dock에 추가</strong>를 고릅니다.',
      ],
    },
    artigos: '글',
    maisNovo: '가장 새로운 글',
    inicio: '처음',
    gureum: '구름이',
    aprenda: '배우기',
    sobre: '소개',
    quem: '글쓴이는 루이스 마린입니다.',
    maisSobre: '글쓴이 소개',
    assuntos: { hmje: 'HMJE', windows: 'Windows', graficos: '그래픽', ferramentas: '도구' },
    estados: {
      relatado: '보고함',
      corrigido: '고쳐짐',
      'nao-era': '결함이 아니었음',
      proprio: '직접 만든 것',
      acompanhando: '지켜보는 중',
    },
    tipos: { analise: '분석', construcao: '제작', medida: '측정', nota: '메모', apresentacao: '소개', historia: '이야기' },
    navSite: '페이지',
    navAssuntos: '주제',
    navLinguas: '언어',
    pular: '본문으로 가기',
    topo: '맨 위로',
    ficha: '시험 정보',
    estado: '상태',
    tipo: '종류',
    versoes: '버전',
    maquina: '컴퓨터',
    testado: '시험한 날',
    lido: '자료를 읽은 날',
    publicado: '올린 날',
    revisto: '고친 날',
    issue: '보고',
    exemplo: '예제',
    codigo: '코드',
    documentacao: '공식 문서',
    daDocumentacao: '한국어와 영어',
    medido: '측정',
    deduzido: '추정',
    explicaMedido: '제 컴퓨터에서 실행한 결과이며, 직접 해 보실 수 있습니다',
    explicaDeduzido: '읽고 생각한 내용이라 틀릴 수 있습니다',
    copiar: '복사',
    copiado: '복사함',
    rascunho: '초안입니다. 아직 공개하지 않습니다.',
    traducao: '이 글은 번역입니다.',
    original: '원문은 포르투갈어입니다.',
    vinculo:
      'Luiz Marin의 개인 페이지이며 Semtle Inc., KAIST, Microsoft와 관계가 없습니다. HMJE는 오현우의 상표이고, Windows는 Microsoft 그룹의 상표입니다.',
    licenca: (mit, mit0) =>
      `글, 화면 사진, 사이트 코드는 <a href="${mit}">MIT</a>, 예제는 출처 표시 의무가 없는 <a href="${mit0}">MIT-0</a>입니다. 제 초상과 구름이 그림의 권리는 저에게 있습니다. 글과 시험은 Luiz Marin이 AI의 도움을 받아 했습니다.`,
    erro: '틀린 곳을 찾으셨나요?',
    novidades: '새 글 (Atom)',
    naoAchei: '없는 페이지입니다.',
    voltar: '글 목록 보기',
  },
  en: {
    tag: 'en',
    nome: 'My workbench',
    lingua: 'English',
    frase: 'I take programs apart until I understand how they work, and write down what I find.',
    abertura: ['I started in 1983.', 'I am not done yet.'],
    regua: 'The same “oi”, Portuguese for “hi”, in the languages I have used. Pick one.',
    temaClaro: 'Use the light theme',
    temaEscuro: 'Use the dark theme',
    acessibilidade: 'Accessibility',
    acessibilidadeAjuda: 'Changes apply at once, to the whole site, and stay on this device only.',
    tamanhoDoTexto: 'Text size',
    ajustes: {
      contraste: ['More contrast', 'Stronger colors between text and background.'],
      espaco: ['More space in the text', 'Lines, words and letters further apart.'],
      links: ['Underline every link', 'The menu and the titles too.'],
      parado: ['Stop the animations', 'The opening of the home page stays still.'],
    },
    padrao: 'Back to the default',
    fechar: 'Close',
    atalho: 'Add a shortcut to the home screen',
    atalhoComo: {
      android: ['Open the browser menu (the three dots).', 'Tap <strong>Add to Home screen</strong> and confirm.'],
      ios: [
        'Tap <strong>Share</strong>, the square with the arrow pointing up.',
        'Scroll the list and tap <strong>Add to Home Screen</strong>.',
        'Tap <strong>Add</strong>.',
      ],
      computador: [
        'In Chrome or Edge, click the install icon at the end of the address bar and confirm.',
        'In Safari on a Mac, open the <strong>File</strong> menu and choose <strong>Add to Dock</strong>.',
      ],
    },
    artigos: 'Articles',
    maisNovo: 'The newest article',
    inicio: 'Home',
    gureum: 'Gureum',
    aprenda: 'Learn',
    sobre: 'About',
    quem: 'Written by Luiz Marin.',
    maisSobre: 'More about me',
    assuntos: { hmje: 'HMJE', windows: 'Windows', graficos: 'Graphics', ferramentas: 'Tools' },
    estados: {
      relatado: 'Reported',
      corrigido: 'Fixed',
      'nao-era': 'Not a bug',
      proprio: 'My own work',
      acompanhando: 'Following',
    },
    tipos: { analise: 'Analysis', construcao: 'Build', medida: 'Measurement', nota: 'Note', apresentacao: 'Introduction', historia: 'History' },
    navSite: 'Pages',
    navAssuntos: 'Topics',
    navLinguas: 'Language',
    pular: 'Skip to the text',
    topo: 'Back to top',
    ficha: 'Test record',
    estado: 'Status',
    tipo: 'Kind',
    versoes: 'Versions',
    maquina: 'Machine',
    testado: 'Tested on',
    lido: 'Sources read on',
    publicado: 'Published on',
    revisto: 'Revised on',
    issue: 'Report',
    exemplo: 'Example',
    codigo: 'Code',
    documentacao: 'Official documentation',
    daDocumentacao: 'in Korean and English',
    medido: 'measured',
    deduzido: 'inferred',
    explicaMedido: 'It ran on my machine, and you can repeat it',
    explicaDeduzido: 'Reading and reasoning: it may be wrong',
    copiar: 'Copy',
    copiado: 'Copied',
    rascunho: 'Draft: not approved yet, not on the site.',
    traducao: 'This page is a translation.',
    original: 'The original is in Portuguese.',
    vinculo:
      'A personal page by Luiz Marin, not affiliated with Semtle Inc., KAIST or Microsoft. HMJE is a trademark of 오현우. Windows is a trademark of the Microsoft group of companies.',
    licenca: (mit, mit0) =>
      `Text, screenshots and site code under <a href="${mit}">MIT</a>; the examples under <a href="${mit0}">MIT-0</a>, no attribution required. My portraits and the Gureum drawings are mine. Written and tested by Luiz Marin, with the help of AI.`,
    erro: 'Found a mistake?',
    novidades: 'News (Atom)',
    naoAchei: 'This page does not exist.',
    voltar: 'See the articles',
  },
};
