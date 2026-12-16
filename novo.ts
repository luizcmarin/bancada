/**
 * Um artigo novo: pergunta o título, cria a pasta com a ficha e o esqueleto da análise, e abre no editor.
 *
 *   bun novo.ts [o título]
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { lerArtigos, PASTA } from './gerar.ts';

const titulo = (process.argv.slice(2).join(' ') || prompt('O título do artigo:') || '').trim();
/** O nome vira o endereço, o mesmo nas três línguas, e não muda depois de publicado. */
const nome = titulo
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

if (nome === '') {
  console.error('✗ sem título, nada foi criado');
  process.exit(1);
}
const pasta = join(PASTA, 'artigos', nome);
if (existsSync(pasta)) {
  console.error(`✗ já existe artigos/${nome}`);
  process.exit(1);
}

const agora = new Date();
const dois = (n: number): string => `${n}`.padStart(2, '0');
const hoje = `${agora.getFullYear()}-${dois(agora.getMonth() + 1)}-${dois(agora.getDate())}`;
const ordem = Math.max(0, ...lerArtigos().map(({ ficha }) => ficha.ordem ?? 0)) + 1;

mkdirSync(pasta);
writeFileSync(
  join(pasta, 'artigo.json'),
  `${JSON.stringify({ tipo: 'analise', estado: 'proprio', assuntos: ['windows'], sim: null, data: null, testado: hoje, versoes: '', maquina: 'Windows 11 x64', ordem }, null, 2)}\n`,
);
writeFileSync(
  join(pasta, 'pt.md'),
  `---
titulo: ${titulo}
resposta: O que acontece e o que fazer, em duas frases.
resumo: Uma ou duas frases para a lista da página inicial.
---

Como eu cheguei nisto.

## Como repetir

## O que medimos

[medido] 

## O que achamos que é

[deduzido] 

## Como contornar

## O que ainda não sabemos
`,
);
console.log(`✓ artigos/${nome}/ (a ficha em artigo.json, o texto em pt.md)`);
if (Bun.which('code')) Bun.spawnSync(['code', join(pasta, 'pt.md')]);
