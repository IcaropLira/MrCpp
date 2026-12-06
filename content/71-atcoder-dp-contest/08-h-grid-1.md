---
title: H — Grid 1
summary: Grid. Grade H×W com paredes `#`.
status: done
complexity: O(H·W)
tags: dp, atcoder, grid, fase 2
---

**Fase 2 · grid** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_h>

## Problema

Grade H×W com paredes `#`. Quantos caminhos (só direita/baixo) do canto superior esquerdo ao inferior direito, mod 10⁹+7?

- [ ] Resolvi o H sem olhar a solução
- [ ] Refiz o H do zero uma semana depois

## Antes de abrir a solução

Some mod a cada passo.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i][j]` = nº de caminhos até (i, j).
```

```solucao
Dica 2 — a transição
`dp[i][j] = dp[i−1][j] + dp[i][j−1]` se a célula é livre, senão 0.

`dp[0][0] = 1`.
```

````solucao
Solução completa em C++ (O(H·W))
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

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "grid", "grade": ["...#", ".#..", "...."]}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3 4
...#
.#..
....
```

saída `3`

Exemplo 2:

```text
5 2
..
#.
..
.#
..
```

saída `0`

Exemplo 3:

```text
5 5
..#..
.....
#...#
.....
..#..
```

saída `24`

Exemplo 4:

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

saída `345263555`
