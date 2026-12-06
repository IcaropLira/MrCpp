---
title: Fase 2 — Padrões clássicos
summary: Mochila, troco, LIS, LCS e edição, grid, intervalos, jogos e partição em blocos — os estados que você precisa escrever de olhos fechados.
status: done
complexity: 4–6 semanas
tags: dp, estudo, mochila, lis, lcs, edição, intervalos, jogos, fase 2
---

Quase toda DP difícil é um destes padrões disfarçado. A meta da fase é escrever o estado típico de cada um sem pensar.

## Prefixo com memória da última escolha

`dp[i]` = melhor resposta usando os i primeiros (House Robber, Frog). Quando a transição precisa saber **qual foi a última escolha** — em Vacation, não repetir a atividade do dia anterior — essa escolha vira uma dimensão: `dp[i][x] = v[i][x] + max_{y≠x} dp[i−1][y]`.

## Mochila

`dp[i][c]` = melhor valor com os i primeiros itens e capacidade c: ou o item fica de fora, ou entra e consome `w_i`. Na reconstrução (verde), onde o valor muda ao subir uma linha o item foi pego.

```viz
{"tipo": "tabela", "problema": "mochila", "itens": [[3, 30], [4, 50], [5, 60]], "W": 8}
```

- **Em uma linha só**, percorra a capacidade **de W para baixo**: `dp[c − w]` ainda é da linha anterior, então cada item entra uma vez. De baixo para cima vira mochila ilimitada.
- **Capacidade enorme, valores pequenos?** Troque os papéis: `dp[v]` = menor peso para valor v (Knapsack 2). A tabela é indexada pela grandeza pequena.
- **Item com k cópias**: divida em pacotes 1, 2, 4, … (O(nW log k)) ou use fila monotônica por resto (O(nW)).
- **Só sim/não** (subset sum): `bitset<W> b; b |= b << w;` divide o custo por 64.

## Troco: a ordem dos laços decide o que você conta

Com moedas no laço **de fora**, cada combinação é contada uma vez (1+2 = 2+1). Com o valor por fora, conta sequências.

```viz
{"tipo": "tabela", "problema": "troco-combinacoes", "moedas": [1, 2, 5], "X": 7}
```

```viz
{"tipo": "tabela", "problema": "troco-sequencias", "moedas": [1, 2, 5], "X": 7}
```

Para o mínimo de moedas, o guloso falha: com {1, 3, 4} e X = 6 ele usa 4+1+1, a DP acha 3+3.

## LIS

A versão O(n²) é `dp[i] = 1 + max{dp[j] : j < i, a_j < a_i}`. A versão O(n log n) mantém `tops[k]`, o menor final possível de uma subsequência crescente de tamanho k+1: cada elemento substitui o primeiro topo ≥ ele.

```viz
{"tipo": "paciencia", "seq": [5, 2, 8, 6, 3, 6, 9, 7, 4, 10]}
```

```cpp
vector<int> tops;
for (int x : a) {
    auto it = lower_bound(tops.begin(), tops.end(), x);   // upper_bound: não decrescente
    if (it == tops.end()) tops.push_back(x); else *it = x;
}
```

`tops` tem o tamanho certo, mas não é uma LIS. Variações: contar LIS (guarde também quantas terminam em cada valor) e LIS 2D (ordene por uma coordenada e faça LIS na outra).

## Duas sequências: LCS e edição

O estado mora nos **prefixos**: `dp[i][j]` olha `s[0..i)` e `t[0..j)`. A mesma ideia resolve wildcard e regex matching, e palíndromos (LCS da string com a inversa).

```viz
{"tipo": "tabela", "problema": "lcs", "s": "axyb", "t": "abyxb"}
```

```viz
{"tipo": "tabela", "problema": "edicao", "s": "domingo", "t": "dormindo"}
```

## Grid

`dp[i][j] = dp[i−1][j] + dp[i][j−1]` nas células livres. Com dois caminhos andando juntos, indexe pela diagonal: `dp[passo][linha1][linha2]`.

```viz
{"tipo": "tabela", "problema": "grid", "grade": ["....", ".#..", "...#", "#..."]}
```

## Intervalos

`dp[l][r]` depende só de intervalos menores, então **itere pelo tamanho**. Pense em qual operação é a **última** dentro de [l, r]: ela divide o problema em dois independentes (Slimes, Burst Balloons, multiplicação de matrizes, Zuma).

```viz
{"tipo": "tabela", "problema": "intervalos", "a": [10, 20, 30, 40]}
```

## Jogos

Guarde a **diferença** entre quem joga e o outro: o mesmo estado serve aos dois jogadores. No Deque e no Removal Game, `dp[l][r] = max(a_l − dp[l+1][r], a_r − dp[l][r−1])`. Em vitória/derrota, um estado vence se existe jogada que leva a um estado perdedor (Stones).

## Partição em k blocos

`dp[i][k]` = melhor dividindo os i primeiros em k blocos, com `dp[i][k] = min_j dp[j][k−1] + custo(j, i)`. Custa O(kn²) e é exatamente a forma que a Fase 4 acelera.

