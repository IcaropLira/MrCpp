---
title: W — Intervals
summary: Dp + segtree com lazy. String binária de tamanho N; M intervalos [l, r] com pontuação a: soma a se houver algum 1 no intervalo.
status: done
complexity: O((N + M) log N)
tags: dp, atcoder, DP + segtree com lazy, fase 4
---

**Fase 4 · DP + segtree com lazy** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_w>

## Problema

String binária de tamanho N; M intervalos [l, r] com pontuação a: soma a se houver algum 1 no intervalo. Maximize.

- [ ] Resolvi o W sem olhar a solução
- [ ] Refiz o W do zero uma semana depois

## Antes de abrir a solução

"Adicionar a em um intervalo de estados antigos" = range add; "melhor estado anterior" = range max.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i]` = melhor pontuação com último 1 em i (contando os intervalos que terminam até i).
```

```solucao
Dica 2 — a transição
Segtree sobre j = último 1. Ao chegar em i, cada intervalo com r = i soma a em j ∈ [l, i]; `dp[i] = max(seg)`.

Comece com seg[0] = 0 (nenhum 1).
```

````solucao
Solução completa em C++ (O((N + M) log N))
```cpp
// W - Intervals: t[j] = melhor pontuação com o último '1' em j. Lazy segtree (soma em faixa + máximo).
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
int n; vector<ll> t, lz;
void add(int v, int tl, int tr, int l, int r, ll x) {
    if (r < tl || tr < l) return;
    if (l <= tl && tr <= r) { t[v] += x; lz[v] += x; return; }
    int tm = (tl + tr) / 2;
    add(2 * v, tl, tm, l, r, x); add(2 * v + 1, tm + 1, tr, l, r, x);
    t[v] = max(t[2 * v], t[2 * v + 1]) + lz[v];             // lazy "fica" no nó (sem push)
}
ll qry(int v, int tl, int tr, int l, int r) {
    if (r < tl || tr < l) return LLONG_MIN / 4;
    if (l <= tl && tr <= r) return t[v];
    int tm = (tl + tr) / 2;
    return max(qry(2 * v, tl, tm, l, r), qry(2 * v + 1, tm + 1, tr, l, r)) + lz[v];
}
int main() {
    int m; cin >> n >> m;
    vector<vector<pair<int, ll>>> fim(n + 1);
    for (int i = 0; i < m; i++) { int l, r; ll a; cin >> l >> r >> a; fim[r].push_back({l, a}); }
    t.assign(4 * (n + 1), 0); lz.assign(4 * (n + 1), 0);
    for (int i = 1; i <= n; i++) {
        add(1, 0, n, i, i, qry(1, 0, n, 0, i - 1));       // último '1' em i
        for (auto [l, a] : fim[i]) add(1, 0, n, l, i, a);
    }
    cout << max(0LL, qry(1, 0, n, 0, n)) << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
5 3
1 3 10
2 4 -10
3 5 10
```

saída `20`

Exemplo 2:

```text
3 4
1 3 100
1 1 -10
2 2 -20
3 3 -30
```

saída `90`

Exemplo 3:

```text
1 1
1 1 -10
```

saída `0`

Exemplo 4:

```text
1 5
1 1 1000000000
1 1 1000000000
1 1 1000000000
1 1 1000000000
1 1 1000000000
```

saída `5000000000`

Exemplo 5:

```text
6 8
5 5 3
1 1 10
1 6 -8
3 6 5
3 4 9
5 5 -2
1 3 -6
4 6 -7
```

saída `10`
