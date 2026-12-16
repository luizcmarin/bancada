# A primeira frase

O mesmo programa três vezes: certo (`pao.hmje`), com duas partículas trocadas (`particula-trocada.hmje`) e sem o ponto final
(`sem-ponto.hmje`). *The same program three times: correct, with two wrong particles, and without the final period.*

```powershell
hmjec pao.hmje --target windows-exe -o pao.exe
.\pao.exe
```

Testado em 2026-12-16: Windows 11 x64, HMJE 1.0.0-beta.3, LLVM 22.1.8. Os três compilam e escrevem `빵 3개, 남은 돈 1`; só o
`sem-ponto.hmje` dá aviso. Licença: [MIT-0](../LICENSE).
