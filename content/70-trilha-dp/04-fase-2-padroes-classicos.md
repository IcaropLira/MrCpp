---
title: Fase 2 — Padrões clássicos
summary: Prefixo, mochilas, troco, LIS, LCS/edição, grid, intervalos, jogos e partição — cada um com estado típico, visualização e exemplo resolvido.
status: done
complexity: 4–6 semanas
tags: dp, estudo, mochila, lis, lcs, edição, intervalos, jogos, fase 2
---

Quase toda DP difícil é um destes padrões disfarçado. Domine o estado típico de cada um até escrevê-lo de olhos fechados.

## Os padrões

| Padrão | Estado típico | Complexidade | Variações que você precisa conhecer |
|---|---|---|---|
| Prefixo linear | `dp[i]` = melhor usando os i primeiros | O(n) a O(n²) | House Robber, Frog, Vacation (estado extra = última escolha) |
| Mochila 0/1 | `dp[i][w]` = melhor valor com i itens e peso w | O(nW) | trocar dimensão (Knapsack 2), subset sum, bitset |
| Mochila ilimitada / troco | `dp[w]` = nº de formas ou mínimo de moedas | O(nW) | ordem dos laços: combinações × sequências |
| Mochila limitada | `dp[w]` com k cópias de cada item | O(nW log k) | divisão binária das cópias; fila monotônica para O(nW) |
| LIS | `dp[i]` = maior crescente terminando em i | O(n log n) | paciência, contar LIS, LIS 2D |
| LCS / edição | `dp[i][j]` = resposta para prefixos a[0..i) e b[0..j) | O(nm) | edit distance, wildcard, palíndromos |
| Grid | `dp[i][j]` = caminhos ou custo até (i, j) | O(nm) | obstáculos, dois caminhos simultâneos (estado por diagonal) |
| Intervalos | `dp[l][r]` = resposta para o trecho [l, r] | O(n³) | Slimes, Burst Balloons, Zuma, matrizes, Deque |
| Jogos (minimax) | `dp[estado]` = diferença ótima de quem joga | varia | Stones, Deque, Removal Game |
| Partição em grupos | `dp[i][k]` = melhor dividindo os i primeiros em k blocos | O(kn²) | base das otimizações da Fase 4 |

## Mochila 0/1

`dp[i][c]` = melhor valor usando os i primeiros itens com capacidade c. Ou pega o item i (`dp[i−1][c − w_i] + v_i`) ou não pega (`dp[i−1][c]`). Mude os itens e veja a reconstrução em verde: onde o valor muda ao subir uma linha, o item foi pego.

```viz
{"tipo": "tabela", "problema": "mochila", "itens": [[3, 30], [4, 50], [5, 60]], "W": 8}
```

Na versão 1D, o laço de capacidade vai **de W para baixo**: assim `dp[c − w]` ainda é da linha anterior e cada item entra no máximo uma vez.

### Trocar a dimensão

Se W chega a 10⁹ mas os valores são pequenos, indexe pelo valor: `dp[v]` = menor peso para obter valor v. Resposta = maior v com `dp[v] ≤ W`. Regra geral: **a tabela é indexada pela grandeza pequena**.

## Troco: a ordem dos laços decide o que você conta

Com moedas {1, 2, 5} e X = 7:

- **Combinações** (1+2 e 2+1 são a mesma): moedas no laço **de fora**.
- **Sequências** (1+2 e 2+1 são diferentes): valor no laço de fora.

```viz
{"tipo": "tabela", "problema": "troco-combinacoes", "moedas": [1, 2, 5], "X": 7}
```

```viz
{"tipo": "tabela", "problema": "troco-sequencias", "moedas": [1, 2, 5], "X": 7}
```

```cpp
// combinações (CSES Coin Combinations II)      // sequências (CSES Coin Combinations I)
for (int c : moedas)                             for (int x = 1; x <= X; x++)
    for (int x = c; x <= X; x++)                     for (int c : moedas) if (x >= c)
        dp[x] = (dp[x] + dp[x - c]) % MOD;               dp[x] = (dp[x] + dp[x - c]) % MOD;
```

E o mínimo de moedas — onde o guloso falha:

```viz
{"tipo": "tabela", "problema": "troco-minimo", "moedas": [1, 3, 4], "X": 6}
```

