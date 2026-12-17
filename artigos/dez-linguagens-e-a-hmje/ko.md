---
titulo: 아홉 언어를 지나 만난 HMJE
resposta: HMJE를 제가 거쳐 온 아홉 언어와 비교했습니다. BASIC에서 Kotlin까지입니다. 10월에 나온 HMJE는 다른 언어들이 여러 해에 걸쳐 갖춘 것을 이미 많이 갖추고 있고, 1960년의 생각 하나를 다시 꺼냅니다. 문장으로 프로그래밍한다는 생각입니다.
resumo: COBOL, BASIC, Clipper, Clarion, Visual Basic, Delphi, PHP, C#, Kotlin을 HMJE와 나란히 놓았습니다. 연표와 열 언어로 쓴 같은 프로그램, 그리고 제가 측정한 결과입니다.
---

저는 1983년에 컴퓨터 일을 시작했습니다. 그 뒤로 BASIC, COBOL, Clipper, Clarion, Delphi, Visual Basic, PHP, Kotlin, C#을 거쳤고, HMJE가 열 번째입니다. 이 언어들은 저마다
무언가를 프로그래머의 손이 닿는 곳에 가져다 놓았습니다. 그 가운데 얼마나 많은 것이 가장 새로운 언어에 이미 들어 있는지 알고 싶었습니다.

## 연표

::peca evolucao::

COBOL의 첫 버전은 1960년에 나왔고, HMJE의 첫 공개 버전은 2026년 10월 9일에 나왔습니다. 한쪽은 66년, 다른 쪽은 두 달입니다. 그래서 HMJE의 선은 아직 점
하나입니다.

늦게 온 데에는 좋은 점도 있습니다. 다른 언어들이 멈춘 곳에서 출발할 수 있습니다.

## 각 언어가 가져온 것, 그리고 HMJE에서의 모습

| 언어 | 가까이 가져다 놓은 것 | HMJE에서는 |
| --- | --- | --- |
| COBOL | 영어 문장으로 쓰는 프로그램 | 동사가 끝에 오고 마침표로 끝나는 한국어 문장 |
| BASIC | 전문가가 아니어도 할 수 있는 프로그래밍 | 같은 바람에서 태어났습니다. 처음 배우는 사람이 자기 말로 프로그래밍하는 것입니다 |
| Clipper | 언어 안에 들어온 데이터베이스 | 테이블을 클래스처럼 선언하고(`저장되는 클래스`), 조회도 언어의 문장으로 씁니다 |
| Clarion | 코드 안에 함께 적는 데이터베이스와 화면 | 둘 다 코드 안에 적습니다 |
| Visual Basic | 눌렀을 때 일어날 일을 쓰는 방식 | 누르는 일이 언어의 낱말입니다. `누르면`이라고 씁니다 |
| Delphi | 다른 것을 요구하지 않는 실행 파일 | 마찬가지입니다. 아래에서 직접 측정했습니다 |
| PHP | 서버가 그때그때 만드는 웹 페이지 | 서버와 그 주소(`라우트`)를 코드에 선언합니다 |
| C# | 프로그램을 멈추지 않고 응답을 기다리는 방식 | 취소와 시간 제한이 있는 `비동기` 작업 |
| Kotlin과 KMP | 휴대전화, 컴퓨터, 서버를 한 언어로 | Windows, macOS, Linux, Android, iOS |

HMJE 칸의 내용은 베타 3 문서에서 가져왔습니다. 화면과 누르기와 실행 파일은 제 프로그램에서 이미 써 보았습니다. 데이터베이스와 서버와 휴대전화는 문서로 읽었을 뿐, 아직 시험하지
않았습니다.

[deduzido] 제 눈길을 끄는 것은 화면과 테이블과 서버 주소가 따로 규칙을 가진 별도의 패키지가 아니라 언어의 문장이라는 점입니다. Clipper는 데이터를, Clarion은 데이터와
화면을 그렇게 다루었습니다. HMJE는 같은 생각을 프로그램의 나머지 부분까지 넓힙니다.

## 돌아온 문장

COBOL은 사람이 읽을 수 있도록 설계되었습니다. 코드에 `SUBTRACT 3 FROM DINHEIRO`라고 쓰면 "DINHEIRO에서 3을 빼라"라는 뜻이고, 마침표가 문장을 끝냅니다. DINHEIRO는
포르투갈어로 돈입니다. 그 뒤로 많은 언어가 반대쪽으로 갔습니다. 낱말은 줄고 기호는 늘었습니다.

