# Deslocar e girar

Três quadrados com deslocamento e giro no mesmo elemento, e os mesmos três com o giro num elemento de dentro.
*Three squares with offset and rotation on one element, and the same three with the rotation on an inner element.*

1. Compile: `hmjec --project . --artifact Girar --target windows-exe -o dist/Girar.exe`
2. Fotografe, com a tela em 125%: `..\fotografar.ps1 -Exe dist\Girar.exe -Saida foto.png`
3. Meça: `python medir.py foto.png` (precisa de numpy e Pillow)

Testado em 2026-12-16: Windows 11 x64, HMJE 1.0.0-beta.3, LLVM 22.1.8. Licença: [MIT-0](../LICENSE).
