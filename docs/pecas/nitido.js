// A peça do ícone nítido: uma imitação, não a HMJE. Pinta um círculo de raio 9 pontos de dois jeitos, na escala da tela
// que o leitor escolhe, e mostra os pixels ampliados. À esquerda, a cobertura é calculada em pontos e depois esticada até
// os pixels, o caminho que o relato 3 (Issue 3 da HMJE) supõe para o 도형; à direita, é calculada direto nos pixels, como
// o hmje-svg faz. Em 100%, os dois coincidem.

const ESCALAS = [1, 1.25, 1.5, 2];
const COMECO = 1;
const RAIO = 9; // pontos
const LADO = 22; // pontos: a caixa do desenho
const AMPLIA = 6; // cada pixel da tela vira um quadrado deste tamanho

/** Quanto do quadrado [x, x+passo] × [y, y+passo] o círculo cobre (amostras 8 × 8). */
function cobre(x, y, passo, centro, raio) {
  let dentro = 0;
  for (let a = 0; a < 8; a++)
    for (let b = 0; b < 8; b++) {
      const px = x + ((b + 0.5) / 8) * passo - centro;
      const py = y + ((a + 0.5) / 8) * passo - centro;
      if (px * px + py * py <= raio * raio) dentro++;
    }
  return dentro / 64;
}

function pintar(tela, escala, esticado) {
  const pixels = Math.round(LADO * escala);
  tela.width = pixels * AMPLIA;
  tela.height = pixels * AMPLIA;
  const g = tela.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, tela.width, tela.height);
  const centro = LADO / 2;
  for (let j = 0; j < pixels; j++)
    for (let i = 0; i < pixels; i++) {
      let c;
      if (esticado) {
        // o pixel da tela pega a cobertura do ponto que está embaixo do centro dele
        const px = Math.floor((i + 0.5) / escala);
        const py = Math.floor((j + 0.5) / escala);
        c = cobre(px, py, 1, centro, RAIO);
      } else {
        c = cobre(i / escala, j / escala, 1 / escala, centro, RAIO);
      }
      const v = Math.round(255 * (1 - c));
      g.fillStyle = `rgb(${v} ${v} ${v})`;
      g.fillRect(i * AMPLIA, j * AMPLIA, AMPLIA, AMPLIA);
    }
}

export function html() {
  return `<div class="nitido"><h3>A mesma bolinha, pintada de dois jeitos, ampliada ${AMPLIA} vezes</h3>
<label class="deslizar"><input type="range" min="0" max="${ESCALAS.length - 1}" step="1" value="${COMECO}" aria-label="A escala da tela"><output>${ESCALAS[COMECO] * 100}%</output></label>
<div class="lados">
<figure><canvas class="esticado" role="img" aria-label="A borda calculada em pontos e esticada"></canvas><figcaption>Calculada em pontos e esticada</figcaption></figure>
<figure><canvas class="direto" role="img" aria-label="A borda calculada nos pixels da tela"></canvas><figcaption>Calculada nos pixels da tela</figcaption></figure>
</div>
<p class="nota">Uma imitação feita em JavaScript, para ver a ideia. As fotos de verdade, da janela da HMJE, estão no começo da aula.</p></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const escala = ESCALAS[Number(controle.value)];
    peca.querySelector('output').textContent = `${escala * 100}%`;
    pintar(peca.querySelector('.esticado'), escala, true);
    pintar(peca.querySelector('.direto'), escala, false);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
