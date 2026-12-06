---
title: E — Knapsack 2
summary: Troca de dimensão. Mesma mochila, mas W ≤ 10⁹ e cada valor v_i ≤ 10³ (N ≤ 100).
status: done
complexity: O(N·ΣV)
tags: dp, atcoder, troca de dimensão, fase 2
---

**Fase 2 · troca de dimensão** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_e>

## Problema

Mesma mochila, mas W ≤ 10⁹ e cada valor v_i ≤ 10³ (N ≤ 100).

- [ ] Resolvi o E sem olhar a solução
- [ ] Refiz o E do zero uma semana depois

## Antes de abrir a solução

Quando uma dimensão é grande demais, troque o papel de valor e índice. ΣV ≤ 10⁵.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[v]` = menor peso para obter valor exatamente v.
```

```solucao
Dica 2 — a transição
`dp[v] = min(dp[v], dp[v − v_i] + w_i)` com v decrescente.

`dp[0] = 0`, resto ∞; resposta = maior v com `dp[v] ≤ W`.
```

````solucao
Solução completa em C++ (O(N·ΣV))
```cpp
// E - Knapsack 2: W até 1e9 mas valores pequenos -> TROCA a dimensão
// dp[v] = menor peso para obter valor exatamente v (Σv <= 1e5)
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; long long W; cin >> n >> W;
    vector<long long> w(n); vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];
    int V = accumulate(v.begin(), v.end(), 0);
    const long long INF = LLONG_MAX / 2;
    vector<long long> dp(V + 1, INF);
    dp[0] = 0;
    for (int i = 0; i < n; i++)
        for (int s = V; s >= v[i]; s--) dp[s] = min(dp[s], dp[s - v[i]] + w[i]);
    int ans = 0;
    for (int s = 0; s <= V; s++) if (dp[s] <= W) ans = s;   // maior valor que cabe
    cout << ans << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3 8
3 30
4 50
5 60
```

saída `90`

Exemplo 2:

```text
1 1000000000
1000000000 10
```

saída `10`

Exemplo 3:

```text
6 15
6 5
5 6
6 4
6 6
3 5
7 2
```

saída `17`

## Confira

```quiz
{"perguntas": [{"p": "Qual sinal no enunciado sugere trocar dp[peso] por dp[valor]?", "opcoes": ["N pequeno", "W enorme e valores pequenos", "Pesos negativos", "Valores reais"], "certa": 1, "explicacao": "A tabela precisa ser indexada pela grandeza pequena."}]}
```
