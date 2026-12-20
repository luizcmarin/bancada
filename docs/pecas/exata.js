// A peça de "컴퓨터가 알아듣는 말", a lição das letras na versão coreana: a mesma frase escrita de cinco jeitos, e o que a IDE
// diz de cada um. As mensagens e as saídas são as da beta 3, medidas para a lição "A primeira frase" (o "Deu errado?" dela).
// Só existe em coreano: em português, a lição no lugar desta ensina as letras. Sem JavaScript, fica a frase certa.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Cada jeito: o rótulo, a linha de dentro (já com o recuo), o que o 문제 mostra, o que o 출력 mostra e a explicação. */
const JEITOS = [
  ['정확한 문장', '    "오늘 장부"를 출력한다.', '', '오늘 장부', '따옴표, 조사, 동사, 마침표가 모두 제자리에 있어요. 컴퓨터는 그대로 따라 해요.'],
  ['를 대신 을', '    "오늘 장부"을 출력한다.', '', '오늘 장부', '사람 눈에는 어색하지만 컴퓨터는 똑같이 알아들어요. 베타 3에서는 을과 를을 가리지 않아요.'],
  ['마침표가 없음', '    "오늘 장부"를 출력한다', '경고: 문장 끝 마침표가 빠졌습니다', '오늘 장부', '경고만 나오고 프로그램은 돌아가요. 그래도 경고는 고쳐 두는 게 좋아요.'],
  ['따옴표 하나가 없음', '    "오늘 장부를 출력한다.', '오류: 닫히지 않은 문자열입니다', '', '글이 어디서 끝나는지 알 수 없어서 컴퓨터는 아무것도 하지 않아요.'],
  ['들여쓰기가 없음', '"오늘 장부"를 출력한다.', '오류: 들여쓰기 블록이 필요합니다', '', '앞의 공백 네 칸이 "이 줄은 앱시작 안에 있다"는 뜻이에요. 없으면 어디에 속한 줄인지 몰라요.'],
];

const programa = (linha) => `함수 앱시작은\n${linha}`;

function resultado([, , problema, saida, porque]) {
  return `<dl class="resultado"><div><dt lang="ko">문제</dt><dd lang="ko">${problema === '' ? '없음' : escapar(problema)}</dd></div>
<div><dt lang="ko">출력</dt><dd lang="ko">${saida === '' ? '(아무것도 나오지 않음)' : escapar(saida)}</dd></div></dl><p class="nota" aria-live="polite">${porque}</p>`;
}

export function html() {
  return `<div class="exata"><h3>같은 말, 다섯 가지로 쓰기</h3>
<fieldset><legend>어떻게 쓸까요</legend>${JEITOS.map(([rotulo], i) => `<label><input type="radio" name="exata" value="${i}"${i === 0 ? ' checked' : ''}> ${rotulo}</label>`).join('')}</fieldset>
<pre class="programa" lang="ko">${escapar(programa(JEITOS[0][1]))}</pre>
<div class="onde-sai">${resultado(JEITOS[0])}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('change', ({ target }) => {
    if (target.name !== 'exata') return;
    const jeito = JEITOS[Number(target.value)];
    peca.querySelector('.programa').textContent = programa(jeito[1]);
    peca.querySelector('.onde-sai').innerHTML = resultado(jeito);
  });
}
