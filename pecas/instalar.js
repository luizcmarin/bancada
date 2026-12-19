// A peça da instalação: escolhido o computador, o pacote da HMJE dele, o tamanho e o que instalar antes. Os tamanhos e
// os nomes são os do Release oficial; a cada versão nova, mudar aqui e no artigo `instalar-a-hmje`.

const VERSAO = '1.0.0-beta.3';
const DO_RELEASE = `https://github.com/Semtle-Inc/hmje/releases/download/v${VERSAO}/Hunmin-${VERSAO}-2026112903-`;

/** O computador, o fim do nome do arquivo e o tamanho em MB. */
const PACOTES = [
  ['windows', 'windows-x86_64.zip', 252],
  ['windows-arm', 'windows-arm64.zip', 233],
  ['mac', 'macos-arm64.dmg', 115],
  ['mac-intel', 'macos-x86_64.dmg', 105],
  ['linux', 'linux-x86_64.tar.gz', 137],
  ['linux-arm', 'linux-arm64.tar.gz', 129],
];

const LLVM_E_MSVC = { pt: 'LLVM 22.1.8 e as ferramentas de C++ da Microsoft', ko: 'LLVM 22.1.8과 Microsoft C++ 빌드 도구' };
const DO_XCODE = { pt: 'Xcode Command Line Tools', ko: 'Xcode Command Line Tools' };
const DO_LINUX = {
  pt: 'clang, OpenSSL 3 e libX11 (os pacotes de desenvolvimento)',
  ko: 'clang, OpenSSL 3 개발 헤더, libX11 개발 헤더',
};

export const TEXTOS = {
  pt: {
    escolha: 'O seu computador',
    nomes: {
      windows: 'Windows 11',
      'windows-arm': 'Windows 11 em ARM',
      mac: 'Mac com chip Apple',
      'mac-intel': 'Mac com Intel',
      linux: 'Linux x64',
      'linux-arm': 'Linux ARM',
    },
    baixar: 'O pacote',
    antes: 'Instale antes',
    minimo: 'Precisa de',
    situacao: 'Testei?',
    testei: 'Sim. Os passos estão neste artigo.',
    naoTestei: 'Não. Siga as notas oficiais da versão.',
    nota: 'O link baixa direto da página oficial da HMJE no GitHub.',
  },
  ko: {
    escolha: '사용하는 컴퓨터',
    nomes: {
      windows: 'Windows 11',
      'windows-arm': 'Windows 11 ARM',
      mac: 'Apple 칩 Mac',
      'mac-intel': 'Intel Mac',
      linux: 'Linux x64',
      'linux-arm': 'Linux ARM',
    },
    baixar: '패키지',
    antes: '먼저 설치할 것',
    minimo: '필요한 환경',
    situacao: '시험 여부',
    testei: '시험했습니다. 이 글에 순서가 있습니다.',
    naoTestei: '시험하지 못했습니다. 공식 릴리스 노트를 따라 주십시오.',
    nota: '링크는 HMJE의 공식 GitHub 릴리스에서 바로 내려받습니다.',
  },
};

const MINIMO = { windows: 'Windows 11', mac: 'macOS 14', linux: 'glibc 2.38 (Ubuntu 24.04, Debian 13, Fedora 39)' };
const ANTES = { windows: LLVM_E_MSVC, mac: DO_XCODE, linux: DO_LINUX };

/** O que se lê do computador escolhido. */
export function dados(escolhido, lingua) {
  const t = TEXTOS[lingua];
  const [nome, arquivo, tamanho] = PACOTES.find(([chave]) => chave === escolhido);
  const familia = nome.split('-')[0];
  const linhas = [
    [t.baixar, `<a href="${DO_RELEASE}${arquivo}">${arquivo}</a>, ${tamanho} MB`],
    [t.minimo, MINIMO[familia]],
    [t.antes, ANTES[familia][lingua]],
    [t.situacao, nome === 'windows' ? t.testei : t.naoTestei],
  ];
  return linhas.map(([rotulo, valor]) => `<div><dt>${rotulo}</dt><dd>${valor}</dd></div>`).join('');
}

export function html(lingua) {
  const t = TEXTOS[lingua];
  const opcoes = PACOTES.map(
    ([nome]) =>
      `<label><input type="radio" name="computador" value="${nome}"${nome === 'windows' ? ' checked' : ''}><span>${t.nomes[nome]}</span></label>`,
  ).join('');
  return `<fieldset class="computadores"><legend>${t.escolha}</legend>${opcoes}</fieldset>
<dl class="pacote" data-lingua="${lingua}" aria-live="polite">${dados('windows', lingua)}</dl>
<p class="nota">${t.nota}</p>`;
}

export function ligar(peca) {
  const pacote = peca.querySelector('.pacote');
  const mostrar = () => {
    pacote.innerHTML = dados(peca.querySelector('input:checked').value, pacote.dataset.lingua);
  };
  peca.addEventListener('change', mostrar);
  mostrar(); // o navegador lembra a escolha de antes ao recarregar
}
