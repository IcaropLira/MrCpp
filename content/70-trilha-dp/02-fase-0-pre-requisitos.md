---
title: Fase 0 — Pré-requisitos
summary: Recursão e backtracking, contar complexidade, aritmética modular, combinatória básica e bits — o que você precisa antes da primeira DP.
status: done
complexity: 1–2 semanas
tags: dp, estudo, recursão, backtracking, modular, bitmask, fase 0
---

DP é **recursão com memória**. Se a recursão ainda dá medo, comece por aqui.

## O que treinar

- **Recursão e backtracking**: gerar subconjuntos, permutações, N-rainhas. Você precisa *enxergar a árvore de chamadas*.
- **Complexidade**: contar estados × custo da transição. Com ~10⁸ operações simples por segundo você já sabe se a ideia passa antes de codar.
- **Aritmética modular**: soma, multiplicação e inverso modular (problemas de contagem pedem resposta mod 10⁹+7).
- **Combinatória básica**: binomial, triângulo de Pascal, princípio da soma e do produto.
- **Bits**: máscaras, `x & (1 << i)`, `__builtin_popcount`, iterar submáscaras.

## A árvore de chamadas

Toda recursão desenha uma árvore. Quando o mesmo nó aparece várias vezes, há trabalho repetido — é aí que a DP entra. Veja `fib(n)` sem memória: aperte ▶ e conte quantas vezes `fib(2)` é chamado.

```viz
{"tipo": "fib", "n": 6}
```

## Molde de backtracking

```cpp
// gera todos os subconjuntos de {0..n-1}
vector<int> cur;
void go(int i, int n) {
    if (i == n) { /* processa cur */ return; }
    go(i + 1, n);              // não pega i
    cur.push_back(i);
    go(i + 1, n);              // pega i
    cur.pop_back();            // desfaz
}
```

As três partes de todo backtracking: **caso base**, **escolhas**, **desfazer**. Na DP o "desfazer" some, porque o resultado de cada subárvore passa a ser guardado.

## Tabela de bolso: quanto cabe em 1 segundo

| n | complexidade que passa |
|---|---|
| ≤ 10 | O(n!) |
| ≤ 20 | O(2ⁿ · n) |
| ≤ 500 | O(n³) |
| ≤ 5000 | O(n²) |
| ≤ 10⁶ | O(n log n) |
| ≤ 10⁸ | O(n) |

## Modular em 4 linhas

```cpp
const long long MOD = 1e9 + 7;
long long add(long long a, long long b) { return (a + b) % MOD; }
long long mul(long long a, long long b) { return a * b % MOD; }
long long pw(long long b, long long e) { long long r = 1; b %= MOD; for (; e; e >>= 1, b = b * b % MOD) if (e & 1) r = r * b % MOD; return r; }
long long inv(long long a) { return pw(a, MOD - 2); }   // MOD primo (Fermat)
```

Cuidado com subtração: `(a - b + MOD) % MOD`.

## Bits que você vai usar

| Operação | Código |
|---|---|
| i-ésimo bit ligado? | `mask >> i & 1` |
| ligar / desligar | `mask \| 1 << i`, `mask & ~(1 << i)` |
| quantos ligados | `__builtin_popcount(mask)` |
| menor bit ligado | `mask & -mask` |
| todas as submáscaras | `for (int s = mask; s; s = (s - 1) & mask)` |

## Treino

- [ ] CSES [Creating Strings](https://cses.fi/problemset/task/1622)
- [ ] CSES [Apple Division](https://cses.fi/problemset/task/1623)
- [ ] CSES [Chessboard and Queens](https://cses.fi/problemset/task/1624)
- [ ] LeetCode [78 Subsets](https://leetcode.com/problems/subsets/)
- [ ] LeetCode [46 Permutations](https://leetcode.com/problems/permutations/)
- [ ] LeetCode [51 N-Queens](https://leetcode.com/problems/n-queens/)

## Você passa quando…

- [ ] Escrevo backtracking de subconjuntos e permutações sem consultar nada
- [ ] Sei dizer se O(n²) passa para n = 2·10⁵ (não passa: 4·10¹⁰)
- [ ] Calculo inverso modular com Fermat

```quiz
{"titulo": "Teste rápido", "perguntas": [
 {"p": "Quantos nós tem a árvore de chamadas de um backtracking que gera todos os subconjuntos de n elementos?", "opcoes": ["n", "n²", "cerca de 2ⁿ⁺¹", "n!"], "certa": 2, "explicacao": "Cada nível dobra: 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1."},
 {"p": "n = 10⁵ e sua ideia é O(n²). Passa em 1 segundo?", "opcoes": ["Sim, folgado", "Não: são 10¹⁰ operações", "Depende do compilador", "Só com -O2"], "certa": 1, "explicacao": "A regra de bolso é ~10⁸ operações por segundo."},
 {"p": "Como iterar todas as submáscaras não vazias de mask?", "opcoes": ["for (s = 0; s < mask; s++)", "for (s = mask; s; s = (s − 1) & mask)", "for (s = mask; s; s >>= 1)", "for (s = 1; s <= mask; s <<= 1)"], "certa": 1, "explicacao": "(s − 1) & mask pula direto para a próxima submáscara menor."}
]}
```
