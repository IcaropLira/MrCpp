---
title: Fase 3 — DP em estruturas
summary: DAG, árvore, mochila em árvore, rerooting, bitmask, dígitos, probabilidade, contagem, autômatos e matriz — o estado vira um objeto.
status: done
complexity: 6–8 semanas
tags: dp, estudo, árvore, rerooting, bitmask, dígitos, esperança, matriz, fase 3
---

Aqui o estado deixa de ser "prefixo" e passa a ser um **objeto**: uma subárvore, um subconjunto, uma posição num número. É a fase que separa quem sabe DP de quem é bom em DP.

## Mapa

| Tópico | Ideia central | Estado típico |
|---|---|---|
| DP em DAG | ordenar topologicamente e relaxar | `dp[v]` = maior caminho terminando em v |
| DP em árvore | resolver filhos e combinar no pai (pós-ordem) | `dp[v][0/1]` = melhor na subárvore de v, com v escolhido ou não |
| Mochila em árvore | juntar filhos como mochila; custo total O(n²) | `dp[v][k]` = melhor com k nós na subárvore |
| Rerooting | duas DFS: para baixo e propagando do pai | `down[v]`, `up[v]` |
| Bitmask | subconjunto como inteiro; n ≤ 20 | `dp[mask]` ou `dp[mask][último]` |
| Dígitos | construir o número dígito a dígito, com flag "colado no limite" | `dp[pos][tight][soma][começou]` |
| Probabilidade | linearidade da esperança; de trás para frente | `dp[estado]` = esperado até o fim |
| Contagem | contar por inserção ou pelo último elemento | `dp[i][j]` mod p |
| Strings + autômato | DP sobre estados do KMP / Aho-Corasick | `dp[i][estado]` |
| Matriz | transição linear fixa, n até 10¹⁸ | vetor × Mⁿ |

## DP em árvore

> Pergunte: **"o que o pai precisa saber sobre a subárvore do filho?"** Isso é o estado.

Pintar sem dois pretos vizinhos (AtCoder P): o pai só precisa saber a cor do filho. Aperte ▶: as folhas são resolvidas primeiro.

```viz
{"tipo": "arvore", "problema": "independente", "arestas": [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]]}
```

```cpp
void dfs(int v, int p) {
    dp[v][0] = dp[v][1] = 1;
    for (int c : g[v]) if (c != p) {
        dfs(c, v);
        dp[v][0] = dp[v][0] * (dp[c][0] + dp[c][1]) % MOD;
        dp[v][1] = dp[v][1] * dp[c][0] % MOD;
    }
}
```

### Mochila em árvore: por que é O(n²) e não O(n³)

Ao juntar o filho c ao pai v, limite os laços pelo tamanho atual: `for i ≤ sz[v]`, `for j ≤ sz[c]`. Cada par de vértices (u, w) é "combinado" uma única vez — no LCA deles. Logo o total é O(n²).

## Rerooting

Quando a pergunta é "para **cada** vértice como raiz", faça duas passadas: uma DFS que calcula `down` (subárvore) e outra que empurra a informação do pai para o filho. Exemplo: soma das distâncias de cada vértice a todos os outros.

```viz
{"tipo": "arvore", "problema": "distancias", "arestas": [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]]}
```

A fórmula `ans[c] = ans[p] + n − 2·sz[c]`: os `sz[c]` vértices da subárvore de c ficam 1 mais perto, os outros `n − sz[c]` ficam 1 mais longe.

Quando a combinação não tem inversa (produto mod M não primo, máximo…), use **prefixos e sufixos** dos filhos para "tirar" um filho do produto.

## Bitmask

Para n ≤ 20: o subconjunto é um inteiro.

- Caixeiro viajante: `dp[mask][v]` = menor custo visitando mask e terminando em v. O(2ⁿ·n²).
- Matching (AtCoder O): o índice do próximo homem é `popcount(mask)` — economiza uma dimensão.
- Submáscaras (AtCoder U): `for (s = mask; s; s = (s−1) & mask)` em todas as máscaras custa **3ⁿ**.

