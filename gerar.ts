/**
 * O gerador do blog: lê `artigos/` e `paginas/`, escreve o site pronto numa pasta. Só o Bun, sem dependência.
 *
 *   bun gerar.ts [pasta]     o site com o que já foi aprovado (sem pasta: `docs/`)
 *
 * Um artigo é uma pasta: `artigo.json` (a ficha, igual em toda língua), um `.md` por língua e as fotos. O português é
 * o original; sem o `.md` de uma língua, o artigo não aparece nela. Sem a data em `sim`, é rascunho: só o servir.ts o
 * mostra.
 *
 * O que o texto tem além do Markdown comum:
 *   [medido] ou [deduzido] no começo do parágrafo    a marca de prova
 *   ::peca escala::                                  a figura viva de `pecas/escala.js`
 *   ```hmje o título do bloco                        o código, colorido, com o título em cima
 *   ![o que se vê](foto.png "a legenda")             a foto com legenda
 */

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { colorir } from './colorir.js';
import {
  type Ajuste,
  type Aparelho,
  type Assunto,
  ENDERECO,
  type Estado,
  type Lingua,
  LINGUAS,
  REPOSITORIO,
  TEXTOS,
  type Tipo,
} from './textos.ts';

export const PASTA = import.meta.dir;

/** A ficha do artigo, o `artigo.json`. */
export interface Ficha {
  readonly tipo: Tipo;
  readonly estado: Estado;
  readonly assuntos: readonly Assunto[];
  /** O dia em que o Luiz aprovou o texto em português; sem ele, é rascunho. */
  readonly sim: string | null;
  /** O dia da publicação, que o leitor vê. */
  readonly data: string | null;
  readonly revisto?: string;
  /** O dia do teste; o artigo sem teste diz em `lido` o dia em que as fontes foram lidas. */
  readonly testado?: string;
  readonly lido?: string;
  readonly versoes: string;
  readonly maquina?: string;
  readonly issue?: string;
  readonly exemplo?: string;
  readonly codigo?: string;
  readonly documentacao?: string;
  readonly peca?: string;
  /** De onde veio cada foto: o nome do arquivo e a origem. */
  readonly fotos?: Readonly<Record<string, string>>;
  /** A ordem dos rascunhos na prévia. */
  readonly ordem?: number;
}

export interface Texto {
  readonly titulo: string;
  readonly resposta: string;
  readonly resumo: string;
  readonly corpo: string;
  /** Só nas páginas: a foto ao lado do título, e o que se vê nela. */
  readonly foto?: string | undefined;
  readonly fotoMostra?: string | undefined;
}

/** As páginas fora dos artigos, uma pasta em `paginas/` cada; o menu segue esta ordem, depois do Início. */
const PAGINAS = ['gureum', 'sobre'] as const;
type NomeDaPagina = (typeof PAGINAS)[number];

export interface Artigo {
  readonly nome: string;
  readonly ficha: Ficha;
  readonly textos: Partial<Record<Lingua, Texto>>;
}

export const escapar = (texto: string): string => Bun.escapeHTML(texto);

/** O cabeçalho `chave: valor` entre `---`, e o corpo. */
export function lerTexto(conteudo: string): Texto {
  const partes = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(conteudo.replaceAll('\r\n', '\n'));
  if (partes === null) throw new Error('falta o cabeçalho entre ---');
  const campos: Record<string, string> = {};
  for (const linha of (partes[1] ?? '').split('\n')) {
    const corte = linha.indexOf(':');
    if (corte > 0) campos[linha.slice(0, corte).trim()] = linha.slice(corte + 1).trim();
  }
  const { titulo = '', resposta = '', resumo = '', foto, fotoMostra } = campos;
  return { titulo, resposta, resumo, corpo: partes[2] ?? '', foto, fotoMostra };
}

function lerTextos(pasta: string): Partial<Record<Lingua, Texto>> {
  const textos: Partial<Record<Lingua, Texto>> = {};
  for (const lingua of LINGUAS) {
    const arquivo = join(pasta, `${lingua}.md`);
    if (existsSync(arquivo)) textos[lingua] = lerTexto(readFileSync(arquivo, 'utf8'));
  }
  return textos;
}

