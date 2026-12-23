// A peça dos degraus: o caderno da lição 18 aberto pelo programa novo, uma vez e outra, e um computador sem caderno. As linhas
// são as que o `campo` escreveu, compilado e rodado em 2026-12-17: duas vezes sobre o caderno da lição 18, e uma numa pasta vazia.

const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const SITUACOES = [
  {
    rotulo: { pt: 'Abrir o caderno velho', ko: '옛 장부 열기' },
    degrau: { pt: 'nenhum → 판 1', ko: '없음 → 판 1' },
    tela: '새 칸 1개, 이미 있던 칸 0개\n영희: 전화 없음\n영희: 010-1234-5678',
    nota: {
      pt: 'O caderno não tinha subido nenhum degrau: sobe o 1, e a Younghee ganha a gaveta vazia, que depois recebe o telefone.',
      ko: '장부는 아직 계단을 하나도 오르지 않았어요. 1번을 오르고, 영희는 빈 칸을 얻고, 그 칸에 나중에 전화번호가 들어가요.',
    },
  },
  {
    rotulo: { pt: 'Abrir de novo', ko: '다시 열기' },
    degrau: { pt: '판 1 → 판 1', ko: '판 1 → 판 1' },
    tela: '새 칸 0개, 이미 있던 칸 1개\n영희: 010-1234-5678\n영희: 010-1234-5678',
    nota: {
      pt: 'O degrau 1 está anotado no arquivo: o caderno pula, e o telefone continua lá.',
      ko: '1번 계단이 파일에 적혀 있어요. 장부는 건너뛰고, 전화번호는 그대로 있어요.',
    },
  },
  {
    rotulo: { pt: 'Um computador novo', ko: '새 컴퓨터' },
    degrau: { pt: 'sem arquivo → forma da lição 18 → 판 1', ko: '파일 없음 → 18강의 모양 → 판 1' },
    tela: '새 칸 1개, 이미 있던 칸 0개',
    nota: {
      pt: 'A primeira forma cria a tabela velha, e o degrau 1 a leva até a nova. Não há clientes ainda.',
      ko: '첫 모양이 옛 테이블을 만들고, 1번 계단이 새 모양으로 데려가요. 손님은 아직 없어요.',
    },
  },
];

const TEXTOS = {
  pt: { titulo: 'Em que degrau está o caderno?', degrau: 'O degrau' },
  ko: { titulo: '장부는 어느 계단에 있나요?', degrau: '계단' },
};

const lingua = (valor) => (valor === 'ko' ? 'ko' : 'pt');

export function html(qual = 'pt') {
  const l = lingua(qual);
  const [primeira] = SITUACOES;
  return `<div class="estados degraus"><h3>${TEXTOS[l].titulo}</h3>
<p class="botoes">${SITUACOES.map(({ rotulo }, i) => `<button type="button" data-situacao="${i}" aria-pressed="${i === 0}">${escapar(rotulo[l])}</button>`).join(' ')}</p>
<dl class="caixas"><div><dt>${TEXTOS[l].degrau}</dt><dd class="degrau">${escapar(primeira.degrau[l])}</dd></div></dl>
<pre class="programa" lang="ko" aria-live="polite">${escapar(primeira.tela)}</pre>
<p class="nota">${escapar(primeira.nota[l])}</p></div>`;
}

export function ligar(peca) {
  const l = lingua(peca.closest('[lang]')?.lang);
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-situacao]');
    if (botao === null) return;
    const situacao = SITUACOES[Number(botao.dataset.situacao)];
    for (const outro of peca.querySelectorAll('[data-situacao]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.degrau').textContent = situacao.degrau[l];
    peca.querySelector('.programa').textContent = situacao.tela;
    peca.querySelector('.nota').textContent = situacao.nota[l];
  });
}