```solucao
Por que 3ⁿ?
Cada um dos n bits está em um de três estados: fora de mask, em mask mas fora de s, ou em s. Somando todas as submáscaras de todas as máscaras, contamos exatamente essas 3ⁿ atribuições.
```

## Dígitos

Conte quantos números em [0, R] têm uma propriedade e responda **f(R) − f(L − 1)**.

```cpp
string R; int D; long long memo[10005][100][2];
long long go(int pos, int resto, bool tight) {
    if (pos == (int)R.size()) return resto == 0;
    long long &m = memo[pos][resto][tight];
    if (m != -1) return m;
    m = 0;
    int lim = tight ? R[pos] - '0' : 9;
    for (int d = 0; d <= lim; d++) m = (m + go(pos + 1, (resto + d) % D, tight && d == lim)) % MOD;
    return m;
}
```

Acrescente `começou` quando zeros à esquerda importam (ex.: "dígitos vizinhos diferentes").

## Probabilidade e esperança

> Defina dp como **"quanto falta a partir daqui"**, não "quanto já foi". Quase sempre simplifica.

Se um estado pode voltar para si mesmo (Sushi: sortear prato vazio), isole o termo: `E = 1 + p·E + resto ⇒ E = (1 + resto) / (1 − p)`.

```solucao
Exemplo: dado de n faces, esperado de lançamentos até ver todas
Com k faces já vistas, a próxima face nova sai com probabilidade (n − k)/n: espera n/(n − k). `E[k] = n/(n−k) + E[k+1]`, `E[n] = 0`. Resposta `n·(1 + 1/2 + … + 1/n)`.
```

## Contagem com posição relativa

AtCoder T (permutações respeitando `<`/`>`): `dp[i][j]` = o último elemento é o j-ésimo menor entre os i primeiros. Só a ordem relativa importa; ao inserir um novo elemento, os maiores "andam uma posição". Transições por somas de prefixo: O(n²).

## Autômato

Contar strings de tamanho n que **contêm** (ou não contêm) um padrão: `dp[i][k]` = quantas strings de tamanho i terminam com o estado k do KMP (k = tamanho do maior prefixo do padrão que é sufixo). Transição pelo autômato do KMP; com vários padrões, Aho-Corasick.

## Matriz

> Se a transição não depende de i e n é gigante, pense em matriz.

Fibonacci: `[F(n+1), F(n)] = [[1,1],[1,0]]ⁿ · [1, 0]`. Caminhos de tamanho K num grafo = soma das entradas de `A^K`. Custo O(s³ log n) com s = nº de estados.

## Lições-chave

- Em árvore, o estado é o que o pai precisa saber do filho.
- Em esperança, "quanto falta a partir daqui".
- Em dígitos, sempre f(R) − f(L−1).
- Permutações com restrições: posição relativa.
- Transição linear fixa + n gigante ⇒ matriz.

## Treino

