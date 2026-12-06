---
title: N — Slimes
summary: Intervalos.
status: done
complexity: O(N³)
tags: dp, atcoder, intervalos, fase 2
---

N slimes em fila com tamanhos a; juntar dois vizinhos custa a soma dos tamanhos. Custo mínimo para juntar todos. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_n).

> A última fusão divide o intervalo em duas partes independentes. Knuth leva a O(N²).

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[l][r]` = custo mínimo para juntar a[l..r] num só.
```

```solucao
Transição
`dp[l][r] = min_{l≤m<r} dp[l][m] + dp[m+1][r] + soma(l, r)`.
```

```solucao
Base, ordem e resposta
`dp[i][i] = 0`; tamanho crescente.
```

````solucao
Código em C++ · O(N³)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "intervalos", "a": [10, 20, 30, 40]}
```

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
4
10 20 30 40
```

Saída: `190`

**Exemplo 2**

```text
5
10 10 10 10 10
```

Saída: `120`

**Exemplo 3**

```text
3
1000000000 1000000000 1000000000
```

Saída: `5000000000`

**Exemplo 4**

```text
6
7 6 8 6 1 1
```

Saída: `68`
````
