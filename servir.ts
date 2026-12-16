/**
 * A prévia do blog em http://localhost:5447, com os rascunhos: salvou um arquivo, a página se refaz sozinha.
 *
 *   bun servir.ts [--sem-navegador]     fica no ar até fechar o terminal
 */

import { existsSync, mkdtempSync, rmSync, statSync, watch } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, normalize, sep } from 'node:path';
import { gerar, PASTA } from './gerar.ts';

const PORTA = Number(process.env['PORT'] ?? 5447);
const SITE = mkdtempSync(join(tmpdir(), 'bancada-previa-'));
const ENDERECO = `http://localhost:${PORTA}/`;

/** O gerador guarda na memória as peças e os textos que importou; num processo novo, ele os lê de novo. */
async function refazer(): Promise<string | null> {
  const codigo = `import { gerar } from ${JSON.stringify(join(PASTA, 'gerar.ts'))}; await gerar(${JSON.stringify(SITE)}, { rascunhos: true, aoVivo: true });`;
  const processo = Bun.spawn([process.execPath, '-e', codigo], { stdout: 'ignore', stderr: 'pipe' });
  const erro = await new Response(processo.stderr).text();
  return (await processo.exited) === 0 ? null : erro;
}

await gerar(SITE, { rascunhos: true, aoVivo: true });

const AO_VIVO = `new EventSource('/ao-vivo').onmessage = () => location.reload();\n`;
const ouvintes = new Set<ReadableStreamDefaultController<string>>();

Bun.serve({
  port: PORTA,
  hostname: 'localhost',
  idleTimeout: 0,
  fetch(pedido) {
    const caminho = decodeURIComponent(new URL(pedido.url).pathname);
    if (caminho === '/ao-vivo.js') return new Response(AO_VIVO, { headers: { 'content-type': 'text/javascript' } });
    if (caminho === '/ao-vivo') {
      let meu: ReadableStreamDefaultController<string>;
      const fluxo = new ReadableStream<string>({
        start(controle) {
          meu = controle;
          ouvintes.add(controle);
          controle.enqueue(': oi\n\n');
        },
        cancel() {
          ouvintes.delete(meu);
        },
      });
      return new Response(fluxo, { headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-store' } });
    }
    let arquivo = normalize(join(SITE, caminho.endsWith('/') ? `${caminho}index.html` : caminho));
    if (!arquivo.startsWith(SITE + sep)) return new Response('não achei', { status: 404 });
    const existe = existsSync(arquivo) && statSync(arquivo).isFile();
    if (!existe) arquivo = join(SITE, '404.html');
    return new Response(Bun.file(arquivo), { status: existe ? 200 : 404, headers: { 'cache-control': 'no-store' } });
  },
});

let espera: ReturnType<typeof setTimeout> | undefined;
watch(PASTA, { recursive: true }, (_, arquivo) => {
  if (arquivo === null || /^docs\b|~$|\.tmp/.test(arquivo)) return;
  clearTimeout(espera);
  espera = setTimeout(() => {
    void refazer().then((erro) => {
      if (erro !== null) {
        console.error(`✗ ${arquivo}:\n${erro}`);
        return;
      }
      console.log(`✓ refeito (${arquivo})`);
      for (const ouvinte of ouvintes) ouvinte.enqueue('data: novo\n\n');
    });
  }, 150);
});

process.on('SIGINT', () => {
  rmSync(SITE, { recursive: true, force: true });
  process.exit(0);
});

console.log(`✓ a prévia do blog em ${ENDERECO} (feche o terminal para parar)`);
if (!process.argv.includes('--sem-navegador')) Bun.spawn(['cmd', '/c', 'start', '', ENDERECO]);
