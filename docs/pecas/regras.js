// A peça do que pede atenção: o `장부.txt` de um lado e a janela do outro. A leitura repete a do `챙길것` da lição (as linhas,
// o "=", o 문자열다듬기 e o 정수64파싱), compilado e rodado em 2026-12-18 com os arquivos das fotos.

import { escapar, janelinha } from './janelinha.js';

const PESSOAS = [
  ['영희', 3, 0],
  ['지수', 20, 15000],
  ['수아', 40, 0],
  ['민수', 10, 60000],
];
const ARQUIVO = '# 장부.txt: 우리 집 규칙\n안 온 날 = 14\n외상 한도 = 50000\n';

// O 문자열다듬기 tira espaço, tabulação e fim de linha das duas pontas. O 정수64파싱 apara espaço, tabulação e CR, aceita o
// sinal de menos e não devolve nada (null) se sobrar outra coisa.
const aparar = (texto) => texto.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '');
const numero = (texto) => {
  const limpo = texto.replace(/^[ \t\r]+|[ \t\r]+$/g, '');
  return /^-?[0-9]+$/.test(limpo) ? Number(limpo) : null;
};

function ler(arquivo) {
  if (arquivo === null) return { dias: 14, limite: 50000, arquivo: false };
  let dias = 14;
  let limite = 50000;
  for (const linha of arquivo.split('\n')) {
    const pedacos = linha.split('=');
    if (pedacos.length !== 2) continue;
    const nome = aparar(pedacos[0]);
    const valor = numero(pedacos[1]);
    if (valor === null) continue;
    if (nome === '안 온 날') dias = valor;
    else if (nome === '외상 한도') limite = valor;
  }
  return { dias, limite, arquivo: true };
}

const corpo = ({ dias, limite, arquivo }) => `<span class="grande">챙길 것</span>
<small>${arquivo ? '장부.txt의 규칙' : '장부.txt가 없어서 처음 규칙'}</small>
<b class="titulo-mini">${dias}일 넘게 안 온 사람</b>
${PESSOAS.filter(([, dia]) => dia > dias).map(([nome, dia]) => `<span>${nome}: ${dia}일</span>`).join('')}
<b class="titulo-mini">외상이 ${limite}원 넘는 사람</b>
${PESSOAS.filter(([, , deve]) => deve > limite).map(([nome, , deve]) => `<span>${nome}: ${deve}원</span>`).join('')}`;

export function html() {
  return `<div class="janela-viva regras"><h3>Mude o arquivo e veja a janela</h3>
<label class="arquivo-mini"><span>장부.txt</span><textarea rows="4" spellcheck="false" lang="ko">${escapar(ARQUIVO)}</textarea></label>
<p class="botoes"><label><input type="checkbox" class="sem-arquivo"> Apagar o arquivo</label> <button type="button" data-acao="recomecar">Recomeçar</button></p>
${janelinha(corpo(ler(ARQUIVO)))}</div>`;
}

export function ligar(peca) {
  const texto = peca.querySelector('textarea');
  const sem = peca.querySelector('.sem-arquivo');
  const desenhar = () => {
    texto.disabled = sem.checked;
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(ler(sem.checked ? null : texto.value));
  };
  texto.addEventListener('input', desenhar);
  sem.addEventListener('change', desenhar);
  peca.querySelector('[data-acao="recomecar"]').addEventListener('click', () => {
    texto.value = ARQUIVO;
    sem.checked = false;
    desenhar();
  });
}
