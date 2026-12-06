---
title: U — Grouping
summary: Submáscaras o(3^n). N coelhos (N ≤ 16) com afinidade a_ij.
status: done
complexity: O(3^N)
tags: dp, atcoder, submáscaras O(3^n), fase 3
---

**Fase 3 · submáscaras O(3^n)** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_u>

## Problema

N coelhos (N ≤ 16) com afinidade a_ij. Divida-os em grupos maximizando a soma das afinidades dentro dos grupos.

- [ ] Resolvi o U sem olhar a solução
- [ ] Refiz o U do zero uma semana depois

## Antes de abrir a solução

Iterar todas as submáscaras de todas as máscaras custa 3^N (cada bit: fora, no resto, no sub).

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[mask]` = melhor divisão de mask; `score[mask]` = afinidade se mask for um grupo.
```

```solucao
Dica 2 — a transição
`dp[mask] = max_{sub ⊆ mask, sub ≠ ∅} score[sub] + dp[mask ^ sub]`.

`dp[0] = 0`.
```

````solucao
Solução completa em C++ (O(3^N))
```cpp
// U - Grouping: dp[mask] = melhor divisão de "mask" em grupos. Itera submáscaras: O(3^N)
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    int n; cin >> n;
    vector<vector<ll>> a(n, vector<ll>(n));
    for (auto &r : a) for (auto &x : r) cin >> x;
    int F = 1 << n;
    vector<ll> score(F, 0), dp(F, 0);
    for (int mask = 1; mask < F; mask++) {                  // pontuação se "mask" for um grupo só
        int i = __builtin_ctz(mask); int rest = mask ^ (1 << i);
        score[mask] = score[rest];
        for (int j = 0; j < n; j++) if (rest >> j & 1) score[mask] += a[i][j];
    }
    for (int mask = 1; mask < F; mask++)
        for (int sub = mask; sub; sub = (sub - 1) & mask)   // sub = grupo que contém... qualquer
            dp[mask] = max(dp[mask], score[sub] + dp[mask ^ sub]);
    cout << dp[F - 1] << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3
0 10 20
10 0 -100
20 -100 0
```

saída `20`

Exemplo 2:

```text
2
0 -10
-10 0
```

saída `0`

Exemplo 3:

```text
4
0 1000000000 1000000000 1000000000
1000000000 0 1000000000 1000000000
1000000000 1000000000 0 -1
1000000000 1000000000 -1 0
```

saída `4999999999`
