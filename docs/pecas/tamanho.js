// A peça do tamanho: o mesmo programa, pronto para copiar a outro computador. Medido em 2026-12-17; como repetir está no
// LEIA-ME de `exemplos/dez-linguagens`.

import { barras } from './barras.js';

const BYTES = { hmje: 679_424, nativo: 1_121_280, aparado: 13_773_489, inteiro: 79_407_963 };

export const TEXTOS = {
  pt: {
    titulo: 'O programa do pão, num arquivo só que não pede nada instalado',
    linhas: {
      hmje: ['HMJE', 'o executável de sempre'],
      nativo: ['C#, nativo', 'com o Native AOT'],
      aparado: ['C#, aparado', 'o .NET junto, sem o que sobra'],
      inteiro: ['C#, inteiro', 'o .NET junto, completo'],
    },
    // Uma casa, com a vírgula: a página pública não depende do formatador do Bioma.
    mega: (bytes) => `${(bytes / 1_000_000).toFixed(1).replace('.', ',')} MB`,
    nota: 'HMJE 1.0.0-beta.3 e .NET 11, no mesmo Windows 11 x64. 1 MB é um milhão de bytes.',
  },
  ko: {
    titulo: '아무것도 설치할 필요 없이 파일 하나로 된 빵 프로그램',
    linhas: {
      hmje: ['HMJE', '평소와 같은 실행 파일'],
      nativo: ['C#, 네이티브', 'Native AOT 사용'],
      aparado: ['C#, 줄인 것', '쓰지 않는 부분을 뺀 .NET 포함'],
      inteiro: ['C#, 전체', '.NET 전체 포함'],
    },
    mega: (bytes) => `${(bytes / 1_000_000).toFixed(1)} MB`,
    nota: '같은 Windows 11 x64에서 HMJE 1.0.0-beta.3과 .NET 11로 측정했습니다. 1 MB는 100만 바이트입니다.',
  },
};

export function html(lingua) {
  const t = TEXTOS[lingua];
  const linhas = Object.entries(BYTES).map(([qual, valor]) => ({
    nome: t.linhas[qual][0],
    detalhe: t.linhas[qual][1],
    valor,
    rotulo: t.mega(valor),
    nossa: qual === 'hmje',
  }));
  return `<div class="grafico"><h3>${t.titulo}</h3>${barras(linhas)}</div><p class="nota">${t.nota}</p>`;
}

export function ligar() {}
