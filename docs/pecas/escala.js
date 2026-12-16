// A peça da escala: o mesmo desenho, calculado de dois jeitos. No primeiro, a cobertura sai na grade de pontos da
// tela e cada célula é esticada até o pixel; no segundo, sai direto no pixel.
// É uma simulação na página, e não a captura de um programa. O gerar.ts usa o `figura` para a página sem JavaScript.

const LADO = 24; // o ícone, em pontos
const AMOSTRAS = 4;

export const TEXTOS = {
  pt: {
    esticada: 'Calculado no ponto e esticado',
    direta: 'Calculado direto no pixel',
    ver: ['A lupa com a borda irregular', 'A lupa com a borda regular'],
    escala: 'Escala do Windows',
    nota: 'Simulação de um ícone de 24 pontos, ampliado para mostrar cada pixel.',
  },
  ko: {
    esticada: '논리 화소에서 계산한 뒤 늘림',
    direta: '장치 화소에서 바로 계산',
    ver: ['가장자리가 고르지 않은 돋보기', '가장자리가 고른 돋보기'],
    escala: 'Windows 배율',
    nota: '24포인트 아이콘의 시뮬레이션입니다. 화소가 보이도록 확대했습니다.',
  },
  en: {
    esticada: 'Computed in points, then stretched',
    direta: 'Computed on the pixels',
    ver: ['A magnifier with an uneven edge', 'A magnifier with an even edge'],
    escala: 'Windows scale',
    nota: 'Simulation of a 24-point icon, enlarged to show every pixel.',
  },
};

/** A lupa: um anel e um cabo de ponta redonda. Diz se o ponto está na tinta. */
function naTinta(x, y) {
  if (Math.abs(Math.hypot(x - 10, y - 10) - 6.5) <= 1) return true;
  const t = Math.max(0, Math.min(1, (x - 14.8 + (y - 14.8)) / (2 * 6.2)));
  return Math.hypot(x - (14.8 + 6.2 * t), y - (14.8 + 6.2 * t)) <= 1;
}

/** Quanto a tinta cobre da célula (x, y) de uma grade em que cada célula mede `passo` pontos. */
function cobertura(x, y, passo) {
  let dentro = 0;
  for (let j = 0; j < AMOSTRAS; j++) {
    for (let i = 0; i < AMOSTRAS; i++) {
      if (naTinta((x + (i + 0.5) / AMOSTRAS) * passo, (y + (j + 0.5) / AMOSTRAS) * passo)) dentro++;
    }
  }
  return dentro / AMOSTRAS ** 2;
}

/** O desenho em SVG, uma célula por retângulo. `direto`: a grade é a dos pixels; senão, a dos pontos, esticada. */
export function figura(escala, direto) {
  const pixels = Math.round((LADO * escala) / 100);
  const grade = direto ? pixels : LADO;
  const borda = (i) => Math.round((i * pixels) / grade);
  let celulas = '';
  for (let y = 0; y < grade; y++) {
    for (let x = 0; x < grade; x++) {
      const quanto = cobertura(x, y, LADO / grade);
      if (quanto === 0) continue;
      const tom = quanto === 1 ? '' : ` fill-opacity="${quanto}"`;
      celulas += `<rect x="${borda(x)}" y="${borda(y)}" width="${borda(x + 1) - borda(x)}" height="${borda(y + 1) - borda(y)}"${tom}/>`;
    }
  }
  return `<svg viewBox="0 0 ${pixels} ${pixels}" fill="#142850" shape-rendering="crispEdges" aria-hidden="true">${celulas}</svg>`;
}

export function html(lingua) {
  const t = TEXTOS[lingua];
  const opcoes = [100, 125, 150, 200]
    .map((n) => `<label><input type="radio" name="escala" value="${n}"${n === 125 ? ' checked' : ''}><span>${n}%</span></label>`)
    .join('');
  return `<div class="par">
<div><div class="tela" role="img" aria-label="${t.ver[0]}">${figura(125, false)}</div><p>${t.esticada}</p></div>
<div><div class="tela" role="img" aria-label="${t.ver[1]}">${figura(125, true)}</div><p>${t.direta}</p></div>
</div>
<fieldset><legend>${t.escala}</legend>${opcoes}</fieldset>
<p class="nota">${t.nota}</p>`;
}

export function ligar(peca) {
  const [esticada, direta] = peca.querySelectorAll('.tela');
  const desenhar = () => {
    const escala = Number(peca.querySelector('input:checked').value);
    esticada.innerHTML = figura(escala, false);
    direta.innerHTML = figura(escala, true);
  };
  peca.addEventListener('change', desenhar);
  desenhar(); // o navegador lembra a escolha de antes ao recarregar
}
