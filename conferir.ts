/**
 * O que impede um artigo de sair.
 *
 *   bun conferir.ts     confere tudo: o aprovado com problema reprova; o do rascunho só lista o que falta
 */

import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { aprovado, type Artigo, blocosDeCodigo, ehFoto, gerar, lerArtigos, lerTexto, PASTA, tamanhoDaFoto } from './gerar.ts';
import { LINGUAS } from './textos.ts';

/** O código-fonte da HMJE, que a licença dela não deixa copiar para cá. Sem a pasta, essa parte não se confere. */
const CODIGO_DELES = join(PASTA, '..', '..', 'hmje-ko');
const SEGUIDAS = 4;
const LONGA = 40;
const DE_TEXTO = new Set(['.hmje', '.md', '.c', '.h', '.m', '.swift', '.ps1', '.sh', '.hlsl', '.inc', '.txt', '.expect']);
const DIA = /^\d{4}-\d{2}-\d{2}$/;

const limpa = (linha: string): string => linha.trim().replace(/\s+/g, ' ');
const linhasDe = (texto: string): string[] => texto.split(/\r?\n/).map(limpa).filter((linha) => linha !== '');

function arquivosDe(pasta: string): string[] {
  return readdirSync(pasta, { recursive: true, withFileTypes: true })
    .filter((entrada) => entrada.isFile())
    .map((entrada) => join(entrada.parentPath, entrada.name));
}

/** As linhas compridas e os trechos de quatro linhas seguidas que existem no código deles. */
function lerCodigoDeles(): { longas: Set<string>; trechos: Set<string> } | null {
  if (!existsSync(CODIGO_DELES)) return null;
  const longas = new Set<string>();
  const trechos = new Set<string>();
  for (const arquivo of arquivosDe(CODIGO_DELES)) {
    if (!DE_TEXTO.has(extname(arquivo)) || statSync(arquivo).size > 8_000_000) continue;
    const linhas = linhasDe(readFileSync(arquivo, 'utf8'));
    for (const [i, linha] of linhas.entries()) {
      if (linha.length >= LONGA) longas.add(linha);
      if (i + SEGUIDAS <= linhas.length) trechos.add(linhas.slice(i, i + SEGUIDAS).join('\n'));
    }
  }
  return { longas, trechos };
}

type Deles = NonNullable<ReturnType<typeof lerCodigoDeles>>;

/** O que do texto é igual ao código deles. */
export function copiado(texto: string, deles: Deles): string[] {
  const linhas = linhasDe(texto);
  return linhas.flatMap((linha, i) => {
    if (linha.length >= LONGA && deles.longas.has(linha)) return [linha];
    const trecho = linhas.slice(i, i + SEGUIDAS);
    return trecho.length === SEGUIDAS && deles.trechos.has(trecho.join('\n')) ? [`${trecho[0]} (e as três seguintes)`] : [];
  });
}

function problemasDo(artigo: Artigo, deles: Deles | null): string[] {
  const { nome, ficha, textos } = artigo;
  const pasta = join(PASTA, 'artigos', nome);
  const achados: string[] = [];
  const faltou = (condicao: boolean, frase: string): void => {
    if (condicao) achados.push(frase);
  };
  const daHmje = ficha.assuntos.includes('hmje');

  faltou(ficha.sim === null, 'o sim do Luiz ao texto em português (a data em "sim")');
  faltou(ficha.data === null, 'a data da publicação ("data")');
  faltou(textos.pt === undefined, 'o texto em português');
  for (const [campo, dia] of Object.entries({ sim: ficha.sim, data: ficha.data, testado: ficha.testado, lido: ficha.lido, revisto: ficha.revisto })) {
    faltou(typeof dia === 'string' && !DIA.test(dia), `"${campo}" no formato 2026-12-16`);
  }
  faltou(ficha.testado === undefined && ficha.lido === undefined, 'o dia do teste ("testado") ou o da leitura das fontes ("lido")');
  if (daHmje) {
    faltou(textos.ko === undefined, 'a tradução para o coreano (ko.md)');
    faltou(!ficha.versoes.includes('HMJE 1'), 'a versão da HMJE em "versoes"');
    faltou(!(ficha.documentacao ?? '').startsWith('https://hmje.semtle.net'), 'o link da documentação oficial');
  }
  faltou(ficha.estado === 'relatado' && !/\/issues\/\d+$/.test(ficha.issue ?? ''), 'o Issue, porque o estado é "relatado"');
  faltou(
    ficha.exemplo !== undefined && !existsSync(join(PASTA, 'exemplos', ficha.exemplo)),
    `a pasta exemplos/${ficha.exemplo}`,
  );
  faltou(ficha.peca !== undefined && !existsSync(join(PASTA, 'pecas', `${ficha.peca}.js`)), `a peça pecas/${ficha.peca}.js`);

  for (const foto of readdirSync(pasta).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f))) {
    faltou(!ehFoto(foto), `${foto}: as fotos são .png ou .jpg`);
    faltou((ficha.fotos?.[foto] ?? '') === '', `de onde veio a foto ${foto} ("fotos")`);
    if (ehFoto(foto)) tamanhoDaFoto(join(pasta, foto));
  }
  for (const lingua of LINGUAS) {
    const texto = textos[lingua];
    if (texto === undefined) continue;
    for (const campo of ['titulo', 'resposta', 'resumo'] as const) faltou(texto[campo] === '', `${lingua}.md: "${campo}"`);
    const tudo = Object.values(texto).join('\n');
    faltou(/klang|hmte/i.test(tudo), `${lingua}.md: o nome é HMJE (há "klang" ou "HMTE")`);
    faltou(/\p{Extended_Pictographic}/u.test(tudo), `${lingua}.md: emoji`);
    for (const [, foto = '', legenda] of texto.corpo.matchAll(/!\[[^\]]*\]\((\S+?)(?: "([^"]*)")?\)/g)) {
      faltou(!existsSync(join(pasta, foto)), `${lingua}.md: a foto ${foto} não existe`);
      faltou(legenda === undefined, `${lingua}.md: a legenda da foto ${foto}`);
    }
    if (deles !== null) {
      for (const { codigo, titulo } of blocosDeCodigo(texto.corpo)) {
        for (const linha of copiado(codigo, deles)) achados.push(`${lingua}.md, "${titulo}": igual ao código deles: ${linha}`);
      }
    }
  }
  if (ficha.exemplo !== undefined && deles !== null && existsSync(join(PASTA, 'exemplos', ficha.exemplo))) {
    for (const arquivo of arquivosDe(join(PASTA, 'exemplos', ficha.exemplo))) {
      // O Project.hmjep é a declaração que todo projeto escreve igual.
      if (!DE_TEXTO.has(extname(arquivo))) continue;
      for (const linha of copiado(readFileSync(arquivo, 'utf8'), deles)) {
        achados.push(`${arquivo.slice(PASTA.length + 1)}: igual ao código deles: ${linha}`);
      }
    }
  }
  return achados;
}

