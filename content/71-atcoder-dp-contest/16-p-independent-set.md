---
title: P — Independent Set
summary: Dp em árvore. Árvore com N vértices; pinte cada um de branco ou preto sem dois pretos adjacentes.
status: done
complexity: O(N)
tags: dp, atcoder, DP em árvore, fase 3
---

**Fase 3 · DP em árvore** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_p>

## Problema

Árvore com N vértices; pinte cada um de branco ou preto sem dois pretos adjacentes. Quantas maneiras, mod 10⁹+7?

- [ ] Resolvi o P sem olhar a solução
- [ ] Refiz o P do zero uma semana depois

## Antes de abrir a solução

"O que o pai precisa saber do filho?" — só a cor dele.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[v][0/1]` = maneiras na subárvore de v com v branco/preto.
```

```solucao
Dica 2 — a transição
`dp[v][0] = Π (dp[c][0] + dp[c][1])`, `dp[v][1] = Π dp[c][0]`.

Folha: (1, 1). Resposta `dp[raiz][0] + dp[raiz][1]`.
```

````solucao
Solução completa em C++ (O(N))
```cpp
// P - Independent Set: dp[v][0] branco, dp[v][1] preto (sem pretos vizinhos). Sem recursão.
#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1e9 + 7;

int main() {
    int n; cin >> n;
    vector<vector<int>> g(n + 1);
    for (int i = 0; i < n - 1; i++) { int a, b; cin >> a >> b; g[a].push_back(b); g[b].push_back(a); }
    vector<int> par(n + 1, 0), ord = {1};
    for (size_t i = 0; i < ord.size(); i++) for (int u : g[ord[i]]) if (u != par[ord[i]]) { par[u] = ord[i]; ord.push_back(u); }
    vector<array<long long, 2>> dp(n + 1, {1, 1});
    for (int i = n - 1; i >= 0; i--) {                      // filhos antes do pai
        int v = ord[i];
        for (int u : g[v]) if (u != par[v]) {
            dp[v][0] = dp[v][0] * (dp[u][0] + dp[u][1]) % MOD;
            dp[v][1] = dp[v][1] * dp[u][0] % MOD;
        }
    }
    cout << (dp[1][0] + dp[1][1]) % MOD << '\n';
}
```
````

## Veja funcionando

```viz
{"tipo": "arvore", "problema": "independente", "arestas": [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]]}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3
1 2
2 3
```

saída `5`

Exemplo 2:

```text
4
1 2
1 3
1 4
```

saída `9`

Exemplo 3:

```text
1
```

saída `2`

Exemplo 4:

```text
10
8 5
10 8
6 5
1 5
4 8
2 10
3 6
9 2
1 7
```

saída `157`
