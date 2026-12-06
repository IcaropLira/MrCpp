---
title: Compilado de questões
summary: Mais de 120 problemas organizados por fase e por técnica — o AtCoder DP Contest como espinha dorsal, a seção de DP do CSES e as listas do Codeforces.
status: done
complexity: ~300 problemas resolvidos e revisados para ficar craque
tags: dp, estudo, problemas, lista, atcoder, cses, codeforces
---

São mais de 120 problemas em ordem de dificuldade dentro de cada fase. **Marque cada um ao resolver sem editorial**; se precisou do editorial, deixe desmarcado e refaça em uma semana. Os checkboxes ficam nos módulos de cada fase — aqui está o mapa completo.

## Espinha dorsal: AtCoder Educational DP Contest

Os 26 problemas cobrem quase todas as fases: A–N são Fase 2; O–Y são Fase 3–4; Z é CHT. Cada um tem um módulo com dicas em camadas e solução testada.

| Problema | Técnica | Fase |
|---|---|---|
| [A Frog 1](/atcoder-dp-contest/a-frog-1), [B Frog 2](/atcoder-dp-contest/b-frog-2) | prefixo linear | 1 |
| [C Vacation](/atcoder-dp-contest/c-vacation) | última escolha no estado | 2 |
| [D Knapsack 1](/atcoder-dp-contest/d-knapsack-1), [E Knapsack 2](/atcoder-dp-contest/e-knapsack-2) | mochila e troca de dimensão | 2 |
| [F LCS](/atcoder-dp-contest/f-lcs) | reconstrução da resposta | 2 |
| [G Longest Path](/atcoder-dp-contest/g-longest-path) | DP em DAG | 3 |
| [H Grid 1](/atcoder-dp-contest/h-grid-1) | grid | 2 |
| [I Coins](/atcoder-dp-contest/i-coins), [J Sushi](/atcoder-dp-contest/j-sushi) | probabilidade e esperança | 3 |
| [K Stones](/atcoder-dp-contest/k-stones), [L Deque](/atcoder-dp-contest/l-deque) | jogos | 2 |
| [M Candies](/atcoder-dp-contest/m-candies) | prefix sums na transição | 2 |
| [N Slimes](/atcoder-dp-contest/n-slimes) | intervalos | 2 |
| [O Matching](/atcoder-dp-contest/o-matching) | bitmask | 3 |
| [P Independent Set](/atcoder-dp-contest/p-independent-set) | árvore | 3 |
| [Q Flowers](/atcoder-dp-contest/q-flowers) | DP + árvore de segmentos | 4 |
| [R Walk](/atcoder-dp-contest/r-walk) | exponenciação de matriz | 3 |
| [S Digit Sum](/atcoder-dp-contest/s-digit-sum) | dígitos | 3 |
| [T Permutation](/atcoder-dp-contest/t-permutation) | posição relativa | 3 |
| [U Grouping](/atcoder-dp-contest/u-grouping) | submáscaras em O(3ⁿ) | 3 |
| [V Subtree](/atcoder-dp-contest/v-subtree) | rerooting | 3 |
| [W Intervals](/atcoder-dp-contest/w-intervals) | DP + segtree com lazy | 4 |
| [X Tower](/atcoder-dp-contest/x-tower) | ordenar por critério de troca + mochila | 4 |
| [Y Grid 2](/atcoder-dp-contest/y-grid-2) | combinatória + inclusão-exclusão | 4 |
| [Z Frog 3](/atcoder-dp-contest/z-frog-3) | Convex Hull Trick | 4 |

## CSES — seção Dynamic Programming

Ótimos para fixar as Fases 1–3. Todos em [cses.fi/problemset](https://cses.fi/problemset/).

| Problemas | O que treinam | Fase |
|---|---|---|
| Dice Combinations, Minimizing Coins, Removing Digits | prefixo e troco | 1 |
| Coin Combinations I e II | a diferença está na ordem dos laços | 2 |
| Grid Paths, Book Shop, Array Description | grid, mochila, última escolha | 1–2 |
| Counting Towers | estado pelo formato da última linha | 3 |
| Edit Distance, Rectangle Cutting, Money Sums | edição, intervalos 2D, subset sum | 2 |
| Removal Game, Two Sets II | jogos e contagem | 2 |
| Increasing Subsequence, Projects | LIS e DP + busca binária | 2–4 |
| Elevator Rides | bitmask com par (viagens, peso) | 3 |
| Counting Tilings | broken profile | 5 |
| Counting Numbers | dígitos | 3 |
| Tree Matching, Tree Distances I e II | árvore e rerooting | 3 |
| Throwing Dice, Graph Paths I | matriz | 3 |
| Monster Game I e II, Subarray Squares, Houses and Schools, Knuth Division, Bit Problem | otimizações | 4 |

## Codeforces e olimpíadas, por fase

- **Fase 2**: 455A, 189A, 1195C, 4D, 340D, 1096D, 467C, 577B, 1114D, 1132F, 607B; LeetCode 72, 10, 312, 1235 (os mais cobrados em entrevista). → [checklist](/trilha-dp/fase-2-padroes-classicos)
- **Fase 3**: árvore (1092F, 219D, 1187E, 815C), bitmask (580D, 8C, 11D, 16E), dígitos (1036C, 628D), esperança (148D, 518D, 1265E), contagem/strings/matriz (166E, 559C, 1015F, 222E). → [checklist](/trilha-dp/fase-3-dp-em-estruturas)
- **Fase 4**: fila monotônica (1077F2), bitset (755F), CHT (319C, 1083E, 631E, APIO 2010 Commando, APIO 2014 Split the Sequence), D&C (321E, 868F, 833B), Knuth (UVa 10003), Aliens (739E, IOI 2016 Aliens), SOS (165E, 449D, 383E). → [checklist](/trilha-dp/fase-4-otimizacoes)
- **Fase 5**: 626F, 704B, CEOI 2016 Kangaroo, JOI 2016 Open Skyscrapers, 1515E, POJ 2411, 713C, 865D, APIO 2016 Fireworks, 722E. → [checklist](/trilha-dp/fase-5-especialista)
- **Depois disso**: Codeforces com tag dp, rating 2200–2800, e AtCoder Regular/Grand Contest em virtual.

## Problemas de LeetCode para entrevista

- [ ] [72 Edit Distance](https://leetcode.com/problems/edit-distance/)
- [ ] [10 Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/)
- [ ] [312 Burst Balloons](https://leetcode.com/problems/burst-balloons/)
- [ ] [1235 Maximum Profit in Job Scheduling](https://leetcode.com/problems/maximum-profit-in-job-scheduling/)
