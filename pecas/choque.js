// A peça do choque: duas frutas que entraram uma na outra, e as mesmas duas depois da conta que as separa. É a conta do
// `떼어놓기` dos exemplos: cada uma recua na proporção do peso da outra, e o peso é o quadrado do raio.

// Em unidades da caixa do jogo, que tem 100 de largura.
const ACEROLA = 6;
const RAIOS = { acerola: ACEROLA, laranja: 11.8, coco: 20 };
const CORES = { acerola: '#d3222a', laranja: '#f5821f', coco: '#6b4326' };
/** A direção em que a acerola encosta na outra. */
const RUMO = [Math.cos(-Math.PI / 5), Math.sin(-Math.PI / 5)];
const INICIO = { outra: 'coco', quanto: 5 };

export const TEXTOS = {
  pt: {
    antes: 'Depois da queda: uma entrou na outra',
    depois: 'Depois da conta: encostadas',
    verAntes: 'Duas frutas sobrepostas',
    verDepois: 'As mesmas frutas só encostadas, com a seta do quanto cada uma andou',
    outra: 'A acerola bate em',
    nomes: { acerola: 'outra acerola', laranja: 'laranja', coco: 'coco' },
    quanto: 'Quanto entrou',
    numero: (n) => n.toFixed(1).replace('.', ','),
    andou: (pequena, grande) => `A acerola recua ${pequena}, e a outra, ${grande}.`,
    nota: 'O contorno tracejado é onde cada fruta estava. As medidas são em unidades da caixa, que tem 100 de largura.',
  },
  ko: {
    antes: '떨어진 뒤: 서로 겹쳐 있습니다',
    depois: '계산한 뒤: 맞닿아 있습니다',
    verAntes: '겹쳐 있는 과일 둘',
    verDepois: '맞닿기만 한 같은 과일 둘과, 각각 움직인 거리를 나타내는 화살표',
    outra: '아세롤라가 부딪히는 과일',
    nomes: { acerola: '다른 아세롤라', laranja: '오렌지', coco: '코코넛' },
    quanto: '겹친 깊이',
    numero: (n) => n.toFixed(1),
    andou: (pequena, grande) => `아세롤라는 ${pequena}, 상대 과일은 ${grande}만큼 물러납니다.`,
    nota: '점선은 과일이 있던 자리입니다. 단위는 상자의 단위이고, 상자의 너비는 100입니다.',
  },
  en: {
    antes: 'After the fall: one got into the other',
    depois: 'After the computation: just touching',
    verAntes: 'Two overlapping fruits',
    verDepois: 'The same fruits just touching, with arrows showing how far each one moved',
    outra: 'The acerola hits',
    nomes: { acerola: 'another acerola', laranja: 'an orange', coco: 'a coconut' },
    quanto: 'Overlap',
    numero: (n) => n.toFixed(1),
    andou: (pequena, grande) => `The acerola backs off ${pequena}, the other one ${grande}.`,
    nota: 'The dashed outline is where each fruit was. The unit is that of the box, which is 100 wide.',
  },
};

/** Quanto cada fruta recua para as duas ficarem só encostadas. */
export function recuos(outra, quanto) {
  const pesoDaAcerola = ACEROLA ** 2;
  const pesoDaOutra = RAIOS[outra] ** 2;
  const acerola = (quanto * pesoDaOutra) / (pesoDaAcerola + pesoDaOutra);
  return { acerola, outra: quanto - acerola };
}

const curto = (n) => Math.round(n * 100) / 100;
const bola = (x, y, r, cor) =>
  `<circle cx="${curto(x)}" cy="${curto(y)}" r="${r}" fill="${cor}" fill-opacity="0.85"/><ellipse cx="${curto(x - r * 0.38)}" cy="${curto(y - r * 0.45)}" rx="${curto(r * 0.2)}" ry="${curto(r * 0.13)}" fill="#fff" fill-opacity="0.55"/>`;
const sombra = (x, y, r) =>
  `<circle cx="${curto(x)}" cy="${curto(y)}" r="${r}" fill="none" stroke="#5b6b65" stroke-width="0.4" stroke-dasharray="1.4 1.1"/>`;

