/**
 * Escreve ao lado os dez programas da peça do artigo e conta os sinais e as linhas de cada um.
 *
 *   bun contar.ts
 */

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROGRAMAS } from '../../pecas/pao.js';

for (const { nome, arquivo, codigo, sinais } of PROGRAMAS) {
  writeFileSync(join(import.meta.dir, arquivo), codigo);
  console.log(`${String(sinais).padStart(3)} sinais ${String(codigo.trimEnd().split('\n').length).padStart(3)} linhas  ${nome}`);
}
