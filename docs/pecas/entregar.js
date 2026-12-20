// A peça de entregar: o que vai para o outro computador. Os tamanhos e a troca de letra são os do `entregar` da lição,
// compilado em 2026-12-18 e rodado de três jeitos: na pasta dele, copiado inteiro para outra pasta e só o .exe.

import { janelinha } from './janelinha.js';

const SOBRE = '<span>가족장부 0.4.0</span><span>훈민정음(HMJE)으로 만들었습니다</span><span>MIT-0: 고쳐 쓰고 나눠도 돼요</span>';

const corpo = (sobre) =>
  `<span class="grande">오늘</span><span>10시 영희</span><span>14시 지수</span><button type="button" class="nu" data-acao="sobre">이 프로그램은?</button>${sobre ? SOBRE : ''}`;

export function html() {
  return `<div class="janela-viva entregar"><h3>Escolha o que levar e abra</h3>
<ul class="pasta-mini">
<li><label><input type="checkbox" checked disabled> <span lang="ko">가족장부.exe</span> <small>10,6 MB, o programa</small></label></li>
<li><label><input type="checkbox" class="levar-assets" checked> <span lang="ko">가족장부.assets</span> <small>51,7 MB, as letras e as tabelas do Unicode</small></label></li>
</ul>
${janelinha(corpo(false))}
<p class="aviso-mini" hidden lang="ko">글꼴 대체: D2Coding을 사용합니다. 원인: 등록되지 않은 글꼴 ID입니다.</p></div>`;
}

export function ligar(peca) {
  let sobre = false;
  const levar = peca.querySelector('.levar-assets');
  const desenhar = () => {
    peca.querySelector('.janelinha').classList.toggle('sem-letras', !levar.checked);
    peca.querySelector('.aviso-mini').hidden = levar.checked;
    peca.querySelector('.corpo-da-janela').innerHTML = corpo(sobre);
  };
  levar.addEventListener('change', desenhar);
  peca.addEventListener('click', ({ target }) => {
    if (target.closest('[data-acao="sobre"]') === null) return;
    sobre = !sobre;
    desenhar();
  });
}
