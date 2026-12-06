---
title: Fase 1 — Fundamentos
summary: Subproblemas sobrepostos, top-down × bottom-up, DP como caminho num DAG, pull × push, reconstrução e o framework de 5 passos.
status: done
complexity: 2–3 semanas
tags: dp, estudo, memoização, estado, transição, fase 1
---

O salto de iniciante para competente é um só: parar de pensar em "qual fórmula" e passar a pensar em **"qual informação mínima eu preciso carregar"**.

## Por que memoizar transforma 2ⁿ em n

Dois ingredientes fazem uma recursão virar DP:

- **Subestrutura ótima**: a resposta do problema se monta a partir das respostas de subproblemas.
- **Subproblemas sobrepostos**: os mesmos subproblemas aparecem várias vezes.

Ligue a memoização abaixo e compare o número de chamadas.

```viz
{"tipo": "fib", "n": 7}
```

Sem memória, `fib(7)` faz 41 chamadas; com memória, 13. Para n = 50 a diferença é entre ~4·10¹⁰ e 99.

## Top-down × bottom-up

| | Top-down (recursão + memo) | Bottom-up (tabela) |
|---|---|---|
| Ordem de cálculo | automática | você escolhe |
| Estados calculados | só os alcançáveis | todos |
| Memória | tabela + pilha de recursão | dá para guardar só as últimas linhas |
| Otimizações da Fase 4 | difícil | natural |

Comece **top-down**, que é mais natural; migre para **bottom-up** quando precisar economizar memória ou usar as técnicas da Fase 4.

```cpp
// top-down
long long memo[N]; bool vis[N];
long long f(int i) {
    if (i <= 1) return i;
    if (vis[i]) return memo[i];
    vis[i] = true;
    return memo[i] = f(i - 1) + f(i - 2);
}
// bottom-up com rolling array
long long a = 0, b = 1;
for (int i = 2; i <= n; i++) { long long c = a + b; a = b; b = c; }
```

## DP como caminho num DAG

Estados são vértices, transições são arestas. **Toda DP é um caminho mínimo, máximo ou contagem de caminhos num DAG.** A ordem de cálculo é uma ordenação topológica desse DAG. Se houver ciclo entre estados, não é DP (ou o estado está mal definido).

## Pull × push

- **Pull**: `dp[i]` *puxa* de quem veio antes — "de onde eu poderia ter vindo?".
- **Push**: `dp[i]` *empurra* para frente — "para onde posso ir daqui?".

```cpp
// pull                                   // push
for (int i = 1; i < n; i++)               for (int i = 0; i < n; i++)
  for (int j : {i-1, i-2}) if (j >= 0)      for (int j : {i+1, i+2}) if (j < n)
    dp[i] = min(dp[i], dp[j] + c(j,i));       dp[j] = min(dp[j], dp[i] + c(i,j));
```

Alguns problemas só ficam simples em um dos dois (o Matching, com bitmask, é mais natural em push).

## O framework de 5 passos

Use em **todo** problema:

1. **Estado**: `dp[...]` = o quê, exatamente? Escreva a frase.
2. **Transição**: a última decisão. De onde eu venho, ou para onde vou?
3. **Base**: os menores casos.
4. **Ordem**: em que ordem calcular para que tudo de que preciso já esteja pronto.
5. **Resposta e complexidade**: onde está a resposta na tabela e quanto custa (nº de estados × custo da transição).

> Pergunta que destrava 80% dos problemas: **"se eu soubesse a resposta para todos os prefixos (ou subintervalos, ou subárvores) menores, como eu montaria a do atual?"**

## Exemplo resolvido: Frog

Pedras com alturas `h`; o sapo pula até `k` pedras à frente pagando `|h_i − h_j|`. Custo mínimo até a última.

```solucao
Os 5 passos
1. **Estado**: `dp[i]` = custo mínimo para chegar na pedra i.
2. **Transição**: o último pulo veio de alguma j em [i−k, i−1]: `dp[i] = min dp[j] + |h_i − h_j|`.
3. **Base**: `dp[0] = 0`.
4. **Ordem**: i crescente.
5. **Resposta** `dp[n−1]`, **complexidade** O(n·k).
```

