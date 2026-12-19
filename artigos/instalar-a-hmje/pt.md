---
titulo: Instalar a HMJE, do zero à primeira frase
resposta: No Windows 11 são três instalações, nesta ordem: o LLVM 22.1.8, as ferramentas de C++ da Microsoft e o pacote da HMJE. No fim, uma frase em coreano vira um programa seu.
resumo: O que baixar, em que ordem e como saber se deu certo, até a primeira frase aparecer na tela. Com a lista do que costuma dar errado.
---

A HMJE (훈민정음) é a linguagem de programação escrita em coreano, que [apresentei aqui](/hmje-lancamento/). Este é o passo a passo para quem nunca
instalou uma linguagem. Não precisa ler coreano: o que for para digitar tem o botão **Copiar**.

## Qual arquivo é o seu

::peca instalar::

O pacote traz a linguagem e a IDE, o programa em que se escreve e se roda o código. O resto deste artigo é para o **Windows 11 comum**, o único em que testei. Na dúvida, abra
Configurações › Sistema › Sobre: se o tipo do sistema disser "processador baseado em x64", é ele.

## O que vai ser instalado

| | O quê | Para que serve |
| --- | --- | --- |
| 1 | LLVM 22.1.8 | transforma o que a HMJE produz em programa do Windows |
| 2 | Ferramentas de C++ da Microsoft | trazem as peças do Windows que entram em todo programa |
| 3 | O pacote da HMJE | a linguagem e a IDE |

Os três são gratuitos para aprender em casa. Só os downloads do LLVM e da HMJE somam 1,1 GB.

Alguns passos usam o PowerShell, a janela em que se digitam comandos. Para abrir: menu Iniciar, escreva `PowerShell`, Enter. Cole o comando com Ctrl+V e aperte Enter.

## 1. O LLVM, na versão certa

A versão importa. O guia oficial instala a mais nova, que hoje é a 23, e com ela nem um programa de duas linhas compila: contei isso em
[O LLVM 23 recusa o que o 22 aceitava](/llvm-23/). Use a 22.1.8.

