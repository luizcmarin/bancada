// A peça da evolução: as dez linguagens numa linha do tempo, e um controle que leva a um ano. As fontes de cada data
// estão no fim do artigo `dez-linguagens-e-a-hmje`.

const DE = 1957;
const ATE = 2028;
const HOJE = 2026;
/** O ano em que o Luiz começou. */
const COMECEI = 1983;

/** O nome, o ano da última versão (sem ele, continua saindo versão) e os marcos. */
const LINGUAGENS = [
  { nome: 'COBOL', marcos: [1960, 2023] },
  { nome: 'BASIC', marcos: [1964] },
  { nome: 'Clipper', fim: 1997, marcos: [1985, 1997] },
  { nome: 'Clarion', marcos: [1986, 2025] },
  { nome: 'Visual Basic', fim: 1998, marcos: [1991, 1998] },
  { nome: 'Delphi', marcos: [1995, 2011, 2017] },
  { nome: 'PHP', marcos: [1995, 2015, 2026] },
  { nome: 'C#', marcos: [2002, 2023, 2026] },
  { nome: 'Kotlin', marcos: [2011, 2016, 2017, 2023] },
  { nome: 'HMJE', marcos: [2026] },
];

export const TEXTOS = {
  pt: {
    titulo: 'De 1960 a 2026',
    ano: 'Ano',
    comecei: 'comecei',
    existiam: (n) => {
      if (n === 10) return 'As dez existem';
      if (n === 1) return 'Uma das dez já existia';
      return `${['Duas', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove'][n - 2]} das dez já existiam`;
    },
    desde: (ano) => `Em ${ano}`,
    euComecei: 'Foi quando eu comecei, e desta lista só havia COBOL e BASIC.',
    marcos: {
      'COBOL 1960': 'COBOL: programas escritos com frases, em inglês.',
      'COBOL 2023': 'COBOL: a norma internacional ganha a terceira edição.',
      'BASIC 1964': 'BASIC: programar deixa de ser só para especialistas.',
      'Clipper 1985': 'Clipper: o programa de banco de dados vira um executável.',
      'Clipper 1997': 'Clipper: sai a última versão, a 5.3b.',
      'Clarion 1986': 'Clarion: o banco de dados e a tela descritos na própria linguagem.',
      'Clarion 2025': 'Clarion: sai a versão 12.',
      'Visual Basic 1991': 'Visual Basic: desenhar a janela e escrever o que acontece no clique.',
      'Visual Basic 1998': 'Visual Basic: sai o 6, o último da linha clássica.',
      'Delphi 1995': 'Delphi: a tela desenhada, com um executável que não pede mais nada.',
      'Delphi 2011': 'Delphi: chega ao Mac.',
      'Delphi 2017': 'Delphi: chega ao Linux, para servidores.',
      'PHP 1995': 'PHP: a página da web que o servidor monta na hora.',
      'PHP 2015': 'PHP: a função passa a conferir os tipos simples que recebe.',
      'PHP 2026': 'PHP: sai a versão 8.6.',
      'C# 2002': 'C#: sai a primeira versão, com o .NET.',
      'C# 2023': 'C#: o executável nativo, que já havia no Windows e no Linux, chega ao macOS.',
      'C# 2026': 'C#: sai a versão 15.',
      'Kotlin 2011': 'Kotlin: a JetBrains mostra a linguagem.',
      'Kotlin 2016': 'Kotlin: sai a versão 1.0.',
      'Kotlin 2017': 'Kotlin: o executável nativo, ainda em teste, chega aos três sistemas.',
      'Kotlin 2023': 'Kotlin: o KMP, um código só para celular, computador, servidor e web, fica estável.',
      'HMJE 2026': 'HMJE: programas escritos com frases em coreano, nos três sistemas desde a primeira versão.',
    },
    nota: 'A linha para quando a última versão saiu. Arraste o ano ou toque num ponto.',
  },
  ko: {
    titulo: '1960년부터 2026년까지',
    ano: '연도',
    comecei: '제가 시작한 해',
    existiam: (n) => {
      if (n === 10) return '열 언어가 모두 있습니다';
      return `열 언어 가운데 ${['하나가', '두 개가', '세 개가', '네 개가', '다섯 개가', '여섯 개가', '일곱 개가', '여덟 개가', '아홉 개가'][n - 1]} 이미 있었습니다`;
    },
    desde: (ano) => `${ano}년`,
    euComecei: '제가 시작한 해이고, 이 목록에서는 COBOL과 BASIC만 있었습니다.',
    marcos: {
      'COBOL 1960': 'COBOL: 영어 문장으로 프로그램을 씁니다.',
      'COBOL 2023': 'COBOL: 국제 표준의 세 번째 판이 나옵니다.',
      'BASIC 1964': 'BASIC: 프로그래밍이 전문가만의 일이 아니게 됩니다.',
      'Clipper 1985': 'Clipper: 데이터베이스 프로그램이 실행 파일이 됩니다.',
      'Clipper 1997': 'Clipper: 마지막 버전인 5.3b가 나옵니다.',
      'Clarion 1986': 'Clarion: 데이터베이스와 화면을 언어 안에서 기술합니다.',
      'Clarion 2025': 'Clarion: 버전 12가 나옵니다.',
      'Visual Basic 1991': 'Visual Basic: 창을 그리고, 눌렀을 때 일어날 일을 씁니다.',
      'Visual Basic 1998': 'Visual Basic: 클래식 제품의 마지막인 버전 6이 나옵니다.',
      'Delphi 1995': 'Delphi: 화면을 그려서 만들고, 실행 파일은 다른 것을 요구하지 않습니다.',
      'Delphi 2011': 'Delphi: Mac을 지원합니다.',
      'Delphi 2017': 'Delphi: 서버용으로 Linux를 지원합니다.',
      'PHP 1995': 'PHP: 서버가 웹 페이지를 그때그때 만듭니다.',
      'PHP 2015': 'PHP: 함수가 받는 단순 타입을 검사하기 시작합니다.',
      'PHP 2026': 'PHP: 버전 8.6이 나옵니다.',
      'C# 2002': 'C#: .NET과 함께 첫 버전이 나옵니다.',
      'C# 2023': 'C#: Windows와 Linux에 있던 네이티브 실행 파일이 macOS에서도 가능해집니다.',
      'C# 2026': 'C#: 버전 15가 나옵니다.',
      'Kotlin 2011': 'Kotlin: JetBrains가 언어를 소개합니다.',
      'Kotlin 2016': 'Kotlin: 버전 1.0이 나옵니다.',
      'Kotlin 2017': 'Kotlin: 아직 시험 단계인 네이티브 실행 파일이 세 운영체제를 지원합니다.',
      'Kotlin 2023': 'Kotlin: 휴대전화, 컴퓨터, 서버, 웹을 한 코드로 만드는 KMP가 정식 버전이 됩니다.',
      'HMJE 2026': 'HMJE: 한국어 문장으로 프로그램을 쓰고, 첫 버전부터 세 운영체제를 지원합니다.',
    },
    nota: '선은 마지막 버전이 나온 해에서 멈춥니다. 연도를 끌거나 점을 눌러 보십시오.',
  },
};

