// Corre antes de a página aparecer, para ela não piscar com a cor ou a letra errada. Os botões são ligados no pagina.js.
document.documentElement.classList.add('js');

/** O que a pessoa escolheu no painel de acessibilidade. O que ela não escolheu segue o sistema. */
const acessibilidade = {
  escolhas: {},

  /** O que vale agora: a escolha, ou o que o sistema pede. */
  ler() {
    const { texto, contraste, espaco, links, parado } = this.escolhas;
    return {
      texto: ['115', '130', '150'].includes(texto) ? texto : '100',
      contraste: contraste ?? matchMedia('(prefers-contrast: more)').matches,
      espaco: espaco === true,
      links: links === true,
      parado: parado === true || matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  },

  aplicar() {
    const { dataset } = document.documentElement;
    for (const [nome, valor] of Object.entries(this.ler())) {
      if (valor === false || valor === '100') delete dataset[nome];
      else dataset[nome] = valor === true ? '' : valor;
    }
  },

  guardar(escolhas) {
    this.escolhas = escolhas;
    this.aplicar();
    try {
      if (Object.keys(escolhas).length === 0) localStorage.removeItem('acessibilidade');
      else localStorage.setItem('acessibilidade', JSON.stringify(escolhas));
    } catch {
      // Sem armazenamento, a escolha vale só nesta página.
    }
  },
};

try {
  const tema = localStorage.getItem('tema');
  if (tema === 'light' || tema === 'dark') document.documentElement.dataset.tema = tema;
  acessibilidade.escolhas = JSON.parse(localStorage.getItem('acessibilidade')) ?? {};
} catch {
  // Sem acesso ao armazenamento, vale o que o sistema pede.
}
acessibilidade.aplicar();

// O navegador oferece o atalho quando quer, às vezes antes de o pagina.js chegar: a oferta espera aqui pelo toque no botão.
const atalho = { oferta: null };
addEventListener('beforeinstallprompt', (evento) => {
  evento.preventDefault();
  atalho.oferta = evento;
});
