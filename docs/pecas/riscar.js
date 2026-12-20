// O caderno da Younghee durante a correção: as linhas do arquivo e o fiado que resta, passo a passo. O -30000 e o 15000 são os que o
// `corrigir` escreveu, compilado e rodado em 2026-12-17; os do meio são a mesma conta, linha por linha.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: 'O caderno da Younghee, enquanto a correção acontece',
  linhas: [
    '돈기록들에 추가할 행의 … 외상 30000',
    '돈기록들에 추가할 행의 … 갚음 10000',
    '돈기록들에 추가할 행의 … 갚음 50000',
    '돈기록들을 줄로 수정할 때 … 번호가 3인지 … 취소됨을 참으로',
    '돈기록들에 추가할 행의 … 갚음 5000',
  ],
  caixas: [{ nome: '1번' }, { nome: '2번' }, { nome: '3번' }, { nome: '4번' }, { nome: '남은 외상' }],
  passos: [
    { linha: 0, valores: { '1번': '외상 30000', '남은 외상': '30000' }, nota: 'O fiado do corte: ela deve 30.000.' },
    { linha: 1, valores: { '2번': '갚음 10000', '남은 외상': '20000' }, nota: 'Pagou 10.000 do fiado.' },
    { linha: 2, valores: { '3번': '갚음 50000', '남은 외상': '-30000' }, nota: 'A filha digitou 50.000 em vez de 5.000. O fiado ficou negativo: o salão deveria à cliente.' },
    {
      linha: 3,
      valores: { '3번': '갚음 50000 (취소)', '남은 외상': '20000' },
      nota: 'A linha 3 continua no arquivo, só que marcada: 취소됨 é 참. A conta passa a ignorá-la.',
    },
    { linha: 4, valores: { '4번': '갚음 5000', '남은 외상': '15000' }, tela: '남은 외상: 15000원', nota: 'O valor certo entra como linha nova, e a conta fecha.' },
  ],
});

export { html, ligar };
