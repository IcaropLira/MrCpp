---
title: X — Tower
summary: Ordenar por troca + mochila.
status: done
complexity: O(N·S)
tags: dp, atcoder, ordenar por troca + mochila, fase 4
---

N blocos com peso w, resistência s e valor v. Empilhe alguns de modo que cada bloco suporte o peso acima dele (≤ s). Maximize o valor. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_x).

> Para decidir a ordem, compare duas peças vizinhas e veja quando a troca não piora: s_i + w_i ≤ s_j + w_j.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[c]` = melhor valor com peso total c.
```

```solucao
Transição
Ordene por `s + w` crescente (argumento de troca); mochila 0/1 aceitando item só se `c ≤ s`: `dp[c + w] = max(dp[c] + v)`.
```

```solucao
Base, ordem e resposta
Resposta `max dp`.
```

````solucao
Código em C++ · O(N·S)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3
2 2 20
2 1 30
3 1 40
```

Saída: `50`

**Exemplo 2**

```text
4
1 2 10
3 1 10
2 4 10
1 6 10
```

Saída: `40`

**Exemplo 3**

```text
5
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
1 10000 1000000000
```

Saída: `5000000000`

**Exemplo 4**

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

Saída: `22`
````
