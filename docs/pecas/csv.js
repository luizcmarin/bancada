// A peça do arquivo do contador: o leitor escolhe a anotação e o separador, e vê o campo como o `칸` o escreve e as
// colunas que a planilha lê na linha. Os campos são os que o `peca.hmje` da aula R10 escreveu, compilado e rodado em
// 2026-12-18; a leitura das colunas segue a regra do CSV (o separador fora das aspas corta, e "" dentro delas é uma aspa).

const ANOTACOES = [
  ['Corte', ['Corte', 'Corte']],
  ['Xampu; 2 frascos', ['"Xampu; 2 frascos"', 'Xampu; 2 frascos']],
  ['Corte, escova', ['Corte, escova', '"Corte, escova"']],
  ['Luzes "californianas"', ['"Luzes ""californianas"""', '"Luzes ""californianas"""']],
];
const SEPARADORES = [';', ','];

const escapar = (texto) => texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

/** As colunas que a planilha lê numa linha de CSV. */
function colunas(linha, separador) {
  const lidas = [''];
  let dentro = false;
  for (let i = 0; i < linha.length; i++) {
    const letra = linha[i];
    if (letra === '"' && dentro && linha[i + 1] === '"') {
      lidas[lidas.length - 1] += '"';
      i++;
    } else if (letra === '"') dentro = !dentro;
    else if (letra === separador && !dentro) lidas.push('');
    else lidas[lidas.length - 1] += letra;
  }
  return lidas;
}

function leitura(lidas, texto) {
  if (lidas.length !== 4) return `A planilha lê ${lidas.length} colunas: uma a mais, e o valor cai na coluna errada.`;
  if (lidas[2] !== texto) return 'A planilha lê as quatro colunas, mas a anotação chega mudada: as aspas sumiram.';
  return 'A planilha lê as quatro colunas certas.';
}

function corpo(anotacao, separador, escudo) {
  const [texto, campos] = ANOTACOES[anotacao];
  const campo = escudo === 0 ? campos[separador] : texto;
  const sinal = SEPARADORES[separador];
  const linha = `03/12/2026${sinal}Gasto${sinal}${campo}${sinal}47,90`;
  const lidas = colunas(linha, sinal);
  const protegido = campo !== texto;
  const dito = escudo === 1 ? 'Sem o 칸, o texto vai cru' : protegido ? 'O 칸 pôs o texto entre aspas' : 'O texto vai como está: não tem o separador nem aspas';
  return `<p class="nota">${dito}.</p>
<pre class="programa">${escapar(linha)}</pre>
<p class="nota">${leitura(lidas, texto)}</p>
<ol class="colunas">${lidas.map((coluna) => `<li>${escapar(coluna)}</li>`).join('')}</ol>`;
}

export function html() {
  return `<div class="csv"><h3>Uma linha do arquivo: escolha a anotação e o separador</h3>
<p class="botoes" role="group" aria-label="A anotação">${ANOTACOES.map(
    ([texto], i) => `<button type="button" data-anotacao="${i}" aria-pressed="${i === 1}">${escapar(texto)}</button>`,
  ).join(' ')}</p>
<p class="botoes" role="group" aria-label="O separador">${SEPARADORES.map(
    (sinal, i) => `<button type="button" data-separador="${i}" aria-pressed="${i === 0}">Separador ${sinal}</button>`,
  ).join(' ')} <button type="button" data-escudo="0" aria-pressed="true">Com o 칸</button> <button type="button" data-escudo="1" aria-pressed="false">Sem o 칸</button></p>
<div class="resultado" aria-live="polite">${corpo(1, 0, 0)}</div></div>`;
}

export function ligar(peca) {
  const escolha = { anotacao: 1, separador: 0, escudo: 0 };
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-anotacao], [data-separador], [data-escudo]');
    if (botao === null) return;
    const chave = ['anotacao', 'separador', 'escudo'].find((nome) => nome in botao.dataset);
    escolha[chave] = Number(botao.dataset[chave]);
    for (const outro of peca.querySelectorAll(`[data-${chave}]`)) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.resultado').innerHTML = corpo(escolha.anotacao, escolha.separador, escolha.escudo);
  });
}