/** Os artigos, do mais novo para o mais velho (no mesmo dia, o de ordem maior é o mais novo); os rascunhos na frente, na ordem deles. */
export function lerArtigos(): Artigo[] {
  return readdirSync(join(PASTA, 'artigos'), { withFileTypes: true })
    .filter((entrada) => entrada.isDirectory())
    .map(({ name: nome }) => {
      const pasta = join(PASTA, 'artigos', nome);
      const ficha = JSON.parse(readFileSync(join(pasta, 'artigo.json'), 'utf8')) as Ficha;
      return { nome, ficha, textos: lerTextos(pasta) };
    })
    .toSorted((a, b) => {
      const [x, y] = [a.ficha.data ?? '9999', b.ficha.data ?? '9999'];
      if (x !== y) return x < y ? 1 : -1;
      const diferenca = (a.ficha.ordem ?? 99) - (b.ficha.ordem ?? 99);
      return a.ficha.data === null ? diferenca : -diferenca;
    });
}

export const aprovado = ({ ficha }: Artigo): boolean => ficha.sim !== null && ficha.data !== null;

/** A foto de tela é PNG; o desenho, JPEG. */
export const ehFoto = (nome: string): boolean => /\.(png|jpg)$/.test(nome);

/** A largura e a altura da foto, para a página não pular quando ela chega. */
export function tamanhoDaFoto(arquivo: string): readonly [number, number] {
  const bytes = readFileSync(arquivo);
  if (bytes.toString('latin1', 1, 4) === 'PNG') return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  if (bytes.length > 4 && bytes.readUInt16BE(0) === 0xffd8) {
    // O JPEG é uma fila de blocos com o tamanho de cada um; as medidas estão no do quadro (SOF).
    for (let i = 2; i + 9 < bytes.length; i += 2 + bytes.readUInt16BE(i + 2)) {
      const marca = bytes.readUInt16BE(i);
      if (marca >= 0xffc0 && marca <= 0xffc2) return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    }
  }
  throw new Error(`${arquivo}: só PNG ou JPEG`);
}

/** Os blocos de código do texto, na ordem: a língua e o título da linha das crases. */
export function blocosDeCodigo(corpo: string): { lingua: string; titulo: string; codigo: string }[] {
  return [...corpo.matchAll(/^```(\S*)[ \t]*(.*)\n([\s\S]*?)^```$/gm)].map(([, lingua = '', titulo = '', codigo = '']) => ({
    lingua,
    titulo: titulo.trim(),
    codigo: codigo.replace(/\n$/, ''),
  }));
}

/** O Markdown do artigo em HTML, com o que é só deste blog. `raiz` leva da página à raiz do site. */
export async function corpoEmHtml(texto: Texto, lingua: Lingua, pasta: string, raiz: string, fotos: string): Promise<string> {
  const t = TEXTOS[lingua];
  const blocos = blocosDeCodigo(texto.corpo);
  let proximo = 0;
  let html = Bun.markdown
    .html(texto.corpo)
    .replace(/<pre><code[^>]*>[\s\S]*?<\/code><\/pre>/g, () => {
      const { lingua: tipo, titulo, codigo } = blocos[proximo++] ?? { lingua: '', titulo: '', codigo: '' };
      const pintado = tipo === 'hmje' ? colorir(codigo) : escapar(codigo);
      return `<div class="codigo"><div><span>${escapar(titulo || tipo)}</span><button type="button" hidden data-copiado="${t.copiado}">${t.copiar}</button></div><pre tabindex="0"><code${tipo === 'hmje' ? ' lang="ko"' : ''}>${pintado}</code></pre></div>`;
    })
    .replace(/<p>\[(medido|deduzido)\] /g, (_, prova: 'medido' | 'deduzido') => {
      const explica = prova === 'medido' ? t.explicaMedido : t.explicaDeduzido;
      return `<p><span class="prova ${prova}" title="${explica}">${t[prova]}</span>`;
    })
    .replace(/<p><img src="([^"]+)" alt="([^"]*)"(?: title="([^"]*)")? \/><\/p>/g, (_, foto: string, alt: string, legenda = '') => {
      const [largura, altura] = tamanhoDaFoto(join(pasta, foto));
      return `<figure><img src="${fotos}${foto}" width="${largura}" height="${altura}" alt="${alt}" loading="lazy"><figcaption>${legenda}</figcaption></figure>`;
    })
    .replaceAll('<table>', '<div class="tabela"><table>')
    .replaceAll('</table>', '</table></div>')
    .replaceAll('href="/', `href="${raiz}`);
  for (const [marca, nome = ''] of html.matchAll(/<p>::peca (\S+)::<\/p>/g)) {
    html = html.replace(marca, `<div class="base">${await peca(nome, lingua)}</div>`);
  }
  return html;
}