- [ ] AtCoder DP [G Longest Path](/atcoder-dp-contest/g-longest-path)
- [ ] AtCoder DP [I Coins](/atcoder-dp-contest/i-coins) e [J Sushi](/atcoder-dp-contest/j-sushi)
- [ ] AtCoder DP [O Matching](/atcoder-dp-contest/o-matching)
- [ ] AtCoder DP [P Independent Set](/atcoder-dp-contest/p-independent-set)
- [ ] AtCoder DP [R Walk](/atcoder-dp-contest/r-walk)
- [ ] AtCoder DP [S Digit Sum](/atcoder-dp-contest/s-digit-sum)
- [ ] AtCoder DP [T Permutation](/atcoder-dp-contest/t-permutation)
- [ ] AtCoder DP [U Grouping](/atcoder-dp-contest/u-grouping)
- [ ] AtCoder DP [V Subtree](/atcoder-dp-contest/v-subtree)
- [ ] CSES [Counting Towers](https://cses.fi/problemset/task/2413)
- [ ] CSES [Elevator Rides](https://cses.fi/problemset/task/1653)
- [ ] CSES [Counting Numbers](https://cses.fi/problemset/task/2220)
- [ ] CSES [Tree Matching](https://cses.fi/problemset/task/1130)
- [ ] CSES [Tree Distances I](https://cses.fi/problemset/task/1131) e [II](https://cses.fi/problemset/task/1132)
- [ ] CSES [Throwing Dice](https://cses.fi/problemset/task/1096)
- [ ] CSES [Graph Paths I](https://cses.fi/problemset/task/1723)
- [ ] Codeforces [1092F Tree with Maximum Cost](https://codeforces.com/problemset/problem/1092/F)
- [ ] Codeforces [219D Choosing Capital for Treeland](https://codeforces.com/problemset/problem/219/D)
- [ ] Codeforces [1187E Tree Painting](https://codeforces.com/problemset/problem/1187/E)
- [ ] Codeforces [815C Karen and Supermarket](https://codeforces.com/problemset/problem/815/C)
- [ ] Codeforces [580D Kefa and Dishes](https://codeforces.com/problemset/problem/580/D)
- [ ] Codeforces [8C Looking for Order](https://codeforces.com/problemset/problem/8/C)
- [ ] Codeforces [11D A Simple Task](https://codeforces.com/problemset/problem/11/D)
- [ ] Codeforces [16E Fish](https://codeforces.com/problemset/problem/16/E)
- [ ] Codeforces [1036C Classy Numbers](https://codeforces.com/problemset/problem/1036/C)
- [ ] Codeforces [628D Magic Numbers](https://codeforces.com/problemset/problem/628/D)
- [ ] Codeforces [148D Bag of mice](https://codeforces.com/problemset/problem/148/D)
- [ ] Codeforces [518D Ilya and Escalator](https://codeforces.com/problemset/problem/518/D)
- [ ] Codeforces [1265E Beautiful Mirrors](https://codeforces.com/problemset/problem/1265/E)
- [ ] Codeforces [166E Tetrahedron](https://codeforces.com/problemset/problem/166/E)
- [ ] Codeforces [559C Gerald and Giant Chess](https://codeforces.com/problemset/problem/559/C)
- [ ] Codeforces [1015F Bracket Substring](https://codeforces.com/problemset/problem/1015/F)
- [ ] Codeforces [222E Decoding Genome](https://codeforces.com/problemset/problem/222/E)

## Você passa quando…

- [ ] Resolvo árvore, bitmask e dígitos sem olhar editorial
- [ ] Faço rerooting de primeira

```quiz
{"titulo": "Qual estrutura?", "perguntas": [
 {"p": "\"Para cada vértice, qual seria a resposta se ele fosse a raiz?\"", "opcoes": ["Bitmask", "Rerooting", "Dígitos", "Intervalos"], "certa": 1, "explicacao": "Duas DFS: down e up."},
 {"p": "Contar números em [L, R] com soma de dígitos divisível por 7, R ≤ 10¹⁸.", "opcoes": ["Força bruta", "DP de dígitos com f(R) − f(L−1)", "Matriz", "Bitmask"], "certa": 1, "explicacao": "Estado (pos, resto, tight)."},
 {"p": "n ≤ 18 pessoas, distribuir tarefas, cada pessoa uma vez.", "opcoes": ["dp[mask]", "dp[l][r]", "dp em árvore", "CHT"], "certa": 0, "explicacao": "n ≤ 20 é a assinatura de bitmask."},
 {"p": "Caminhos de tamanho exatamente 10¹⁸ num grafo de 30 vértices.", "opcoes": ["BFS", "Exponenciação de matriz", "Dijkstra", "Dígitos"], "certa": 1, "explicacao": "Transição linear fixa e K gigante."},
 {"p": "Valor esperado de passos até terminar um processo aleatório. Qual direção?", "opcoes": ["Do início para o fim (quanto já foi)", "Do fim para o início (quanto falta)", "Tanto faz sempre", "Não existe DP para isso"], "certa": 1, "explicacao": "\"Quanto falta\" tem base simples (0 no fim) e transições por linearidade."}
]}
```
