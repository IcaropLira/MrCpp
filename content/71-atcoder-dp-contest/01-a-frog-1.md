---
title: A — Frog 1
summary: Prefixo linear. N pedras com alturas h; o sapo começa na 1 e pula para i+1 ou i+2 pagando |h_i − h_j|.
status: done
complexity: O(N)
tags: dp, atcoder, prefixo linear, fase 1
---

**Fase 1 · prefixo linear** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_a>

## Problema

N pedras com alturas h; o sapo começa na 1 e pula para i+1 ou i+2 pagando |h_i − h_j|. Qual o custo mínimo até a pedra N?

- [ ] Resolvi o A sem olhar a solução
- [ ] Refiz o A do zero uma semana depois

## Antes de abrir a solução

Pergunte "de onde eu posso ter vindo para chegar em i?" — só há duas pedras possíveis.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i]` = custo mínimo para chegar na pedra i.
```

```solucao
Dica 2 — a transição
A última decisão é o último pulo: `dp[i] = min(dp[i−1] + |h_i − h_{i−1}|, dp[i−2] + |h_i − h_{i−2}|)`.

`dp[1] = 0`; resposta `dp[N]`.
```

````solucao
Solução completa em C++ (O(N))
```cpp
// A - Frog 1: dp[i] = custo mínimo para chegar na pedra i
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> h(n); for (auto &x : h) cin >> x;
    vector<int> dp(n, INT_MAX);
    dp[0] = 0;                                              // base: já começa na pedra 0
    for (int i = 1; i < n; i++) {
        dp[i] = dp[i - 1] + abs(h[i] - h[i - 1]);           // veio de i-1
        if (i >= 2) dp[i] = min(dp[i], dp[i - 2] + abs(h[i] - h[i - 2])); // ou de i-2
    }
    cout << dp[n - 1] << '\n';
}
```
````

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 20], "k": 2}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
4
10 30 40 20
```

saída `30`

Exemplo 2:

```text
2
10 10
```

saída `0`

Exemplo 3:

```text
6
30 10 60 10 60 50
```

saída `40`

## Confira

```quiz
{"perguntas": [{"p": "Qual é a complexidade se o sapo pudesse pular até K pedras (problema B)?", "opcoes": ["O(N)", "O(N·K)", "O(N²)", "O(K²)"], "certa": 1, "explicacao": "Cada um dos N estados olha K anteriores."}]}
```
