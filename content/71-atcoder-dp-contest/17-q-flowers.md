---
title: Q — Flowers
summary: DP + estrutura de dados.
status: done
complexity: O(N log N)
tags: dp, atcoder, DP + estrutura de dados, fase 4
---

N flores com alturas distintas h e belezas a. Escolha uma subsequência com alturas crescentes maximizando a soma de belezas. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_q).

> É LIS com pesos. A condição de ordem `h_j < h_i` vira consulta de prefixo numa BIT.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i]` = melhor soma terminando na flor i.
```

```solucao
Transição
`dp[i] = a_i + max{dp[j] : j < i, h_j < h_i}` — máximo de prefixo indexado pela altura.
```

```solucao
Base, ordem e resposta
BIT de máximo sobre alturas; resposta = máximo global.
```

````solucao
Código em C++ · O(N log N)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
4
3 1 4 2
10 20 30 40
```

Saída: `60`

**Exemplo 2**

```text
1
1
10
```

Saída: `10`

**Exemplo 3**

```text
5
1 2 3 4 5
1000000000 1000000000 1000000000 1000000000 1000000000
```

Saída: `5000000000`

**Exemplo 4**

```text
9
4 2 5 8 3 6 1 7 9
6 8 8 4 6 3 5 7 5
```

Saída: `31`
````
