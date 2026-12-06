---
title: V — Subtree
summary: Rerooting.
status: done
complexity: O(N)
tags: dp, atcoder, rerooting, fase 3
---

Para cada vértice v, quantas maneiras de pintar de preto um conjunto conexo contendo v (resto branco), mod M (M qualquer). [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_v).

> Sem inverso modular, "tirar um filho do produto" exige produtos de prefixo e sufixo.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`down[v]` = maneiras na subárvore de v com v preto; `up[v]` = contribuição do lado do pai.
```

```solucao
Transição
`down[v] = Π (down[c] + 1)`. Para o filho c: `up[c] = up[v] · Π_{irmãos} (down[s] + 1) + 1`, com prefixos/sufixos (M não é primo: nada de divisão).
```

```solucao
Base, ordem e resposta
Resposta de v: `down[v] · up[v]`.
```

````solucao
Código em C++ · O(N)
```cpp
// V - Subtree: rerooting com prefixo/sufixo dos irmãos (M não é primo: sem divisão)
// down[v] = Π (down[c] + 1); resposta(v) = down[v] · up[v], up = contribuição "de cima" (+1)
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    int n; ll M; cin >> n >> M;
    vector<vector<int>> g(n + 1);
    for (int i = 0; i < n - 1; i++) { int a, b; cin >> a >> b; g[a].push_back(b); g[b].push_back(a); }
    vector<int> par(n + 1, 0), ord = {1};
    for (size_t i = 0; i < ord.size(); i++) for (int u : g[ord[i]]) if (u != par[ord[i]]) { par[u] = ord[i]; ord.push_back(u); }
    vector<ll> down(n + 1, 1), up(n + 1, 1);
    for (int i = n - 1; i > 0; i--) { int v = ord[i]; down[par[v]] = down[par[v]] * (down[v] + 1) % M; }
    for (int v : ord) {
        vector<int> ch; for (int u : g[v]) if (u != par[v]) ch.push_back(u);
        int k = ch.size();
        vector<ll> pre(k + 1, 1);
        for (int j = 0; j < k; j++) pre[j + 1] = pre[j] * (down[ch[j]] + 1) % M;
        ll suf = 1;
        for (int j = k - 1; j >= 0; j--) {
            up[ch[j]] = (up[v] * pre[j] % M * suf + 1) % M;  // pai com todos os irmãos, +1 = "não pintar"
            suf = suf * (down[ch[j]] + 1) % M;
        }
    }
    for (int v = 1; v <= n; v++) cout << down[v] * up[v] % M << '\n';
}
```
````

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

## Veja funcionando

```viz
{"tipo": "arvore", "problema": "distancias", "arestas": [[1, 2], [1, 3], [3, 4], [3, 5], [5, 6]]}
```

````solucao
Exemplos oficiais (4) — a solução passa em todos
**Exemplo 1**

```text
3 100
1 2
2 3
```

Saída:

```text
3
4
3
```

**Exemplo 2**

```text
4 100
1 2
1 3
1 4
```

Saída:

```text
8
5
5
5
```

**Exemplo 3**

```text
1 100
```

Saída: `1`

**Exemplo 4**

```text
10 2
8 5
10 8
6 5
1 5
4 8
2 10
3 6
9 2
1 7
```

Saída:

```text
0
0
1
1
1
0
1
0
1
1
```
````
