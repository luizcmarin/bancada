# Dez linguagens

O programa do pão em dez linguagens: 10 moedas, cada pão custa 3. *The same small program in ten languages.*

`bun contar.ts` escreve os dez arquivos, a partir da peça do artigo (`pecas/pao.js`), e conta os sinais de cada um: tudo o que não é letra,
número nem espaço.

Só o de HMJE e o de C# foram compilados. Os outros oito foram escritos e não rodados. *Only the HMJE and C# versions were compiled.*

## O tamanho

```powershell
hmjec pao.hmje --target windows-exe -o pao.exe
dotnet publish pao.cs -c Release -r win-x64 -p:DebugType=none -p:PublishAot=true -o nativo
dotnet publish pao.cs -c Release -r win-x64 -p:DebugType=none -p:PublishAot=false --self-contained -p:PublishSingleFile=true -p:PublishTrimmed=true -o aparado
dotnet publish pao.cs -c Release -r win-x64 -p:DebugType=none -p:PublishAot=false --self-contained -p:PublishSingleFile=true -p:PublishTrimmed=false -o inteiro
dotnet publish pao.cs -c Release -r win-x64 -p:DebugType=none -p:PublishAot=false --no-self-contained -o leve
```

| Executável | Bytes |
| --- | --- |
| HMJE | 679.424 |
| C#, nativo | 1.121.280 |
| C#, aparado | 13.773.489 |
| C#, inteiro | 79.407.963 |
| C#, leve, que pede o .NET 11 instalado | 73.728, e 4.096 da `pao.dll` |

As bibliotecas que o da HMJE pede, todas do Windows 11: `llvm-objdump -p pao.exe`.

Testado em 2026-12-17: Windows 11 x64, HMJE 1.0.0-beta.3, LLVM 22.1.8, .NET 11.0.100. Licença: [MIT-0](../LICENSE).
