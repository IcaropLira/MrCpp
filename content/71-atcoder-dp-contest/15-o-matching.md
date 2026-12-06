---
title: O — Matching
summary: Bitmask. N homens e N mulheres com matriz de compatibilidade.
status: done
complexity: O(N·2^N)
tags: dp, atcoder, bitmask, fase 3
---

**Fase 3 · bitmask** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_o>

## Problema

N homens e N mulheres com matriz de compatibilidade. Número de emparelhamentos perfeitos compatíveis, mod 10⁹+7 (N ≤ 21).

- [ ] Resolvi o O sem olhar a solução
- [ ] Refiz o O do zero uma semana depois

## Antes de abrir a solução

O índice do homem é implícito: é o número de bits ligados. Isso economiza uma dimensão.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[mask]` = maneiras de casar os primeiros popcount(mask) homens com as mulheres de mask.
```

```solucao
Dica 2 — a transição
Homem i = popcount(mask): para cada mulher j ∉ mask compatível, `dp[mask | 1<<j] += dp[mask]`.

`dp[0] = 1`; resposta `dp[2^N − 1]`.
```

````solucao
Solução completa em C++ (O(N·2^N))
```cpp
// O - Matching: bitmask. dp[mask] = maneiras de casar os primeiros popcount(mask) homens
// com o conjunto "mask" de mulheres. O(2^N · N)
#include <bits/stdc++.h>
using namespace std;
const int MOD = 1e9 + 7;

int main() {
    int n; cin >> n;
    vector<vector<int>> a(n, vector<int>(n));
    for (auto &r : a) for (auto &x : r) cin >> x;
    vector<int> dp(1 << n, 0);
    dp[0] = 1;
    for (int mask = 0; mask < (1 << n); mask++) {
        if (!dp[mask]) continue;
        int i = __builtin_popcount(mask);                   // próximo homem a casar
        if (i == n) continue;
        for (int j = 0; j < n; j++)
            if (a[i][j] && !(mask >> j & 1)) dp[mask | 1 << j] = (dp[mask | 1 << j] + dp[mask]) % MOD;
    }
    cout << dp[(1 << n) - 1] << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3
0 1 1
1 0 1
1 1 1
```

saída `3`

Exemplo 2:

```text
4
0 1 0 0
0 0 0 1
1 0 0 0
0 0 1 0
```

saída `1`

Exemplo 3:

```text
1
0
```

saída `0`
