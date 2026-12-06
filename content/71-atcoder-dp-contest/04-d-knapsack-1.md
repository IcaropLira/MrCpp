---
title: D — Knapsack 1
summary: Mochila 0/1. N itens com peso w_i e valor v_i, mochila de capacidade W ≤ 10⁵.
status: done
complexity: O(N·W)
tags: dp, atcoder, mochila 0/1, fase 2
---

**Fase 2 · mochila 0/1** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_d>

## Problema

N itens com peso w_i e valor v_i, mochila de capacidade W ≤ 10⁵. Maximize a soma dos valores.

- [ ] Resolvi o D sem olhar a solução
- [ ] Refiz o D do zero uma semana depois

## Antes de abrir a solução

Valores chegam a 10⁹·100: use `long long`. Laço crescente transformaria em mochila ilimitada.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[c]` = maior valor usando capacidade até c com os itens já vistos.
```

```solucao
Dica 2 — a transição
Para cada item, `dp[c] = max(dp[c], dp[c − w] + v)` com c **decrescente** (cada item uma vez).

`dp[·] = 0`; resposta `dp[W]`.
```

````solucao
Solução completa em C++ (O(N·W))
```cpp
// D - Knapsack 1: mochila 0/1 clássica. dp[w] = maior valor com peso total <= w
// Laço de w DECRESCENTE: cada item é usado no máximo uma vez.
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, W; cin >> n >> W;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int w; long long v; cin >> w >> v;
        for (int c = W; c >= w; c--) dp[c] = max(dp[c], dp[c - w] + v);
    }
    cout << dp[W] << '\n';
}
```
````

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "mochila", "itens": [[3, 30], [4, 50], [5, 60]], "W": 8}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3 8
3 30
4 50
5 60
```

saída `90`

Exemplo 2:

```text
5 5
1 1000000000
1 1000000000
1 1000000000
1 1000000000
1 1000000000
```

saída `5000000000`

Exemplo 3:

```text
6 15
6 5
5 6
6 4
6 6
3 5
7 2
```

saída `17`

## Confira

```quiz
{"perguntas": [{"p": "Por que o laço de capacidade vai de W para baixo na versão 1D?", "opcoes": ["Para ficar mais rápido", "Para que dp[c − w] ainda seja da linha anterior (item usado no máximo uma vez)", "Porque W é o maior índice", "Não faz diferença"], "certa": 1, "explicacao": "Indo para baixo, dp[c−w] ainda não foi atualizado com o item atual."}]}
```