const lugar = (ano) => `${(((ano - DE) / (ATE - DE)) * 100).toFixed(2)}%`;

/** As dez linhas como estavam naquele ano. */
export function figura(ano, t) {
  const linhas = LINGUAGENS.map(({ nome, fim = HOJE, marcos }) => {
    const [inicio] = marcos;
    const nossa = nome === 'HMJE';
    const nasceu = inicio <= ano;
    const raio = nossa ? 7 : 4.5;
    const pontos = marcos
      .map((marco) => {
        const x = lugar(marco);
        return `<g data-ano="${marco}"${marco > ano ? ' class="depois"' : ''}><title>${marco}. ${t.marcos[`${nome} ${marco}`]}</title><circle class="alvo" cx="${x}" cy="14" r="12"/><circle class="ponto" cx="${x}" cy="14" r="${raio}"/></g>`;
      })
      .join('');
    const linha = nasceu ? `<line class="vida" x1="${lugar(inicio)}" x2="${lugar(Math.min(ano, fim))}" y1="14" y2="14"/>` : '';
    return `<div class="vez${nossa ? ' nossa' : ''}${nasceu ? '' : ' depois'}"><b>${nome}</b><svg width="100%" height="28"><line class="comeco" x1="${lugar(COMECEI)}" x2="${lugar(COMECEI)}" y1="0" y2="28"/><line class="agora" x1="${lugar(ano)}" x2="${lugar(ano)}" y1="0" y2="28"/>${linha}${pontos}</svg></div>`;
  }).join('');
  const decadas = [1960, 1980, 2000, 2020].map((d) => `<text x="${lugar(d)}" y="14">${d}</text>`).join('');
  return `${linhas}<div class="vez eixo"><b></b><svg width="100%" height="36">${decadas}<text x="${lugar(COMECEI)}" y="32">${COMECEI}, ${t.comecei}</text></svg></div>`;
}

/** O que se lê embaixo: quantas existiam e o que aconteceu no ano, ou a última coisa antes dele. */
export function historia(ano, t) {
  const existiam = LINGUAGENS.filter(({ marcos }) => marcos[0] <= ano).length;
  const ultimo = Math.max(...LINGUAGENS.flatMap(({ marcos }) => marcos).filter((marco) => marco <= ano));
  const doAno = LINGUAGENS.filter(({ marcos }) => marcos.includes(ultimo)).map(({ nome }) => t.marcos[`${nome} ${ultimo}`]);
  if (ano === COMECEI) return `${t.existiam(existiam)}. ${t.euComecei}`;
  return `${t.existiam(existiam)}. ${ultimo === ano ? '' : `${t.desde(ultimo)}, `}${doAno.toReversed().join(' ')}`;
}

export function html(lingua) {
  const t = TEXTOS[lingua];
  return `<div class="grafico"><h3>${t.titulo}</h3><div class="tempo" data-lingua="${lingua}">${figura(HOJE, t)}</div></div>
<label class="deslizar">${t.ano} <input type="range" min="1960" max="${HOJE}" step="1" value="${HOJE}"> <output>${HOJE}</output></label>
<p class="nota historia" aria-live="polite">${historia(HOJE, t)}</p>
<p class="nota">${t.nota}</p>`;
}

export function ligar(peca) {
  const tempo = peca.querySelector('.tempo');
  const t = TEXTOS[tempo.dataset.lingua];
  const controle = peca.querySelector('input');
  const desenhar = () => {
    const ano = Number(controle.value);
    peca.querySelector('output').textContent = ano;
    tempo.innerHTML = figura(ano, t);
    peca.querySelector('.historia').textContent = historia(ano, t);
  };
  controle.addEventListener('input', desenhar);
  tempo.addEventListener('click', ({ target }) => {
    const ponto = target.closest('[data-ano]');
    if (ponto === null) return;
    controle.value = ponto.dataset.ano;
    desenhar();
  });
  desenhar();
}
