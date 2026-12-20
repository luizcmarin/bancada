// A peça do projeto: o mapa dos três arquivos da lição. O leitor toca num arquivo e vê o que mora nele e quem o enxerga.
// O conteúdo é o do projeto da lição, que compilou e rodou em 2026-12-17.

/** O caminho, o papel, o que mora ali e quem vê. */
const ARQUIVOS = [
  ['Project.hmjep', 'O índice do projeto', 'Diz que há dois módulos, 장부 e 글자, que o 글자 depende do 장부, e que o programa começa pelo 글자.', 'Ninguém o importa: o compilador o lê primeiro.'],
  ['Sources/장부/돈.hmje', 'O núcleo: as regras', 'O 돈구분, a ficha 돈 e as tarefas 외상잔액 e 현금. Nenhuma linha escreve na tela.', 'Só o que tem 공개 sai do módulo. O resto fica dentro dele.'],
  ['Sources/글자/main.hmje', 'A porta de texto', 'O 앱시작: as linhas do dia, as chamadas às tarefas e o 출력한다.', 'Diz 장부를 가져온다, e passa a ver o que o 장부 deixou público.'],
];

export function html() {
  const [caminho, papel, mora, ve] = ARQUIVOS[1];
  return `<div class="projeto"><h3>Toque num arquivo</h3>
<ul class="arvore" lang="ko">${ARQUIVOS.map(([nome], i) => `<li><button type="button" data-arquivo="${i}" aria-pressed="${i === 1}"><code>${nome}</code></button></li>`).join('')}</ul>
<div class="engrenagem" aria-live="polite"><p class="entra"><small>Arquivo</small><code lang="ko">${caminho}</code></p>
<p class="dentro"><small>${papel}</small><span>${mora}</span></p>
<p class="sai"><small>Quem vê</small><span>${ve}</span></p></div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-arquivo]');
    if (botao === null) return;
    const [caminho, papel, mora, ve] = ARQUIVOS[Number(botao.dataset.arquivo)];
    for (const outro of peca.querySelectorAll('[data-arquivo]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.entra code').textContent = caminho;
    peca.querySelector('.dentro small').textContent = papel;
    peca.querySelector('.dentro span').textContent = mora;
    peca.querySelector('.sai span').textContent = ve;
  });
}
