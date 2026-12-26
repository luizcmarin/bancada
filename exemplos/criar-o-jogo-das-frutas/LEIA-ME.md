# Criar o jogo das frutas

As quatro etapas do jogo das frutas, da primeira fruta que cai à partida inteira. Cada uma é um programa completo.
*The fruit game in four steps, from the first falling fruit to a whole round. Each step is a complete program.*

| Programa | O que faz | Controles |
| --- | --- | --- |
| `Etapa1` | uma fruta cai e para no chão | o espaço solta de novo |
| `Etapa2` | as frutas se empurram | cada clique solta uma |
| `Etapa3` | duas iguais viram a seguinte, com pontos e a próxima fruta | ← → e espaço, ou o mouse |
| `Etapa4` | a linha, a contagem, a sacudida e o fim | os da etapa 3; S sacode, e Enter começa outra partida depois do fim |

Compile uma de cada vez, trocando o nome:

```
hmjec --project . --artifact Etapa1 --target windows-exe -o dist/Etapa1.exe
```

O jogo completo, com as frutas desenhadas: <https://github.com/luizcmarin/hmje-frutas>

Testado em 2026-12-25: Windows 11 x64, HMJE 1.0.0-beta.3, LLVM 22.1.8. Licença: [MIT-0](../LICENSE).
