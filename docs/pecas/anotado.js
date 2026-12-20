// O 갚기 da lição passando pelo 함수 수식어: o leitor avança e vê em que ordem entram o 시작할 때, o corpo, o 실패할 때 e o 끝날 때,
// numa conta que dá certo e numa que falha. A tela é a do `기록.hmje`, compilado e rodado em 2026-12-18.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Quem escreve cada linha?',
  linhas: [
    '시작할 때: "[\\(함수이름)]"을 출력한다.',
    '만약 낸돈이 외상보다 크면',
    '    돈오류.너무많음으로 실패한다.',
    '"  갚음 \\(낸돈)원"을 출력한다.',
    '실패할 때: "  안 됨"을 출력한다.',
    '끝날 때: "  장부에 적음"을 출력한다.',
  ],
  caixas: [{ nome: '함수이름', fixa: true }, { nome: '외상' }, { nome: '낸돈' }],
  passos: [
    {
      linha: 0,
      valores: { 함수이름: '갚기', 외상: '20000', 낸돈: '5000' },
      tela: '[갚기]',
      nota: 'A Suah paga 5000 de um fiado de 20000. Antes da primeira linha da tarefa, o 수식어 escreve o nome dela: é o 시작할 때.',
    },
    { linha: 1, nota: '5000 não é mais que 20000: a tarefa segue.' },
    { linha: 3, tela: '  갚음 5000원', nota: 'O corpo da tarefa escreve o pagamento.' },
    {
      linha: 5,
      tela: '  장부에 적음',
      nota: 'A tarefa terminou, e o 수식어 volta no fim: é o 끝날 때. O 실패할 때 ficou de fora, porque nada falhou.',
    },
    {
      linha: 0,
      valores: { 외상: '15000', 낸돈: '50000' },
      tela: '[갚기]',
      nota: 'Agora ela diz que pagou 50000 do fiado que sobrou, 15000. O 시작할 때 escreve o nome, como sempre.',
    },
    { linha: 1, nota: '50000 é mais que 15000.' },
    { linha: 2, nota: 'A tarefa falha ali mesmo. A linha do pagamento não chega a ser escrita.' },
    {
      linha: 4,
      tela: '  안 됨',
      nota: 'Mesmo com a falha, o 수식어 ainda trabalha. Primeiro o 실패할 때, que só entra quando a tarefa falha: “não deu”.',
    },
    {
      linha: 5,
      tela: '  장부에 적음',
      nota: 'Depois o 끝날 때, que entra em toda saída da tarefa, a boa e a que falhou. A conta que não deu também ficou no caderno.',
    },
  ],
});

export { html, ligar };
