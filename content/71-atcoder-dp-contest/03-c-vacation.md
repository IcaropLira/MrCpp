---
title: C — Vacation
summary: Última escolha no estado.
status: done
complexity: O(N)
tags: dp, atcoder, última escolha no estado, fase 2
---

Em cada um dos N dias Taro escolhe uma de três atividades (A, B, C) com felicidades dadas, sem repetir a mesma atividade em dias seguidos. Maximize a felicidade total. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_c).

> A restrição "não repetir" obriga a lembrar a última escolha: ela vira dimensão do estado.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][x]` = melhor felicidade nos dias 1..i terminando o dia i na atividade x.
```

```solucao
Transição
`dp[i][x] = v[i][x] + max_{y≠x} dp[i−1][y]`.
```

```solucao
Base, ordem e resposta
`dp[0][·] = 0`; resposta `max_x dp[N][x]`.
```

````solucao
Código em C++ · O(N)
```cpp
// C - Vacation: a "última escolha" vira dimensão do estado
// dp[i][c] = melhor felicidade nos dias 0..i fazendo a atividade c no dia i
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    array<long long, 3> dp = {0, 0, 0};
    for (int i = 0; i < n; i++) {
        array<long long, 3> g; for (auto &x : g) cin >> x;
        array<long long, 3> nd;
        for (int c = 0; c < 3; c++)                         // hoje c, ontem qualquer outra
            nd[c] = g[c] + max(dp[(c + 1) % 3], dp[(c + 2) % 3]);
        dp = nd;                                            // rolling array: só o dia anterior
    }
    cout << max({dp[0], dp[1], dp[2]}) << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
3
10 40 70
20 50 80
30 60 90
```

Saída: `210`

**Exemplo 2**

```text
1
100 10 1
```

Saída: `100`

**Exemplo 3**

```text
7
6 7 8
8 8 3
2 5 2
7 8 6
4 6 8
2 3 4
7 5 1
```

Saída: `46`
````
