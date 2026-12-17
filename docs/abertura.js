// A abertura da página inicial: o mesmo "Oi" passa de linguagem em linguagem, e a marca corre na régua.
// Uma vez só, ao abrir; tocar numa linguagem interrompe e mostra a dela. Sem movimento, fica a última.

const espera = (ms) => new Promise((pronto) => setTimeout(pronto, ms));

export function ligar(abertura) {
  const antes = abertura.querySelector('.antes');
  const texto = abertura.querySelector('.dito');
  const depois = abertura.querySelector('.depois');
  const regua = abertura.querySelector('.regua ol');
  const botoes = [...regua.querySelectorAll('button')];
  // O sistema ou o painel de acessibilidade: o tema.js junta os dois no `data-parado`.
  const parado = () => document.documentElement.dataset.parado !== undefined;
  let vez = 0;

  const marcar = (botao) => {
    regua.style.setProperty('--em', botoes.indexOf(botao));
    for (const outro of botoes) outro.setAttribute('aria-pressed', String(outro === botao));
  };
  const escrever = ({ dataset }) => {
    antes.textContent = dataset.antes;
    texto.textContent = dataset.dito;
    texto.lang = dataset.lingua;
    depois.textContent = dataset.depois;
  };

  /** Apaga o que está em volta do "Oi" e escreve o da próxima. Devolve se chegou ao fim sem ser interrompida. */
  const trocar = async (botao, minha, ritmo) => {
    marcar(botao);
    if (parado()) {
      escrever(botao);
      return true;
    }
    while (antes.textContent !== '' || depois.textContent !== '') {
      antes.textContent = antes.textContent.slice(0, -1);
      depois.textContent = depois.textContent.slice(0, -1);
      await espera(ritmo / 2);
      if (minha !== vez) return false;
    }
    const { dataset } = botao;
    if (texto.textContent !== dataset.dito) {
      texto.textContent = dataset.dito;
      texto.lang = dataset.lingua;
      texto.classList.remove('chega');
      void texto.offsetWidth;
      texto.classList.add('chega');
    }
    for (let i = 1; i <= Math.max(dataset.antes.length, dataset.depois.length); i++) {
      antes.textContent = dataset.antes.slice(0, i);
      depois.textContent = dataset.depois.slice(0, i);
      await espera(ritmo);
      if (minha !== vez) return false;
    }
    return true;
  };

  for (const botao of botoes) {
    botao.addEventListener('click', () => {
      abertura.classList.add('pronta');
      void trocar(botao, ++vez, 28);
    });
  }

  const abrir = async () => {
    if (parado()) {
      abertura.classList.add('pronta');
      return;
    }
    const minha = ++vez;
    antes.textContent = '';
    depois.textContent = '';
    texto.textContent = botoes[0].dataset.dito;
    texto.lang = botoes[0].dataset.lingua;
    marcar(botoes[0]);
    await espera(700);
    abertura.classList.add('pronta');
    for (const botao of botoes) {
      // Mandaram parar no meio: vai direto à última.
      if (parado()) {
        if (minha === vez) void trocar(botoes.at(-1), minha, 0);
        return;
      }
      if (minha !== vez || !(await trocar(botao, minha, 34))) return;
      await espera(520);
    }
  };
  void abrir();
}
