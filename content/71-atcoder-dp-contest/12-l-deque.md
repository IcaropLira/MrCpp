---
title: L — Deque
summary: Intervalos + minimax.
status: done
complexity: O(N²)
tags: dp, atcoder, intervalos + minimax, fase 2
---

Sequência a; dois jogadores alternam retirando um elemento de uma das pontas e somando a seus pontos. X − Y com jogo ótimo? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_l).

> Guardar a **diferença** a partir de quem joga elimina a dimensão "de quem é a vez".

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[l][r]` = (pontos de quem joga) − (do outro) no trecho a[l..r].
```

```solucao
Transição
`dp[l][r] = max(a_l − dp[l+1][r], a_r − dp[l][r−1])`.
```

```solucao
Base, ordem e resposta
`dp[i][i] = a_i`; itere por tamanho crescente.
```

````solucao
Código em C++ · O(N²)
```cpp
// L - Deque: minimax em intervalo. dp[l][r] = (pontos de quem joga) − (pontos do outro) em a[l..r]
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<long long> a(n); for (auto &x : a) cin >> x;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 1; len <= n; len++)                      // intervalos por tamanho crescente
        for (int l = 0; l + len - 1 < n; l++) {
            int r = l + len - 1;
            if (len == 1) { dp[l][r] = a[l]; continue; }
            dp[l][r] = max(a[l] - dp[l + 1][r], a[r] - dp[l][r - 1]); // o outro passa a jogar
        }
    cout << dp[0][n - 1] << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (5) — a solução passa em todos
**Exemplo 1**

```text
4
10 80 90 30
```

Saída: `10`

**Exemplo 2**

```text
3
10 100 10
```

Saída: `-80`

**Exemplo 3**

```text
1
10
```

Saída: `10`

**Exemplo 4**

```text
10
1000000000 1 1000000000 1 1000000000 1 1000000000 1 1000000000 1
```

Saída: `4999999995`

**Exemplo 5**

```text
6
4 2 9 7 1 5
```

Saída: `2`
````
