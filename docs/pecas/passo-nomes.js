// A peça dos nomes: avançar o `nomes.hmje` uma linha por vez e ver as duas caixas. As linhas da tela são as que o programa
// escreveu, compilado e rodado em 2026-12-17.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'Linha por linha: as caixas com nome',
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
    { linha: 0, nota: 'O programa começa aqui, no início do aplicativo.' },
    { linha: 1, valores: { 값: '30000' }, nota: 'Nasce a caixa 값, “preço”, com 30000. É um 상수: daqui em diante ela não muda.' },
    { linha: 2, valores: { 손님: '영희' }, nota: 'Nasce a caixa 손님, “cliente”, com 영희. É um 변수: ela pode trocar de valor.' },
    { linha: 3, tela: '영희', nota: 'O computador olha dentro da caixa 손님 e escreve o que achou.' },
    { linha: 4, tela: '30000', nota: 'Agora olha dentro da caixa 값.' },
    { linha: 5, valores: { 손님: '민수' }, nota: 'A caixa 손님 troca: sai 영희, entra 민수. O nome é o mesmo, o valor é outro.' },
    { linha: 6, tela: '민수', nota: 'A mesma frase da linha 4 escreve outra coisa, porque a caixa mudou.' },
    { linha: 7, tela: '30000', nota: 'O preço continua o mesmo. Fim do programa.' },
  ],
});

export { html, ligar };
