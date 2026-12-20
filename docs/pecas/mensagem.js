// A peça da mensagem de erro: o leitor escolhe uma mensagem e vê cada linha desmontada em arquivo, linha, código e frase,
// com a frase em português. As linhas são as que o `hmjec` escreveu num console para os exemplos da aula R2 (`erro.hmje`,
// `campo.hmje` e `lista.hmje`), compilados numa pasta neutra em 2026-12-19; o português é nosso.

const MENSAGENS = [
  {
    "nome": "Dois erros",
    "sobre": "O programa de três linhas com dois erros de propósito.",
    "linhas": [
      {
        "caminho": "C:/Users/Public/caderno/erro.hmje",
        "linha": "2",
        "codigo": "HMJE-E0206",
        "frase": "정의 타입이 맞지 않습니다: 값 기대=정수 실제=문자열",
        "quer": "O tipo da definição não confere: 값, esperado 정수 (número inteiro), veio 문자열 (texto)."
      },
      {
        "caminho": "C:/Users/Public/caderno/erro.hmje",
        "linha": "3",
        "codigo": "HMJE-E0201",
        "frase": "정의되지 않은 값입니다: 없는이름 — 이름의 철자와 선언 범위를 확인하세요.",
        "quer": "Valor não definido: 없는이름. Confira como o nome está escrito e onde ele foi criado."
      },
      {
        "caminho": "",
        "linha": "",
        "codigo": "HMJE-E0001",
        "frase": "컴파일 실패 (프런트엔드, 종료 코드 1)",
        "quer": "A compilação falhou, na etapa que lê o texto (o front-end), com o código de saída 1."
      }
    ]
  },
  {
    "nome": "O campo trocado",
    "sobre": "Um 외삼 no lugar do 외상, e o que vem atrás dele.",
    "linhas": [
      {
        "caminho": "C:/Users/Public/caderno/campo.hmje",
        "linha": "7",
        "codigo": "HMJE-E0207",
        "frase": "필드를 찾을 수 없습니다: `외삼`. 대상 타입=손님. 타입 선언의 필드 이름을 확인하세요.",
        "quer": "Campo não encontrado: 외삼, no tipo 손님. Confira o nome do campo na declaração do tipo."
      },
      {
        "caminho": "C:/Users/Public/caderno/campo.hmje",
        "linha": "7",
        "codigo": "HMJE-E0207",
        "frase": "필드 타입을 찾을 수 없습니다: 외삼 (바탕 타입 struct:손님) — 대상 타입에 선언된 필드·속성 이름을 확인하세요.",
        "quer": "Não achei o tipo do campo 외삼, no 손님. Confira os campos que o tipo declara."
      },
      {
        "caminho": "C:/Users/Public/caderno/campo.hmje",
        "linha": "8",
        "codigo": "HMJE-E0201",
        "frase": "정의되지 않은 값입니다: 남은돈 — 이름의 철자와 선언 범위를 확인하세요.",
        "quer": "Valor não definido: 남은돈. Confira como o nome está escrito e onde ele foi criado."
      },
      {
        "caminho": "",
        "linha": "",
        "codigo": "HMJE-E0001",
        "frase": "컴파일 실패 (프런트엔드, 종료 코드 1)",
        "quer": "A compilação falhou, na etapa que lê o texto (o front-end), com o código de saída 1."
      }
    ]
  },
  {
    "nome": "Ao rodar",
    "sobre": "Compilou, e o erro apareceu na hora de rodar.",
    "linhas": [
      {
        "caminho": "lista.hmje",
        "linha": "3",
        "codigo": "HMJE-E0501",
        "frase": "런타임 오류: 숫자 연산·변환 또는 인덱스가 허용 범위를 벗어났습니다. 값의 범위와 배열 길이를 확인하세요. 라이브러리 안에서 난 오류일 수 있습니다. 정확한 위치는 개발 빌드(-g)에서 확인하세요.",
        "quer": "Erro ao rodar: uma conta, uma conversão ou uma posição da lista saiu do permitido. Confira os valores e o tamanho da lista. Pode ter acontecido dentro da biblioteca; a posição exata aparece na compilação de desenvolvimento (-g)."
      }
    ]
  }
];
const escapar = (texto) => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function linha({ caminho, linha: numero, codigo, frase, quer }) {
  const onde =
    caminho === ''
      ? '<dt>Onde</dt><dd>Nenhum: é o resumo do fim, que só diz que a compilação parou.</dd>'
      : `<dt>Arquivo</dt><dd><code>${escapar(caminho)}</code></dd><dt>Linha</dt><dd><code>${numero}</code></dd>`;
  return `<li><pre class="programa" lang="ko">${escapar([caminho, numero].filter(Boolean).join(':'))}${caminho === '' ? '' : ': '}${codigo}: ${escapar(frase)}</pre>
<dl class="partes">${onde}<dt>Código</dt><dd><code>${codigo}</code></dd><dt>Em português</dt><dd>${escapar(quer)}</dd></dl></li>`;
}

const corpo = (indice) => `<p class="nota">${escapar(MENSAGENS[indice].sobre)}</p><ol class="mensagem">${MENSAGENS[indice].linhas.map(linha).join('')}</ol>`;

export function html() {
  return `<div class="mensagem-erro"><h3>Escolha uma mensagem e leia cada pedaço</h3>
<p class="botoes" role="group" aria-label="A mensagem">${MENSAGENS.map(({ nome }, i) => `<button type="button" data-indice="${i}" aria-pressed="${i === 0}">${nome}</button>`).join(' ')}</p>
<div class="resultado" aria-live="polite">${corpo(0)}</div></div>`;
}

export function ligar(peca) {
  peca.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-indice]');
    if (botao === null) return;
    for (const outro of peca.querySelectorAll('[data-indice]')) outro.setAttribute('aria-pressed', String(outro === botao));
    peca.querySelector('.resultado').innerHTML = corpo(Number(botao.dataset.indice));
  });
}