async function peca(nome: string, lingua: Lingua): Promise<string> {
  // A peça do curso mora com ele, em curso/pecas/.
  const pasta = existsSync(join(PASTA, 'pecas', `${nome}.js`)) ? './pecas' : './curso/pecas';
  // A peça que lê dados (o caderno pronto lê a família) monta o desenho com `await`.
  const { html } = (await import(`${pasta}/${nome}.js`)) as { html: (lingua: Lingua) => string | Promise<string> };
  return `<div class="peca" data-peca="${nome}">${await html(lingua)}</div>`;
}

/** As linguagens da abertura, na ordem da régua: o que vem antes do "oi", o "oi" e o que vem depois. */
const LINGUAGENS = [
  ['BASIC', '10 PRINT ', '"Oi"', ''],
  ['COBOL', 'DISPLAY ', '"Oi"', '.'],
  ['Clipper', '? ', '"Oi"', ''],
  ['Clarion', 'MESSAGE(', "'Oi'", ')'],
  ['Delphi', 'ShowMessage(', "'Oi'", ');'],
  ['Visual Basic', 'MsgBox ', '"Oi"', ''],
  ['PHP', 'echo ', '"Oi"', ';'],
  ['Kotlin/KMP', 'println(', '"Oi"', ')'],
  ['C#', 'Console.WriteLine(', '"Oi"', ');'],
  ['HMJE', '', '"안녕"', '을 출력한다.'],
] as const;

/** O transferidor impresso na base de corte: os arcos e uma linha a cada 15 graus, do canto de baixo à direita. */
function transferidor(): string {
  const ponto = (raio: number, graus: number): string => {
    const r = (graus * Math.PI) / 180;
    return `${(400 - raio * Math.cos(r)).toFixed(1)} ${(400 - raio * Math.sin(r)).toFixed(1)}`;
  };
  const arcos = [390, 300, 120].map((raio) => `<path pathLength="1" d="M${ponto(raio, 0)}A${raio} ${raio} 0 0 1 ${ponto(raio, 90)}"/>`);
  const linhas = [15, 30, 45, 60, 75].map((g) => `<path pathLength="1" d="M${ponto(120, g)}L${ponto(390, g)}"/>`);
  const numeros = [30, 45, 60].map((g) => {
    const [x, y] = ponto(345, g + 3).split(' ');
    return `<text x="${x}" y="${y}">${g}°</text>`;
  });
  return `<svg class="transferidor" viewBox="0 0 400 400" aria-hidden="true">${[...arcos, ...linhas, ...numeros].join('')}</svg>`;
}

/** O alto da página inicial. Sem JavaScript, fica parado na última linguagem. */
function abertura(lingua: Lingua): string {
  const t = TEXTOS[lingua];
  const ultima = LINGUAGENS.length - 1;
  const [, antes, dito, depois] = LINGUAGENS[ultima] as (typeof LINGUAGENS)[number];
  const botoes = LINGUAGENS.map(
    ([nome, a, d, z], i) =>
      `<li><button type="button" data-antes="${escapar(a)}" data-dito="${escapar(d)}" data-depois="${escapar(z)}" data-lingua="${i === ultima ? 'ko' : 'pt-BR'}" aria-pressed="${i === ultima}">${nome}</button></li>`,
  ).join('');
  return `<section class="abertura">${transferidor()}<div class="caixa">
<h1>${t.abertura.map((linha) => `<span>${linha}</span>`).join(' ')}</h1>
<p class="sub">${t.frase}</p>
<p class="linha"><code><span class="antes">${escapar(antes)}</span><b class="dito" lang="ko">${escapar(dito)}</b><span class="depois">${escapar(depois)}</span></code></p>
<div class="regua"><ol>${botoes}</ol><p>${t.regua}</p></div>
</div></section>
`;
}

const TAMANHOS = [100, 115, 130, 150] as const;

/** Os dois painéis que toda página tem: a acessibilidade e o passo a passo do atalho. Quem os abre é o `pagina.js`. */
function paineis(lingua: Lingua): string {
  const t = TEXTOS[lingua];
  const tamanhos = TAMANHOS.map(
    (n) => `<label><input type="radio" name="texto" value="${n}"${n === 100 ? ' checked' : ''}><span>${n}%</span></label>`,
  ).join('');
  const ajustes = (Object.keys(t.ajustes) as Ajuste[]).map((nome) => {
    const [titulo, explica] = t.ajustes[nome];
    return `<label class="ajuste"><input type="checkbox" name="${nome}" aria-describedby="explica-${nome}"><span>${titulo}</span><small id="explica-${nome}">${explica}</small></label>`;
  });
  const passos = (Object.keys(t.atalhoComo) as Aparelho[]).map(
    (aparelho) =>
      `<${aparelho === 'computador' ? 'ul' : 'ol'} data-aparelho="${aparelho}" hidden>${t.atalhoComo[aparelho].map((passo) => `<li>${passo}</li>`).join('')}</${aparelho === 'computador' ? 'ul' : 'ol'}>`,
  );
  return `<dialog class="painel" id="acessibilidade" aria-labelledby="titulo-acessibilidade"><form method="dialog">
<h2 id="titulo-acessibilidade">${t.acessibilidade}</h2>
<p>${t.acessibilidadeAjuda}</p>
<fieldset><legend>${t.tamanhoDoTexto}</legend>${tamanhos}</fieldset>
${ajustes.join('\n')}
<div class="acoes"><button type="button" class="padrao">${t.padrao}</button><button>${t.fechar}</button></div>
</form></dialog>
<dialog class="painel" id="atalho" aria-labelledby="titulo-atalho"><form method="dialog">
<h2 id="titulo-atalho">${t.atalho}</h2>
${passos.join('\n')}
<div class="acoes"><button>${t.fechar}</button></div>
</form></dialog>`;
}

