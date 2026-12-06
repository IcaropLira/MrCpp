---
title: Fase 3 — DP em estruturas
summary: O estado vira um objeto — subárvore, subconjunto, posição num número, estado de um autômato ou de uma distribuição.
status: done
complexity: 6–8 semanas
tags: dp, estudo, árvore, rerooting, bitmask, dígitos, esperança, matriz, fase 3
---

Aqui o estado deixa de ser um prefixo e passa a ser um **objeto**. É a fase que separa quem sabe DP de quem é bom em DP.

## DAG

Se o grafo é acíclico, ordene topologicamente e relaxe: `dp[v]` = maior caminho terminando em v. Toda DP que você já escreveu era isso com o DAG implícito; aqui ele aparece explícito (Longest Path).

## Árvore

> O estado é o que o pai precisa saber sobre a subárvore do filho.

Para pintar sem dois pretos vizinhos, o pai só precisa da cor do filho: `dp[v][0/1]`. As folhas são resolvidas primeiro, em pós-ordem.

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

**Mochila em árvore** (`dp[v][k]` = melhor com k nós na subárvore): junte cada filho como numa mochila, limitando os laços pelos tamanhos já vistos. O total é O(n²), não O(n³), porque cada par de vértices é combinado uma vez só, no ancestral comum deles.

## Rerooting

Quando a pergunta é "para **cada** vértice como raiz", faça duas passadas: uma calcula `down` (a subárvore), a outra empurra a informação do pai para os filhos (`up`). Na soma das distâncias, `ans[filho] = ans[pai] + n − 2·sz[filho]`.

```viz
{"tipo": "arvore", "problema": "distancias", "arestas": [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6]]}
```

Se a combinação não tem inversa (produto mod um M qualquer, máximo), tire um filho com produtos de prefixo e sufixo.

## Bitmask

Com n ≤ 20, um subconjunto é um inteiro. `dp[mask][último]` resolve o caixeiro viajante em O(2ⁿn²). Às vezes uma dimensão é implícita: no Matching, o próximo homem é `popcount(mask)`.

```solucao
Por que percorrer submáscaras de todas as máscaras custa 3ⁿ?
Cada bit está fora de mask, em mask mas fora da submáscara, ou na submáscara. Contamos exatamente essas 3ⁿ atribuições.
```

## Dígitos

Conte quantos números de 0 a R têm a propriedade e responda **f(R) − f(L−1)**. O estado é `(posição, flag "ainda colado no limite", o que a propriedade precisa)`, e `começou` quando zeros à esquerda importam.

```cpp
long long go(int pos, int resto, bool tight) {
    if (pos == (int)R.size()) return resto == 0;
    long long &m = memo[pos][resto][tight];
    if (m != -1) return m;
    m = 0;
    for (int d = 0, lim = tight ? R[pos] - '0' : 9; d <= lim; d++)
        m = (m + go(pos + 1, (resto + d) % D, tight && d == lim)) % MOD;
    return m;
}
```

## Probabilidade e esperança

Defina dp como **quanto falta a partir daqui**: a base fica trivial (0 no fim) e a linearidade da esperança faz o resto. Se um estado volta para si mesmo, isole o termo: `E = 1 + p·E + r` dá `E = (1 + r)/(1 − p)` — é o que acontece no Sushi.

```solucao
Exemplo: lançar um dado de n faces até ver todas
Com k faces vistas, a próxima nova sai com probabilidade (n−k)/n, então a espera é n/(n−k). `E[k] = n/(n−k) + E[k+1]`, `E[n] = 0`, e a resposta é n·(1 + 1/2 + … + 1/n).
```

## Contagem, autômatos e matriz

- **Posição relativa**: em permutações com restrições, guarde só a ordem do último entre os i primeiros (`dp[i][j]`, o último é o j-ésimo menor). É o Permutation.
- **Autômato**: para contar strings que contêm ou evitam um padrão, `dp[i][estado do KMP]`; com vários padrões, Aho-Corasick.
- **Matriz**: se a transição não depende de i e n vai a 10¹⁸, eleve a matriz de transição: O(s³ log n).

## Problemas

