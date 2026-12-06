---
title: Fase 0 — Pré-requisitos
summary: Recursão e backtracking, estimar complexidade, aritmética modular, combinatória e bits.
status: done
complexity: 1–2 semanas
tags: dp, estudo, recursão, backtracking, modular, bitmask, fase 0
---

DP é recursão com memória. Antes dela, você precisa enxergar a **árvore de chamadas** de uma recursão. Aperte ▶ e conte quantas vezes `fib(2)` aparece:

```viz
{"tipo": "fib", "n": 6}
```

Cada nó repetido é trabalho jogado fora. A Fase 1 é sobre não fazer esse trabalho duas vezes.

## Backtracking

Todo backtracking tem três partes: caso base, escolhas e desfazer.

```cpp
vector<int> cur;
void go(int i, int n) {          // todos os subconjuntos de {0..n-1}
    if (i == n) { /* usa cur */ return; }
    go(i + 1, n);                // não pega i
    cur.push_back(i);
    go(i + 1, n);                // pega i
    cur.pop_back();              // desfaz
}
```

## Vai passar?

Conte **estados × custo da transição** e compare com ~10⁸ operações por segundo.

| n até | cabe |
|---|---|
| 10 | O(n!) |
| 20 | O(2ⁿ·n) |
| 500 | O(n³) |
| 5000 | O(n²) |
| 10⁶ | O(n log n) |

## Modular e combinatória

Problemas de contagem pedem a resposta mod 10⁹+7. Saiba somar, multiplicar e inverter (Fermat), e lembre que `(a − b) % MOD` pode dar negativo. Binomial, triângulo de Pascal e os princípios da soma e do produto aparecem o tempo todo.

```cpp
const long long MOD = 1e9 + 7;
long long pw(long long b, long long e) { long long r = 1; for (b %= MOD; e; e >>= 1, b = b * b % MOD) if (e & 1) r = r * b % MOD; return r; }
long long inv(long long a) { return pw(a, MOD - 2); }
```

## Bits

`mask >> i & 1` testa, `mask | 1 << i` liga, `__builtin_popcount(mask)` conta, e `for (s = mask; s; s = (s - 1) & mask)` percorre as submáscaras.

## Problemas

- [ ] [Creating Strings](https://cses.fi/problemset/task/1622) — permutações sem repetição
- [ ] [Apple Division](https://cses.fi/problemset/task/1623) — todos os subconjuntos
- [ ] [Chessboard and Queens](https://cses.fi/problemset/task/1624) — backtracking com poda
- [ ] [78 Subsets](https://leetcode.com/problems/subsets/)
- [ ] [46 Permutations](https://leetcode.com/problems/permutations/)
- [ ] [51 N-Queens](https://leetcode.com/problems/n-queens/)

```quiz
{"titulo": "Pronto para a Fase 1?", "perguntas": [
 {"p": "Quantos nós tem a árvore de um backtracking que gera os subconjuntos de n elementos?", "opcoes": ["n", "n²", "cerca de 2ⁿ⁺¹", "n!"], "certa": 2, "explicacao": "Cada nível dobra: 1 + 2 + … + 2ⁿ = 2ⁿ⁺¹ − 1."},
 {"p": "n = 10⁵ e sua ideia é O(n²). Passa em 1 segundo?", "opcoes": ["Sim, folgado", "Não: são 10¹⁰ operações", "Depende do compilador", "Só com -O2"], "certa": 1, "explicacao": "A conta de bolso é ~10⁸ operações por segundo."},
 {"p": "Como percorrer as submáscaras não vazias de mask?", "opcoes": ["for (s = 0; s < mask; s++)", "for (s = mask; s; s = (s − 1) & mask)", "for (s = mask; s; s >>= 1)", "for (s = 1; s <= mask; s <<= 1)"], "certa": 1, "explicacao": "(s − 1) & mask pula direto para a próxima submáscara menor."}
]}
```
