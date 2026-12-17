// A peça dos três sistemas: quantos anos da primeira versão pública até o executável próprio no Windows, no macOS e no
// Linux. As datas e as fontes estão no artigo `dez-linguagens-e-a-hmje`.

import { barras } from './barras.js';

const ANOS = [
  ['Delphi', 1995, 2017],
  ['C#', 2002, 2023],
  ['Kotlin', 2011, 2017],
  ['HMJE', 2026, 2026],
];

export const TEXTOS = {
  pt: {
    titulo: 'Anos até gerar executável próprio no Windows, no macOS e no Linux',
    periodo: (de, ate) => `${de} a ${ate}`,
    anos: (n) => (n === 0 ? 'desde o primeiro dia' : `${n} anos`),
    nota: 'Da primeira versão pública até o compilador oficial atender os três.',
  },
  ko: {
    titulo: 'Windows, macOS, Linux용 독립 실행 파일을 모두 만들기까지 걸린 해',
    periodo: (de, ate) => `${de}~${ate}`,
    anos: (n) => (n === 0 ? '첫날부터' : `${n}년`),
    nota: '첫 공개 버전부터 공식 컴파일러가 세 운영체제를 모두 지원할 때까지입니다.',
  },
};

export function html(lingua) {
  const t = TEXTOS[lingua];
  const linhas = ANOS.map(([nome, de, ate]) => ({
    nome,
    detalhe: de === ate ? `${de}` : t.periodo(de, ate),
    valor: ate - de,
    rotulo: t.anos(ate - de),
    nossa: nome === 'HMJE',
  }));
  return `<div class="grafico"><h3>${t.titulo}</h3>${barras(linhas)}</div><p class="nota">${t.nota}</p>`;
}

export function ligar() {}