/** A seta do centro de antes ao de depois. A muito curta some: sobraria só a ponta. */
function seta(x, y, dx, dy) {
  if (Math.hypot(dx, dy) < 0.8) return '';
  const graus = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
  return `<g stroke="#17201d" stroke-width="0.6" fill="none" stroke-linecap="round"><path d="M${curto(x)} ${curto(y)}L${curto(x + dx)} ${curto(y + dy)}"/><path d="M-1.6 -1.1L0 0L-1.6 1.1" transform="translate(${curto(x + dx)} ${curto(y + dy)}) rotate(${graus})"/></g>`;
}

/** As duas frutas num quadro de 60 por 60 unidades. `separadas`: depois da conta. */
export function figura(outra, quanto, separadas) {
  const raio = RAIOS[outra];
  const [nx, ny] = RUMO;
  const longe = ACEROLA + raio - quanto;
  // As duas juntas ficam no meio do quadro.
  const meio = (longe + ACEROLA - raio) / 2;
  const ox = 30 - nx * meio;
  const oy = 30 - ny * meio;
  const ax = ox + nx * longe;
  const ay = oy + ny * longe;
  const recuo = separadas ? recuos(outra, quanto) : { acerola: 0, outra: 0 };
  const [adx, ady] = [nx * recuo.acerola, ny * recuo.acerola];
  const [odx, ody] = [-nx * recuo.outra, -ny * recuo.outra];
  const sombras = separadas ? sombra(ox, oy, raio) + sombra(ax, ay, ACEROLA) : '';
  const setas = separadas ? seta(ox, oy, odx, ody) + seta(ax, ay, adx, ady) : '';
  return `<svg viewBox="0 0 60 60" aria-hidden="true">${bola(ox + odx, oy + ody, raio, CORES[outra])}${bola(ax + adx, ay + ady, ACEROLA, CORES.acerola)}${sombras}${setas}</svg>`;
}

function frase(t, outra, quanto) {
  const recuo = recuos(outra, quanto);
  return t.andou(t.numero(recuo.acerola), t.numero(recuo.outra));
}

export function html(lingua) {
  const t = TEXTOS[lingua];
  const { outra, quanto } = INICIO;
  const opcoes = Object.keys(RAIOS)
    .map((qual) => `<label><input type="radio" name="outra" value="${qual}"${qual === outra ? ' checked' : ''}><span>${t.nomes[qual]}</span></label>`)
    .join('');
  return `<div class="par">
<div><div class="tela" role="img" aria-label="${t.verAntes}">${figura(outra, quanto, false)}</div><p>${t.antes}</p></div>
<div><div class="tela" role="img" aria-label="${t.verDepois}">${figura(outra, quanto, true)}</div><p>${t.depois}</p></div>
</div>
<fieldset><legend>${t.outra}</legend>${opcoes}</fieldset>
<label class="deslizar">${t.quanto} <input type="range" min="0" max="9" step="0.5" value="${quanto}"> <output>${t.numero(quanto)}</output></label>
<p class="nota" role="status">${frase(t, outra, quanto)}</p>
<p class="nota">${t.nota}</p>`;
}

export function ligar(peca) {
  // A língua da página diz como se escreve o número.
  const t = TEXTOS[document.documentElement.lang.slice(0, 2)] ?? TEXTOS.pt;
  const [antes, depois] = peca.querySelectorAll('.tela');
  const controle = peca.querySelector('input[type="range"]');
  const desenhar = () => {
    const outra = peca.querySelector('input[name="outra"]:checked').value;
    const quanto = Number(controle.value);
    peca.querySelector('output').textContent = t.numero(quanto);
    peca.querySelector('.nota').textContent = frase(t, outra, quanto);
    antes.innerHTML = figura(outra, quanto, false);
    depois.innerHTML = figura(outra, quanto, true);
  };
  peca.addEventListener('input', desenhar);
  desenhar(); // o navegador lembra a escolha de antes ao recarregar
}
