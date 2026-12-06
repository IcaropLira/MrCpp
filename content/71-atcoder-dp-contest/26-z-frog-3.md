---
title: Z — Frog 3
summary: Convex Hull Trick.
status: done
complexity: O(N)
tags: dp, atcoder, Convex Hull Trick, fase 4
---

Frog com alturas crescentes; pular de j para i custa (h_i − h_j)² + C. Custo mínimo até N. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_z).

> Expanda o quadrado: o termo cruzado h_j·h_i é a assinatura do CHT.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i]` = custo mínimo até i.
```

```solucao
Transição
`dp[i] = min_j (−2h_j)·h_i + (dp[j] + h_j²) + h_i² + C` — mínimo de retas `m_j·x + b_j` em x = h_i.
```

```solucao
Base, ordem e resposta
Inclinações decrescem e consultas crescem: deque (CHT monotônico).
```

````solucao
Código em C++ · O(N)
```cpp
// Z - Frog 3: dp[i] = min_j dp[j] + (h_i − h_j)² + C
// Expandindo: = h_i² + C + min_j ( −2h_j · h_i + dp[j] + h_j² )  -> retas y = m·x + b, consulta em x = h_i
// Inclinações −2h_j DECRESCENTES e consultas CRESCENTES -> Convex Hull Trick com deque, O(N).
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using i128 = __int128;
struct L { ll m, b; ll at(ll x) const { return m * x + b; } };
bool inutil(const L &a, const L &b, const L &c) {           // b nunca é mínimo entre a e c
    return (i128)(c.b - a.b) * (a.m - b.m) <= (i128)(b.b - a.b) * (a.m - c.m);
}

int main() {
    int n; ll C; cin >> n >> C;
    vector<ll> h(n); for (auto &x : h) cin >> x;
    deque<L> hull;
    ll dp = 0;
    hull.push_back({-2 * h[0], h[0] * h[0]});               // dp[0] = 0
    for (int i = 1; i < n; i++) {
        while (hull.size() >= 2 && hull[1].at(h[i]) <= hull[0].at(h[i])) hull.pop_front();
        dp = hull[0].at(h[i]) + h[i] * h[i] + C;
        L nl = {-2 * h[i], dp + h[i] * h[i]};
        while (hull.size() >= 2 && inutil(hull[hull.size() - 2], hull.back(), nl)) hull.pop_back();
        hull.push_back(nl);
    }
    cout << dp << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "cht", "retas": [[-2, 1], [-4, 6], [-6, 13], [-8, 25]]}
```

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
5 6
1 2 3 4 5
```

Saída: `20`

**Exemplo 2**

```text
2 1000000000000
500000 1000000
```

Saída: `1250000000000`

**Exemplo 3**

```text
8 5
1 3 4 5 10 11 12 13
```

Saída: `62`
````

```quiz
{"titulo": "Confira", "perguntas": [{"p": "Em dp[i] = min_j dp[j] + (h_i − h_j)², o que vira a inclinação da reta j?", "opcoes": ["h_j²", "−2·h_j", "dp[j]", "h_i"], "certa": 1, "explicacao": "Expandindo: (dp[j] + h_j²) + (−2h_j)·h_i + h_i². A parte que multiplica h_i é a inclinação."}]}
```
