---
title: M — Candies
summary: Prefix sums na transição.
status: done
complexity: O(N·K)
tags: dp, atcoder, prefix sums na transição, fase 2
---

Distribuir K doces entre N crianças, a criança i recebendo de 0 a a_i. Número de maneiras mod 10⁹+7. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_m).

> Somatório de um intervalo de dp ⇒ prefix sum. O(N·K²) vira O(N·K).

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][k]` = maneiras de dar k doces às i primeiras.
```

```solucao
Transição
`dp[i][k] = Σ_{x=0}^{min(a_i,k)} dp[i−1][k − x]` — uma soma de intervalo, feita com prefixos.
```

```solucao
Base, ordem e resposta
`dp[0][0] = 1`.
```

````solucao
Código em C++ · O(N·K)
```cpp
// M - Candies: dp[j] = Σ dp_ant[j−a_i .. j] -> soma de janela com prefixo. O(N·K)
#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1e9 + 7;

int main() {
    int n, k; cin >> n >> k;
    vector<long long> dp(k + 1, 0), pre(k + 2);
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        int a; cin >> a;
        pre[0] = 0;
        for (int j = 0; j <= k; j++) pre[j + 1] = (pre[j] + dp[j]) % MOD;
        for (int j = 0; j <= k; j++) dp[j] = (pre[j + 1] - pre[max(0, j - a)] + MOD) % MOD;
    }
    cout << dp[k] << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3 4
1 2 3
```

Saída: `5`

**Exemplo 2**

```text
1 10
9
```

Saída: `0`

**Exemplo 3**

```text
2 0
0 0
```

Saída: `1`

**Exemplo 4**

```text
4 100000
100000 100000 100000 100000
```

Saída: `665683269`
````

```quiz
{"titulo": "Confira", "perguntas": [{"p": "O que torna o Candies O(N·K) em vez de O(N·K²)?", "opcoes": ["Busca binária", "Somas de prefixo sobre a linha anterior", "Segment tree", "Bitset"], "certa": 1, "explicacao": "Cada dp[i][k] é soma de um intervalo contíguo da linha i−1."}]}
```
