// A peça do giro: o mesmo deslocamento e o mesmo ângulo, com o giro no mesmo elemento ou num elemento de dentro.

const MEIO = 100; // o centro do lugar que o elemento tem no layout
const DESLOCA = [62, 22];
const RAIO = 17;

export const TEXTOS = {
  pt: {
    junto: 'No mesmo elemento: o deslocamento gira junto',
    dentro: 'Em dois elementos: o de fora desloca, o de dentro gira',
    ver: ['A fruta anda em círculo em volta do lugar dela', 'A fruta gira parada'],
    angulo: 'Giro',
    nota: 'O quadrado tracejado é o lugar no layout. A seta é o deslocamento, sempre o mesmo.',
  },
  ko: {
    junto: '한 화면에 함께: 오프셋도 같이 돕니다',
    dentro: '두 화면으로 나눔: 바깥은 옮기고 안쪽은 돕니다',
    ver: ['과일이 제자리 둘레를 돕니다', '과일이 그 자리에서 돕니다'],
    angulo: '회전',
    nota: '점선 네모는 배치된 자리이고, 화살표는 늘 같은 오프셋입니다.',
  },
  en: {
    junto: 'On one element: the offset turns too',
    dentro: 'On two elements: the outer moves, the inner turns',
    ver: ['The fruit travels around its place', 'The fruit turns on the spot'],
    angulo: 'Rotation',
    nota: 'The dashed square is the place in the layout. The arrow is the offset, always the same.',
  },
};

/** Onde fica o centro da fruta: `junto` gira o deslocamento, e `dentro` não. */
export function centro(angulo, junto) {
  const giro = junto ? (angulo * Math.PI) / 180 : 0;
  const [x, y] = DESLOCA;
  return [MEIO + x * Math.cos(giro) - y * Math.sin(giro), MEIO + x * Math.sin(giro) + y * Math.cos(giro)];
}

export function figura(angulo, junto) {
  const [x, y] = centro(angulo, junto).map((n) => Math.round(n * 10) / 10);
  const volta = Math.round(Math.hypot(...DESLOCA) * 10) / 10;
  const [px, py] = centro(0, false);
  const lugar = RAIO + 3;
  // A ponta da seta, virada para onde o deslocamento aponta
  const rumo = (Math.atan2(DESLOCA[1], DESLOCA[0]) * 180) / Math.PI;
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
<rect x="${MEIO - lugar}" y="${MEIO - lugar}" width="${lugar * 2}" height="${lugar * 2}" fill="none" stroke="#5b6b65" stroke-width="1.5" stroke-dasharray="4 3"/>
${junto ? `<circle cx="${MEIO}" cy="${MEIO}" r="${volta}" fill="none" stroke="#b9c4bf" stroke-width="1.5"/>` : ''}
<g transform="translate(${x} ${y}) rotate(${angulo})"><circle r="${RAIO}" fill="#f58220"/><path d="M0 -${RAIO - 1}q9 -9 15 -2q-5 8 -15 2Z" fill="#3d8b37"/><circle cx="-6" cy="-5" r="3.5" fill="#fbc08a"/></g>
<g stroke="#5b6b65" stroke-width="1.5" fill="none"><path d="M${MEIO} ${MEIO}L${px} ${py}"/><circle cx="${MEIO}" cy="${MEIO}" r="2" fill="#5b6b65"/><path d="M-8 -5L0 0L-8 5" transform="translate(${px} ${py}) rotate(${Math.round(rumo)})"/></g>
</svg>`;
}

export function html(lingua) {
  const t = TEXTOS[lingua];
  return `<div class="par">
<div><div class="tela" role="img" aria-label="${t.ver[0]}">${figura(90, true)}</div><p>${t.junto}</p></div>
<div><div class="tela" role="img" aria-label="${t.ver[1]}">${figura(90, false)}</div><p>${t.dentro}</p></div>
</div>
<label class="deslizar">${t.angulo} <input type="range" min="0" max="360" step="5" value="90"> <output>90°</output></label>
<p class="nota">${t.nota}</p>`;
}

export function ligar(peca) {
  const [junto, dentro] = peca.querySelectorAll('.tela');
  const controle = peca.querySelector('input');
  const desenhar = () => {
    const angulo = Number(controle.value);
    peca.querySelector('output').textContent = `${angulo}°`;
    junto.innerHTML = figura(angulo, true);
    dentro.innerHTML = figura(angulo, false);
  };
  controle.addEventListener('input', desenhar);
  desenhar();
}
