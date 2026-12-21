// O que toda página faz: liga o tema, a acessibilidade, o atalho, a abertura, as peças e os botões de copiar.

const raiz = document.documentElement;
const doSistema = matchMedia('(prefers-color-scheme: dark)');
const botaoDoTema = document.querySelector('.tema');
const temaDeAgora = () => raiz.dataset.tema ?? (doSistema.matches ? 'dark' : 'light');
const dizerTema = () => {
  const rotulo = temaDeAgora() === 'dark' ? botaoDoTema.dataset.claro : botaoDoTema.dataset.escuro;
  botaoDoTema.setAttribute('aria-label', rotulo);
  botaoDoTema.title = rotulo;
};
botaoDoTema.hidden = false;
dizerTema();
doSistema.addEventListener('change', dizerTema);
botaoDoTema.addEventListener('click', () => {
  const novo = temaDeAgora() === 'dark' ? 'light' : 'dark';
  // Escolheu o mesmo do sistema: volta a seguir o sistema.
  const igual = novo === (doSistema.matches ? 'dark' : 'light');
  if (igual) delete raiz.dataset.tema;
  else raiz.dataset.tema = novo;
  try {
    if (igual) localStorage.removeItem('tema');
    else localStorage.setItem('tema', novo);
  } catch {
    // Sem armazenamento, a escolha vale só nesta página.
  }
  dizerTema();
});

// Tocar fora do painel também fecha.
for (const painel of document.querySelectorAll('.painel')) {
  painel.addEventListener('click', (evento) => {
    if (evento.target === painel) painel.close();
  });
}

// `acessibilidade` e `atalho` vêm do tema.js.
const painel = document.querySelector('#acessibilidade');
const campos = painel.querySelector('form').elements;
const mostrarEscolhas = () => {
  const { texto, ...ajustes } = acessibilidade.ler();
  campos.texto.value = texto;
  for (const [nome, ligado] of Object.entries(ajustes)) campos[nome].checked = ligado;
  // Quem já pediu menos movimento ao sistema não o desfaz aqui.
  campos.parado.disabled = matchMedia('(prefers-reduced-motion: reduce)').matches;
};
const abrePainel = document.querySelector('.abre-acessibilidade');
abrePainel.hidden = false;
abrePainel.addEventListener('click', () => {
  mostrarEscolhas();
  painel.showModal();
});
painel.addEventListener('change', ({ target }) => {
  const valor = target.type === 'checkbox' ? target.checked : target.value;
  acessibilidade.guardar({ ...acessibilidade.escolhas, [target.name]: valor });
});
painel.querySelector('.padrao').addEventListener('click', () => {
  acessibilidade.guardar({});
  mostrarEscolhas();
});

const criarAtalho = document.querySelector('.abre-atalho');
// Quem abriu pelo atalho já o tem.
criarAtalho.hidden = !matchMedia('(display-mode: browser)').matches || navigator.standalone === true;
addEventListener('appinstalled', () => (criarAtalho.hidden = true));
criarAtalho.addEventListener('click', async () => {
  const { oferta } = atalho;
  if (oferta !== null) {
    atalho.oferta = null; // cada oferta serve uma vez
    await oferta.prompt();
    return;
  }
  // O iPad se apresenta como Mac, mas tem tela de toque.
  const ios = /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const aparelho = ios ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : 'computador';
  const passos = document.querySelector('#atalho');
  for (const lista of passos.querySelectorAll('[data-aparelho]')) lista.hidden = lista.dataset.aparelho !== aparelho;
  passos.showModal();
});

// O botão de voltar ao topo só aparece depois de uma tela rolada.
const topo = document.querySelector('.topo');
const mostrarTopo = () => (topo.hidden = scrollY < innerHeight);
mostrarTopo();
addEventListener('scroll', mostrarTopo, { passive: true });
topo.addEventListener('click', () => {
  // Quem pediu menos movimento (no sistema ou no painel) sobe sem rolar devagar.
  scrollTo({ top: 0, behavior: acessibilidade.ler().parado ? 'instant' : 'smooth' });
  // O botão some lá em cima: o foco do teclado vai para o começo da página.
  document.querySelector('.nome').focus({ preventScroll: true });
});

const abertura = document.querySelector('.abertura');
if (abertura !== null) (await import('./abertura.js')).ligar(abertura);

for (const peca of document.querySelectorAll('[data-peca]')) {
  const { ligar } = await import(`./pecas/${peca.dataset.peca}.js`);
  ligar(peca);
}

for (const botao of document.querySelectorAll('.codigo [data-copiado]')) {
  const antes = botao.textContent;
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    await navigator.clipboard.writeText(botao.closest('.codigo').querySelector('pre').textContent);
    botao.textContent = botao.dataset.copiado;
    setTimeout(() => (botao.textContent = antes), 1500);
  });
}
