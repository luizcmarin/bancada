// O que só o curso faz: a leitura da palavra tocada, o "adivinhe" e o lugar em que o leitor parou, que fica no aparelho dele.

/** O que o leitor vê, na língua da página. */
const T = document.documentElement.lang === 'ko'
  ? {
      certa: '맞았어요!',
      errada: '아직이에요. 코드를 한 줄씩 다시 읽고 다른 답을 골라 보세요.',
      feita: '마침',
      aulaFeita: '수업을 마쳤어요',
      licaoFeita: '강의를 마쳤어요',
      terminarAula: '이 수업을 마쳤어요',
      terminarLicao: '이 강의를 마쳤어요',
      continuar: (titulo) => `“${titulo}”에서 이어 하기`,
    }
  : {
      certa: 'Isso mesmo!',
      errada: 'Ainda não. Leia o código de novo, linha por linha, e tente outra.',
      feita: 'feita',
      aulaFeita: 'Aula terminada',
      licaoFeita: 'Lição terminada',
      terminarAula: 'Terminei esta aula',
      terminarLicao: 'Terminei esta lição',
      continuar: (titulo) => `Continuar em “${titulo}”`,
    };

const guardado = { feitas: [], ultima: null };
try {
  Object.assign(guardado, JSON.parse(localStorage.getItem('curso')) ?? {});
} catch {
  // Sem armazenamento, o curso funciona e só não lembra.
}
const guardar = () => {
  try {
    localStorage.setItem('curso', JSON.stringify(guardado));
  } catch {
    // Idem.
  }
};

for (const leitura of document.querySelectorAll('.leitura')) leitura.hidden = false;
document.addEventListener('click', ({ target }) => {
  const palavra = target.closest('.palavra');
  if (palavra === null) return;
  const bloco = palavra.closest('.codigo');
  bloco.querySelector('.tocada')?.classList.remove('tocada');
  palavra.classList.add('tocada');
  const escrita = document.createElement('b');
  escrita.lang = 'ko';
  escrita.textContent = palavra.textContent;
  const som = document.createElement('i');
  som.textContent = palavra.dataset.le;
  bloco.querySelector('.leitura').replaceChildren(escrita, ' ', som, ' ', palavra.dataset.quer);
});

for (const pergunta of document.querySelectorAll('.adivinhe')) {
  pergunta.addEventListener('click', ({ target }) => {
    const opcao = target.closest('[data-certa]');
    if (opcao === null) return;
    const certa = opcao.dataset.certa === 'true';
    for (const outra of pergunta.querySelectorAll('[data-certa]')) outra.classList.remove('certa', 'errada');
    opcao.classList.add(certa ? 'certa' : 'errada');
    pergunta.querySelector('.veredito').textContent = certa ? T.certa : T.errada;
    if (certa) pergunta.querySelector('details').open = true;
  });
}

const marcarFeitas = () => {
  for (const linha of document.querySelectorAll('.licoes [data-licao]')) {
    const feita = guardado.feitas.includes(linha.dataset.licao);
    linha.classList.toggle('feita', feita);
    linha.querySelector('i').textContent = feita ? T.feita : '';
  }
};
marcarFeitas();

const licao = document.querySelector('.licao');
if (licao !== null) {
  const { licao: nome } = licao.dataset;
  guardado.ultima = nome;
  guardar();
  const terminei = licao.querySelector('.terminei');
  const mostrar = () => {
    const feita = guardado.feitas.includes(nome);
    terminei.setAttribute('aria-pressed', String(feita));
    const aula = licao.classList.contains('aula');
    terminei.textContent = feita ? (aula ? T.aulaFeita : T.licaoFeita) : aula ? T.terminarAula : T.terminarLicao;
    marcarFeitas();
  };
  terminei.hidden = false;
  terminei.addEventListener('click', () => {
    guardado.feitas = guardado.feitas.includes(nome) ? guardado.feitas.filter((outra) => outra !== nome) : [...guardado.feitas, nome];
    guardar();
    mostrar();
  });
  mostrar();
}

const continuar = document.querySelector('[data-continuar]');
const parou = document.querySelector(`.curso [data-licao="${CSS.escape(guardado.ultima ?? '')}"] a`);
if (continuar !== null && parou !== null) {
  continuar.href = parou.href;
  continuar.textContent = T.continuar(parou.textContent);
}