- [ ] [G — Longest Path](/atcoder-dp-contest/g-longest-path)
- [ ] [I — Coins](/atcoder-dp-contest/i-coins)
- [ ] [J — Sushi](/atcoder-dp-contest/j-sushi)
- [ ] [O — Matching](/atcoder-dp-contest/o-matching)
- [ ] [P — Independent Set](/atcoder-dp-contest/p-independent-set)
- [ ] [R — Walk](/atcoder-dp-contest/r-walk)
- [ ] [S — Digit Sum](/atcoder-dp-contest/s-digit-sum)
- [ ] [T — Permutation](/atcoder-dp-contest/t-permutation)
- [ ] [U — Grouping](/atcoder-dp-contest/u-grouping)
- [ ] [V — Subtree](/atcoder-dp-contest/v-subtree)
- [ ] [Counting Towers](https://cses.fi/problemset/task/2413) — estado pelo formato da última linha
- [ ] [Elevator Rides](https://cses.fi/problemset/task/1653) — bitmask com par (viagens, peso)
- [ ] [Counting Numbers](https://cses.fi/problemset/task/2220)
- [ ] [Tree Matching](https://cses.fi/problemset/task/1130)
- [ ] [Tree Distances I](https://cses.fi/problemset/task/1131)
- [ ] [Tree Distances II](https://cses.fi/problemset/task/1132)
- [ ] [Throwing Dice](https://cses.fi/problemset/task/1096)
- [ ] [Graph Paths I](https://cses.fi/problemset/task/1723)
- [ ] [1092F Tree with Maximum Cost](https://codeforces.com/problemset/problem/1092/F) — rerooting
- [ ] [219D Choosing Capital for Treeland](https://codeforces.com/problemset/problem/219/D) — rerooting
- [ ] [1187E Tree Painting](https://codeforces.com/problemset/problem/1187/E) — rerooting
- [ ] [815C Karen and Supermarket](https://codeforces.com/problemset/problem/815/C) — mochila em árvore
- [ ] [580D Kefa and Dishes](https://codeforces.com/problemset/problem/580/D) — bitmask
- [ ] [8C Looking for Order](https://codeforces.com/problemset/problem/8/C) — bitmask
- [ ] [11D A Simple Task](https://codeforces.com/problemset/problem/11/D) — contar ciclos
- [ ] [16E Fish](https://codeforces.com/problemset/problem/16/E) — bitmask + probabilidade
- [ ] [1036C Classy Numbers](https://codeforces.com/problemset/problem/1036/C) — dígitos
- [ ] [628D Magic Numbers](https://codeforces.com/problemset/problem/628/D) — dígitos
- [ ] [148D Bag of mice](https://codeforces.com/problemset/problem/148/D) — probabilidade
- [ ] [518D Ilya and Escalator](https://codeforces.com/problemset/problem/518/D) — esperança
- [ ] [1265E Beautiful Mirrors](https://codeforces.com/problemset/problem/1265/E) — esperança
- [ ] [166E Tetrahedron](https://codeforces.com/problemset/problem/166/E) — contagem
- [ ] [559C Gerald and Giant Chess](https://codeforces.com/problemset/problem/559/C) — DP sobre os obstáculos
- [ ] [1015F Bracket Substring](https://codeforces.com/problemset/problem/1015/F) — DP + autômato KMP
- [ ] [222E Decoding Genome](https://codeforces.com/problemset/problem/222/E) — matriz

```quiz
{"titulo": "Qual estrutura?", "perguntas": [
 {"p": "Para cada vértice, qual seria a resposta se ele fosse a raiz?", "opcoes": ["Bitmask", "Rerooting", "Dígitos", "Intervalos"], "certa": 1, "explicacao": "Duas DFS: down e up."},
 {"p": "Números em [L, R], R ≤ 10¹⁸, com soma de dígitos divisível por 7.", "opcoes": ["Força bruta", "Dígitos com f(R) − f(L−1)", "Matriz", "Bitmask"], "certa": 1, "explicacao": "Estado (pos, resto, tight)."},
 {"p": "18 pessoas, 18 tarefas, cada pessoa faz uma.", "opcoes": ["dp[mask]", "dp[l][r]", "DP em árvore", "CHT"], "certa": 0, "explicacao": "n ≤ 20 é a assinatura de bitmask."},
 {"p": "Caminhos de tamanho exatamente 10¹⁸ num grafo de 30 vértices.", "opcoes": ["BFS", "Exponenciação de matriz", "Dijkstra", "Dígitos"], "certa": 1, "explicacao": "Transição linear fixa e K gigante."},
 {"p": "Esperado de passos até terminar um processo aleatório. Em que direção definir a DP?", "opcoes": ["Quanto já foi", "Quanto falta", "Tanto faz sempre", "Não existe DP"], "certa": 1, "explicacao": "\"Quanto falta\" tem base 0 no fim e transições pela linearidade."}
]}
```
