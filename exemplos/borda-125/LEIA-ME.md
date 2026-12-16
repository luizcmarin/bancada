# Borda em 125%

Os mesmos círculos desenhados de três jeitos numa janela da HMJE, e a medida de quanto a borda de cada um se afasta do círculo
perfeito. *The same circles drawn in three ways in an HMJE window, and how far each edge is from a perfect circle.*

1. Copie a pasta `Sources/SvgEngine` do [hmje-svg](https://github.com/luizcmarin/hmje-svg) 0.2 para `Sources/`.
2. Compile: `hmjec --project . --artifact Borda --target windows-exe -o dist/Borda.exe`
3. Fotografe, com a tela em 125%: `..\fotografar.ps1 -Exe dist\Borda.exe -Saida foto.png`
4. Meça: `python medir.py foto.png` (precisa de numpy e Pillow)
5. Compare com a simulação do esticado: `python simular.py foto.png`

Testado em 2026-12-16: Windows 11 x64, HMJE 1.0.0-beta.3, LLVM 22.1.8. Licença: [MIT-0](../LICENSE).
