---
title: Como treinar
summary: A semana de 10 horas, o que fazer quando travar, caderno de padrões, stress test e o checklist de quem já é craque.
status: done
complexity: ~300 problemas resolvidos e revisados
tags: dp, estudo, treino, método, stress test, checklist
---

Fica craque quem resolve uns 300 problemas de DP **e revisa**, não quem copia 1.000 editoriais.

## A semana

Duas sessões de teoria de 1 h (ler a fase e implementar o exemplo do zero), três sessões de problemas de 2 h (dois ou três problemas, um acima do seu nível), um virtual contest — DP aparece em quase toda prova de Codeforces e AtCoder — e meia hora para refazer dois problemas antigos.

## Quando travar

1. Resolva à mão para n = 1, 2, 3, 4 e veja o que a resposta de n reaproveita de n − 1.
2. Escreva a força bruta recursiva. Os parâmetros que mudam entre chamadas **são** o estado.
3. Estado grande demais? Procure informação redundante, ou troque o papel dela com a resposta.
4. Transição lenta? Compare a fórmula com as [assinaturas da Fase 4](/trilha-dp/fase-4-otimizacoes).
5. Leu o editorial? Escreva em uma linha: **o truque era ___**.

```solucao
Exemplo: da força bruta ao estado (House Robber)
A força bruta é `f(i) = max(f(i+1), a[i] + f(i+2))`. O único parâmetro que muda é i, então ele é o estado: `dp[i]` com base `dp[n] = dp[n+1] = 0`, O(n), e cabe em duas variáveis.
```

## Caderno de padrões

Uma linha por problema, para revisar em minutos:

```text
CF 1096D Easy Problem  | estado = quanto de "hard" já formei; dp[i][k] = custo mínimo
AtCoder T Permutation  | posição relativa do último entre os i primeiros; somas de prefixo
CSES Elevator Rides    | dp[mask] = par (viagens, peso da última), comparado como par
```

## Stress test

Toda vez que otimizar, compare com a versão lenta em entradas pequenas e aleatórias:

```bash
for i in $(seq 1 500); do
  ./gen $i > in.txt; ./lento < in.txt > a.txt; ./rapido < in.txt > b.txt
  cmp -s a.txt b.txt || { echo "diferença no teste $i"; cat in.txt; break; }
done
```

## Checklist de craque

Marque quando for verdade.

- [ ] Defino o estado em uma frase antes de codar
- [ ] Converto top-down em bottom-up e vice-versa sem esforço
- [ ] Reconstruo a solução ótima, não só o valor
- [ ] Escrevo mochila, LIS O(n log n), LCS, intervalos e bitmask sem consultar
- [ ] Faço DP em árvore e rerooting de primeira
- [ ] Faço DP de dígitos e de esperança sem errar a base
- [ ] Reconheço CHT, D&C, Knuth e Aliens só pela recorrência
- [ ] Tenho templates testados de CHT, Li Chao, SOS e exponenciação de matriz
- [ ] Fechei o AtCoder DP Contest e a seção de DP do CSES
- [ ] Resolvo DP 2000+ no Codeforces em prova, com frequência
- [ ] Explico uma solução de DP para outra pessoa com clareza
