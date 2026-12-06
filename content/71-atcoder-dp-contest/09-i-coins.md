---
title: I — Coins
summary: Probabilidade.
status: done
complexity: O(N²)
tags: dp, atcoder, probabilidade, fase 3
---

N moedas (N ímpar), a moeda i dá cara com probabilidade p_i. Probabilidade de sair mais caras que coroas. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_i).

> É a mochila de "quantas caras", com probabilidades em vez de contagens. Imprima com 10 casas.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][j]` = probabilidade de, nas i primeiras moedas, sair exatamente j caras.
```

```solucao
Transição
`dp[i][j] = dp[i−1][j−1]·p_i + dp[i−1][j]·(1 − p_i)`.
```

```solucao
Base, ordem e resposta
`dp[0][0] = 1`; resposta `Σ_{j > N/2} dp[N][j]`.
```

````solucao
Código em C++ · O(N²)
```cpp
// I - Coins: probabilidade de mais caras que coroas. dp[j] = prob. de j caras após i moedas
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<double> dp(n + 1, 0.0);
    dp[0] = 1.0;
    for (int i = 0; i < n; i++) {
        double p; cin >> p;
        for (int j = i + 1; j >= 0; j--)                     // decrescente: dp antigo à esquerda
            dp[j] = (j ? dp[j - 1] * p : 0.0) + dp[j] * (1 - p);
    }
    double ans = 0;
    for (int j = n / 2 + 1; j <= n; j++) ans += dp[j];
    printf("%.10f\n", ans);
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
0.30 0.60 0.80
```

Saída: `0.612`

**Exemplo 2**

```text
1
0.50
```

Saída: `0.5`

**Exemplo 3**

```text
5
0.42 0.01 0.42 0.99 0.42
```

Saída: `0.3821815872`
````
