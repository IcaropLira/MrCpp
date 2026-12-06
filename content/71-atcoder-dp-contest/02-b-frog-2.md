---
title: B — Frog 2
summary: Prefixo linear com k transições. Igual ao Frog 1, mas o sapo pode pular de i para qualquer i+1, …, i+K (K ≤ 100).
status: done
complexity: O(N·K)
tags: dp, atcoder, prefixo linear com K transições, fase 1
---

**Fase 1 · prefixo linear com K transições** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_b>

## Problema

Igual ao Frog 1, mas o sapo pode pular de i para qualquer i+1, …, i+K (K ≤ 100).

- [ ] Resolvi o B sem olhar a solução
- [ ] Refiz o B do zero uma semana depois

## Antes de abrir a solução

N·K = 10⁷ passa folgado. Generalize o A trocando o "2" por um laço.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i]` = custo mínimo para chegar em i.
```

```solucao
Dica 2 — a transição
`dp[i] = min_{1≤j≤K, i−j≥1} dp[i−j] + |h_i − h_{i−j}|`.

`dp[1] = 0`.
```

````solucao
Solução completa em C++ (O(N·K))
```cpp
// B - Frog 2: igual ao A, mas vindo de qualquer uma das K anteriores. O(N·K)
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k; cin >> n >> k;
    vector<int> h(n); for (auto &x : h) cin >> x;
    vector<int> dp(n, INT_MAX);
    dp[0] = 0;
    for (int i = 1; i < n; i++)
        for (int j = max(0, i - k); j < i; j++)
            dp[i] = min(dp[i], dp[j] + abs(h[i] - h[j]));
    cout << dp[n - 1] << '\n';
}
```
````

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 50, 20], "k": 3}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
5 3
10 30 40 50 20
```

saída `30`

Exemplo 2:

```text
3 1
10 20 10
```

saída `20`

Exemplo 3:

```text
2 100
10 10
```

saída `0`

Exemplo 4:

```text
10 4
40 10 20 70 80 10 20 70 80 60
```

saída `40`
