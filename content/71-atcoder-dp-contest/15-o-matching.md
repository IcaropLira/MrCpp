---
title: O — Matching
summary: Bitmask.
status: done
complexity: O(N·2^N)
tags: dp, atcoder, bitmask, fase 3
---

N homens e N mulheres com matriz de compatibilidade. Número de emparelhamentos perfeitos compatíveis, mod 10⁹+7 (N ≤ 21). [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_o).

> O índice do homem é implícito: é o número de bits ligados. Isso economiza uma dimensão.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[mask]` = maneiras de casar os primeiros popcount(mask) homens com as mulheres de mask.
```

```solucao
Transição
Homem i = popcount(mask): para cada mulher j ∉ mask compatível, `dp[mask | 1<<j] += dp[mask]`.
```

```solucao
Base, ordem e resposta
`dp[0] = 1`; resposta `dp[2^N − 1]`.
```

````solucao
Código em C++ · O(N·2^N)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
3
0 1 1
1 0 1
1 1 1
```

Saída: `3`

**Exemplo 2**

```text
4
0 1 0 0
0 0 0 1
1 0 0 0
0 0 1 0
```

Saída: `1`

**Exemplo 3**

```text
1
0
```

Saída: `0`
````
