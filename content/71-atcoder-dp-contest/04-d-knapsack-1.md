---
title: D — Knapsack 1
summary: Mochila 0/1.
status: done
complexity: O(N·W)
tags: dp, atcoder, mochila 0/1, fase 2
---

N itens com peso w_i e valor v_i, mochila de capacidade W ≤ 10⁵. Maximize a soma dos valores. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_d).

> Valores chegam a 10⁹·100: use `long long`. Laço crescente transformaria em mochila ilimitada.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[c]` = maior valor usando capacidade até c com os itens já vistos.
```

```solucao
Transição
Para cada item, `dp[c] = max(dp[c], dp[c − w] + v)` com c **decrescente** (cada item uma vez).
```

```solucao
Base, ordem e resposta
`dp[·] = 0`; resposta `dp[W]`.
```

````solucao
Código em C++ · O(N·W)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "mochila", "itens": [[3, 30], [4, 50], [5, 60]], "W": 8}
```

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
3 8
3 30
4 50
5 60
```

Saída: `90`

**Exemplo 2**

```text
5 5
1 1000000000
1 1000000000
1 1000000000
1 1000000000
1 1000000000
```

Saída: `5000000000`

**Exemplo 3**

```text
6 15
6 5
5 6
6 4
6 6
3 5
7 2
```

Saída: `17`
````

```quiz
{"titulo": "Confira", "perguntas": [{"p": "Por que o laço de capacidade vai de W para baixo na versão 1D?", "opcoes": ["Para ficar mais rápido", "Para que dp[c − w] ainda seja da linha anterior (item usado no máximo uma vez)", "Porque W é o maior índice", "Não faz diferença"], "certa": 1, "explicacao": "Indo para baixo, dp[c−w] ainda não foi atualizado com o item atual."}]}
```