HMJE는 문장으로 돌아옵니다. 다만 세 가지가 다릅니다.

- **말이 다릅니다.** 한국어를 쓰는 사람은 자기가 생각하는 말로 프로그램을 읽습니다.
- **격식이 없습니다.** 아래 프로그램은 COBOL로 15줄, HMJE로 8줄입니다.
- **들여쓰기가 블록을 나타냅니다.** 블록이 어디서 끝나는지 따로 쓰지 않아도 됩니다.

열 언어 모두 같은 프로그램입니다. 동전이 10개 있고 빵은 하나에 3개입니다. 빵을 몇 개 살 수 있을까요?

::peca pao::

[medido] HMJE에는 기호가 18개 필요하며, COBOL, Clarion과 같습니다. C#과 Delphi는 34개, PHP는 39개입니다. HMJE의 18개 가운데 6개는 마지막에 나오는 글 안에 두 숫자를
넣는 데에만 쓰입니다.

이 셈에는 한계가 있습니다. 작은 프로그램 하나일 뿐이고, 다른 사람이라면 조금 다르게 썼을 것입니다. 글자가 아니라 기호를 센 이유는, 한글은 한 음절이 글자 하나여서 글자 수로 비교하면
다른 언어에 불리하기 때문입니다. HMJE와 C# 프로그램은 컴파일했습니다. 나머지 여덟 개는 컴파일러가 제게 없어서 쓰기만 하고 실행하지 않았습니다.

## 세 운영체제

Delphi, C#, Kotlin은 한곳에서 시작해 차츰 넓어졌습니다. HMJE는 첫 버전부터 세 운영체제에서 나왔습니다.

::peca sistemas::

- **Delphi**는 1995년 Windows에서 태어나 2011년에 Mac, 2017년에 서버용으로 Linux에 이르렀습니다. 2001년에는 Linux용 별도 제품인 Kylix가 나왔지만 이어지지 않았습니다.
- **C#** 언어는 2002년에 .NET 위에서 실행되는 방식으로 나왔습니다. 네이티브 실행 파일은 2022년에 Windows와 Linux, 2023년에 macOS에서 가능해졌습니다.
- **Kotlin**은 2011년에 자바 가상 머신용으로 소개되었습니다. 아직 시험 단계이던 네이티브 컴파일러가 2017년에 세 운영체제를 모두 지원했습니다.

나머지 언어는 이 질문이 맞지 않아 그래프에서 뺐습니다. COBOL과 BASIC은 여러 회사가 만든 여러 버전이 있습니다. Clipper, Clarion, 클래식 Visual Basic은 DOS와
Windows의 언어입니다. PHP는 세 곳에서 모두 실행되지만 인터프리터 방식입니다.

[deduzido] 여기에는 시대의 덕도 있습니다. HMJE는 LLVM을 씁니다. 이미 세 운영체제를 지원하는 코드 생성기이며, 1995년에는 없던 것입니다. 그래도 첫날부터 그렇게 내놓기로 한 것은
HMJE의 선택입니다.

## 완성된 프로그램

많은 사람이 Delphi 덕분에 이런 방식에 익숙해졌습니다. 파일 하나를 다른 컴퓨터로 복사하면 그대로 열립니다. HMJE도 그렇습니다.

::peca tamanho::

[medido] HMJE 실행 파일은 679,424바이트이고, Windows 11에 이미 들어 있는 라이브러리만 씁니다. 똑같이 아무것도 설치할 필요가 없는 C# 실행 파일은 가장 작은 것이
1,121,280바이트로, 65% 더 큽니다. 다른 컴퓨터에 .NET 11이 이미 있다면 C#은 훨씬 작아질 수 있습니다. 실행 파일이 73,728바이트, 라이브러리가 4,096바이트입니다.

## 각 언어가 동작하는 방식

