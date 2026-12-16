// O colorizador de HMJE do 구름이 선생님: pequeno, nosso, sem biblioteca.
// Pinta o que a lição ensina: palavra-chave, partícula, texto entre aspas (com o \( ) dentro),
// número e comentário. É só cor: não confere nada (quem confere é a prova dos exemplos).

const PALAVRAS = new Set([
  '함수', '상수', '변수', '만약', '아니면', '그렇지', '않고', '그리고', '또는', '각', '대해', '동안',
  '일', '반환한다', '출력한다', '실행한다', '종료한다', '반복을', '받아', '이다', '이고', '이면',
  '구조체', '종류', '없음', '참', '거짓', '배열', '사전', '집합', '정수', '실수', '문자열',
  '보다', '크면', '작으면', '크거나', '작거나', '같으면', '아니고', '아닐', '다음', '반복으로', '넘어간다',
  '추가한다', '넣는다', '지운다', '찾는', '있으면', '번째', '요소', '정렬한', '것이다',
  '없으면', '경우', '그', '밖의', '자연수', '참거짓',
  '화면', '추적', '대상', '그리는', '표시하는', '가져온다', '누르면', '엔터키를',
]);

// As terminações que a gramática trata como palavra da língua, coladas ao nome ou ao valor
// (o `인` é o do `빨강인 경우`).
const TERMINACOES = ['이다', '이고', '이면', '인'];

// As partículas que a pessoa aprende primeiro (은/는, 을/를, 이/가, 의, 에, 와/과, 로).
const PARTICULAS = new Set(['은', '는', '을', '를', '이', '가', '의', '에', '와', '과', '로']);

function escapar(texto) {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function pintar(classe, texto) {
  return `<span class="${classe}">${escapar(texto)}</span>`;
}

function ehLetra(c) {
  return /[\p{L}\p{N}_]/u.test(c) && !/[0-9]/.test(c);
}

function palavra(p) {
  if (PALAVRAS.has(p)) return pintar('pc', p);
  if (PARTICULAS.has(p)) return pintar('pt', p);
  for (const fim of TERMINACOES) {
    if (p.length > fim.length && p.endsWith(fim)) return escapar(p.slice(0, -fim.length)) + pintar('pc', fim);
  }
  const ultima = p.at(-1);
  if (p.length >= 2 && PARTICULAS.has(ultima)) return escapar(p.slice(0, -1)) + pintar('pt', ultima);
  return escapar(p);
}

// O texto entre aspas, com o \(nome) em outra cor.
function texto(t) {
  let saida = '';
  let resto = t;
  for (;;) {
    const i = resto.indexOf('\\(');
    if (i < 0) break;
    const f = resto.indexOf(')', i);
    if (f < 0) break;
    saida += pintar('tx', resto.slice(0, i)) + pintar('it', resto.slice(i, f + 1));
    resto = resto.slice(f + 1);
  }
  return saida + pintar('tx', resto);
}

export function colorir(codigo) {
  let html = '';
  let i = 0;
  while (i < codigo.length) {
    const c = codigo[i];
    if (c === '#') {
      const f = codigo.indexOf('\n', i);
      const fim = f < 0 ? codigo.length : f;
      html += pintar('cm', codigo.slice(i, fim));
      i = fim;
    } else if (c === '"') {
      let f = i + 1;
      while (f < codigo.length && codigo[f] !== '"' && codigo[f] !== '\n') f += codigo[f] === '\\' ? 2 : 1;
      html += texto(codigo.slice(i, f + 1));
      i = f + 1;
    } else if (/[0-9]/.test(c)) {
      let f = i;
      while (f < codigo.length && /[0-9.]/.test(codigo[f]) && !(codigo[f] === '.' && !/[0-9]/.test(codigo[f + 1] ?? ''))) f++;
      html += pintar('nu', codigo.slice(i, f));
      i = f;
    } else if (ehLetra(c)) {
      let f = i;
      while (f < codigo.length && ehLetra(codigo[f])) f++;
      html += palavra(codigo.slice(i, f));
      i = f;
    } else {
      html += escapar(c);
      i++;
    }
  }
  return html;
}
