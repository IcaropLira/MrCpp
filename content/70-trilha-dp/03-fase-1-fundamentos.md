---
title: Fase 1 — Fundamentos
summary: Memoização, top-down e bottom-up, DP como caminho num DAG, pull e push, reconstrução e os 5 passos.
status: done
complexity: 2–3 semanas
tags: dp, estudo, memoização, estado, transição, fase 1
---

O salto de iniciante para competente é parar de perguntar "qual é a fórmula" e passar a perguntar **"qual é a informação mínima que eu preciso carregar?"**

## Memória transforma 2ⁿ em n

Uma recursão vira DP quando os subproblemas se repetem e a resposta se monta a partir deles. Ligue a memoização e compare: 41 chamadas viram 13. Para n = 50, seriam 4·10¹⁰ contra 99.

```viz
{"tipo": "fib", "n": 7}
```

Comece escrevendo **top-down** (recursão + memo), que é o jeito natural de descobrir a recorrência. Passe para **bottom-up** (tabela) quando precisar economizar memória ou usar as otimizações da Fase 4.

```cpp
long long memo[N]; bool vis[N];                       // top-down
long long f(int i) {
    if (i <= 1) return i;
    if (vis[i]) return memo[i];
    vis[i] = true;
    return memo[i] = f(i - 1) + f(i - 2);
}
long long a = 0, b = 1;                               // bottom-up, só as duas últimas
for (int i = 2; i <= n; i++) { long long c = a + b; a = b; b = c; }
```

## Toda DP é um caminho num DAG

Estados são vértices, transições são arestas, e a resposta é um caminho mínimo, máximo ou uma contagem de caminhos. A ordem de cálculo é uma ordenação topológica. Se aparecer um ciclo entre estados, falta informação no estado.

Você pode olhar as arestas nos dois sentidos: **pull** ("de onde eu vim?", `dp[i]` lê os anteriores) ou **push** ("para onde vou?", `dp[i]` escreve nos próximos). Alguns problemas só ficam simples num deles.

## Os 5 passos

1. **Estado** — `dp[...]` é exatamente o quê? Escreva a frase.
2. **Transição** — qual foi a última decisão?
3. **Base** — os menores casos.
4. **Ordem** — o que precisa estar pronto antes.
5. **Resposta e custo** — onde está a resposta; estados × custo da transição.

> Se eu soubesse a resposta para todos os prefixos (ou intervalos, ou subárvores) menores, como montaria a do atual?

## Exemplo: o sapo

Pedras com alturas `h`; o sapo pula até `k` pedras à frente pagando `|h_i − h_j|`. Qual o custo mínimo até a última?

```solucao
Estado
`dp[i]` = custo mínimo para chegar na pedra i.
```

```solucao
Transição e ordem
O último pulo veio de alguma j em [i−k, i−1]: `dp[i] = min dp[j] + |h_i − h_j|`, com `dp[0] = 0` e i crescente. O(n·k).
```

Em roxo, o que a transição consulta; em laranja, quem venceu; em verde, o caminho reconstruído.

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 50, 20], "k": 3}
```

**Reconstruir** a resposta é guardar `from[i]` (de onde veio o melhor) e seguir os ponteiros a partir do fim — ou, sem memória extra, procurar o j que satisfaz `dp[j] + custo(j, i) == dp[i]`. Quando `dp[i]` só depende da linha anterior, guarde só duas linhas (**rolling array**).

## Exemplo: Removing Digits

Dado n, a cada passo subtraia um dos dígitos de n. Quantos passos no mínimo até zero?

```solucao
Estado
`dp[x]` = mínimo de passos de x até 0.
```

````solucao
Transição e código
`dp[x] = 1 + min dp[x − d]` sobre os dígitos d > 0 de x. Base `dp[0] = 0`, x crescente.

```cpp
vector<int> dp(n + 1, INT_MAX); dp[0] = 0;
for (int x = 1; x <= n; x++)
    for (int y = x; y; y /= 10) if (y % 10) dp[x] = min(dp[x], dp[x - y % 10] + 1);
```
````

## Problemas

- [ ] [A — Frog 1](/atcoder-dp-contest/a-frog-1)
- [ ] [B — Frog 2](/atcoder-dp-contest/b-frog-2)
- [ ] [Dice Combinations](https://cses.fi/problemset/task/1633)
- [ ] [Minimizing Coins](https://cses.fi/problemset/task/1634)
- [ ] [Removing Digits](https://cses.fi/problemset/task/1637)
- [ ] [Grid Paths](https://cses.fi/problemset/task/1638)
- [ ] [455A Boredom](https://codeforces.com/problemset/problem/455/A)
- [ ] [189A Cut Ribbon](https://codeforces.com/problemset/problem/189/A)

```quiz
{"titulo": "Fundamentos", "perguntas": [
 {"p": "Uma DP tem n·m estados e cada transição custa O(k). Complexidade?", "opcoes": ["O(n + m + k)", "O(n·m)", "O(n·m·k)", "O(k²)"], "certa": 2, "explicacao": "Estados × custo de cada transição."},
 {"p": "Os estados formam um ciclo de dependências. O que isso indica?", "opcoes": ["Use memoização", "Falta informação no estado (ou não é uma DP direta)", "A DP é O(1)", "Precisa de bitmask"], "certa": 1, "explicacao": "Sem um DAG de estados não existe ordem de cálculo."},
 {"p": "Dice Combinations: formas de somar n com dados de 1 a 6, a ordem importa. Transição?", "opcoes": ["dp[n] = dp[n−1] + 6", "dp[n] = Σ dp[n−d], d = 1..6", "dp[n] = max dp[n−d]", "dp[n] = 6·dp[n−1]"], "certa": 1, "explicacao": "A última jogada foi algum d entre 1 e 6."},
 {"p": "Quando vale migrar de top-down para bottom-up?", "opcoes": ["Sempre, desde o começo", "Para economizar memória ou usar as otimizações da Fase 4", "Nunca", "Quando houver mais de 10 estados"], "certa": 1, "explicacao": "Bottom-up dá controle sobre a ordem e sobre a memória."}
]}
```
