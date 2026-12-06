---
title: Fase 4 — Otimizações
summary: Reconheça a assinatura na recorrência — prefix sums, BIT/segtree, fila monotônica, CHT/Li Chao, D&C, Knuth, Aliens, SOS, matriz e bitset.
status: done
complexity: 6–8 semanas
tags: dp, estudo, cht, li chao, divide and conquer, knuth, aliens, sos, otimização, fase 4
---

Você já acha a recorrência certa; agora ela é lenta demais. Cada otimização tem uma **assinatura** na fórmula. Treine reconhecê-la só de olhar a recorrência.

## Tabela de assinaturas

| Técnica | Assinatura da recorrência | Antes → depois |
|---|---|---|
| Prefix sums | `dp[i] = Σ dp[j]` para j num intervalo | O(nk) → O(n) |
| BIT / segtree | `dp[i] = max dp[j]` com j satisfazendo uma condição de ordem (`a_j < a_i`) | O(n²) → O(n log n) |
| Fila monotônica | `dp[i] = min dp[j]` numa janela deslizante [i−k, i) | O(nk) → O(n) |
| Convex Hull Trick / Li Chao | `dp[i] = min_j (m_j · x_i + b_j)`: retas indexadas por j | O(n²) → O(n) ou O(n log n) |
| Divide & Conquer | `dp[k][i] = min_{j<i} dp[k−1][j] + C(j, i)`, opt monótono | O(kn²) → O(kn log n) |
| Knuth | `dp[l][r] = min_m dp[l][m] + dp[m+1][r] + C(l, r)`, `opt[l][r−1] ≤ opt[l][r] ≤ opt[l+1][r]` | O(n³) → O(n²) |
| Aliens / WQS / Lagrange | "exatamente k grupos" e a resposta é convexa em k | tira a dimensão k: × log C |
| SOS DP | `f[mask] = Σ a[sub]` para todo sub ⊆ mask | O(3ⁿ) → O(n·2ⁿ) |
| Exponenciação de matriz | transição linear fixa, n até 10¹⁸ | O(n·s²) → O(s³ log n) |
| Bitset | subset sum ou mochila booleana | O(nW) → O(nW/64) |

## Convex Hull Trick

Expanda o produto: `dp[j] + (s_i − s_j)²` vira `(dp[j] + s_j²) − 2·s_j·s_i + s_i²`. O termo cruzado `s_j · s_i` é o sinal de CHT: cada j vira uma **reta** de inclinação `−2s_j` e intercepto `dp[j] + s_j²`, e `dp[i]` é o mínimo dessas retas no ponto `x = s_i`.

Arraste a consulta e veja qual reta vence. As tracejadas nunca são o mínimo: o deque as descarta.

```viz
{"tipo": "cht", "retas": [[3, -2], [1, 4], [-1, 9], [0.5, 6], [-2, 17]]}
```

