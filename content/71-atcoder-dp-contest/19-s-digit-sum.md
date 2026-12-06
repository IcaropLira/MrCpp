---
title: S — Digit Sum
summary: DP de dígitos.
status: done
complexity: O(|K|·D·10)
tags: dp, atcoder, DP de dígitos, fase 3
---

Quantos inteiros em [1, K] (K com até 10⁴ dígitos) têm soma dos dígitos múltipla de D? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_s).

> Flag "ainda colado no limite" é o coração de toda DP de dígitos.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[pos][resto][tight]` = maneiras de completar a partir de pos.
```

```solucao
Transição
Escolha o dígito d (até K[pos] se tight); novo resto `(resto + d) % D`, tight continua só se d = K[pos].
```

```solucao
Base, ordem e resposta
No fim, conta 1 se resto = 0. Subtraia 1 (o número 0).
```

````solucao
Código em C++ · O(|K|·D·10)
```cpp
// S - Digit Sum: quantos x em [1, K] têm soma dos dígitos múltipla de D. K tem até 10^4 dígitos.
// dp[resto][tight]: percorre os dígitos de K da esquerda para a direita.
#include <bits/stdc++.h>
using namespace std;
const int MOD = 1e9 + 7;

int main() {
    string K; int D; cin >> K >> D;
    vector<array<long long, 2>> dp(D, {0, 0});              // [resto][1 = ainda colado no limite]
    dp[0][1] = 1;
    for (char ch : K) {
        int lim = ch - '0';
        vector<array<long long, 2>> nd(D, {0, 0});
        for (int r = 0; r < D; r++)
            for (int t = 0; t < 2; t++) if (dp[r][t])
                for (int d = 0; d <= (t ? lim : 9); d++) {
                    int nt = t && d == lim;
                    nd[(r + d) % D][nt] = (nd[(r + d) % D][nt] + dp[r][t]) % MOD;
                }
        dp = nd;
    }
    // conta [0, K] com resto 0; tira o 0
    cout << ((dp[0][0] + dp[0][1] - 1) % MOD + MOD) % MOD << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
30
4
```

Saída: `6`

**Exemplo 2**

```text
1000000009
1
```

Saída: `2`

**Exemplo 3**

```text
98765432109876543210
58
```

Saída: `635270834`
````
