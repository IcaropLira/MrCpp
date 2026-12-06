---
title: A — Frog 1
summary: Prefixo linear.
status: done
complexity: O(N)
tags: dp, atcoder, prefixo linear, fase 1
---

N pedras com alturas h; o sapo começa na 1 e pula para i+1 ou i+2 pagando |h_i − h_j|. Qual o custo mínimo até a pedra N? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_a).

> Pergunte "de onde eu posso ter vindo para chegar em i?" — só há duas pedras possíveis.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i]` = custo mínimo para chegar na pedra i.
```

```solucao
Transição
A última decisão é o último pulo: `dp[i] = min(dp[i−1] + |h_i − h_{i−1}|, dp[i−2] + |h_i − h_{i−2}|)`.
```

```solucao
Base, ordem e resposta
`dp[1] = 0`; resposta `dp[N]`.
```

````solucao
Código em C++ · O(N)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 20], "k": 2}
```

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
4
10 30 40 20
```

Saída: `30`

**Exemplo 2**

```text
2
10 10
```

Saída: `0`

**Exemplo 3**

```text
6
30 10 60 10 60 50
```

Saída: `40`
````

```quiz
{"titulo": "Confira", "perguntas": [{"p": "Qual é a complexidade se o sapo pudesse pular até K pedras (problema B)?", "opcoes": ["O(N)", "O(N·K)", "O(N²)", "O(K²)"], "certa": 1, "explicacao": "Cada um dos N estados olha K anteriores."}]}
```
