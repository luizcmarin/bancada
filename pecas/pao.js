// A peça do pão: o mesmo programa em dez linguagens, com os sinais que cada uma pede para escrever. Escolher uma
// linguagem mostra o código dela. Os arquivos de `exemplos/dez-linguagens` saem daqui (o `contar.ts` de lá).

import { barra } from './barras.js';

export const PROGRAMAS = [
  ['BASIC', 'pao.bas', `10 DINHEIRO = 10
20 PAES = 0
30 WHILE DINHEIRO >= 3
40 DINHEIRO = DINHEIRO - 3
50 PAES = PAES + 1
60 WEND
70 IF PAES = 3 THEN PRINT PAES; "paes, sobra"; DINHEIRO
`],
  ['COBOL', 'pao.cob', `       IDENTIFICATION DIVISION.
       PROGRAM-ID. PAO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 DINHEIRO PIC 99 VALUE 10.
       01 PAES     PIC 99 VALUE 0.
       PROCEDURE DIVISION.
           PERFORM UNTIL DINHEIRO < 3
               SUBTRACT 3 FROM DINHEIRO
               ADD 1 TO PAES
           END-PERFORM
           IF PAES = 3
               DISPLAY PAES " paes, sobra " DINHEIRO
           END-IF
           STOP RUN.
`],
  ['Clipper', 'pao.prg', `LOCAL dinheiro := 10
LOCAL paes := 0
DO WHILE dinheiro >= 3
   dinheiro := dinheiro - 3
   paes := paes + 1
ENDDO
IF paes == 3
   ? paes, "paes, sobra", dinheiro
ENDIF
`],
  ['Clarion', 'pao.clw', `  PROGRAM
  MAP
  END
Dinheiro  LONG(10)
Paes      LONG(0)
  CODE
  LOOP WHILE Dinheiro >= 3
    Dinheiro = Dinheiro - 3
    Paes = Paes + 1
  END
  IF Paes = 3
    MESSAGE(Paes & ' paes, sobra ' & Dinheiro)
  END
`],
  ['Delphi', 'pao.dpr', `program Pao;
{$APPTYPE CONSOLE}
var
  Dinheiro, Paes: Integer;
begin
  Dinheiro := 10;
  Paes := 0;
  while Dinheiro >= 3 do
  begin
    Dinheiro := Dinheiro - 3;
    Paes := Paes + 1;
  end;
  if Paes = 3 then
    WriteLn(Paes, ' paes, sobra ', Dinheiro);
end.
`],
  ['Visual Basic', 'pao-vb6.bas', `Sub Main()
    Dim Dinheiro As Integer
    Dim Paes As Integer
    Dinheiro = 10
    Paes = 0
    Do While Dinheiro >= 3
        Dinheiro = Dinheiro - 3
        Paes = Paes + 1
    Loop
    If Paes = 3 Then
        MsgBox Paes & " paes, sobra " & Dinheiro
    End If
End Sub
`],
  ['PHP', 'pao.php', `<?php
$dinheiro = 10;
$paes = 0;
while ($dinheiro >= 3) {
    $dinheiro = $dinheiro - 3;
    $paes = $paes + 1;
}
if ($paes === 3) {
    echo "$paes paes, sobra $dinheiro";
}
`],
  ['Kotlin', 'pao.kt', `fun main() {
    var dinheiro = 10
    var paes = 0
    while (dinheiro >= 3) {
        dinheiro = dinheiro - 3
        paes = paes + 1
    }
    if (paes == 3) {
        println("$paes paes, sobra $dinheiro")
    }
}
`],
  ['C#', 'pao.cs', `int dinheiro = 10;
int paes = 0;
while (dinheiro >= 3)
{
    dinheiro = dinheiro - 3;
    paes = paes + 1;
}
if (paes == 3)
{
    Console.WriteLine($"{paes} paes, sobra {dinheiro}");
}
`],
  ['HMJE', 'pao.hmje', `함수 앱시작은
    변수 돈은 10이다.
    변수 빵은 0이다.
    돈 >= 3일 동안
        돈은 돈 - 3이다.
        빵은 빵 + 1이다.
    만약 빵이 3이면
        "빵 \\(빵)개, 남은 돈 \\(돈)"을 출력한다.
`],
].map(([nome, arquivo, codigo]) => ({ nome, arquivo, codigo, sinais: sinais(codigo) }));

/** Os sinais do programa: tudo o que não é letra, número nem espaço. */
export function sinais(codigo) {
  return codigo.match(/[^\p{L}\p{N}\s]/gu)?.length ?? 0;
}

/** Do que pede menos sinais ao que pede mais; no empate, a ordem em que apareceram. */
const EM_ORDEM = PROGRAMAS.toSorted((a, b) => a.sinais - b.sinais);

export const TEXTOS = {
  pt: {
    titulo: 'O programa do pão: quantos sinais cada linguagem pede',
    escolha: 'Toque numa linguagem para ler o programa',
    nota: 'Sinal é tudo o que não é letra, número nem espaço: ponto, aspas, chaves, parênteses, ponto e vírgula.',
  },
  ko: {
    titulo: '빵 프로그램: 언어마다 필요한 기호의 수',
    escolha: '언어를 누르면 그 언어로 쓴 프로그램을 볼 수 있습니다',
    nota: '기호는 글자, 숫자, 공백이 아닌 모든 것입니다. 마침표, 따옴표, 괄호, 중괄호, 세미콜론 등입니다. HMJE가 아닌 프로그램의 이름은 포르투갈어이며, dinheiro는 돈, paes는 빵, sobra는 남은 돈입니다.',
  },
};

const escapar = (texto) => texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function html(lingua) {
  const t = TEXTOS[lingua];
  const maior = EM_ORDEM.at(-1).sinais;
  const linhas = EM_ORDEM.map(
    ({ nome, sinais: quantos }) =>
      `<label class="barra"><input type="radio" name="pao" value="${nome}"${nome === 'HMJE' ? ' checked' : ''}><b>${nome}</b>${barra(quantos / maior, nome === 'HMJE')}<i class="valor">${quantos}</i></label>`,
  ).join('');
  const { codigo } = PROGRAMAS.at(-1);
  return `<div class="grafico"><h3>${t.titulo}</h3><div class="barras" role="radiogroup" aria-label="${t.escolha}">${linhas}</div></div>
<p class="nota">${t.escolha}. ${t.nota}</p>
<pre class="programa" tabindex="0"><code lang="ko">${escapar(codigo)}</code></pre>`;
}

export function ligar(peca) {
  const codigo = peca.querySelector('.programa code');
  const mostrar = () => {
    const escolhida = peca.querySelector('input:checked').value;
    codigo.textContent = PROGRAMAS.find(({ nome }) => nome === escolhida).codigo;
    codigo.lang = escolhida === 'HMJE' ? 'ko' : 'pt-BR';
  };
  peca.addEventListener('change', mostrar);
  mostrar(); // o navegador lembra a escolha de antes ao recarregar
}
