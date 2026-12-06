---
title: S — Digit Sum
summary: Dp de dígitos. Quantos inteiros em [1, K] (K com até 10⁴ dígitos) têm soma dos dígitos múltipla de D?.
status: done
complexity: O(|K|·D·10)
tags: dp, atcoder, DP de dígitos, fase 3
---

**Fase 3 · DP de dígitos** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_s>

## Problema

Quantos inteiros em [1, K] (K com até 10⁴ dígitos) têm soma dos dígitos múltipla de D?

- [ ] Resolvi o S sem olhar a solução
- [ ] Refiz o S do zero uma semana depois

## Antes de abrir a solução

Flag "ainda colado no limite" é o coração de toda DP de dígitos.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[pos][resto][tight]` = maneiras de completar a partir de pos.
```

```solucao
Dica 2 — a transição
Escolha o dígito d (até K[pos] se tight); novo resto `(resto + d) % D`, tight continua só se d = K[pos].

No fim, conta 1 se resto = 0. Subtraia 1 (o número 0).
```

````solucao
Solução completa em C++ (O(|K|·D·10))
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

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
30
4
```

saída `6`

Exemplo 2:

```text
1000000009
1
```

saída `2`

Exemplo 3:

```text
98765432109876543210
58
```

saída `635270834`
