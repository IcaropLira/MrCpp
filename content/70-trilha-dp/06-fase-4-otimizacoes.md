---
title: Fase 4 — Otimizações
summary: A recorrência está certa mas é lenta. Cada otimização deixa uma assinatura na fórmula — aprenda a reconhecê-la de olho.
status: done
complexity: 6–8 semanas
tags: dp, estudo, cht, li chao, divide and conquer, knuth, aliens, sos, otimização, fase 4
---

Você já acha a recorrência; agora ela não passa no tempo. Cada técnica tem uma **assinatura** na fórmula. O treino desta fase é bater o olho na recorrência e saber qual usar.

| Se a recorrência é… | use | ganho |
|---|---|---|
| soma de `dp[j]` num intervalo de j | somas de prefixo | O(nk) → O(n) |
| máximo de `dp[j]` com uma condição de ordem (`a_j < a_i`) | BIT ou segtree | O(n²) → O(n log n) |
| mínimo de `dp[j]` numa janela [i−k, i) | fila monotônica | O(nk) → O(n) |
| `min_j (m_j·x_i + b_j)` | Convex Hull Trick / Li Chao | O(n²) → O(n) ou O(n log n) |
| `dp[k][i] = min_{j<i} dp[k−1][j] + C(j, i)`, opt monótono | Divide & Conquer | O(kn²) → O(kn log n) |
| `dp[l][r] = min_m dp[l][m] + dp[m+1][r] + C(l, r)` | Knuth | O(n³) → O(n²) |
| "exatamente k grupos", resposta convexa em k | Aliens (WQS) | some a dimensão k |
| `f[mask] = Σ a[sub]`, sub ⊆ mask | SOS DP | O(3ⁿ) → O(n·2ⁿ) |
| transição linear fixa, n até 10¹⁸ | exponenciação de matriz | O(s³ log n) |
| mochila só de sim/não | bitset | ÷ 64 |

## Convex Hull Trick

Expanda o quadrado: `dp[j] + (s_i − s_j)²` vira `(dp[j] + s_j²) − 2s_j·s_i + s_i²`. O termo cruzado `s_j·s_i` é a assinatura: cada j vira uma **reta** de inclinação `−2s_j`, e `dp[i]` é o mínimo dessas retas em `x = s_i`. Arraste a consulta; as retas tracejadas nunca são o mínimo e o deque as descarta.

```viz
{"tipo": "cht", "retas": [[3, -2], [1, 4], [-1, 9], [0.5, 6], [-2, 17]]}
```

```cpp
// mínimo; inclinações decrescentes na inserção e consultas x crescentes
struct Line { long long m, b; long long at(long long x) const { return m * x + b; } };
deque<Line> hull;
bool bad(const Line& a, const Line& b, const Line& c) {
    return (__int128)(c.b - a.b) * (a.m - b.m) <= (__int128)(b.b - a.b) * (a.m - c.m);
}
void add(Line l) {
    while (hull.size() >= 2 && bad(hull[hull.size() - 2], hull.back(), l)) hull.pop_back();
    hull.push_back(l);
}
long long query(long long x) {
    while (hull.size() >= 2 && hull[0].at(x) >= hull[1].at(x)) hull.pop_front();
    return hull[0].at(x);
}
```

Sem monotonicidade nas consultas, use busca binária no envelope ou a [Li Chao tree](/dp-avancada/convex-hull-trick).

## Divide & Conquer e Knuth

Os dois dependem de o ponto ótimo `opt` andar sempre para o mesmo lado. Isso vale quando o custo satisfaz a **desigualdade quadrangular**: `C(a, c) + C(b, d) ≤ C(a, d) + C(b, c)` para a ≤ b ≤ c ≤ d.

> Na prova, não prove: escreva a DP lenta, imprima a tabela `opt` e veja se ela é monótona.

```cpp
void solve(int l, int r, int optl, int optr) {           // calcula cur[l..r]
    if (l > r) return;
    int m = (l + r) / 2; pair<long long, int> best = {LLONG_MAX, -1};
    for (int j = optl; j <= min(m, optr); j++) best = min(best, {prv[j] + C(j, m), j});
    cur[m] = best.first;
    solve(l, m - 1, optl, best.second);
    solve(m + 1, r, best.second, optr);
}
```

Knuth restringe `opt[l][r−1] ≤ opt[l][r] ≤ opt[l+1][r]`; veja o [template](/complementos-dp/knuth).

## Aliens trick

Com "exatamente k grupos" e resposta convexa em k, cobre uma multa λ por grupo, resolva sem a dimensão k e faça busca binária em λ até a solução ótima usar k grupos. [Template](/complementos-dp/aliens-trick).

## Exemplos

```solucao
Frog 3: dp[i] = min_j dp[j] + (h_i − h_j)² + C, alturas crescentes
Reta j: `m = −2h_j`, `b = dp[j] + h_j²`, e `dp[i] = min(m·h_i + b) + h_i² + C`. As inclinações caem e as consultas crescem: deque, O(n). Use `__int128` ao comparar retas.
```

