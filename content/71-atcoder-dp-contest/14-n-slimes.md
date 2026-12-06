---
title: N — Slimes
summary: Intervalos. N slimes em fila com tamanhos a; juntar dois vizinhos custa a soma dos tamanhos.
status: done
complexity: O(N³)
tags: dp, atcoder, intervalos, fase 2
---

**Fase 2 · intervalos** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_n>

## Problema

N slimes em fila com tamanhos a; juntar dois vizinhos custa a soma dos tamanhos. Custo mínimo para juntar todos.

- [ ] Resolvi o N sem olhar a solução
- [ ] Refiz o N do zero uma semana depois

## Antes de abrir a solução

A última fusão divide o intervalo em duas partes independentes. Knuth leva a O(N²).

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[l][r]` = custo mínimo para juntar a[l..r] num só.
```

```solucao
Dica 2 — a transição
`dp[l][r] = min_{l≤m<r} dp[l][m] + dp[m+1][r] + soma(l, r)`.

`dp[i][i] = 0`; tamanho crescente.
```

````solucao
Solução completa em C++ (O(N³))
```cpp
// N - Slimes: DP de intervalos. dp[l][r] = custo mínimo para juntar a[l..r] em um só
// dp[l][r] = min_{l<=m<r} dp[l][m] + dp[m+1][r] + soma(l, r)
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) { long long x; cin >> x; pre[i + 1] = pre[i] + x; }
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 2; len <= n; len++)
        for (int l = 0; l + len - 1 < n; l++) {
            int r = l + len - 1;
            dp[l][r] = LLONG_MAX;
            for (int m = l; m < r; m++) dp[l][r] = min(dp[l][r], dp[l][m] + dp[m + 1][r]);
            dp[l][r] += pre[r + 1] - pre[l];                // a última junção custa a soma toda
        }
    cout << dp[0][n - 1] << '\n';
}
```
````

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "intervalos", "a": [10, 20, 30, 40]}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
4
10 20 30 40
```

saída `190`

Exemplo 2:

```text
5
10 10 10 10 10
```

saída `120`

Exemplo 3:

```text
3
1000000000 1000000000 1000000000
```

saída `5000000000`

Exemplo 4:

```text
6
7 6 8 6 1 1
```

saída `68`
