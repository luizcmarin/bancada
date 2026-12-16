# LLVM 23 e as corrotinas

Três programas pequenos: um que espera (`espera.hmje`), o mesmo sem esperar (`sem-espera.hmje`) e um de duas linhas
(`duas-linhas.hmje`). *Three small programs: one that waits, the same without waiting, and one with two lines.*

```powershell
$env:HMJE_WINDOWS_CLANG = 'C:\Program Files\LLVM\bin\clang.exe'   # o clang a testar
hmjec duas-linhas.hmje --target windows-exe -o x.exe
```

Testado em 2026-12-16: Windows 11 x64, HMJE 1.0.0-beta.3. Com o LLVM 22.1.8 os três compilam e rodam; com o 23.1.7, nenhum
compila. Licença: [MIT-0](../LICENSE).
