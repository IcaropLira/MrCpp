---
title: J — Sushi
summary: Esperança "quanto falta".
status: done
complexity: O(N³)
tags: dp, atcoder, esperança "quanto falta", fase 3
---

N pratos com 1 a 3 sushis. A cada passo sorteia-se um prato uniforme e come-se um sushi dele (se houver). Valor esperado de passos até acabar. [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_j).

> Defina a esperança como "quanto falta a partir daqui". O sorteio de prato vazio vira o fator N/(a+b+c).

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`E[a][b][c]` = passos esperados restantes com a pratos de 1, b de 2, c de 3 sushis.
```

```solucao
Transição
`E = (N + a·E[a−1][b][c] + b·E[a+1][b−1][c] + c·E[a][b+1][c−1]) / (a + b + c)` — isolando o termo do prato vazio.
```

```solucao
Base, ordem e resposta
`E[0][0][0] = 0`. Ordem: c, depois b, depois a crescentes.
```

````solucao
Código em C++ · O(N³)
```cpp
// J - Sushi: esperança. O estado é (quantos pratos têm 1, 2, 3 peças) — a ordem dos pratos não importa.
// E[a][b][c] = (n + a·E[a-1][b][c] + b·E[a+1][b-1][c] + c·E[a][b+1][c-1]) / (a + b + c)
// (o termo do prato vazio, "fica igual", foi isolado: E·(1 − z/n) = 1 + ...)
#include <bits/stdc++.h>
using namespace std;
double E[301][301][301];

int main() {
    int n; cin >> n;
    int cnt[4] = {0, 0, 0, 0};
    for (int i = 0; i < n; i++) { int x; cin >> x; cnt[x]++; }
    for (int c = 0; c <= n; c++)                             // ordem: c, depois b, depois a crescentes
        for (int b = 0; b + c <= n; b++)
            for (int a = 0; a + b + c <= n; a++) {
                int s = a + b + c;
                if (!s) continue;
                double r = n;
                if (a) r += a * E[a - 1][b][c];
                if (b) r += b * E[a + 1][b - 1][c];
                if (c) r += c * E[a][b + 1][c - 1];
                E[a][b][c] = r / s;
            }
    printf("%.12f\n", E[cnt[1]][cnt[2]][cnt[3]]);
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3
1 1 1
```

Saída: `5.5`

**Exemplo 2**

```text
1
3
```

Saída: `3`

**Exemplo 3**

```text
2
1 2
```

Saída: `4.5`

**Exemplo 4**

```text
10
1 3 2 3 3 2 3 2 1 3
```

Saída: `54.48064457488221`
````

```quiz
{"titulo": "Confira", "perguntas": [{"p": "No Sushi, por que aparece N/(a+b+c)?", "opcoes": ["É a probabilidade de acabar", "É o número esperado de sorteios até cair num prato não vazio", "É um erro de arredondamento", "É o total de sushis"], "certa": 1, "explicacao": "Cada sorteio acerta um prato não vazio com probabilidade (a+b+c)/N: geométrica."}]}
```
