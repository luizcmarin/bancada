// O compromisso da lição com o 타입 수식어: o leitor avança e vê que a ficha não avisa quando nasce, e avisa a cada campo que muda,
// também quando quem muda é outra tarefa. A tela é a do `바뀜.hmje`, compilado e rodado em 2026-12-18.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Quando a ficha avisa?',
  linhas: [
    '상수 영희약속은 약속(누구: "영희", 시각: "15:00", 금액: 30000)이고, 약속이다.',
    '"\\(영희약속.누구) \\(영희약속.시각) \\(영희약속.금액)원"을 출력한다.',
    '시각바꾸기를 (그약속: 영희약속, 새시각: "16:00")으로 실행한다.',
    '    그약속.시각은 새시각이다.',
    '영희약속.금액은 35000이다.',
    '필드를 쓸 때: "  알릴 것: \\(필드이름) 바뀜"을 출력한다.',
  ],
  caixas: [{ nome: '시각' }, { nome: '금액' }, { nome: '필드이름' }],
  passos: [
    {
      linha: 0,
      valores: { 시각: '15:00', 금액: '30000' },
      nota: 'A ficha nasce com a hora e o valor. Nascer não é mudar: o 수식어 fica quieto.',
    },
    { linha: 1, tela: '영희 15:00 30000원', nota: 'O caderno mostra o compromisso como foi marcado.' },
    { linha: 2, nota: 'A mãe pede à tarefa 시각바꾸기 que passe a hora para as 16h.' },
    { linha: 3, valores: { 시각: '16:00' }, nota: 'Lá dentro da tarefa, o campo 시각 muda. Ninguém escreveu aviso nenhum aqui.' },
    {
      linha: 5,
      valores: { 필드이름: '시각' },
      tela: '  알릴 것: 시각 바뀜',
      nota: 'Mesmo assim, a ficha avisa: o 필드를 쓸 때 roda logo depois da mudança, e o 필드이름 diz qual campo foi.',
    },
    { linha: 4, valores: { 금액: '35000' }, nota: 'Agora o valor muda, direto no 앱시작.' },
    {
      linha: 5,
      valores: { 필드이름: '금액' },
      tela: '  알릴 것: 금액 바뀜',
      nota: 'Outro campo, outro aviso. O 수식어 é um só, e vale para todo campo e todo lugar do programa.',
    },
    { linha: 1, tela: '영희 16:00 35000원', nota: 'O compromisso novo, com a mãe avisada das duas mudanças.' },
  ],
});

export { html, ligar };
