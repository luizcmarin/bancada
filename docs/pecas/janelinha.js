// A janelinha: a janela do programa da parte 4, imitada na página. As cores e o desenho são os das fotos das lições, tiradas
// dos programas compilados e rodados na beta 3. Não é uma peça sozinha: as peças da janela a importam.

export const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** A moldura: a barra com o nome e o corpo escuro, como no Windows em tema escuro. */
export const janelinha = (corpo, { claro = false, classe = '' } = {}) =>
  `<div class="janelinha${claro ? ' clara' : ''}${classe ? ` ${classe}` : ''}"><p class="barra-da-janela"><span lang="ko">가족장부</span><span aria-hidden="true">— ☐ ✕</span></p><div class="corpo-da-janela" lang="ko">${corpo}</div></div>`;
