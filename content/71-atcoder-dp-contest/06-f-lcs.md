---
title: F — LCS
summary: Lcs + reconstrução. Dadas s e t (até 3000), imprima uma maior subsequência comum.
status: done
complexity: O(|s|·|t|)
tags: dp, atcoder, LCS + reconstrução, fase 2
---

**Fase 2 · LCS + reconstrução** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_f>

## Problema

Dadas s e t (até 3000), imprima uma maior subsequência comum.

- [ ] Resolvi o F sem olhar a solução
- [ ] Refiz o F do zero uma semana depois

## Antes de abrir a solução

O valor é fácil; o problema treina **reconstruir** a resposta andando a tabela de trás para frente.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`dp[i][j]` = tamanho da LCS de s[0..i) e t[0..j).
```

```solucao
Dica 2 — a transição
Se `s[i−1] = t[j−1]`: `dp[i−1][j−1] + 1`; senão `max(dp[i−1][j], dp[i][j−1])`.

Linha e coluna 0 valem 0. Para imprimir, volte de (|s|, |t|): diagonal quando as letras batem, senão para o vizinho de mesmo valor.
```

````solucao
Solução completa em C++ (O(|s|·|t|))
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

## Veja funcionando

```viz
{"tipo": "tabela", "problema": "lcs", "s": "axyb", "t": "abyxb"}
```

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
axyb
abyxb
```

saída `axb`

Exemplo 2:

```text
aa
xayaz
```

saída `aa`

Exemplo 3:

```text
a
z
```

saída ``

Exemplo 4:

```text
abracadabra
avadakedavra
```

saída `aaadara`
