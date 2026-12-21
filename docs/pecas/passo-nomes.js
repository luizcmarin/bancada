// A peça dos nomes: avançar o `nomes.hmje` uma linha por vez e ver as duas caixas. As linhas da tela são as que o programa
// escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: { pt: 'Linha por linha: as caixas com nome', ko: '한 줄씩: 이름표 붙은 상자' },
  linhas: [
    '함수 앱시작은',
    '    상수 값은 30000이다.',
    '    변수 손님은 "영희"이다.',
    '    손님을 출력한다.',
    '    값을 출력한다.',
    '    손님은 "민수"이다.',
    '    손님을 출력한다.',
    '    값을 출력한다.',
  ],
  caixas: [{ nome: '값', fixa: true }, { nome: '손님' }],
  passos: [
    { linha: 0, nota: { pt: 'O programa começa aqui, no início do aplicativo.', ko: '프로그램은 여기, 앱 시작에서 시작해요.' } },
    {
      linha: 1,
      valores: { 값: '30000' },
      nota: {
        pt: 'Nasce a caixa 값, “preço”, com 30000. É um 상수: daqui em diante ela não muda.',
        ko: '상자 값이 30000을 담고 생겨요. 상수라서 이제부터는 바뀌지 않아요.',
      },
    },
    {
      linha: 2,
      valores: { 손님: '영희' },
      nota: {
        pt: 'Nasce a caixa 손님, “cliente”, com 영희. É um 변수: ela pode trocar de valor.',
        ko: '상자 손님이 영희를 담고 생겨요. 변수라서 값이 바뀔 수 있어요.',
      },
    },
    {
      linha: 3,
      tela: '영희',
      nota: { pt: 'O computador olha dentro da caixa 손님 e escreve o que achou.', ko: '컴퓨터가 상자 손님 안을 보고, 찾은 것을 써요.' },
    },
    { linha: 4, tela: '30000', nota: { pt: 'Agora olha dentro da caixa 값.', ko: '이번에는 상자 값 안을 봐요.' } },
    {
      linha: 5,
      valores: { 손님: '민수' },
      nota: {
        pt: 'A caixa 손님 troca: sai 영희, entra 민수. O nome é o mesmo, o valor é outro.',
        ko: '상자 손님이 바뀌어요. 영희가 나가고 민수가 들어와요. 이름은 같고 값만 달라요.',
      },
    },
    {
      linha: 6,
      tela: '민수',
      nota: {
        pt: 'A mesma frase da linha 4 escreve outra coisa, porque a caixa mudou.',
        ko: '넷째 줄과 같은 문장인데 다른 걸 써요. 상자가 바뀌었으니까요.',
      },
    },
    { linha: 7, tela: '30000', nota: { pt: 'O preço continua o mesmo. Fim do programa.', ko: '가격은 그대로예요. 프로그램 끝.' } },
  ],
});

export { html, ligar };