interface Pagina {
  /** O caminho sem a língua, com barra no fim: `''` é a inicial, `llvm-23/` um artigo. */
  readonly caminho: string;
  readonly lingua: Lingua;
  readonly titulo: string;
  readonly descricao: string;
  readonly conteudo: string;
  /** O que vem antes do conteúdo, de um lado ao outro da tela. */
  readonly abertura?: string;
  /** As línguas em que esta mesma página existe. */
  readonly linguas: readonly Lingua[];
  readonly assunto?: Assunto | undefined;
  readonly pagina?: NomeDaPagina;
  readonly aviso?: string;
  readonly artigo?: boolean;
  /** A trilha e as lições. */
  readonly curso?: boolean;
}

const pastaDaLingua = (lingua: Lingua): string => (lingua === 'pt' ? '' : `${lingua}/`);

/** O começo do caminho relativo que sobe da página até a raiz: assim o site abre em qualquer endereço. */
const subir = (caminho: string): string => '../'.repeat(caminho.split('/').length - 1) || './';

export async function gerar(destino: string, opcoes: { rascunhos: boolean; aoVivo?: boolean }): Promise<string[]> {
  const artigos = lerArtigos().filter((artigo) => opcoes.rascunhos || aprovado(artigo));
  const escritas: string[] = [];
  const escrever = (caminho: string, conteudo: string): void => {
    const arquivo = join(destino, caminho);
    mkdirSync(dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, conteudo);
    escritas.push(caminho);
  };
  rmSync(destino, { recursive: true, force: true });

  const paginas = PAGINAS.map((nome) => ({ nome, textos: lerTextos(join(PASTA, 'paginas', nome)) }));
  /** Uma língua só existe no site quando tem artigo. */
  const linguas = LINGUAS.filter((l) => l === 'pt' || artigos.some(({ textos }) => textos[l] !== undefined));
  const daLingua = (l: Lingua): Artigo[] => artigos.filter(({ textos }) => textos[l] !== undefined);

  /** O curso, em português e em coreano: a prévia mostra toda lição escrita; o site, só as que têm o sim e a data. */
  const curso = existsSync(join(PASTA, 'curso')) ? await import('./curso/curso.ts') : null;
  const doCurso = new Map<Lingua, Awaited<ReturnType<NonNullable<typeof curso>['paginasDoCurso']>>>();
  for (const l of curso?.LINGUAS_DO_CURSO ?? []) {
    const paginasDoCurso = linguas.includes(l) ? await (curso as NonNullable<typeof curso>).paginasDoCurso(l, opcoes.rascunhos) : [];
    if (paginasDoCurso.length > 0) doCurso.set(l, paginasDoCurso);
  }

  const pagina = (p: Pagina): void => {
    const t = TEXTOS[p.lingua];
    const aqui = pastaDaLingua(p.lingua) + p.caminho;
    const raiz = subir(aqui);
    const casa = raiz + pastaDaLingua(p.lingua);
    const atual = (sim: boolean): string => (sim ? ' aria-current="page"' : '');
    const titulo = p.caminho === '' ? t.nome : `${p.titulo} · ${t.nome}`;
    // O curso toma no menu o lugar do Gureum, que se conhece por ele.
    const noMenu = doCurso.has(p.lingua);
    const alternativas = p.linguas.length > 1 ? p.linguas : [];
    escrever(
      `${aqui}index.html`,
      `<!doctype html>
<html lang="${t.tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; form-action 'none'">
<title>${escapar(titulo)}</title>
<meta name="description" content="${escapar(p.descricao)}">
<meta property="og:title" content="${escapar(titulo)}">
<meta property="og:description" content="${escapar(p.descricao)}">
<meta property="og:type" content="${p.artigo === true ? 'article' : 'website'}">
<link rel="canonical" href="${ENDERECO}${aqui}">
${alternativas.map((l) => `<link rel="alternate" hreflang="${TEXTOS[l].tag}" href="${ENDERECO}${pastaDaLingua(l)}${p.caminho}">\n`).join('')}<link rel="alternate" type="application/atom+xml" title="${t.nome}" href="${casa}atom.xml">
<link rel="icon" href="${raiz}marca.png" type="image/png">
<link rel="apple-touch-icon" href="${raiz}icone-512.png">
<link rel="manifest" href="${casa}site.webmanifest">
<link rel="stylesheet" href="${raiz}estilo.css">${p.curso === true ? `\n<link rel="stylesheet" href="${raiz}curso.css">` : ''}
<script src="${raiz}tema.js"></script>
<script type="module" src="${raiz}pagina.js"></script>${p.curso === true ? `\n<script type="module" src="${raiz}curso.js"></script>` : ''}${opcoes.aoVivo === true ? '\n<script type="module" src="/ao-vivo.js"></script>' : ''}
</head>
<body>
<a class="pular" href="#texto">${t.pular}</a>${p.aviso === undefined ? '' : `\n<div class="aviso"><div class="caixa">${p.aviso}</div></div>`}
<header class="alto"><div class="caixa">
<a class="nome" href="${casa}"><img src="${raiz}marca.png" width="44" height="44" alt="">${t.nome}</a>
<nav aria-label="${t.navSite}"><a href="${casa}"${atual(p.caminho === '')}>${t.inicio}</a>${noMenu ? `<a href="${casa}aprenda/"${atual(p.curso === true)}>${t.aprenda}</a>` : ''}${paginas.filter(({ nome, textos }) => textos[p.lingua] !== undefined && !(noMenu && nome === 'gureum')).map(({ nome }) => `<a href="${casa}${nome}/"${atual(p.pagina === nome)}>${t[nome]}</a>`).join('')}</nav>${
        linguas.length < 2
          ? ''
          : `\n<nav aria-label="${t.navLinguas}">${linguas.map((l) => `<a href="${raiz}${pastaDaLingua(l)}${p.linguas.includes(l) ? p.caminho : ''}" lang="${TEXTOS[l].tag}" hreflang="${TEXTOS[l].tag}"${l === p.lingua ? ' aria-current="true"' : ''}>${TEXTOS[l].lingua}</a>`).join('')}</nav>`
      }
<div class="botoes"><button class="icone abre-acessibilidade" type="button" hidden aria-haspopup="dialog" aria-label="${t.acessibilidade}" title="${t.acessibilidade}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7 10l5 1.2 5-1.2M12 11.2v3l-2.2 4.3M12 14.2l2.2 4.3"/></g><circle cx="12" cy="7" r="1.6" fill="currentColor"/></svg></button>
<button class="icone tema" type="button" hidden data-claro="${t.temaClaro}" data-escuro="${t.temaEscuro}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button></div>
</div></header>
<main id="texto">
${p.abertura ?? ''}<div class="caixa">
${p.conteudo}
</div></main>
<footer class="pe"><div class="caixa">
<p>${t.vinculo}</p>
<p>${t.licenca(`${REPOSITORIO}/blob/main/LICENSE`, `${REPOSITORIO}/blob/main/exemplos/LICENSE`)}</p>
<p><a href="${REPOSITORIO}/issues">${t.erro}</a> &nbsp; <a href="${casa}atom.xml">${t.novidades}</a></p>
<p><button class="abre-atalho" type="button" hidden>${t.atalho}</button></p>
</div></footer>
<button class="icone topo" type="button" hidden aria-label="${t.topo}" title="${t.topo}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
${paineis(p.lingua)}
</body>
</html>
`,
    );
  };

  const dia = (data: string | null, t: (typeof TEXTOS)[Lingua]): string =>
    data === null ? `<span>${t === TEXTOS.pt ? 'rascunho' : '—'}</span>` : `<time datetime="${data}">${data}</time>`;

  const lista = (itens: readonly Artigo[], l: Lingua, casa: string): string => {
    const t = TEXTOS[l];
    return `<ul class="lista">
${itens
  .map(({ nome, ficha, textos }) => {
    const texto = textos[l] as Texto;
    return `<li>${dia(ficha.data, t)}<div><h3><a href="${casa}${nome}/">${escapar(texto.titulo)}</a></h3><p>${escapar(texto.resumo)}</p></div><span class="estado">${t.estados[ficha.estado]}<br>${ficha.assuntos.map((a) => t.assuntos[a]).join(', ')}</span></li>`;
  })
  .join('\n')}
</ul>`;
  };

  /** A linha dos assuntos que têm artigo, em cima da lista. */
  const assuntosDa = (l: Lingua, casa: string, aqui?: Assunto): string => {
    const t = TEXTOS[l];
    const com = (Object.keys(t.assuntos) as Assunto[]).filter((a) => daLingua(l).some(({ ficha }) => ficha.assuntos.includes(a)));
    return `<nav class="assuntos" aria-label="${t.navAssuntos}">${com.map((a) => `<a href="${casa}assunto/${a}/"${a === aqui ? ' aria-current="page"' : ''}>${t.assuntos[a]}</a>`).join('')}</nav>`;
  };

  for (const l of linguas) {
    const t = TEXTOS[l];
    const meus = daLingua(l);
    const aviso = opcoes.rascunhos ? { aviso: 'Prévia, com os rascunhos. O site só leva o que você aprovou.' } : {};

    // A inicial: a peça do mais novo na base de corte, e o resto na lista
    const [novo] = meus;
    let destaque = '';
    if (novo !== undefined) {
      const texto = novo.textos[l] as Texto;
      const viva = novo.ficha.peca === undefined ? '' : await peca(novo.ficha.peca, l);
      destaque = `<section class="destaque${viva === '' ? ' sem-peca' : ''}" aria-label="${t.maisNovo}">
<div><h2><a href="./${novo.nome}/">${escapar(texto.titulo)}</a></h2>
<p>${escapar(texto.resumo)}</p>
<p class="dados">${novo.ficha.assuntos.map((a) => t.assuntos[a]).join(', ')}. ${t.estados[novo.ficha.estado]}. ${dia(novo.ficha.data, t)}</p></div>
${viva === '' ? '' : `<div class="base">${viva}</div>`}
</section>`;
    }
    const resto = meus.slice(1);
    pagina({
      caminho: '',
      lingua: l,
      titulo: t.nome,
      descricao: t.frase,
      linguas,
      ...aviso,
      abertura: abertura(l),
      conteudo: `${destaque}${resto.length === 0 ? '' : `\n<section class="secao"><h2>${t.artigos}</h2>\n${assuntosDa(l, './')}\n${lista(resto, l, './')}</section>`}`,
    });

    // Cada assunto que tem artigo
    for (const assunto of Object.keys(t.assuntos) as Assunto[]) {
      const itens = meus.filter(({ ficha }) => ficha.assuntos.includes(assunto));
      if (itens.length === 0) continue;
      pagina({
        caminho: `assunto/${assunto}/`,
        lingua: l,
        titulo: t.assuntos[assunto],
        descricao: `${t.assuntos[assunto]}: ${t.frase}`,
        linguas: linguas.filter((outra) => daLingua(outra).some(({ ficha }) => ficha.assuntos.includes(assunto))),
        assunto,
        ...aviso,
        conteudo: `<section class="secao"><h1 class="do-assunto">${t.assuntos[assunto]}</h1>\n${assuntosDa(l, '../../', assunto)}\n${lista(itens, l, '../../')}</section>`,
      });
    }

    // Os artigos
    for (const { nome, ficha, textos } of meus) {
      const texto = textos[l] as Texto;
      const pasta = join(PASTA, 'artigos', nome);
      const caminho = `${nome}/`;
      const raiz = subir(pastaDaLingua(l) + caminho);
      const issue = /issues\/(\d+)/.exec(ficha.issue ?? '')?.[1];
      const campos: readonly (readonly [string, string | undefined])[] = [
        [t.estado, t.estados[ficha.estado]],
        [t.tipo, t.tipos[ficha.tipo]],
        [t.publicado, ficha.data === null ? undefined : dia(ficha.data, t)],
        [t.revisto, ficha.revisto === undefined ? undefined : dia(ficha.revisto, t)],
        [t.testado, ficha.testado === undefined ? undefined : dia(ficha.testado, t)],
        [t.lido, ficha.lido === undefined ? undefined : dia(ficha.lido, t)],
        [t.versoes, escapar(ficha.versoes)],
        [t.maquina, ficha.maquina === undefined ? undefined : escapar(ficha.maquina)],
        [t.issue, ficha.issue === undefined ? undefined : `<a href="${ficha.issue}">Issue ${issue}</a>`],
        [t.exemplo, ficha.exemplo === undefined ? undefined : `<a href="${REPOSITORIO}/tree/main/exemplos/${ficha.exemplo}">exemplos/${ficha.exemplo}</a>`],
        [t.codigo, ficha.codigo === undefined ? undefined : `<a href="${ficha.codigo}">${escapar(ficha.codigo.split('/').at(-1) ?? '')}</a>`],
        [t.documentacao, ficha.documentacao === undefined ? undefined : `<a href="${ficha.documentacao}">hmje.semtle.net</a>, ${t.daDocumentacao}`],
      ];
      const rascunho = !aprovado({ nome, ficha, textos });
      pagina({
        caminho,
        lingua: l,
        titulo: texto.titulo,
        descricao: texto.resumo,
        linguas: linguas.filter((outra) => textos[outra] !== undefined),
        artigo: true,
        ...(rascunho ? { aviso: t.rascunho } : l === 'pt' ? {} : { aviso: `${t.traducao} <a href="${raiz}${caminho}">${t.original}</a>` }),
        conteudo: `<article class="artigo">
<header><h1>${escapar(texto.titulo)}</h1>
<p class="resposta">${escapar(texto.resposta)}</p></header>
<aside class="ficha" aria-label="${t.ficha}"><h2>${t.ficha}</h2><dl>
${campos.flatMap(([rotulo, valor]) => (valor === undefined ? [] : [`<div><dt>${rotulo}</dt><dd>${valor}</dd></div>`])).join('\n')}
</dl></aside>
<div class="texto">
${await corpoEmHtml(texto, l, pasta, raiz, l === 'pt' ? './' : `${raiz}${caminho}`)}<div class="quem"><img src="${raiz}marca.png" width="64" height="64" alt=""><p>${t.quem}${paginas.some((p) => p.nome === 'sobre' && p.textos[l] !== undefined) ? ` <a href="${raiz}${pastaDaLingua(l)}sobre/">${t.maisSobre}</a>` : ''}</p></div></div>
</article>`,
      });
    }

    for (const { nome, textos } of paginas) {
      const texto = textos[l];
      if (texto === undefined) continue;
      const pasta = join(PASTA, 'paginas', nome);
      const raiz = subir(`${pastaDaLingua(l)}${nome}/`);
      const fotos = l === 'pt' ? './' : `${raiz}${nome}/`;
      const [largura, altura] = texto.foto === undefined ? [0, 0] : tamanhoDaFoto(join(pasta, texto.foto));
      const foto =
        texto.foto === undefined
          ? ''
          : `<img class="retrato" src="${fotos}${texto.foto}" width="${largura}" height="${altura}" alt="${escapar(texto.fotoMostra ?? '')}">`;
      pagina({
        caminho: `${nome}/`,
        lingua: l,
        titulo: texto.titulo,
        descricao: texto.resumo,
        linguas: linguas.filter((outra) => textos[outra] !== undefined),
        pagina: nome,
        ...aviso,
        conteudo: `<article class="artigo simples"><header>${foto}<div><h1>${escapar(texto.titulo)}</h1><p class="resposta">${escapar(texto.resposta)}</p></div></header>
<div class="texto">
${await corpoEmHtml(texto, l, pasta, raiz, fotos)}</div></article>`,
      });
    }

    // O que o aparelho lê para pôr o blog na tela inicial. O `minimal-ui` deixa o botão de voltar, que um site de leitura pede.
    escrever(
      `${pastaDaLingua(l)}site.webmanifest`,
      `${JSON.stringify({
        name: t.nome,
        short_name: t.nome,
        description: t.frase,
        lang: t.tag,
        start_url: './',
        scope: subir(pastaDaLingua(l)),
        display: 'minimal-ui',
        background_color: '#f4f6f5',
        theme_color: '#14564a',
        icons: [
          { src: `${subir(pastaDaLingua(l))}marca.png`, sizes: '192x192', type: 'image/png' },
          { src: `${subir(pastaDaLingua(l))}icone-512.png`, sizes: '512x512', type: 'image/png' },
          { src: `${subir(pastaDaLingua(l))}icone-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      })}\n`,
    );

    const publicados = meus.filter(({ ficha }) => ficha.data !== null);
    const instante = (ficha: Ficha): string => `${ficha.revisto ?? ficha.data}T12:00:00Z`;
    // As lições que já saíram entram junto com os artigos (o inglês não tem o curso).
    const novidades = [
      ...publicados.map(({ nome, ficha, textos }) => {
        const texto = textos[l] as Texto;
        return { titulo: texto.titulo, caminho: `${nome}/`, publicado: `${ficha.data}T12:00:00Z`, mudado: instante(ficha), resumo: texto.resumo };
      }),
      ...(curso !== null && l !== 'en'
        ? curso.novidadesDoCurso(l).map(({ caminho, titulo, resumo, data }) => ({ titulo, caminho, publicado: `${data}T12:00:00Z`, mudado: `${data}T12:00:00Z`, resumo }))
        : []),
    ].toSorted((a, b) => (a.publicado < b.publicado ? 1 : a.publicado > b.publicado ? -1 : 0));
    escrever(
      `${pastaDaLingua(l)}atom.xml`,
      `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${t.tag}">
