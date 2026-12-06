---
title: K — Stones
summary: Jogos (vitória/derrota). Conjunto A de N inteiros e uma pilha de K pedras.
status: done
complexity: O(N·K)
tags: dp, atcoder, jogos (vitória/derrota), fase 2
---

**Fase 2 · jogos (vitória/derrota)** · juiz: <https://atcoder.jp/contests/dp/tasks/dp_k>

## Problema

Conjunto A de N inteiros e uma pilha de K pedras. Cada jogador remove a_i pedras de uma vez; quem não puder jogar perde. Quem ganha?

- [ ] Resolvi o K sem olhar a solução
- [ ] Refiz o K do zero uma semana depois

## Antes de abrir a solução

Estado vencedor = existe jogada para um estado perdedor.

Escreva no papel: estado em uma frase, transição, base, ordem e complexidade. Depois compare com as aberturas abaixo, uma de cada vez.

```solucao
Dica 1 — o estado
`win[k]` = quem joga com k pedras vence?
```

```solucao
Dica 2 — a transição
`win[k] = existe a ∈ A, a ≤ k, com !win[k − a]`.

`win[0] = false`.
```

````solucao
Solução completa em C++ (O(N·K))
```cpp
// K - Stones: jogo. win[k] = quem joga com k pedras vence? Vence se algum movimento leva a derrota do outro.
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n); for (auto &x : a) cin >> x;
    vector<bool> win(k + 1, false);
    for (int s = 1; s <= k; s++)
        for (int x : a) if (x <= s && !win[s - x]) { win[s] = true; break; }
    cout << (win[k] ? "First" : "Second") << '\n';
}
```
````

## Exemplos oficiais (a solução acima passa em todos)

Exemplo 1:

```text
2 4
2 3
```

saída `First`

Exemplo 2:

```text
2 5
2 3
```

saída `Second`

Exemplo 3:

```text
2 7
2 3
```

saída `First`

Exemplo 4:

```text
3 20
1 2 3
```

saída `Second`

Exemplo 5:

```text
3 21
1 2 3
```

saída `First`

Exemplo 6:

```text
1 100000
1
```

saída `Second`