Veja a tabela sendo preenchida. Em roxo, os estados que a transição consulta; em laranja, o que venceu.

```viz
{"tipo": "tabela", "problema": "sapo", "h": [10, 30, 40, 50, 20], "k": 3}
```

## Reconstrução da solução

Duas formas:

- Guardar `from[i]` = de onde veio o melhor valor, e seguir os ponteiros a partir da resposta.
- Ou, sem memória extra, refazer o caminho de trás para frente: estando em i, procure j com `dp[j] + custo(j, i) == dp[i]`.

```cpp
vector<int> path;
for (int i = n - 1; i != -1; i = from[i]) path.push_back(i);
reverse(path.begin(), path.end());
```

## Economia de memória: rolling array

Se `dp[i][·]` só usa `dp[i−1][·]`, guarde duas linhas (`dp[i & 1]`) ou, quando a ordem permite, uma linha só (mochila 0/1 com laço decrescente).

## Exemplo resolvido: Removing Digits (CSES)

Dado n, a cada passo subtraia um dígito de n. Mínimo de passos até 0.

````solucao
Solução
- **Estado**: `dp[x]` = mínimo de passos de x até 0.
- **Transição**: `dp[x] = 1 + min_{d dígito de x, d > 0} dp[x − d]`.
- **Base**: `dp[0] = 0`. **Ordem**: x crescente. **O(n · 7)**.

```cpp
vector<int> dp(n + 1, INT_MAX); dp[0] = 0;
for (int x = 1; x <= n; x++)
    for (int y = x; y; y /= 10) if (y % 10) dp[x] = min(dp[x], dp[x - y % 10] + 1);
```
````

## Treino

- [ ] AtCoder DP [A Frog 1](/atcoder-dp-contest/a-frog-1)
- [ ] AtCoder DP [B Frog 2](/atcoder-dp-contest/b-frog-2)
- [ ] AtCoder DP [C Vacation](/atcoder-dp-contest/c-vacation)
- [ ] CSES [Dice Combinations](https://cses.fi/problemset/task/1633)
- [ ] CSES [Minimizing Coins](https://cses.fi/problemset/task/1634)
- [ ] CSES [Removing Digits](https://cses.fi/problemset/task/1637)
- [ ] CSES [Grid Paths](https://cses.fi/problemset/task/1638)
- [ ] Codeforces [455A Boredom](https://codeforces.com/problemset/problem/455/A)
- [ ] Codeforces [189A Cut Ribbon](https://codeforces.com/problemset/problem/189/A)

## Você passa quando…

- [ ] Defino estado e transição de um problema novo sozinho
- [ ] Escrevo a mesma DP em top-down e em bottom-up
- [ ] Reconstruo o caminho ótimo, não só o valor

```quiz
{"titulo": "Fundamentos", "perguntas": [
 {"p": "Qual é a complexidade de uma DP com n·m estados e transição O(k)?", "opcoes": ["O(n + m + k)", "O(n·m)", "O(n·m·k)", "O(k²)"], "certa": 2, "explicacao": "Nº de estados × custo de cada transição."},
 {"p": "Se os estados formam um ciclo de dependências, o que isso indica?", "opcoes": ["Use memoização", "O estado está mal definido (ou falta uma dimensão)", "A DP é O(1)", "Precisa de bitmask"], "certa": 1, "explicacao": "DP precisa de um DAG de estados para ter ordem de cálculo."},
 {"p": "Quando migrar de top-down para bottom-up?", "opcoes": ["Sempre, desde o começo", "Quando precisar de rolling array ou otimizações da Fase 4", "Nunca", "Quando houver mais de 10 estados"], "certa": 1, "explicacao": "Top-down é mais natural para descobrir a recorrência; bottom-up dá controle da ordem e da memória."},
 {"p": "Em Dice Combinations (formas de somar n com dados 1..6, ordem importa), qual é a transição?", "opcoes": ["dp[n] = dp[n−1] + 6", "dp[n] = Σ_{d=1..6} dp[n−d]", "dp[n] = max dp[n−d]", "dp[n] = 6·dp[n−1]"], "certa": 1, "explicacao": "A última jogada foi algum d entre 1 e 6."}
]}
```