<title>${t.nome}</title><subtitle>${escapar(t.frase)}</subtitle>
<id>${ENDERECO}${pastaDaLingua(l)}</id>
<link href="${ENDERECO}${pastaDaLingua(l)}"/><link rel="self" href="${ENDERECO}${pastaDaLingua(l)}atom.xml"/>
<updated>${novidades.map(({ mudado }) => mudado).toSorted().at(-1) ?? '2026-12-16T12:00:00Z'}</updated>
<author><name>Luiz Marin</name></author>
${novidades
  .map(({ titulo, caminho, publicado, mudado, resumo }) => {
    const url = `${ENDERECO}${pastaDaLingua(l)}${caminho}`;
    return `<entry><title>${escapar(titulo)}</title><id>${url}</id><link href="${url}"/><published>${publicado}</published><updated>${mudado}</updated><summary>${escapar(resumo)}</summary></entry>`;
  })
  .join('\n')}
</feed>
`,
    );
  }

  if (curso !== null && doCurso.size > 0) {
    for (const [l, paginasDoCurso] of doCurso) {
      for (const p of paginasDoCurso) {
        const linguasDela = [...doCurso].filter(([, outras]) => outras.some((outra) => outra.caminho === p.caminho)).map(([outra]) => outra);
        pagina({ ...p, lingua: l, linguas: linguasDela, curso: true });
      }
    }
    for (const arquivo of ['curso.css', 'curso.js']) escrever(arquivo, readFileSync(join(PASTA, 'curso', arquivo), 'utf8'));
    cpSync(join(PASTA, 'curso', 'pecas'), join(destino, 'pecas'), { recursive: true });
    // O Gureum da página do curso; o das lições mora na pasta de cada uma, com as fotos da janela.
    for (const imagem of curso.imagensDa(join(PASTA, 'curso'), 'ola')) cpSync(join(PASTA, 'curso', imagem), join(destino, 'aprenda', imagem));
    // As imagens das lições que saem, nas duas línguas: as do Gureum e as fotos citadas no texto (o curso.ts escolhe).
    const saem = new Set([...doCurso.keys()].flatMap((l) => (l === 'en' ? [] : [...curso.paginasQueSaem(l, opcoes.rascunhos)])));
    for (const nome of saem) {
      const pasta = join(PASTA, 'curso', 'licoes', nome);
      for (const foto of curso.imagensQueSaem(nome)) cpSync(join(pasta, foto), join(destino, 'aprenda', nome, foto));
    }
  }

  // O GitHub Pages mostra esta em qualquer caminho: os endereços dela partem da raiz.
  const naoAchei = TEXTOS.pt;
  escrever(
    '404.html',
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${naoAchei.naoAchei} · ${naoAchei.nome}</title><link rel="stylesheet" href="/estilo.css"><script src="/tema.js"></script></head><body><main class="caixa"><h1 class="frase">${LINGUAS.map((l) => `<span lang="${TEXTOS[l].tag}">${TEXTOS[l].naoAchei}</span>`).join('<br>')}</h1><p><a href="/">${naoAchei.voltar}</a></p></main></body></html>\n`,
  );

  for (const arquivo of ['estilo.css', 'pagina.js', 'tema.js', 'abertura.js']) escrever(arquivo, readFileSync(join(PASTA, arquivo), 'utf8'));
  for (const imagem of ['marca.png', 'icone-512.png']) cpSync(join(PASTA, imagem), join(destino, imagem));
  cpSync(join(PASTA, 'pecas'), join(destino, 'pecas'), { recursive: true });
  for (const [de, nome] of [...artigos.map((a) => ['artigos', a.nome] as const), ...PAGINAS.map((p) => ['paginas', p] as const)]) {
    const pasta = join(PASTA, de, nome);
    for (const foto of readdirSync(pasta).filter(ehFoto)) cpSync(join(pasta, foto), join(destino, nome, foto));
  }
  return escritas;
}

if (import.meta.main) {
  const destino = resolve(process.argv[2] ?? join(PASTA, 'docs'));
  const paginas = await gerar(destino, { rascunhos: false });
  console.log(`✓ ${paginas.filter((p) => p.endsWith('.html')).length} páginas em ${destino}`);
}
