---
title: Y — Grid 2
summary: Combinatória + inclusão-exclusão.
status: done
complexity: O(N²)
tags: dp, atcoder, combinatória + inclusão-exclusão, fase 4
---

Grade H×W gigante (10⁵) com N ≤ 3000 paredes. Caminhos (direita/baixo) do canto ao canto, mod 10⁹+7. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_y).

> DP sobre os obstáculos, não sobre a grade. Fatoriais e inversos pré-calculados.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i]` = caminhos do início até a parede i sem passar por outra parede.
```

```solucao
Transição
`dp[i] = C(início→i) − Σ_{j antes de i} dp[j] · C(j→i)`, com `C = binomial`.
```

```solucao
Base, ordem e resposta
Trate o destino como parede N+1.
```

````solucao
Código em C++ · O(N²)
```cpp
// Y - Grid 2: grade enorme, poucas paredes. f[i] = caminhos até a parede i SEM passar por outra parede
// f[i] = C(até i) − Σ_{j antes de i} f[j] · C(j -> i). Trata o destino como "parede" final.
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll MOD = 1e9 + 7;
ll pw(ll b, ll e) { ll r = 1; b %= MOD; for (; e; e >>= 1, b = b * b % MOD) if (e & 1) r = r * b % MOD; return r; }

int main() {
    int H, W, N; cin >> H >> W >> N;
    vector<pair<int, int>> p(N);
    for (auto &[r, c] : p) cin >> r >> c;
    sort(p.begin(), p.end());
    p.push_back({H, W});
    int L = H + W;
    vector<ll> f(L + 1), inv(L + 1);
    f[0] = 1; for (int i = 1; i <= L; i++) f[i] = f[i - 1] * i % MOD;
    inv[L] = pw(f[L], MOD - 2); for (int i = L; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto C = [&](int dr, int dc) { return dr < 0 || dc < 0 ? 0 : f[dr + dc] * inv[dr] % MOD * inv[dc] % MOD; };
    vector<ll> g(N + 1);
    for (int i = 0; i <= N; i++) {
        auto [r, c] = p[i];
        g[i] = C(r - 1, c - 1);
        for (int j = 0; j < i; j++)
            g[i] = (g[i] - g[j] * C(r - p[j].first, c - p[j].second) % MOD + MOD) % MOD;
    }
    cout << g[N] << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3 4 2
2 2
1 4
```

Saída: `3`

**Exemplo 2**

```text
5 2 2
2 1
4 2
```

Saída: `0`

**Exemplo 3**

```text
5 5 4
3 1
3 5
1 3
5 3
```

Saída: `24`

**Exemplo 4**

```text
100000 100000 1
50000 50000
```

Saída: `123445622`
````