## LIS

O(n²): `dp[i] = 1 + max{dp[j] : j < i, a_j < a_i}`.

```viz
{"tipo": "tabela", "problema": "lis", "a": [3, 1, 4, 1, 5, 9, 2, 6]}
```

O(n log n) pelo método da paciência: `tops[k]` = menor final possível de uma subsequência crescente de tamanho k+1. Cada elemento substitui o primeiro topo ≥ ele (`lower_bound`) ou abre uma pilha nova.

```viz
{"tipo": "paciencia", "seq": [5, 2, 8, 6, 3, 6, 9, 7, 4, 10]}
```

```cpp
vector<int> tops;
for (int x : a) {
    auto it = lower_bound(tops.begin(), tops.end(), x);   // upper_bound para não decrescente
    if (it == tops.end()) tops.push_back(x); else *it = x;
}
// tops.size() é o tamanho da LIS (tops NÃO é a LIS em si)
```

## LCS e distância de edição

Estado nos **prefixos**: `dp[i][j]` olha `s[i−1]` e `t[j−1]`.

```viz
{"tipo": "tabela", "problema": "lcs", "s": "axyb", "t": "abyxb"}
```

Edição: inserir, remover ou trocar custam 1. `dp[i][j] = min(dp[i−1][j] + 1, dp[i][j−1] + 1, dp[i−1][j−1] + [s_i ≠ t_j])`.

```viz
{"tipo": "tabela", "problema": "edicao", "s": "domingo", "t": "dormindo"}
```

## Grid

`dp[i][j] = dp[i−1][j] + dp[i][j−1]` nas células livres. Edite a grade (use `#` para parede e `/` para separar linhas).

```viz
{"tipo": "tabela", "problema": "grid", "grade": ["....", ".#..", "...#", "#..."]}
```

## Intervalos

`dp[l][r]` depende de intervalos menores: **itere por tamanho crescente** (diagonais da tabela).

```viz
{"tipo": "tabela", "problema": "intervalos", "a": [10, 20, 30, 40]}
```

## Jogos

Guarde a **diferença** (pontos de quem joga − pontos do outro). Assim um único estado serve para os dois jogadores:

`dp[l][r] = max(a_l − dp[l+1][r], a_r − dp[l][r−1])`  (Deque / Removal Game)

Para vitória/derrota: um estado é vencedor se **existe** jogada que leva a um estado perdedor.

## Exemplos resolvidos

### Vacation — a última escolha vira dimensão

```solucao
Solução
`dp[i][x]` = melhor felicidade até o dia i, fazendo a atividade x no dia i. `dp[i][x] = v[i][x] + max_{y ≠ x} dp[i−1][y]`. Sem a dimensão x não haveria como proibir a repetição. O(3²·n).
```

### Partição em k blocos (CF 467C George and Job)

Escolher k blocos disjuntos de tamanho m maximizando a soma.

```solucao
Solução
`dp[i][j]` = melhor soma usando os i primeiros elementos com j blocos. Ou o elemento i não termina bloco (`dp[i−1][j]`), ou termina um bloco [i−m+1, i]: `dp[i−m][j−1] + soma(i−m+1, i)`. Somas por prefixo. O(n·k).
```

### Candies — prefix sums na transição

```solucao
Solução
`dp[i][k] = Σ_{x=0}^{a_i} dp[i−1][k−x]` é a soma de um intervalo contíguo da linha anterior. Com `pre[k] = Σ_{t ≤ k} dp[i−1][t]`, cada estado custa O(1): `dp[i][k] = pre[k] − pre[k − a_i − 1]`. O(nK²) → O(nK).
```

## Lições-chave

- Quando a dimensão é grande demais, troque o papel de valor e índice.
- Se a transição precisa de "qual foi a última escolha", essa informação vira dimensão do estado.
- Em contagem, a ordem dos laços decide se você conta conjuntos ou sequências.
- Em intervalos, itere por tamanho crescente.
- Prefix sums aceleram transições que somam um intervalo de dp.

## Treino

