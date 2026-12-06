---
title: Q — Flowers
summary: Dp + estrutura de dados. N flores com alturas distintas h e belezas a.
status: done
complexity: O(N log N)
tags: dp, atcoder, DP + estrutura de dados, fase 4
---

**Fase 4 · DP + estrutura de dados** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_q>

## Problema

N flores com alturas distintas h e belezas a. Escolha uma subsequência com alturas crescentes maximizando a soma de belezas.

- [ ] Resolvi o Q sem olhar a solução
- [ ] Refiz o Q do zero uma semana depois

## Antes de abrir a solução

É LIS com pesos. A condição de ordem `h_j < h_i` vira consulta de prefixo numa BIT.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i]` = melhor soma terminando na flor i.
```

```solucao
Dica 2 — a transição
`dp[i] = a_i + max{dp[j] : j < i, h_j < h_i}` — máximo de prefixo indexado pela altura.

BIT de máximo sobre alturas; resposta = máximo global.
```

````solucao
Solução completa em C++ (O(N log N))
```cpp
// Q - Flowers: dp[i] = a[i] + max dp[j] com h[j] < h[i] -> BIT de máximo indexada pela ALTURA
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> h(n); vector<long long> a(n);
    for (auto &x : h) cin >> x;
    for (auto &x : a) cin >> x;
    vector<long long> bit(n + 1, 0);                         // máximo de prefixo (valores só aumentam)
    auto upd = [&](int i, long long v) { for (; i <= n; i += i & -i) bit[i] = max(bit[i], v); };
    auto qry = [&](int i) { long long r = 0; for (; i > 0; i -= i & -i) r = max(r, bit[i]); return r; };
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long d = qry(h[i] - 1) + a[i];
        upd(h[i], d); best = max(best, d);
    }
    cout << best << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
4
3 1 4 2
10 20 30 40
```

saída `60`

Exemplo 2:

```text
1
1
10
```

saída `10`

Exemplo 3:

```text
5
1 2 3 4 5
1000000000 1000000000 1000000000 1000000000 1000000000
```

saída `5000000000`

Exemplo 4:

```text
9
4 2 5 8 3 6 1 7 9
6 8 8 4 6 3 5 7 5
```

saída `31`
