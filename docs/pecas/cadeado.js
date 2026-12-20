// A peça do caderno trancado: tranca e destranca de verdade, no navegador, com as mesmas contas do `잠금` da aula R13
// (PBKDF2-SHA256 com 600000 voltas e sal de 16 bytes, AES-256-GCM com número único de 12 bytes e etiqueta de 16). Em
// 2026-12-19, o WebCrypto abriu o arquivo que o programa em HMJE trancou, com o mesmo hash do original.

const TEXTO = '1번 영희: 커피는 설탕 없이';
const VOLTAS = 600000;

const hex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join(' ');
const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

async function chave(senha, sal, uso) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: VOLTAS }, base, { name: 'AES-GCM', length: 256 }, false, [uso]);
}

async function trancar(senha) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const numero = crypto.getRandomValues(new Uint8Array(12));
  const claro = new TextEncoder().encode(TEXTO);
  const junto = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: numero }, await chave(senha, sal, 'encrypt'), claro));
  const cifrado = junto.slice(0, -16);
  const etiqueta = junto.slice(-16);
  return { sal, numero, etiqueta, cifrado, claro: claro.length };
}

async function abrir(trancado, senha) {
  const junto = new Uint8Array(trancado.cifrado.length + 16);
  junto.set(trancado.cifrado);
  junto.set(trancado.etiqueta, trancado.cifrado.length);
  try {
    const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: trancado.numero }, await chave(senha, trancado.sal, 'decrypt'), junto);
    return { certo: true, texto: new TextDecoder().decode(claro) };
  } catch {
    return { certo: false };
  }
}

export function html() {
  return `<div class="cadeado"><h3>Tranque uma linha do caderno</h3>
<p class="nota">A linha: <code>${TEXTO}</code></p>
<p class="campos"><label>A senha para trancar <input type="text" class="senha" value="영희네 미용실" autocomplete="off"></label>
<span class="botoes"><button type="button" data-fazer="trancar">Trancar</button></span></p>
<div class="trancado" aria-live="polite"></div>
<p class="campos" hidden><label>A senha para abrir <input type="text" class="outra" value="영희네 미용실 " autocomplete="off"></label>
<span class="botoes"><button type="button" data-fazer="abrir">Abrir</button></span></p>
<div class="aberto" aria-live="polite"></div>
<p class="nota">Tudo acontece no seu navegador, com a cifra dele, e nada sai daqui.</p></div>`;
}

export function ligar(peca) {
  let trancado = null;
  const [, segunda] = peca.querySelectorAll('.campos');
  if (globalThis.crypto?.subtle === undefined) {
    peca.querySelector('.trancado').innerHTML = '<p class="nota">Este navegador não deixa a página cifrar (ela precisa ser aberta por https).</p>';
    for (const botao of peca.querySelectorAll('button')) botao.disabled = true;
    return;
  }
  peca.addEventListener('click', async ({ target }) => {
    const botao = target.closest('[data-fazer]');
    if (botao === null) return;
    botao.disabled = true;
    if (botao.dataset.fazer === 'trancar') {
      peca.querySelector('.trancado').innerHTML = '<p class="nota">Fazendo a chave: 600 mil voltas…</p>';
      trancado = await trancar(peca.querySelector('.senha').value);
      const t = trancado;
      peca.querySelector('.trancado').innerHTML = `<dl class="partes">
<div><dt>sal, 16 bytes</dt><dd><code>${hex(t.sal)}</code></dd></div>
<div><dt>número único, 12</dt><dd><code>${hex(t.numero)}</code></dd></div>
<div><dt>etiqueta, 16</dt><dd><code>${hex(t.etiqueta)}</code></dd></div>
<div><dt>a linha cifrada, ${t.cifrado.length}</dt><dd><code>${hex(t.cifrado)}</code></dd></div></dl>
<p class="nota">A linha tem ${t.claro} bytes, e trancada, ${t.claro + 44}: os 44 da cabeça a mais. Tranque de novo com a mesma senha: o sal muda, e tudo muda junto.</p>`;
      segunda.hidden = false;
      peca.querySelector('.aberto').innerHTML = '';
    } else if (trancado !== null) {
      peca.querySelector('.aberto').innerHTML = '<p class="nota">Fazendo a chave…</p>';
      const aberto = await abrir(trancado, peca.querySelector('.outra').value);
      peca.querySelector('.aberto').innerHTML = aberto.certo
        ? `<pre class="programa">${escapar(aberto.texto)}</pre><p class="nota">A senha certa refaz a mesma chave, e a etiqueta confere.</p>`
        : '<pre class="programa">비밀번호가 틀렸거나, 파일이 바뀌었어요</pre><p class="nota">Outra senha faz outra chave, e a etiqueta não confere: nada sai. Repare que a senha de exemplo tem um espaço no fim.</p>';
    }
    botao.disabled = false;
  });
}