- [ ] AtCoder DP [D Knapsack 1](/atcoder-dp-contest/d-knapsack-1) e [E Knapsack 2](/atcoder-dp-contest/e-knapsack-2)
- [ ] AtCoder DP [F LCS](/atcoder-dp-contest/f-lcs)
- [ ] AtCoder DP [H Grid 1](/atcoder-dp-contest/h-grid-1)
- [ ] AtCoder DP [K Stones](/atcoder-dp-contest/k-stones) e [L Deque](/atcoder-dp-contest/l-deque)
- [ ] AtCoder DP [M Candies](/atcoder-dp-contest/m-candies)
- [ ] AtCoder DP [N Slimes](/atcoder-dp-contest/n-slimes)
- [ ] CSES [Coin Combinations I](https://cses.fi/problemset/task/1635) e [II](https://cses.fi/problemset/task/1636)
- [ ] CSES [Book Shop](https://cses.fi/problemset/task/1158)
- [ ] CSES [Array Description](https://cses.fi/problemset/task/1746)
- [ ] CSES [Edit Distance](https://cses.fi/problemset/task/1639)
- [ ] CSES [Rectangle Cutting](https://cses.fi/problemset/task/1744)
- [ ] CSES [Money Sums](https://cses.fi/problemset/task/1745)
- [ ] CSES [Removal Game](https://cses.fi/problemset/task/1097)
- [ ] CSES [Two Sets II](https://cses.fi/problemset/task/1093)
- [ ] CSES [Increasing Subsequence](https://cses.fi/problemset/task/1145)
- [ ] Codeforces [1195C Basketball Exercise](https://codeforces.com/problemset/problem/1195/C)
- [ ] Codeforces [4D Mysterious Present](https://codeforces.com/problemset/problem/4/D)
- [ ] Codeforces [340D Bubble Sort Graph](https://codeforces.com/problemset/problem/340/D)
- [ ] Codeforces [1096D Easy Problem](https://codeforces.com/problemset/problem/1096/D)
- [ ] Codeforces [467C George and Job](https://codeforces.com/problemset/problem/467/C)
- [ ] Codeforces [577B Modulo Sum](https://codeforces.com/problemset/problem/577/B)
- [ ] Codeforces [1114D Flood Fill](https://codeforces.com/problemset/problem/1114/D)
- [ ] Codeforces [1132F Clear the String](https://codeforces.com/problemset/problem/1132/F)
- [ ] Codeforces [607B Zuma](https://codeforces.com/problemset/problem/607/B)

## Você passa quando…

- [ ] Fecho o AtCoder DP Contest de A a N
- [ ] Escrevo mochila, troco (as duas ordens), LIS O(n log n) e LCS sem consultar

```quiz
{"titulo": "Qual padrão?", "perguntas": [
 {"p": "\"Quantas maneiras de formar X com as moedas, sem importar a ordem?\" Qual laço fica por fora?", "opcoes": ["O do valor x", "O das moedas", "Tanto faz", "Nenhum, é recursivo"], "certa": 1, "explicacao": "Moedas por fora fixam uma ordem canônica: cada combinação é contada uma vez."},
 {"p": "Remover pares vizinhos, juntar slimes, estourar balões… Qual estado?", "opcoes": ["dp[i]", "dp[l][r]", "dp[mask]", "dp[i][w]"], "certa": 1, "explicacao": "Operações que só interagem dentro de um trecho contíguo pedem DP de intervalos."},
 {"p": "N = 100, W = 10⁹, valores ≤ 1000. Qual DP?", "opcoes": ["dp[peso] = valor máximo", "dp[valor] = peso mínimo", "Guloso por razão valor/peso", "Bitmask"], "certa": 1, "explicacao": "ΣV ≤ 10⁵ cabe na tabela; W não cabe."},
 {"p": "Em LIS por paciência, o vetor tops ao final é:", "opcoes": ["Uma LIS válida", "Um vetor cujo tamanho é o da LIS, mas que pode não ser uma subsequência", "A sequência ordenada", "Os índices da LIS"], "certa": 1, "explicacao": "tops mistura finais de subsequências diferentes; para reconstruir, guarde ponteiros."},
 {"p": "Vacation proíbe repetir a atividade do dia anterior. O que muda no estado?", "opcoes": ["Nada", "Acrescenta a última atividade escolhida", "Vira bitmask de atividades", "Vira dp[l][r]"], "certa": 1, "explicacao": "A transição precisa saber a última escolha: ela vira dimensão."}
]}
```