| 언어 | 프로그램이 되는 방식 | 타입 | 블록이 끝나는 곳 |
| --- | --- | --- | --- |
| COBOL | 컴파일 | 선언 | `END-IF`, `END-PERFORM` |
| BASIC | 1980년대 컴퓨터에서는 인터프리터 | 변수 이름으로 구분 | 줄의 끝 또는 `WEND` |
| Clipper | 컴파일 | 실행할 때만 검사 | `ENDIF`, `ENDDO` |
| Clarion | 컴파일 | 선언 | `END` |
| Visual Basic 6 | 컴파일, Microsoft 라이브러리가 함께 필요 | 선언하거나 자유롭게 | `End If`, `Loop` |
| Delphi | 독립 실행 파일 | 선언 | `end` |
| PHP | 인터프리터 | 실행할 때 검사, 선언은 선택 | 중괄호 |
| C# | .NET 위에서 실행하거나 독립 실행 파일 | 컴파일할 때 검사 | 중괄호 |
| Kotlin | 자바 위에서 실행하거나 독립 실행 파일 | 컴파일할 때 검사 | 중괄호 |
| **HMJE** | **독립 실행 파일** | **컴파일할 때 검사** | **들여쓰기** |

HMJE도 C#이나 Kotlin처럼 타입을 쓸 일이 거의 없습니다. `변수 돈은 10이다.`라고만 써도 컴파일러가 정수라는 것을 압니다.

## 아직 없는 것

다른 아홉 언어에는 있고 HMJE에는 아직 없는 것은 나이입니다. 라이브러리와 책과 이미 나와 있는 답은, 태어난 지 두 달 된 언어보다 C# 쪽이 훨씬 많습니다. HMJE는 베타이고 문법이 아직 바뀔
수 있습니다. 첫 버전의 릴리스 노트에도 Windows와 Linux에서는 Mac에서만큼 시험하지 못했다고 적혀 있습니다.

그것은 시간이 해결해 줍니다. 나중에 덧붙일 수 없는 것은 처음의 생각인데, HMJE는 그 생각이 좋습니다. **컴파일되고 타입이 있으면서 문장처럼 읽히는 오늘의 언어**입니다. 1960년에 COBOL은 영어로
문장의 몫을 해냈습니다. 이제 한국어로 된 언어가 있습니다.

새 버전이 나올 때마다 이 글로 돌아와 다시 측정하고 날짜를 적겠습니다.

## 사실의 출처

- HMJE: [버전별 릴리스 노트](https://github.com/Semtle-Inc/hmje/releases)와 [문서](https://hmje.semtle.net/docs). 처음의 바람은
  [HMJE 이야기](/ko/historia-da-hmje/)에 있습니다.
- COBOL: [IBM](https://www.ibm.com/think/topics/cobol), 2023년 표준은 [INCITS](https://incits.org/news-events/news-coverage/available-now-2023-edition-of-isoiec-1989-cobol).
- BASIC: 이 언어가 태어난 [다트머스 대학](https://www.dartmouth.edu/basicfifty/basic.html).
- Clipper: [영어 위키백과](https://en.wikipedia.org/wiki/Clipper_(programming_language)).
- Clarion: [SoftVelocity](https://softvelocity.com/), 날짜는 [영어 위키백과](https://en.wikipedia.org/wiki/Clarion_(programming_language)).
- Visual Basic: 버전 6은 [Microsoft](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy), 날짜는
  [영어 위키백과](https://en.wikipedia.org/wiki/Visual_Basic_(classic)).
- Delphi: [Embarcadero](https://delphi.embarcadero.com/), Mac과 Linux와 Kylix는 [영어 위키백과](https://en.wikipedia.org/wiki/History_of_Delphi_(software)).
- PHP: [역사](https://www.php.net/manual/en/history.php.php), [PHP 7의 타입](https://www.php.net/manual/en/migration70.new-features.php),
  [버전 8.6](https://www.php.net/releases/8.6/).
- C#: [언어의 버전](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history), 네이티브 실행 파일은
  [.NET 7](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-7)과 [.NET 8](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-8/runtime).
- Kotlin: [첫 소개](https://blog.jetbrains.com/kotlin/2011/07/hello-world-2/), [버전 1.0](https://blog.jetbrains.com/kotlin/2016/02/kotlin-1-0-released-pragmatic-language-for-jvm-and-android/),
  [네이티브 컴파일러](https://blog.jetbrains.com/kotlin/2017/11/kotlinnative-v0-4-released-objective-c-interop-webassembly-and-more/),
  [KMP](https://blog.jetbrains.com/kotlin/2023/11/kotlin-multiplatform-stable/).

틀린 날짜가 있으면 알려 주십시오. 바로 고치겠습니다.
