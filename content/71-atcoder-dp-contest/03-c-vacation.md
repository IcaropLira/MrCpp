---
title: C — Vacation
summary: Última escolha no estado. Em cada um dos N dias Taro escolhe uma de três atividades (A, B, C) com felicidades dadas, sem repetir a mesma atividade em dias seguidos.
status: done
complexity: O(N)
tags: dp, atcoder, última escolha no estado, fase 2
---

**Fase 2 · última escolha no estado** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_c>

## Problema

Em cada um dos N dias Taro escolhe uma de três atividades (A, B, C) com felicidades dadas, sem repetir a mesma atividade em dias seguidos. Maximize a felicidade total.

- [ ] Resolvi o C sem olhar a solução
- [ ] Refiz o C do zero uma semana depois

## Antes de abrir a solução

A restrição "não repetir" obriga a lembrar a última escolha: ela vira dimensão do estado.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i][x]` = melhor felicidade nos dias 1..i terminando o dia i na atividade x.
```

```solucao
Dica 2 — a transição
`dp[i][x] = v[i][x] + max_{y≠x} dp[i−1][y]`.

`dp[0][·] = 0`; resposta `max_x dp[N][x]`.
```

````solucao
Solução completa em C++ (O(N))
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

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
3
10 40 70
20 50 80
30 60 90
```

saída `210`

Exemplo 2:

```text
1
100 10 1
```

saída `100`

Exemplo 3:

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

saída `46`
