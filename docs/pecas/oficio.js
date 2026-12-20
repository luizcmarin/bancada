// A peça de trocar as palavras: o `장부.txt` de um lado e o que o programa escreve do outro. A leitura repete a do `낱말.hmje`
// da lição (a primeira linha com o nome, o "=", o 문자열다듬기, a palavra vazia que fica a de começo e o 정수64파싱), compilado e
// rodado em 2026-12-18 com os dois arquivos daqui e sem arquivo.

import { escapar } from './janelinha.js';

const PESSOAS = [
  ['영희', 3, 0],
  ['지수', 20, 15000],
  ['수아', 40, 0],
  ['민수', 10, 60000],
];
const OFICIOS = {
  salao: ['O salão da mãe', '# 장부.txt: 엄마 미용실\n\n# 낱말\n사람 = 단골\n약속 = 예약\n돈 = 시술비\n\n# 규칙\n안 온 날 = 30\n외상 한도 = 50000\n'],
  aula: ['A aula de reforço', '# 장부.txt: 공부방\n\n# 낱말\n사람 = 학생\n약속 = 수업\n돈 = 수강료\n\n# 규칙\n안 온 날 = 7\n외상 한도 = 0\n'],
};

// O 문자열다듬기 tira espaço, tabulação e fim de linha das duas pontas. O 정수64파싱 apara espaço, tabulação e CR, aceita o
// sinal de menos e não devolve nada (null) se sobrar outra coisa.
const aparar = (texto) => texto.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '');
const numero = (texto) => (/^-?[0-9]+$/.test(texto) ? Number(texto) : null);

/** O 줄찾기: o que vem depois do "=" na primeira linha com esse nome, ou "". */
function achar(linhas, nome) {
  for (const linha of linhas) {
    const pedacos = linha.split('=');
    if (pedacos.length === 2 && aparar(pedacos[0]) === nome) return aparar(pedacos[1]);
  }
  return '';
}

function ler(arquivo) {
  const linhas = arquivo === null ? [] : arquivo.split('\n');
  const palavra = (nome, comeco) => achar(linhas, nome) || comeco;
  const conta = (nome, comeco) => numero(achar(linhas, nome)) ?? comeco;
  return {
    pessoa: palavra('사람', '손님'),
    compromisso: palavra('약속', '예약'),
    dinheiro: palavra('돈', '돈'),
    dias: conta('안 온 날', 14),
    limite: conta('외상 한도', 50000),
    arquivo: arquivo !== null,
  };
}

const saida = ({ pessoa, compromisso, dinheiro, dias, limite, arquivo }) =>
  [
    arquivo ? '장부.txt의 낱말과 규칙' : '장부.txt가 없어서 처음 낱말과 규칙',
    `[오늘] 오늘의 ${compromisso}: 10시 영희, 14시 지수`,
    `[${pessoa}] ${pessoa} ${PESSOAS.length}명`,
    `[${dinheiro}] 오늘 받은 ${dinheiro}: 45000원`,
    `[챙길 것] ${dias}일 넘게 안 온 ${pessoa}`,
    ...PESSOAS.filter(([, dia]) => dia > dias).map(([nome, dia]) => `  ${nome}: ${dia}일`),
    `[챙길 것] 외상이 ${limite}원 넘는 ${pessoa}`,
    ...PESSOAS.filter(([, , deve]) => deve > limite).map(([nome, , deve]) => `  ${nome}: ${deve}원`),
  ].join('\n');

export function html() {
  const [, inicial] = OFICIOS.salao;
  return `<div class="terminal oficio"><h3>Troque as palavras e veja o caderno</h3>
<p class="botoes">${Object.entries(OFICIOS)
    .map(([chave, [rotulo]]) => `<button type="button" data-oficio="${chave}">${rotulo}</button>`)
    .join(' ')} <label><input type="checkbox" class="sem-arquivo"> Apagar o arquivo</label></p>
<label class="arquivo-mini"><span>장부.txt</span><textarea rows="10" spellcheck="false" lang="ko">${escapar(inicial)}</textarea></label>
<pre class="programa" lang="ko" aria-live="polite">${escapar(saida(ler(inicial)))}</pre>
<p class="nota">Entre colchetes, o nome de cada uma das quatro telas.</p></div>`;
}

export function ligar(peca) {
  const texto = peca.querySelector('textarea');
  const sem = peca.querySelector('.sem-arquivo');
  const desenhar = () => {
    texto.disabled = sem.checked;
    peca.querySelector('.programa').textContent = saida(ler(sem.checked ? null : texto.value));
  };
  texto.addEventListener('input', desenhar);
  sem.addEventListener('change', desenhar);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-oficio]');
    if (botao === null) return;
    texto.value = OFICIOS[botao.dataset.oficio][1];
    sem.checked = false;
    desenhar();
  });
}
