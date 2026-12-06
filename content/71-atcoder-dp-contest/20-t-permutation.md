---
title: T — Permutation
summary: Posição relativa.
status: done
complexity: O(N²)
tags: dp, atcoder, posição relativa, fase 3
---

String de N−1 sinais `<`/`>`. Quantas permutações de 1..N respeitam os sinais entre vizinhos? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_t).

> Só importa a ordem relativa, não os valores: "re-rotule" ao inserir.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][j]` = maneiras para os i primeiros, sendo o último o j-ésimo menor entre eles.
```

```solucao
Transição
`<`: soma de dp[i−1][k] para k < j; `>`: para k ≥ j. Somas de prefixo.
```

```solucao
Base, ordem e resposta
`dp[1][1] = 1`.
```

````solucao
Código em C++ · O(N²)
```cpp
// T - Permutation: posição relativa. dp[i][j] = nº de permutações dos i primeiros em que
// o último é o j-ésimo menor (j em 1..i). '<' soma dp[i-1][1..j-1]; '>' soma dp[i-1][j..i-1].
#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1e9 + 7;

int main() {
    int n; string s; cin >> n >> s;
    vector<long long> dp(n + 2, 0), pre(n + 2, 0);
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        for (int j = 1; j < i; j++) pre[j] = (pre[j - 1] + dp[j]) % MOD;   // prefixo da linha i-1
        vector<long long> nd(n + 2, 0);
        for (int j = 1; j <= i; j++)
            nd[j] = s[i - 2] == '<' ? pre[j - 1] : (pre[i - 1] - pre[j - 1] + MOD) % MOD;
        dp = nd;
    }
    long long ans = 0;
    for (int j = 1; j <= n; j++) ans = (ans + dp[j]) % MOD;
    cout << ans << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (3) — a solução passa em todos
**Exemplo 1**

```text
4
<><
```

Saída: `5`

**Exemplo 2**

```text
5
<<<<
```

Saída: `1`

**Exemplo 3**

```text
20
>>>><>>><>><>>><<>>
```

Saída: `217136290`
````
