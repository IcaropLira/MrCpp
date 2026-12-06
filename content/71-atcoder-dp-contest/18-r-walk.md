---
title: R — Walk
summary: Exponenciação de matriz.
status: done
complexity: O(N³ log K)
tags: dp, atcoder, exponenciação de matriz, fase 3
---

Grafo dirigido por matriz de adjacência (N ≤ 50). Quantos caminhos de comprimento K (até 10¹⁸), mod 10⁹+7? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_r).

> Transição linear que não depende de k + K gigante ⇒ matriz.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`ways_k[u][v]` = caminhos de tamanho k de u a v.
```

```solucao
Transição
`ways_{k+1} = ways_k · A` ⇒ `ways_K = A^K`.
```

```solucao
Base, ordem e resposta
Resposta = soma de todas as entradas de A^K.
```

````solucao
Código em C++ · O(N³ log K)
```cpp
// R - Walk: caminhos de tamanho K = soma de todas as entradas de A^K. Exponenciação de matriz.
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using M = vector<vector<ll>>;
const ll MOD = 1e9 + 7;

M mul(const M &x, const M &y) {
    int n = x.size(); M r(n, vector<ll>(n, 0));
    for (int i = 0; i < n; i++) for (int k = 0; k < n; k++) if (x[i][k])
        for (int j = 0; j < n; j++) r[i][j] = (r[i][j] + x[i][k] * y[k][j]) % MOD;
    return r;
}

int main() {
    int n; ll k; cin >> n >> k;
    M a(n, vector<ll>(n)), r(n, vector<ll>(n, 0));
    for (auto &row : a) for (auto &x : row) cin >> x;
    for (int i = 0; i < n; i++) r[i][i] = 1;               // identidade
    for (; k; k >>= 1, a = mul(a, a)) if (k & 1) r = mul(r, a);
    ll s = 0;
    for (auto &row : r) for (ll x : row) s = (s + x) % MOD;
    cout << s << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
4 2
0 1 0 0
0 0 1 1
0 0 0 1
1 0 0 0
```

Saída: `6`

**Exemplo 2**

```text
3 3
0 1 0
1 0 1
0 0 0
```

Saída: `3`

**Exemplo 3**

```text
6 2
0 0 0 0 0 0
0 0 1 0 0 0
0 0 0 0 0 0
0 0 0 0 1 0
0 0 0 0 0 1
0 0 0 0 0 0
```

Saída: `1`

**Exemplo 4**

```text
1 1
0
```

Saída: `0`
````
