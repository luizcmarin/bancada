// As barras deitadas das peças. A medida vai em porcentagem no próprio SVG, porque a página não aceita `style`.

/** Uma barra: `parte` de 0 a 1. A HMJE é a destacada; o número ao lado diz o valor, e a cor só ajuda. */
export function barra(parte, nossa) {
  const largura = Math.max(parte * 100, 0.6);
  return `<svg class="trilho${nossa ? ' nossa' : ''}" width="100%" height="16" aria-hidden="true"><rect y="2" width="${largura.toFixed(2)}%" height="12" rx="3"/></svg>`;
}

/** A lista inteira: cada linha é o nome, a barra e o valor por extenso. `detalhe` explica o nome, embaixo dele. */
export function barras(linhas) {
  const maior = Math.max(...linhas.map(({ valor }) => valor));
  return `<ul class="barras">${linhas
    .map(
      ({ nome, detalhe, valor, rotulo, nossa = false }) =>
        `<li><span><b>${nome}</b>${detalhe === undefined ? '' : `<small>${detalhe}</small>`}</span>${barra(valor / maior, nossa)}<span class="valor">${rotulo}</span></li>`,
    )
    .join('')}</ul>`;
}
