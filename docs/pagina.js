// O que toda página faz: liga o tema, a abertura, as peças e os botões de copiar.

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

const abertura = document.querySelector('.abertura');
if (abertura !== null) (await import('./abertura.js')).ligar(abertura);

for (const peca of document.querySelectorAll('[data-peca]')) {
  const { ligar } = await import(`./pecas/${peca.dataset.peca}.js`);
  ligar(peca);
}

for (const botao of document.querySelectorAll('.codigo button')) {
  const antes = botao.textContent;
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    await navigator.clipboard.writeText(botao.closest('.codigo').querySelector('pre').textContent);
    botao.textContent = botao.dataset.copiado;
    setTimeout(() => (botao.textContent = antes), 1500);
  });
}
