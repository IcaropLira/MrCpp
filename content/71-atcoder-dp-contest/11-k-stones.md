---
title: K — Stones
summary: Jogos (vitória/derrota).
status: done
complexity: O(N·K)
tags: dp, atcoder, jogos (vitória/derrota), fase 2
---

Conjunto A de N inteiros e uma pilha de K pedras. Cada jogador remove a_i pedras de uma vez; quem não puder jogar perde. Quem ganha? [Enunciado no AtCoder](https://atcoder.jp/contests/dp/tasks/dp_k).

> Estado vencedor = existe jogada para um estado perdedor.

## Resolva em passos

Tente sozinho primeiro. Se travar, abra um passo de cada vez.

```solucao
Estado
`win[k]` = quem joga com k pedras vence?
```

```solucao
Transição
`win[k] = existe a ∈ A, a ≤ k, com !win[k − a]`.
```

```solucao
Base, ordem e resposta
`win[0] = false`.
```

````solucao
Código em C++ · O(N·K)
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

- [ ] Resolvi sem abrir o código
- [ ] Refiz do zero uma semana depois

````solucao
Exemplos oficiais (6) — a solução passa em todos
**Exemplo 1**

```text
2 4
2 3
```

Saída: `First`

**Exemplo 2**

```text
2 5
2 3
```

Saída: `Second`

**Exemplo 3**

```text
2 7
2 3
```

Saída: `First`

**Exemplo 4**

```text
3 20
1 2 3
```

Saída: `Second`

**Exemplo 5**

```text
3 21
1 2 3
```

Saída: `First`

**Exemplo 6**

```text
1 100000
1
```

Saída: `Second`
````
