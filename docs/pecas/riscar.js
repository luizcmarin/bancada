// O caderno da Younghee durante a correção: as linhas do arquivo e o fiado que resta, passo a passo. O -30000 e o 15000 são os que o
// `corrigir` escreveu, compilado e rodado em 2026-12-17; os do meio são a mesma conta, linha por linha.

import { passoAPasso } from './passo.js';

const { html, ligar } = passoAPasso({
  titulo: { pt: 'O caderno da Younghee, enquanto a correção acontece', ko: '고치는 동안의 영희 장부' },
  linhas: [
    '돈기록들에 추가할 행의 … 외상 30000',
    '돈기록들에 추가할 행의 … 갚음 10000',
    '돈기록들에 추가할 행의 … 갚음 50000',
    '돈기록들을 줄로 수정할 때 … 번호가 3인지 … 취소됨을 참으로',
    '돈기록들에 추가할 행의 … 갚음 5000',
  ],
  caixas: [{ nome: '1번' }, { nome: '2번' }, { nome: '3번' }, { nome: '4번' }, { nome: '남은 외상' }],
  passos: [
    { linha: 0, valores: { '1번': '외상 30000', '남은 외상': '30000' }, nota: { pt: 'O fiado do corte: ela deve 30.000.', ko: '커트 외상이에요. 30,000원을 빚졌어요.' } },
    { linha: 1, valores: { '2번': '갚음 10000', '남은 외상': '20000' }, nota: { pt: 'Pagou 10.000 do fiado.', ko: '외상 중 10,000원을 갚았어요.' } },
    { linha: 2, valores: { '3번': '갚음 50000', '남은 외상': '-30000' }, nota: {
        pt: 'A filha digitou 50.000 em vez de 5.000. O fiado ficou negativo: o salão deveria à cliente.',
        ko: '딸이 5,000원 대신 50,000원을 입력했어요. 외상이 음수가 됐어요. 미용실이 손님에게 빚진 셈이에요.',
      } },
    {
      linha: 3,
      valores: { '3번': '갚음 50000 (취소)', '남은 외상': '20000' },
      nota: {
        pt: 'A linha 3 continua no arquivo, só que marcada: 취소됨 é 참. A conta passa a ignorá-la.',
        ko: '3번 줄은 파일에 그대로 있고, 표시만 달려요. 취소됨이 참이에요. 계산은 이제 그 줄을 건너뛰어요.',
      },
    },
    { linha: 4, valores: { '4번': '갚음 5000', '남은 외상': '15000' }, tela: '남은 외상: 15000원', nota: { pt: 'O valor certo entra como linha nova, e a conta fecha.', ko: '맞는 금액이 새 줄로 들어오고, 계산이 맞아요.' } },
  ],
});

export { html, ligar };