/** Os links que não levam a lugar nenhum e o que a página pediria a outro site. */
async function problemasDoSite(rascunhos: boolean): Promise<string[]> {
  const pasta = mkdtempSync(join(tmpdir(), 'bancada-'));
  try {
    const achados: string[] = [];
    for (const pagina of (await gerar(pasta, { rascunhos })).filter((p) => p.endsWith('.html'))) {
      const html = readFileSync(join(pasta, pagina), 'utf8');
      for (const [, tag, atributo, url = ''] of html.matchAll(/<(a|link|script|img)\b[^>]*?\s(href|src)="([^"]+)"/g)) {
        const deFora = /^[a-z]+:/.test(url);
        const busca = tag === 'script' || tag === 'img' || (tag === 'link' && !/rel="(canonical|alternate)"/.test(html.slice(html.indexOf(`="${url}"`) - 90, html.indexOf(`="${url}"`))));
        if (deFora) {
          if (busca) achados.push(`${pagina}: pede ${url} a outro site`);
          continue;
        }
        if (url.startsWith('#')) continue;
        // A âncora (`../#reforco`) não é parte do caminho: separa, e confere o id na página de destino.
        const [caminho = '', ancora] = url.split('#');
        const alvo = caminho.startsWith('/') ? join(pasta, caminho) : join(pasta, dirname(pagina), caminho);
        const certo = caminho.endsWith('/') ? join(alvo, 'index.html') : alvo;
        if (!existsSync(certo)) achados.push(`${pagina}: o ${atributo} ${url} não existe`);
        else if (ancora !== undefined && ancora !== '' && !readFileSync(certo, 'utf8').includes(`id="${ancora}"`)) {
          achados.push(`${pagina}: o ${atributo} ${url} aponta para uma âncora que não existe`);
        }
      }
    }
    return achados;
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
}

/** Confere tudo e conta no terminal. Devolve se o que está aprovado pode sair. */
export async function conferir(): Promise<boolean> {
  const deles = lerCodigoDeles();
  if (deles === null) console.log('⚠ sem o código-fonte da HMJE ao lado: não comparei o código dos artigos com ele');
  const artigos = lerArtigos();
  let certo = true;
  for (const artigo of artigos) {
    const achados = problemasDo(artigo, deles);
    const sai = aprovado(artigo);
    if (sai && achados.length > 0) certo = false;
    const marca = achados.length === 0 ? '✓' : sai ? '✗' : '·';
    console.log(`${marca} ${artigo.nome}${sai ? '' : ' (rascunho)'}${achados.length === 0 ? '' : ', falta:'}`);
    for (const achado of achados) console.log(`    ${achado}`);
  }
  const sobreKo = join(PASTA, 'paginas', 'sobre', 'ko.md');
  if (artigos.some((a) => aprovado(a) && a.textos.ko !== undefined) && !existsSync(sobreKo)) {
    certo = false;
    console.log('✗ falta a página Sobre em coreano (paginas/sobre/ko.md)');
  } else if (existsSync(sobreKo)) lerTexto(readFileSync(sobreKo, 'utf8'));
  // O curso é amostra, fora do site: o que falta nele se lista, e não segura os artigos.
  if (existsSync(join(PASTA, 'curso'))) {
    const { problemasDoCurso } = await import('./curso/curso.ts');
    const achados = problemasDoCurso();
    console.log(`${achados.length === 0 ? '✓' : '·'} o curso (amostra)${achados.length === 0 ? '' : ', falta:'}`);
    for (const achado of achados) console.log(`    ${achado}`);
  }
  const doSite = await problemasDoSite(true).catch((erro: unknown) => [`o site não se gera: ${String(erro)}`]);
  for (const achado of doSite) console.log(`✗ ${achado}`);
  if (doSite.length > 0) certo = false;
  const prontos = artigos.filter(aprovado).length;
  console.log(`${certo ? '✓' : '✗'} ${prontos} de ${artigos.length} artigos aprovados${certo ? '' : '; corrija antes de publicar'}`);
  return certo;
}

if (import.meta.main) process.exit((await conferir()) ? 0 : 1);
