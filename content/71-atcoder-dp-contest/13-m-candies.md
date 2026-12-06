---
title: M — Candies
summary: Prefix sums na transição. Distribuir K doces entre N crianças, a criança i recebendo de 0 a a_i.
status: done
complexity: O(N·K)
tags: dp, atcoder, prefix sums na transição, fase 2
---

**Fase 2 · prefix sums na transição** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_m>

## Problema

Distribuir K doces entre N crianças, a criança i recebendo de 0 a a_i. Número de maneiras mod 10⁹+7.

- [ ] Resolvi o M sem olhar a solução
- [ ] Refiz o M do zero uma semana depois

## Antes de abrir a solução

Somatório de um intervalo de dp ⇒ prefix sum. O(N·K²) vira O(N·K).

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i][k]` = maneiras de dar k doces às i primeiras.
```

```solucao
Dica 2 — a transição
`dp[i][k] = Σ_{x=0}^{min(a_i,k)} dp[i−1][k − x]` — uma soma de intervalo, feita com prefixos.

`dp[0][0] = 1`.
```

````solucao
Solução completa em C++ (O(N·K))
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

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3 4
1 2 3
```

saída `5`

Exemplo 2:

```text
1 10
9
```

saída `0`

Exemplo 3:

```text
2 0
0 0
```

saída `1`

Exemplo 4:

```text
4 100000
100000 100000 100000 100000
```

saída `665683269`

## Confira

```quiz
{"perguntas": [{"p": "O que torna o Candies O(N·K) em vez de O(N·K²)?", "opcoes": ["Busca binária", "Somas de prefixo sobre a linha anterior", "Segment tree", "Bitset"], "certa": 1, "explicacao": "Cada dp[i][k] é soma de um intervalo contíguo da linha i−1."}]}
```