```solucao
Janela: dp[i] = a_i + min_{i−k ≤ j < i} dp[j]
Deque de índices com dp crescente. Ao entrar j, tire do fim quem tem dp ≥ dp[j]; antes de consultar, tire da frente quem saiu da janela. A frente é o mínimo. O(n). É a forma de cada camada do CF 1077F2.
```

Sempre guarde a versão O(n²) para um **stress test** contra a otimizada — e mantenha um template limpo e testado de cada técnica.

## Problemas

- [ ] [Q — Flowers](/atcoder-dp-contest/q-flowers)
- [ ] [W — Intervals](/atcoder-dp-contest/w-intervals)
- [ ] [X — Tower](/atcoder-dp-contest/x-tower)
- [ ] [Y — Grid 2](/atcoder-dp-contest/y-grid-2)
- [ ] [Z — Frog 3](/atcoder-dp-contest/z-frog-3)
- [ ] [Projects](https://cses.fi/problemset/task/1140) — DP + busca binária
- [ ] [Monster Game I](https://cses.fi/problemset/task/2084) — CHT monotônico
- [ ] [Monster Game II](https://cses.fi/problemset/task/2085) — CHT sem monotonicidade
- [ ] [Subarray Squares](https://cses.fi/problemset/task/2086) — D&C
- [ ] [Houses and Schools](https://cses.fi/problemset/task/2087) — D&C
- [ ] [Knuth Division](https://cses.fi/problemset/task/2088) — Knuth
- [ ] [Bit Problem](https://cses.fi/problemset/task/1654) — SOS
- [ ] [1077F2 Pictures with Kittens](https://codeforces.com/problemset/problem/1077/F2) — fila monotônica
- [ ] [755F PolandBall and Gifts](https://codeforces.com/problemset/problem/755/F) — bitset
- [ ] [319C Kalila and Dimna](https://codeforces.com/problemset/problem/319/C) — CHT
- [ ] [1083E The Fair Nut and Rectangles](https://codeforces.com/problemset/problem/1083/E) — CHT
- [ ] [631E Product Sum](https://codeforces.com/problemset/problem/631/E) — CHT / Li Chao
- [ ] [APIO 2010 Commando](https://oj.uz) — CHT
- [ ] [APIO 2014 Split the Sequence](https://oj.uz) — CHT
- [ ] [321E Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E) — D&C
- [ ] [868F Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F) — D&C com custo estilo Mo
- [ ] [833B The Bakery](https://codeforces.com/problemset/problem/833/B) — D&C ou segtree
- [ ] UVa 10003 Cutting Sticks — Knuth
- [ ] [739E Gosha is hunting](https://codeforces.com/problemset/problem/739/E) — Aliens
- [ ] [IOI 2016 Aliens](https://oj.uz) — o problema que deu nome à técnica
- [ ] [165E Compatible Numbers](https://codeforces.com/problemset/problem/165/E) — SOS
- [ ] [449D Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D) — SOS + inclusão-exclusão
- [ ] [383E Vowels](https://codeforces.com/problemset/problem/383/E) — SOS + inclusão-exclusão

```quiz
{"titulo": "Reconheça a otimização", "perguntas": [
 {"p": "dp[i] = min_{j<i} dp[j] + a_j · b_i", "opcoes": ["Somas de prefixo", "Convex Hull Trick", "Knuth", "SOS"], "certa": 1, "explicacao": "Reta de inclinação a_j e intercepto dp[j], consultada em x = b_i."},
 {"p": "dp[i] = max{dp[j] : j < i, a_j < a_i} + w_i", "opcoes": ["BIT de máximo indexada por a", "Fila monotônica", "Matriz", "Aliens"], "certa": 0, "explicacao": "Condição de ordem sobre a: consulta de prefixo numa BIT comprimida."},
 {"p": "dp[i] = min_{i−k ≤ j < i} dp[j] + c_i", "opcoes": ["CHT", "Fila monotônica", "D&C", "Bitset"], "certa": 1, "explicacao": "Mínimo numa janela que desliza."},
 {"p": "dp[l][r] = min_m dp[l][m] + dp[m+1][r] + soma(l, r)", "opcoes": ["Knuth", "CHT", "SOS", "Somas de prefixo"], "certa": 0, "explicacao": "Intervalos com custo quadrangular: opt[l][r−1] ≤ opt[l][r] ≤ opt[l+1][r]."},
 {"p": "Exatamente k blocos, resposta convexa em k, n e k até 10⁵.", "opcoes": ["D&C por camada", "Aliens trick", "Bitmask", "Matriz"], "certa": 1, "explicacao": "A multa λ por bloco elimina a dimensão k."},
 {"p": "Para cada mask, somar a[sub] sobre as submáscaras, n = 20.", "opcoes": ["Percorrer submáscaras (3ⁿ)", "SOS DP (n·2ⁿ)", "Segtree", "CHT"], "certa": 1, "explicacao": "3²⁰ ≈ 3,5·10⁹; SOS faz 20·2²⁰ ≈ 2·10⁷."}
]}
```
