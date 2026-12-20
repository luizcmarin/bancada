// A peça do fuso: o leitor escolhe o país e a hora, e vê o dia do relógio da casa ao lado do dia que sai da conta em UTC
// (os segundos divididos por 86400). As linhas são as que o `peca.hmje` da aula R6 escreveu, compilado em 2026-12-18 e
// rodado com o fuso do Brasil (`TZ=BRT3`) e o da Coreia (`TZ=KST-9`): as mesmas 24 horas, do meio-dia de 18/12 em UTC em diante.

const PAISES = {
  brasil: { nome: 'No Brasil', linhas: [["12월 18일 9시", "12월 18일"], ["12월 18일 10시", "12월 18일"], ["12월 18일 11시", "12월 18일"], ["12월 18일 12시", "12월 18일"], ["12월 18일 13시", "12월 18일"], ["12월 18일 14시", "12월 18일"], ["12월 18일 15시", "12월 18일"], ["12월 18일 16시", "12월 18일"], ["12월 18일 17시", "12월 18일"], ["12월 18일 18시", "12월 18일"], ["12월 18일 19시", "12월 18일"], ["12월 18일 20시", "12월 18일"], ["12월 18일 21시", "12월 19일"], ["12월 18일 22시", "12월 19일"], ["12월 18일 23시", "12월 19일"], ["12월 19일 0시", "12월 19일"], ["12월 19일 1시", "12월 19일"], ["12월 19일 2시", "12월 19일"], ["12월 19일 3시", "12월 19일"], ["12월 19일 4시", "12월 19일"], ["12월 19일 5시", "12월 19일"], ["12월 19일 6시", "12월 19일"], ["12월 19일 7시", "12월 19일"], ["12월 19일 8시", "12월 19일"]] },
  coreia: { nome: 'Na Coreia', linhas: [["12월 18일 21시", "12월 18일"], ["12월 18일 22시", "12월 18일"], ["12월 18일 23시", "12월 18일"], ["12월 19일 0시", "12월 18일"], ["12월 19일 1시", "12월 18일"], ["12월 19일 2시", "12월 18일"], ["12월 19일 3시", "12월 18일"], ["12월 19일 4시", "12월 18일"], ["12월 19일 5시", "12월 18일"], ["12월 19일 6시", "12월 18일"], ["12월 19일 7시", "12월 18일"], ["12월 19일 8시", "12월 18일"], ["12월 19일 9시", "12월 19일"], ["12월 19일 10시", "12월 19일"], ["12월 19일 11시", "12월 19일"], ["12월 19일 12시", "12월 19일"], ["12월 19일 13시", "12월 19일"], ["12월 19일 14시", "12월 19일"], ["12월 19일 15시", "12월 19일"], ["12월 19일 16시", "12월 19일"], ["12월 19일 17시", "12월 19일"], ["12월 19일 18시", "12월 19일"], ["12월 19일 19시", "12월 19일"], ["12월 19일 20시", "12월 19일"]] },
};
const COMECO = 13;

function corpo(pais, indice) {
  const [casa, utc] = PAISES[pais].linhas[indice];
  const certo = casa.startsWith(utc);
  return `<div class="engrenagem"><p class="entra"><small>O relógio da casa</small><code lang="ko">${casa}</code></p>
<p class="dentro"><small>Os segundos ÷ 86400</small><code lang="ko">${utc}</code></p>
<p class="sai"><small>O dia</small><span>${certo ? 'O mesmo: a conta acerta.' : 'Outro dia: a conta erra, e o caderno abre na página errada.'}</span></p></div>`;
}

export function html() {
  return `<div class="fuso"><h3>Que dia é para o caderno?</h3>
<p class="botoes" role="group" aria-label="O país">${Object.entries(PAISES)
    .map(([chave, { nome }]) => `<button type="button" data-pais="${chave}" aria-pressed="${chave === 'brasil'}">${nome}</button>`)
    .join(' ')}</p>
<label class="deslizar"><input type="range" min="0" max="23" step="1" value="${COMECO}" aria-label="A hora"><output lang="ko">${PAISES.brasil.linhas[COMECO][0]}</output></label>
<div class="resultado" aria-live="polite">${corpo('brasil', COMECO)}</div></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  let pais = 'brasil';
  const mostrar = () => {
    const indice = Number(controle.value);
    peca.querySelector('output').textContent = PAISES[pais].linhas[indice][0];
    peca.querySelector('.resultado').innerHTML = corpo(pais, indice);
  };
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-pais]');
    if (botao === null) return;
    pais = botao.dataset.pais;
    for (const outro of peca.querySelectorAll('[data-pais]')) outro.setAttribute('aria-pressed', String(outro === botao));
    mostrar();
  });
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
