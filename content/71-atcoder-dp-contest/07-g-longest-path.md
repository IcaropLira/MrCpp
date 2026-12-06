---
title: G — Longest Path
summary: Dp em dag. Grafo dirigido acíclico com N vértices e M arestas.
status: done
complexity: O(N + M)
tags: dp, atcoder, DP em DAG, fase 3
---

**Fase 3 · DP em DAG** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_g>

## Problema

Grafo dirigido acíclico com N vértices e M arestas. Tamanho (em arestas) do maior caminho.

- [ ] Resolvi o G sem olhar a solução
- [ ] Refiz o G do zero uma semana depois

## Antes de abrir a solução

Toda DP é caminho num DAG; aqui o DAG é explícito. Kahn (fila de grau de entrada 0) dá a ordem.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[v]` = maior caminho terminando em v.
```

```solucao
Dica 2 — a transição
Em ordem topológica, para cada aresta u→v: `dp[v] = max(dp[v], dp[u] + 1)`.

`dp[·] = 0`; resposta `max dp`.
```

````solucao
Solução completa em C++ (O(N + M))
```cpp
// G - Longest Path em DAG: dp[v] = maior caminho começando em v (memo = ordem topológica implícita)
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> g(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; i++) { int x, y; cin >> x >> y; g[x].push_back(y); indeg[y]++; }
    // Kahn: processa na ordem topológica e "empurra" dp para frente (push)
    vector<int> dp(n + 1, 0), q;
    for (int v = 1; v <= n; v++) if (!indeg[v]) q.push_back(v);
    for (size_t i = 0; i < q.size(); i++) {
        int v = q[i];
        for (int u : g[v]) {
            dp[u] = max(dp[u], dp[v] + 1);                  // dp[u] = maior caminho TERMINANDO em u
            if (--indeg[u] == 0) q.push_back(u);
        }
    }
    cout << *max_element(dp.begin(), dp.end()) << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
4 5
1 2
1 3
3 2
2 4
3 4
```

saída `3`

Exemplo 2:

```text
6 3
2 3
4 5
5 6
```

saída `2`

Exemplo 3:

```text
5 8
5 3
2 3
2 4
5 2
5 1
1 4
4 3
1 3
```

saída `3`
