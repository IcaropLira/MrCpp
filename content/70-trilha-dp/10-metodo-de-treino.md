---
title: Método de treino e checklist de craque
summary: A semana típica de 10 h, o que fazer quando travar, como escrever o caderno de padrões, stress test e o checklist final.
status: done
complexity: ~300 problemas resolvidos e revisados
tags: dp, estudo, treino, método, stress test, checklist
---

O que faz alguém ficar craque é **volume com reflexão**: uns 300 problemas de DP resolvidos e revisados, não 1.000 copiados de editorial.

## Semana típica (≈ 10 h)

| Atividade | Tempo | Como |
|---|---|---|
| 2 sessões de teoria | 1 h cada | ler o módulo da fase e implementar o exemplo do zero |
| 3 sessões de problemas | 2 h cada | 2 a 3 problemas por sessão, um deles acima do seu nível |
| 1 virtual contest | ~2 h | Codeforces Div. 2 ou AtCoder Beginner/Regular: DP aparece em quase toda prova |
| Revisão | 30 min | refazer 2 problemas antigos e atualizar o caderno de padrões |

Esta semana:

- [ ] Teoria 1
- [ ] Teoria 2
- [ ] Problemas 1
- [ ] Problemas 2
- [ ] Problemas 3
- [ ] Virtual contest
- [ ] Revisão de 2 problemas antigos

## Quando travar num problema

1. **Resolva à mão** para n = 1, 2, 3, 4. Procure o que a resposta de n reaproveita de n − 1.
2. **Escreva a força bruta recursiva.** Veja quais parâmetros mudam entre chamadas: eles são o estado.
3. Se o estado ficou grande demais, pergunte **qual informação é redundante** ou pode ser trocada de papel com a resposta.
4. Se a transição ficou lenta, escreva a fórmula e compare com as [assinaturas da Fase 4](/trilha-dp/fase-4-otimizacoes).
5. Depois do editorial, anote em uma linha: **"o truque era ___"**.

## Da força bruta ao estado: um exemplo

Problema: maior soma de elementos não adjacentes (House Robber).

````solucao
1. Força bruta
```
f(i) = melhor resposta olhando a[i..n−1]
f(i) = max(f(i+1), a[i] + f(i+2))
```
O único parâmetro que muda é i.
````

```solucao
2. O estado e a DP
O parâmetro i é o estado: `dp[i] = max(dp[i+1], a[i] + dp[i+2])`, base `dp[n] = dp[n+1] = 0`. Cada estado é calculado uma vez: O(n). Como só os dois próximos são usados, cabe em duas variáveis.
```

## Caderno de padrões

Um arquivo, uma linha por problema:

```text
CF 1096D Easy Problem  | estado = quanto de "hard" já formei como subsequência; dp[i][k] = custo mínimo
AtCoder T Permutation  | posição relativa do último entre os i primeiros; somas de prefixo
CSES Elevator Rides    | dp[mask] = par (viagens, peso da última) comparado lexicograficamente
```

## Stress test

Sempre que otimizar uma DP, compare com a versão lenta em entradas aleatórias pequenas:

```bash
for i in $(seq 1 500); do
  ./gen $i > in.txt
  ./lento < in.txt > a.txt
  ./rapido < in.txt > b.txt
  cmp -s a.txt b.txt || { echo "diferença no teste $i"; cat in.txt; break; }
done
```

## Checklist de craque

Marque quando for verdade para você.

- [ ] Defino o estado em uma frase antes de codar, em qualquer problema.
- [ ] Converto top-down em bottom-up e vice-versa sem esforço.
- [ ] Reconstruo a solução ótima, não só o valor.
- [ ] Escrevo mochila, LIS O(n log n), LCS, intervalos e bitmask sem consultar nada.
- [ ] Faço DP em árvore e rerooting de primeira.
- [ ] Faço DP de dígitos e de esperança sem errar caso base.
- [ ] Reconheço CHT, D&C, Knuth e Aliens só olhando a recorrência.
- [ ] Tenho templates testados de CHT, Li Chao, SOS e exponenciação de matriz.
- [ ] Fechei o AtCoder DP Contest e a seção de DP do CSES inteiros.
- [ ] Resolvo DP de rating 2000+ no Codeforces em prova, com frequência.
- [ ] Explico a solução de um problema de DP para outra pessoa de forma clara. Ensinar é o teste final.
