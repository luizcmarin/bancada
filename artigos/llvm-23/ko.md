---
titulo: LLVM 22가 받아들이던 것을 LLVM 23은 거부합니다
resposta: Windows에서 HMJE beta 3을 쓸 때, 제가 시험한 프로그램은 LLVM 23으로 하나도 빌드되지 않았습니다. 두 줄짜리 프로그램도 마찬가지입니다. 이 상황이 바뀌기 전까지는 LLVM 22.1.8을 별도의 폴더에 설치하고 HMJE가 그것을 쓰도록 지정하면 됩니다.
resumo: 지금 Windows에 HMJE를 설치하면 LLVM 23이 함께 설치되고, 가장 작은 프로그램도 빌드되지 않습니다. 이 오류를 알아보는 방법과 써야 할 버전을 적었습니다.
---

HMJE는 프로그램을 LLVM의 중간 언어로 바꾸고, `clang`이 그것으로 실행 파일을 만듭니다. 설치 안내는 `winget`으로 LLVM을 설치하라고 하는데, 지금은
23.1.7 버전이 설치됩니다. 이 버전에서는 빌드가 여기서 멈춥니다.

```text 오류 메시지
error: invalid LLVM IR input: promise argument must refer to an alloca
```

## 재현 방법

```hmje duas-linhas.hmje
함수 앱시작은
    "하나"를 출력한다.
```

화면에 "하나"를 출력할 뿐인 프로그램입니다. LLVM 23이 기본 위치에 설치되어 있다면 다음과 같이 실행합니다.

```powershell PowerShell에서
$env:HMJE_WINDOWS_CLANG = 'C:\Program Files\LLVM\bin\clang.exe'
hmjec duas-linhas.hmje --target windows-exe -o um.exe
```

## 측정한 것

[medido] 같은 컴퓨터에서 같은 날, 프로그램 세 개를 두 버전으로 빌드했습니다.

| 프로그램 | LLVM 22.1.8 | LLVM 23.1.7 | 거부된 코루틴 |
| --- | --- | --- | --- |
| 두 줄짜리 | 빌드와 실행 성공 | 실패 | 13 |
| 기다리지 않는 숫자 세기 | 빌드와 실행 성공 | 실패 | 13 |
| 기다리면서 하는 같은 숫자 세기 | 빌드와 실행 성공 | 실패 | 15 |

*코루틴*은 중간에 멈췄다가 나중에 이어서 실행할 수 있는 함수입니다. 화면을 멈추지 않고 기다리는 일을 코루틴으로 합니다.

[medido] 설치 상태를 진단하는 `hmjec --환경점검`은 두 버전을 모두 통과로 표시합니다. 이 명령은 `clang`이 있는지를 확인하므로, 진단만 따라가는
사람은 문제를 알 수 없습니다.

## 원인이라고 생각하는 것

[deduzido] 세 번째 프로그램에는 기다리는 함수가 두 개 있고, 거부된 수는 13에서 15로 늘어납니다. 나머지 13개는 모든 프로그램에 함께 들어가는 라이브러리에서
나오는 것 같습니다. 그래서 아무것도 기다리지 않는 프로그램도 실패합니다.

저도 처음에는 잘못 알았습니다. 기다리는 함수가 있는 프로그램만 실패한다고 보고했는데, 그런 함수가 없는 프로그램을 시험하지 않았기 때문입니다.

[deduzido] 코루틴은 저마다 값 하나를 메모리에 두고, 그 위치를 LLVM에 알려 줍니다. 제 예제에서 생성된 코드를 보면 그 주소가 먼저 형 변환을
거칩니다.

```text espera.hmje에서 생성된 코드의 일부
%t2 = alloca i8
%t3 = bitcast i8* %t2 to i8*
%t4 = call token @llvm.coro.id(i32 1, i8* %t3, i8* null, i8* null)
```

[deduzido] 이 변환은 아무것도 바꾸지 않습니다. 들어간 형과 나온 형이 같습니다. LLVM 22는 변환 너머의 원래 주소를 찾아보았습니다. LLVM 23은 중간에 아무것도
거치지 않은 원래 주소를 요구하는 것 같고, 오류 메시지도 그렇게 말합니다.

## 우회 방법

1. [22.1.8 버전 페이지](https://github.com/llvm/llvm-project/releases/tag/llvmorg-22.1.8)에서 `clang+llvm-22.1.8-x86_64-pc-windows-msvc.tar.xz`를 내려받습니다.
2. `C:\LLVM-22`처럼 이 버전만 두는 폴더에 압축을 풉니다.
3. HMJE에 위치를 알려 주고 터미널을 새로 엽니다.

```powershell PowerShell에서
[Environment]::SetEnvironmentVariable('HMJE_WINDOWS_CLANG', 'C:\LLVM-22\bin\clang.exe', 'User')
```

이렇게 하면 다른 프로그램이 쓰는 LLVM 23은 그대로 두어도 됩니다. `winget`으로도 22.1.8을 설치할 수 있지만, 전체 업데이트를 하면 다시 23으로
바뀔 수 있습니다.

## 아직 모르는 것

- LLVM 23의 어떤 변경에서 이 요구가 생겼는지 모릅니다.
- Mac과 Linux에서도 일어나는지 모릅니다. Windows에서만 시험했습니다.
- 23.1.6보다 앞선 23 버전도 거부했는지 모릅니다. 23.1.6은 거부했습니다.
