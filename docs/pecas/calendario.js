// A peça do calendário: o leitor anda pelos meses de 2026 e vê as três contas da aula R7, o dia da semana do dia 1 (as
// casas vazias), o número de dias e o número de linhas, com a grade que sai delas. A conta é a do programa da aula, em
// dias contados desde 1º de janeiro de 1970 (uma quinta-feira); o programa foi fotografado em dezembro e em fevereiro
// de 2026 (2026-12-19).

const NOMES = ['일', '월', '화', '수', '목', '금', '토'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const COMECO = 11;

/** Os dias desde 1970-01-01, como o 날짜일수 da HMJE. */
const diaDe = (ano, mes, dia) => Date.UTC(ano, mes - 1, dia) / 86400000;
const semana = (dia) => (dia + 4) % 7;

function contas(mes) {
  const primeiro = diaDe(2026, mes, 1);
  const vazias = semana(primeiro);
  const dias = diaDe(mes === 12 ? 2027 : 2026, mes === 12 ? 1 : mes + 1, 1) - primeiro;
  const linhas = Math.floor((vazias + dias + 6) / 7);
  return { vazias, dias, linhas };
}

function corpo(indice) {
  const mes = indice + 1;
  const { vazias, dias, linhas } = contas(mes);
  const casas = [];
  for (let i = 0; i < linhas * 7; i++) {
    const dia = i - vazias + 1;
    casas.push(dia >= 1 && dia <= dias ? `<td>${dia}</td>` : '<td class="vazia"></td>');
  }
  const fileiras = [];
  for (let l = 0; l < linhas; l++) fileiras.push(`<tr>${casas.slice(l * 7, l * 7 + 7).join('')}</tr>`);
  return `<p class="nota">O dia 1 cai num <b lang="ko">${NOMES[vazias]}요일</b>: ${vazias} casa${vazias === 1 ? '' : 's'} vazia${vazias === 1 ? '' : 's'} antes dele.
O mês tem ${dias} dias. Linhas: (${vazias} + ${dias} + 6) / 7 = <b>${linhas}</b>.</p>
<div class="tabela"><table class="grade"><thead><tr>${NOMES.map((n) => `<th scope="col" lang="ko">${n}</th>`).join('')}</tr></thead><tbody>${fileiras.join('')}</tbody></table></div>`;
}

export function html() {
  return `<div class="calendario"><h3>Escolha um mês de 2026 e conte as linhas</h3>
<label class="deslizar"><input type="range" min="0" max="11" step="1" value="${COMECO}" aria-label="O mês de 2026"><output>${MESES[COMECO]}</output></label>
<div class="mes" aria-live="polite">${corpo(COMECO)}</div></div>`;
}

export function ligar(peca) {
  const controle = peca.querySelector('input');
  const mostrar = () => {
    const indice = Number(controle.value);
    peca.querySelector('output').textContent = MESES[indice];
    peca.querySelector('.mes').innerHTML = corpo(indice);
  };
  controle.addEventListener('input', mostrar);
  mostrar(); // o navegador lembra o valor de antes ao recarregar
}