```solucao
Exemplo: George and Job (CF 467C)
Escolher k blocos disjuntos de tamanho m maximizando a soma. `dp[i][j]` = melhor com os i primeiros e j blocos: `max(dp[i−1][j], dp[i−m][j−1] + soma(i−m+1, i))`. Somas por prefixo, O(n·k).
```

```solucao
Exemplo: Candies — somas de prefixo na transição
`dp[i][k] = Σ_{x=0}^{a_i} dp[i−1][k−x]` soma um trecho contíguo da linha anterior. Com o prefixo `pre` dessa linha, `dp[i][k] = pre[k] − pre[k − a_i − 1]`: de O(nK²) para O(nK).
```

## Problemas

- [ ] [C — Vacation](/atcoder-dp-contest/c-vacation)
- [ ] [D — Knapsack 1](/atcoder-dp-contest/d-knapsack-1)
- [ ] [E — Knapsack 2](/atcoder-dp-contest/e-knapsack-2)
- [ ] [F — LCS](/atcoder-dp-contest/f-lcs)
- [ ] [H — Grid 1](/atcoder-dp-contest/h-grid-1)
- [ ] [K — Stones](/atcoder-dp-contest/k-stones)
- [ ] [L — Deque](/atcoder-dp-contest/l-deque)
- [ ] [M — Candies](/atcoder-dp-contest/m-candies)
- [ ] [N — Slimes](/atcoder-dp-contest/n-slimes)
- [ ] [Coin Combinations I](https://cses.fi/problemset/task/1635)
- [ ] [Coin Combinations II](https://cses.fi/problemset/task/1636)
- [ ] [Book Shop](https://cses.fi/problemset/task/1158)
- [ ] [Array Description](https://cses.fi/problemset/task/1746)
- [ ] [Edit Distance](https://cses.fi/problemset/task/1639)
- [ ] [Rectangle Cutting](https://cses.fi/problemset/task/1744)
- [ ] [Money Sums](https://cses.fi/problemset/task/1745)
- [ ] [Removal Game](https://cses.fi/problemset/task/1097)
- [ ] [Two Sets II](https://cses.fi/problemset/task/1093)
- [ ] [Increasing Subsequence](https://cses.fi/problemset/task/1145)
- [ ] [1195C Basketball Exercise](https://codeforces.com/problemset/problem/1195/C) — última escolha
- [ ] [4D Mysterious Present](https://codeforces.com/problemset/problem/4/D) — LIS 2D com reconstrução
- [ ] [340D Bubble Sort Graph](https://codeforces.com/problemset/problem/340/D) — LIS disfarçada
- [ ] [1096D Easy Problem](https://codeforces.com/problemset/problem/1096/D) — quanto do padrão já formei
- [ ] [467C George and Job](https://codeforces.com/problemset/problem/467/C) — partição em blocos
- [ ] [577B Modulo Sum](https://codeforces.com/problemset/problem/577/B) — mochila de restos
- [ ] [1114D Flood Fill](https://codeforces.com/problemset/problem/1114/D) — intervalos
- [ ] [1132F Clear the String](https://codeforces.com/problemset/problem/1132/F) — intervalos
- [ ] [607B Zuma](https://codeforces.com/problemset/problem/607/B) — intervalos
- [ ] [72 Edit Distance](https://leetcode.com/problems/edit-distance/)
- [ ] [10 Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/)
- [ ] [312 Burst Balloons](https://leetcode.com/problems/burst-balloons/)
- [ ] [1235 Maximum Profit in Job Scheduling](https://leetcode.com/problems/maximum-profit-in-job-scheduling/)

```quiz
{"titulo": "Qual padrão?", "perguntas": [
 {"p": "Formas de pagar X com as moedas, sem importar a ordem. Qual laço fica por fora?", "opcoes": ["O do valor", "O das moedas", "Tanto faz", "Nenhum, é recursivo"], "certa": 1, "explicacao": "Moedas por fora fixam uma ordem canônica: cada combinação é contada uma vez."},
 {"p": "Juntar slimes vizinhos, estourar balões, remover blocos… Qual estado?", "opcoes": ["dp[i]", "dp[l][r]", "dp[mask]", "dp[i][w]"], "certa": 1, "explicacao": "Operações que só interagem dentro de um trecho contíguo pedem DP de intervalos."},
 {"p": "N = 100, W = 10⁹, valores ≤ 1000. Qual DP?", "opcoes": ["dp[peso] = valor máximo", "dp[valor] = peso mínimo", "Guloso por valor/peso", "Bitmask"], "certa": 1, "explicacao": "ΣV ≤ 10⁵ cabe na tabela; W não."},
 {"p": "Ao final da LIS por paciência, o vetor tops é:", "opcoes": ["Uma LIS válida", "Do tamanho da LIS, mas pode não ser subsequência", "A sequência ordenada", "Os índices da LIS"], "certa": 1, "explicacao": "tops mistura finais de subsequências diferentes; para reconstruir, guarde ponteiros."},
 {"p": "Vacation proíbe repetir a atividade do dia anterior. O que muda no estado?", "opcoes": ["Nada", "Entra a última atividade escolhida", "Vira bitmask", "Vira dp[l][r]"], "certa": 1, "explicacao": "A transição precisa da última escolha, então ela vira dimensão."}
]}
```