```cpp
// mínimo; inclinações inseridas em ordem decrescente e consultas x crescentes
struct Line { long long m, b; long long at(long long x) const { return m * x + b; } };
deque<Line> hull;
bool bad(const Line& a, const Line& b, const Line& c) {        // b é inútil entre a e c?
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

Sem monotonicidade (consultas em ordem qualquer): busca binária no envelope ou **Li Chao tree** (veja [Convex Hull Trick](/dp-avancada/convex-hull-trick)).

## Divide & Conquer

Se `opt(i)` (o j que minimiza) é monótono em i, calcule `opt` do meio e recurse nas metades com faixas restritas:

```cpp
void solve(int l, int r, int optl, int optr) {      // calcula cur[l..r]
    if (l > r) return;
    int m = (l + r) / 2; pair<long long,int> best = {LLONG_MAX, -1};
    for (int j = optl; j <= min(m, optr); j++) best = min(best, {prv[j] + C(j, m), j});
    cur[m] = best.first;
    solve(l, m - 1, optl, best.second); solve(m + 1, r, best.second, optr);
}
```

## Como saber se o opt é monótono (D&C e Knuth)

A condição suficiente é o custo C satisfazer a **desigualdade quadrangular**: `C(a, c) + C(b, d) ≤ C(a, d) + C(b, c)` para a ≤ b ≤ c ≤ d. Na prática de prova: escreva a DP lenta, **imprima a tabela opt** e veja se ela é monótona. Se for, aplique.

## Aliens trick (WQS)

"Exatamente k grupos" com resposta convexa em k: troque a restrição por uma penalidade λ por grupo, resolva sem a dimensão k e faça busca binária em λ até a solução ótima usar k grupos. Veja [Aliens trick](/complementos-dp/aliens-trick).

## Exemplo resolvido: Frog 3

`dp[i] = min_j dp[j] + (h_i − h_j)² + C`, alturas crescentes.

```solucao
Solução
Reta j: `m = −2h_j`, `b = dp[j] + h_j²`. Então `dp[i] = min_j (m·h_i + b) + h_i² + C`. Inclinações decrescem (h cresce) e as consultas `x = h_i` crescem: deque, O(n). Use `__int128` na comparação de retas.
```

## Exemplo resolvido: janela deslizante

`dp[i] = a_i + min_{i−k ≤ j < i} dp[j]` (CF 1077F2 tem essa forma em cada camada).

```solucao
Solução
Mantenha um deque de índices com dp crescente: ao entrar j, remova do fim quem tem dp ≥ dp[j]; antes de usar, remova da frente quem saiu da janela. A frente é o mínimo. O(n) por camada.
```

## Lições-chave

- Expanda o produto. Termo cruzado `f(j)·g(i)` ⇒ CHT.
- Implemente cada técnica uma vez do zero e guarde um template limpo e testado.
- Sempre tenha a versão O(n²) para comparar com a otimizada em testes aleatórios (**stress test**).

## Treino

- [ ] AtCoder DP [Q Flowers](/atcoder-dp-contest/q-flowers)
- [ ] AtCoder DP [W Intervals](/atcoder-dp-contest/w-intervals)
- [ ] AtCoder DP [X Tower](/atcoder-dp-contest/x-tower)
- [ ] AtCoder DP [Y Grid 2](/atcoder-dp-contest/y-grid-2)
- [ ] AtCoder DP [Z Frog 3](/atcoder-dp-contest/z-frog-3)
- [ ] CSES [Projects](https://cses.fi/problemset/task/1140)
- [ ] CSES [Monster Game I](https://cses.fi/problemset/task/2084) e [II](https://cses.fi/problemset/task/2085)
- [ ] CSES [Subarray Squares](https://cses.fi/problemset/task/2086)
- [ ] CSES [Houses and Schools](https://cses.fi/problemset/task/2087)
- [ ] CSES [Knuth Division](https://cses.fi/problemset/task/2088)
- [ ] CSES [Bit Problem](https://cses.fi/problemset/task/1654)
- [ ] Codeforces [1077F2 Pictures with Kittens (hard)](https://codeforces.com/problemset/problem/1077/F2)
- [ ] Codeforces [755F PolandBall and Gifts](https://codeforces.com/problemset/problem/755/F)
- [ ] Codeforces [319C Kalila and Dimna](https://codeforces.com/problemset/problem/319/C)
- [ ] Codeforces [1083E The Fair Nut and Rectangles](https://codeforces.com/problemset/problem/1083/E)
- [ ] Codeforces [631E Product Sum](https://codeforces.com/problemset/problem/631/E)
- [ ] APIO 2010 Commando e APIO 2014 Split the Sequence ([oj.uz](https://oj.uz))
- [ ] Codeforces [321E Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E)
- [ ] Codeforces [868F Yet Another Minimization Problem](https://codeforces.com/problemset/problem/868/F)
- [ ] Codeforces [833B The Bakery](https://codeforces.com/problemset/problem/833/B)
- [ ] UVa 10003 Cutting Sticks (Knuth)
- [ ] Codeforces [739E Gosha is hunting](https://codeforces.com/problemset/problem/739/E)
- [ ] IOI 2016 Aliens ([oj.uz](https://oj.uz))
- [ ] Codeforces [165E Compatible Numbers](https://codeforces.com/problemset/problem/165/E)
- [ ] Codeforces [449D Jzzhu and Numbers](https://codeforces.com/problemset/problem/449/D)
- [ ] Codeforces [383E Vowels](https://codeforces.com/problemset/problem/383/E)

## Você passa quando…

- [ ] Reconheço CHT, D&C, Knuth e Aliens só olhando a recorrência
- [ ] Tenho templates testados de CHT, Li Chao, SOS e exponenciação de matriz

```quiz
{"titulo": "Reconheça a otimização", "perguntas": [
 {"p": "dp[i] = min_{j<i} dp[j] + a_j · b_i", "opcoes": ["Prefix sums", "Convex Hull Trick", "Knuth", "SOS"], "certa": 1, "explicacao": "Reta de inclinação a_j e intercepto dp[j], consultada em x = b_i."},
 {"p": "dp[i] = max{dp[j] : j < i, a_j < a_i} + w_i", "opcoes": ["BIT/segtree de máximo indexada por a", "Fila monotônica", "Matriz", "Aliens"], "certa": 0, "explicacao": "Condição de ordem sobre a: consulta de prefixo numa BIT comprimida por valor."},
 {"p": "dp[i] = min_{i−k ≤ j < i} dp[j] + c_i", "opcoes": ["CHT", "Fila monotônica", "D&C", "Bitset"], "certa": 1, "explicacao": "Mínimo numa janela que desliza: deque."},
 {"p": "dp[l][r] = min_m dp[l][m] + dp[m+1][r] + soma(l, r)", "opcoes": ["Knuth", "CHT", "SOS", "Prefix sums"], "certa": 0, "explicacao": "Intervalos com custo que satisfaz a desigualdade quadrangular: opt[l][r−1] ≤ opt[l][r] ≤ opt[l+1][r]."},
 {"p": "\"Divida em exatamente k blocos\" e a resposta é convexa em k; n, k ≤ 10⁵.", "opcoes": ["D&C em cada camada", "Aliens trick", "Bitmask", "Matriz"], "certa": 1, "explicacao": "Penalize cada bloco com λ e faça busca binária: some a dimensão k."},
 {"p": "Para cada mask, somar a[sub] sobre todas as submáscaras, n = 20.", "opcoes": ["Iterar submáscaras (3ⁿ)", "SOS DP (n·2ⁿ)", "Segtree", "CHT"], "certa": 1, "explicacao": "3²⁰ ≈ 3,5·10⁹ é lento; SOS faz 20·2²⁰ ≈ 2·10⁷."},
 {"p": "Subset sum com n = 10⁴ e soma até 10⁵, só sim/não.", "opcoes": ["bitset: b |= b << x", "CHT", "Knuth", "Matriz"], "certa": 0, "explicacao": "Mochila booleana: cada item é um shift-or, O(nW/64)."}
]}
```
