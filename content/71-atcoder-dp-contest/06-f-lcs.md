---
title: F — LCS
summary: LCS + reconstrução.
status: done
complexity: O(|s|·|t|)
tags: dp, atcoder, LCS + reconstrução, fase 2
---

Dadas s e t (até 3000), imprima uma maior subsequência comum. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_f).

> O valor é fácil; o problema treina **reconstruir** a resposta andando a tabela de trás para frente.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`dp[i][j]` = tamanho da LCS de s[0..i) e t[0..j).
```

```solucao
Transição
Se `s[i−1] = t[j−1]`: `dp[i−1][j−1] + 1`; senão `max(dp[i−1][j], dp[i][j−1])`.
```

```solucao
Base, ordem e resposta
Linha e coluna 0 valem 0. Para imprimir, volte de (|s|, |t|): diagonal quando as letras batem, senão para o vizinho de mesmo valor.
```

````solucao
Código em C++ · O(|s|·|t|)
```cpp
// F - LCS com reconstrução: dp[i][j] = LCS de s[0..i) e t[0..j); volta do fim ao início
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s, t; cin >> s >> t;
    int n = s.size(), m = t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            dp[i][j] = s[i - 1] == t[j - 1] ? dp[i - 1][j - 1] + 1 : max(dp[i - 1][j], dp[i][j - 1]);
    string r;
    for (int i = n, j = m; i > 0 && j > 0;) {                // reconstrução: refaz a decisão
        if (s[i - 1] == t[j - 1]) { r += s[i - 1]; i--; j--; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
        else j--;
    }
    reverse(r.begin(), r.end());
    cout << r << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "lcs", "s": "axyb", "t": "abyxb"}
```

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
axyb
abyxb
```

Saída: `axb`

**Exemplo 2**

```text
aa
xayaz
```

Saída: `aa`

**Exemplo 3**

```text
a
z
```

Saída: ``

**Exemplo 4**

```text
abracadabra
avadakedavra
```

Saída: `aaadara`
````
