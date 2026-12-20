// A peça das duas tabelas: o 손님 e o 약속 lado a lado, ligados pelo número, e a lista que o programa escreve. Os três
// estados e as linhas de baixo são os que os programas da aula R9 escreveram (compilados e rodados em 2026-12-19): o
// começo, o nome corrigido no 손님, e o 지수 apagado.

const ESTADOS = [
  { nome: 'O começo', pessoas: [[1, '영희'], [2, '지수']] },
  { nome: 'Corrigir o nome 1', pessoas: [[1, '김영희'], [2, '지수']], mudou: 1 },
  { nome: 'Apagar o 지수', pessoas: [[1, '영희']], sumiu: 2 },
];
const AGENDA = [
  [1, 10, 1],
  [2, 14, 2],
  [3, 16, 1],
];

function corpo(indice) {
  const { pessoas, mudou, sumiu } = ESTADOS[indice];
  const nomes = new Map(pessoas);
  const linhaPessoa = ([numero, nome]) =>
    `<tr${numero === mudou ? ' class="mudou"' : ''}><td><code>${numero}</code></td><td lang="ko">${nome}</td></tr>`;
  const linhaAgenda = ([numero, hora, quem]) =>
    `<tr${quem === mudou || quem === sumiu ? ' class="mudou"' : ''}><td><code>${numero}</code></td><td><code>${quem}</code></td><td><code>${hora}</code></td></tr>`;
  const saida = AGENDA.map(([, hora, quem]) => `${hora}시 ${nomes.get(quem) ?? '(없는 손님)'}`).join('\n');
  return `<div class="lados">
<div class="tabela"><table><caption lang="ko">손님</caption><thead><tr><th scope="col" lang="ko">번호</th><th scope="col" lang="ko">이름</th></tr></thead><tbody>${pessoas.map(linhaPessoa).join('')}</tbody></table></div>
<div class="tabela"><table><caption lang="ko">약속</caption><thead><tr><th scope="col" lang="ko">번호</th><th scope="col" lang="ko">손님번호</th><th scope="col" lang="ko">시</th></tr></thead><tbody>${AGENDA.map(linhaAgenda).join('')}</tbody></table></div>
</div>
<pre class="programa" lang="ko">${saida}</pre>`;
}

export function html() {
  const botoes = ESTADOS.map(
    ({ nome }, i) => `<label><input type="radio" name="duas-tabelas" value="${i}"${i === 0 ? ' checked' : ''}> ${nome.replace('지수', '<span lang="ko">지수</span>')}</label>`,
  ).join('');
  return `<div class="duas-tabelas"><h3>Mexa no 손님 e veja a agenda seguir</h3>
<div class="servicos" role="radiogroup" aria-label="O que fazer no 손님">${botoes}</div>
<div class="ligadas" aria-live="polite">${corpo(0)}</div></div>`;
}

export function ligar(peca) {
  const mostrar = () => {
    const marcado = peca.querySelector('input:checked');
    peca.querySelector('.ligadas').innerHTML = corpo(Number(marcado?.value ?? 0));
  };
  for (const botao of peca.querySelectorAll('input')) botao.addEventListener('change', mostrar);
  mostrar(); // o navegador lembra a escolha de antes ao recarregar
}
