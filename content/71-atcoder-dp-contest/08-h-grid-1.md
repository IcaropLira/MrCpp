---
title: H — Grid 1
summary: Grid.
status: done
complexity: O(H·W)
tags: dp, atcoder, grid, fase 2
---

Grade H×W com paredes `#`. Quantos caminhos (só direita/baixo) do canto superior esquerdo ao inferior direito, mod 10⁹+7? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_h).

> Some mod a cada passo.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][j]` = nº de caminhos até (i, j).
```

```solucao
Transição
`dp[i][j] = dp[i−1][j] + dp[i][j−1]` se a célula é livre, senão 0.
```

```solucao
Base, ordem e resposta
`dp[0][0] = 1`.
```

````solucao
Código em C++ · O(H·W)
```cpp
// H - Grid 1: caminhos só para direita/baixo, evitando '#'. dp[i][j] = dp[i-1][j] + dp[i][j-1]
#include <bits/stdc++.h>
using namespace std;
const int MOD = 1e9 + 7;

int main() {
    int H, W; cin >> H >> W;
    vector<string> a(H); for (auto &r : a) cin >> r;
    vector<vector<int>> dp(H, vector<int>(W, 0));
    dp[0][0] = 1;
    for (int i = 0; i < H; i++)
        for (int j = 0; j < W; j++) {
            if (a[i][j] == '#') { dp[i][j] = 0; continue; }
            if (i) dp[i][j] = (dp[i][j] + dp[i - 1][j]) % MOD;
            if (j) dp[i][j] = (dp[i][j] + dp[i][j - 1]) % MOD;
        }
    cout << dp[H - 1][W - 1] << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "grid", "grade": ["...#", ".#..", "...."]}
```

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3 4
...#
.#..
....
```

Saída: `3`

**Exemplo 2**

```text
5 2
..
#.
..
.#
..
```

Saída: `0`

**Exemplo 3**

```text
5 5
..#..
.....
#...#
.....
..#..
```

Saída: `24`

**Exemplo 4**

```text
20 20
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
....................
```

Saída: `345263555`
````