1. Na [página da versão 22.1.8](https://github.com/llvm/llvm-project/releases/tag/llvmorg-22.1.8), baixe o `clang+llvm-22.1.8-x86_64-pc-windows-msvc.tar.xz`. São 862 MB.
2. Extraia para uma pasta só dele. Este comando supõe que o arquivo está em Downloads, e não mostra nada enquanto trabalha:

```powershell extrair o LLVM
mkdir C:\LLVM-22
tar -xf "$HOME\Downloads\clang+llvm-22.1.8-x86_64-pc-windows-msvc.tar.xz" -C C:\LLVM-22 --strip-components=1
```

3. Diga à HMJE onde ele está:

```powershell mostrar o caminho
[Environment]::SetEnvironmentVariable('HMJE_WINDOWS_CLANG', 'C:\LLVM-22\bin\clang.exe', 'User')
```

4. **Feche o PowerShell e abra outro.** O aviso do passo 3 só chega às janelas novas. Confira:

```powershell conferir
& $env:HMJE_WINDOWS_CLANG --version
```

A primeira linha deve dizer `clang version 22.1.8`.

## 2. As ferramentas da Microsoft

1. Baixe as [Ferramentas de Build do Visual Studio](https://visualstudio.microsoft.com/visual-cpp-build-tools/) e abra o arquivo.
2. Na lista, marque **Desenvolvimento para desktop com C++**. Deixe o que já vem marcado ao lado: o SDK do Windows está ali, e a HMJE precisa dele.
3. Clique em **Instalar** e espere.

Quem já tem o Visual Studio com essa opção marcada pode pular esta parte. É o meu caso.

## 3. O pacote da HMJE

1. Baixe o ZIP pela peça do alto da página, ou pela [página da beta 3](https://github.com/Semtle-Inc/hmje/releases/tag/v1.0.0-beta.3).
2. Confira se ele chegou inteiro:

```powershell conferir o arquivo
Get-FileHash "$HOME\Downloads\Hunmin-1.0.0-beta.3-2026112903-windows-x86_64.zip"
```

O resultado deve ser `09656BC5EA47E9967313B94BF4ABAB04F9944F074A5C34258846E9B6802C2F6B`. É o número que está no `SHA256SUMS`, na mesma página.

3. Clique com o botão direito no ZIP, escolha **Extrair Tudo** e use uma pasta curta e nova, como `C:\hunmin`. Os nomes lá dentro são compridos, e o Windows
   tem um limite para o caminho inteiro.
4. Na pasta extraída, abra o `Install.cmd`. Não precisa ser administrador.
5. O Windows pode mostrar um alerta azul, porque o pacote ainda não tem assinatura digital. As notas da versão avisam disso. Se o número do passo 2 bateu, clique em
   **Mais informações** e em **Executar assim mesmo**.

No fim, a IDE aparece no menu Iniciar com o nome `훈민정음`. Procure pela letra ou, em Todos os aplicativos, depois do Z.

## 4. Conferir tudo

Abra um PowerShell novo:

```powershell o diagnóstico
hmjec --환경점검
```

O `hmjec` é o compilador, e `환경점검` quer dizer "exame do ambiente". São três linhas, e cada uma deve começar com `[통과]`, "passou":

| Linha | O que confere |
| --- | --- |
| `clang.exe` | o LLVM. **Leia o caminho:** tem de ser `C:\LLVM-22\bin\clang.exe` |
| `C++ 도구(MSVC)` | as ferramentas da Microsoft |
| `Windows SDK` | as peças do Windows |

O caminho da primeira linha importa porque o exame vê se o `clang` existe, e não a versão dele.

## 5. A primeira frase

Crie uma pasta e abra um arquivo novo no Bloco de Notas. Ele pergunta se deve criar o arquivo: diga que sim.

```powershell criar o arquivo
mkdir C:\hmje
cd C:\hmje
notepad oi.hmje
```

Cole isto, com os quatro espaços da segunda linha, salve e feche:

```hmje oi.hmje
함수 앱시작은
    "안녕, HMJE!"를 출력한다.
```

| Em HMJE | Em português |
| --- | --- |
| `함수 앱시작은` | A função "início do aplicativo" é: |
| `"안녕, HMJE!"를 출력한다.` | Escreve "Oi, HMJE!". |

O ponto no fim faz parte da frase. Agora transforme o arquivo em programa e rode:

```powershell compilar e rodar
hmjec oi.hmje --target windows-exe -o oi.exe
.\oi.exe
```

Deve aparecer `안녕, HMJE!`. Pronto: o `oi.exe` é um programa do Windows, feito por você.

[medido] Quanto esperar, nesta máquina:

| O quê | Tempo |
| --- | --- |
| a primeira vez | 18 s |
| depois de mudar a frase | 11 s |
| sem mudar nada | 3 s |

Troque o `HMJE` dentro das aspas pelo seu nome, compile e rode de novo.

## 6. A mesma coisa pela IDE

O PowerShell serviu para provar a instalação. No dia a dia, é mais confortável usar a IDE. Ela está em coreano, e estes são os nomes que você vai procurar:

| Na tela | Quer dizer |
| --- | --- |
| `시작 안내` | primeiros passos |
| `환경 점검` | o mesmo exame da parte 4 |
| `새 프로젝트` | novo projeto |
| `빈 화면` | tela vazia, o modelo mais simples |
| `만들기` | criar |
| `출력` | saída: o que o compilador e o programa escrevem |

1. Abra `훈민정음` pelo menu Iniciar.
2. Escolha `새 프로젝트`, depois `빈 화면`, dê um nome em letras sem acento e clique em `만들기`.
3. Clique no triângulo do alto, o botão de rodar, ou aperte Ctrl+R. A IDE compila e abre uma janela.

A primeira janela demora mais do que a frase: a versão do Windows ainda não traz as bibliotecas de tela já compiladas.

[deduzido] Se o exame da IDE oferecer `한 번에 모두 설치` ("instalar tudo de uma vez"), prefira os passos daqui. O comando oficial não fixa a versão do LLVM, e deve trazer a 23.

## Deu errado?

| O que aparece | O que fazer |
| --- | --- |
| `promise argument must refer to an alloca` | É o LLVM 23. Volte à parte 1, e confira o caminho na parte 4 |
| O exame passa, mas o caminho do `clang.exe` é outro | A HMJE não achou o arquivo indicado e usou outro que havia no computador. Veja se o `C:\LLVM-22\bin\clang.exe` existe e refaça o passo 3 da parte 1 |
| `hmjec` não é reconhecido | Abra um PowerShell novo. Se continuar, rode o `Install.cmd` outra vez |
| `--target과 -o가 필요합니다` | Faltou um pedaço do comando. Ele precisa do `--target windows-exe` e do `-o oi.exe` |
| O ZIP não extrai, ou reclama do caminho | Troque o nome dele para `hunmin.zip` e extraia em `C:\hunmin` |
| O instalador diz que deve haver uma versão só (`툴체인 버전이 하나여야 합니다`) | Você extraiu por cima de uma versão antiga. Use uma pasta nova |
| O instalador manda fechar a IDE (`close it and run the installer again`) | Feche a janela da IDE e abra o `Install.cmd` de novo |

Para desinstalar: Configurações › Aplicativos › Aplicativos instalados › `훈민정음`. A pasta `C:\LLVM-22` se apaga à mão.

## O que eu não testei

- **Um computador recém-formatado.** O meu já tinha as ferramentas. Repeti hoje o exame, a conferência do ZIP, a compilação e os erros do LLVM 23, do caminho errado e do
  comando incompleto. Os outros erros da lista vêm das notas da versão e do próprio instalador.
- **O LLVM baixado de novo.** Usei o 22.1.8 que já estava aqui, e provei o comando de extrair com um arquivo pequeno.
- **A instalação e a IDE, hoje.** As duas já estavam no computador. Os nomes da parte 6 são os da tela dela.
- **As Ferramentas de Build.** Aqui elas vieram com o Visual Studio Community. O nome da opção é o mesmo.
- **Windows em ARM, Mac e Linux.** Para eles valem as [notas oficiais](https://github.com/Semtle-Inc/hmje/releases/tag/v1.0.0-beta.3), em coreano.

É uma beta, e a instalação deve mudar. A cada versão eu repito os passos e atualizo a data da ficha.
