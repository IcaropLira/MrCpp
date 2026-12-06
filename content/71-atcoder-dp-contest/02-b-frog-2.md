---
title: B — Frog 2
summary: Prefixo linear com K transições.
status: done
complexity: O(N·K)
tags: dp, atcoder, prefixo linear com K transições, fase 1
---

Igual ao Frog 1, mas o sapo pode pular de i para qualquer i+1, …, i+K (K ≤ 100). [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_b).

> N·K = 10⁷ passa folgado. Generalize o A trocando o "2" por um laço.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i]` = custo mínimo para chegar em i.
```

```solucao
Transição
`dp[i] = min_{1≤j≤K, i−j≥1} dp[i−j] + |h_i − h_{i−j}|`.
```

```solucao
Base, ordem e resposta
`dp[1] = 0`.
```

````solucao
Código em C++ · O(N·K)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 50, 20], "k": 3}
```

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
5 3
10 30 40 50 20
```

Saída: `30`

**Exemplo 2**

```text
3 1
10 20 10
```

Saída: `20`

**Exemplo 3**

```text
2 100
10 10
```

Saída: `0`

**Exemplo 4**

```text
10 4
40 10 20 70 80 10 20 70 80 60
```

Saída: `40`
````
