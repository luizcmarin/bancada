// A peça do aviso do Windows: os quatro jeitos que o aviso apareceu nas fotos da aula R12, tiradas no Windows 11 em
// 2026-12-19 com o `aviso` compilado. O cabeçalho é o nome que o Windows achou para o identificador; com os avisos
// desligados, o programa escreve a linha na própria tela.

const CASOS = [
  {
    rotulo: 'Sem registrar',
    cabeca: 'net.semtle.HunminIDE',
    icone: false,
    nota: 'O aviso aparece, mas com o identificador de fábrica no alto: o nome que a HMJE usa quando o programa não diz o dele.',
  },
  {
    rotulo: 'Registrado',
    cabeca: '가족장부',
    icone: false,
    nota: 'O registro deu um nome ao identificador, e o Windows o mostra no alto.',
  },
  {
    rotulo: 'Com o ícone',
    cabeca: '가족장부',
    icone: true,
    nota: 'O registro ganhou também o caminho de uma imagem, e o ícone vem junto do nome.',
  },
  {
    rotulo: 'Avisos desligados',
    linha: '[알림이 꺼져 있어요] 영희 생일이 내일이에요',
    nota: 'A família desligou os avisos do caderno nas Configurações. O 알림권한요청 responde 0, e o lembrete vai para a própria tela.',
  },
];

function corpo(i) {
  const caso = CASOS[i];
  if (caso.linha !== undefined) return `<pre class="programa">${caso.linha}</pre><p class="nota">${caso.nota}</p>`;
  const icone = caso.icone ? '<span class="icone" aria-hidden="true"></span>' : '<span class="sem-icone" aria-hidden="true"></span>';
  return `<div class="toast" role="img" aria-label="O aviso no canto da tela, com ${caso.cabeca} no alto">
<p class="cabeca">${icone}<span>${caso.cabeca}</span><span class="fechar" aria-hidden="true">✕</span></p>
<p class="titulo">가족장부</p><p class="texto">영희 생일이 내일이에요</p></div>
<p class="nota">${caso.nota}</p>`;
}

export function html() {
  return `<div class="aviso"><h3>O mesmo aviso, de quatro jeitos</h3>
<p class="botoes" role="group" aria-label="O caso">${CASOS.map(
    ({ rotulo }, i) => `<button type="button" data-caso="${i}" aria-pressed="${i === 0}">${rotulo}</button>`,
  ).join(' ')}</p>
<div class="resultado" aria-live="polite">${corpo(0)}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-caso]');
    if (botao === null) return;
    for (const outro of peca.querySelectorAll('[data-caso]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.resultado').innerHTML = corpo(Number(botao.dataset.caso));
  });
}
