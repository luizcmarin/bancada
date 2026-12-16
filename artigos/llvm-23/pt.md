---
titulo: O LLVM 23 recusa o que o 22 aceitava
resposta: Com a HMJE beta 3 no Windows, nenhum dos programas que testei compila com o LLVM 23, nem um de duas linhas. Enquanto isso não muda, instale o LLVM 22.1.8 numa pasta à parte e aponte a HMJE para ele.
resumo: Quem instala a HMJE hoje no Windows recebe o LLVM 23, e até o menor programa deixa de compilar. Como reconhecer o erro e qual versão usar.
---

A HMJE transforma o programa numa linguagem intermediária do LLVM, e o `clang` faz dela o executável. O guia de instalação manda instalar
o LLVM pelo `winget`, que hoje traz a versão 23.1.7. Com ela, a compilação para aqui:

```text a mensagem
error: invalid LLVM IR input: promise argument must refer to an alloca
```

## Como repetir

```hmje duas-linhas.hmje
함수 앱시작은
    "하나"를 출력한다.
```

Ele só escreve "um" na tela. Com o LLVM 23 instalado no lugar de costume:

```powershell no PowerShell
$env:HMJE_WINDOWS_CLANG = 'C:\Program Files\LLVM\bin\clang.exe'
hmjec duas-linhas.hmje --target windows-exe -o um.exe
```

## O que medimos

[medido] Compilei três programas com as duas versões, na mesma máquina e no mesmo dia.

| Programa | LLVM 22.1.8 | LLVM 23.1.7 | Corrotinas recusadas |
| --- | --- | --- | --- |
| duas linhas | compila e roda | falha | 13 |
| uma contagem, sem esperar | compila e roda | falha | 13 |
| a mesma contagem, esperando | compila e roda | falha | 15 |

Uma *corrotina* é uma função que pode parar no meio e continuar depois. É com ela que se faz a espera sem travar a tela.

[medido] O diagnóstico da instalação, `hmjec --환경점검`, aprova as duas versões. Ele confere se o `clang` existe, e quem o segue não fica
sabendo do problema.

## O que achamos que é

[deduzido] O terceiro programa tem duas funções que esperam, e a conta sobe de 13 para 15. As outras 13 devem vir da biblioteca que acompanha todo
programa. Por isso falha até quem não espera nada.

Eu mesmo errei isto no começo: relatei que só os programas com espera falhavam, porque não testei um sem ela.

[deduzido] Toda corrotina guarda um valor na memória e diz ao LLVM onde ele está. No código do nosso exemplo, esse endereço passa antes por
uma conversão de tipo:

```text trecho gerado a partir do espera.hmje
%t2 = alloca i8
%t3 = bitcast i8* %t2 to i8*
%t4 = call token @llvm.coro.id(i32 1, i8* %t3, i8* null, i8* null)
```

[deduzido] A conversão não muda nada: sai o mesmo tipo que entrou. O LLVM 22 olhava através dela. O 23 parece exigir o endereço original, sem nada no
meio, e é isso que a mensagem diz.

## Como contornar

1. Baixe o `clang+llvm-22.1.8-x86_64-pc-windows-msvc.tar.xz` na [página da versão 22.1.8](https://github.com/llvm/llvm-project/releases/tag/llvmorg-22.1.8).
2. Extraia numa pasta só dele, como `C:\LLVM-22`.
3. Diga à HMJE onde ele está e abra um terminal novo:

```powershell no PowerShell
[Environment]::SetEnvironmentVariable('HMJE_WINDOWS_CLANG', 'C:\LLVM-22\bin\clang.exe', 'User')
```

Assim o LLVM 23 pode continuar instalado para os outros programas. O `winget` também oferece a 22.1.8, mas uma atualização geral traria a
23 de volta.

## O que ainda não sabemos

- Qual mudança do LLVM 23 trouxe a exigência.
- Se acontece no Mac e no Linux. Só testei no Windows.
- Se as versões 23 anteriores à 23.1.6 já recusavam. Na 23.1.6, recusavam.
