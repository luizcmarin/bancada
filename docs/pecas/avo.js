// A peça da tela para a avó: os dois botões de ligar e desligar, a letra uma vez e meia maior e a tela clara. Imita o `avo`
// da lição, compilado e rodado em 2026-12-18 (as fotos antes.png, grande.png e claro.png são dele).

import { escapar, janelinha } from './janelinha.js';

const ligado = (sim) => (sim ? '켜짐' : '꺼짐');
const tamanho = (base, grande) => `${((grande ? Math.floor((base * 3) / 2) : base) / 16).toFixed(3)}rem`;

const corpo = ({ nomes, grande, claro }) => `<span style="font-size: ${tamanho(28, grande)}">오늘 ${nomes.length}명</span>
${nomes.map((n) => `<span style="font-size: ${tamanho(18, grande)}">${escapar(n)}</span>`).join('')}
<input type="text" class="campo-mini" placeholder="이름을 쓰고 Enter" aria-label="Novo horário">
<button type="button" class="nu" data-chave="grande" style="font-size: ${tamanho(16, grande)}">큰 글자: ${ligado(grande)}</button>
<button type="button" class="nu" data-chave="claro" style="font-size: ${tamanho(16, grande)}">밝은 화면: ${ligado(claro)}</button>`;

const INICIO = { nomes: ['10시 영희', '14시 지수'], grande: false, claro: false };

export function html() {
  return `<div class="janela-viva avo"><h3>Ligue a letra grande e a tela clara</h3>
${janelinha(corpo(INICIO))}
<p class="botoes"><button type="button" data-acao="recomecar">Recomeçar</button></p></div>`;
}

export function ligar(peca) {
  let estado = { ...INICIO };
  const desenhar = () => {
    peca.querySelector('.janelinha').classList.toggle('clara', estado.claro);
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(estado);
  };
  peca.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Enter' || !evento.target.classList.contains('campo-mini') || evento.isComposing) return;
    estado = { ...estado, nomes: [...estado.nomes, evento.target.value] };
    desenhar();
    peca.querySelector('.campo-mini').focus();
  });
  peca.addEventListener('click', ({ target }) => {
    const chave = target.closest('[data-chave]')?.dataset.chave;
    if (chave !== undefined) {
      estado = { ...estado, [chave]: !estado[chave] };
      desenhar();
    } else if (target.closest('[data-acao="recomecar"]') !== null) {
      estado = { ...INICIO };
      desenhar();
    }
  });
}
