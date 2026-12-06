---
title: X — Tower
summary: Ordenar por troca + mochila. N blocos com peso w, resistência s e valor v.
status: done
complexity: O(N·S)
tags: dp, atcoder, ordenar por troca + mochila, fase 4
---

**Fase 4 · ordenar por troca + mochila** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_x>

## Problema

N blocos com peso w, resistência s e valor v. Empilhe alguns de modo que cada bloco suporte o peso acima dele (≤ s). Maximize o valor.

- [ ] Resolvi o X sem olhar a solução
- [ ] Refiz o X do zero uma semana depois

## Antes de abrir a solução

Para decidir a ordem, compare duas peças vizinhas e veja quando a troca não piora: s_i + w_i ≤ s_j + w_j.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[c]` = melhor valor com peso total c.
```

```solucao
Dica 2 — a transição
Ordene por `s + w` crescente (argumento de troca); mochila 0/1 aceitando item só se `c ≤ s`: `dp[c + w] = max(dp[c] + v)`.

Resposta `max dp`.
```

````solucao
Solução completa em C++ (O(N·S))
```cpp
// X - Tower: ordenar por s + w (argumento de troca) e fazer mochila em "carga que ainda aguento".
// dp[c] = melhor valor com peso total exatamente c empilhado ACIMA do próximo bloco.
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    int n; cin >> n;
    vector<array<ll, 3>> b(n);                               // (w, s, v)
    for (auto &[w, s, v] : b) cin >> w >> s >> v;
    sort(b.begin(), b.end(), [](auto &x, auto &y) { return x[0] + x[1] < y[0] + y[1]; });
    const int C = 20001;                                     // w + s <= 2e4
    vector<ll> dp(C + 1, -1); dp[0] = 0;
    for (auto [w, s, v] : b)                                 // construímos de CIMA para baixo
        for (int c = min<ll>(s, C - w); c >= 0; c--)         // peso acima dele <= s
            if (dp[c] >= 0) dp[c + w] = max(dp[c + w], dp[c] + v);
    cout << *max_element(dp.begin(), dp.end()) << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3
2 2 20
2 1 30
3 1 40
```

saída `50`

Exemplo 2:

```text
4
1 2 10
3 1 10
2 4 10
1 6 10
```

saída `40`

Exemplo 3:

```text
5
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
```

saída `5000000000`

Exemplo 4:

```text
8
9 5 7
6 2 7
5 7 3
7 8 8
1 9 6
3 3 3
4 1 7
4 5 5
```

saída `22`
