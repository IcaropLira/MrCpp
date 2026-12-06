---
title: Erros comuns em DP
summary: Os bugs que mais derrubam soluções corretas — estado incompleto, ordem errada, overflow, mod negativo, memória, inicialização e casos base.
status: done
complexity: revise antes de cada prova
tags: dp, estudo, bugs, erros, debug
---

Uma ideia certa com um destes bugs dá WA ou TLE do mesmo jeito. Leia antes de cada prova.

## Modelagem

- **Estado incompleto**: a transição precisa de algo que o estado não guarda (última escolha, quem joga, se já começou). Sintoma: a recorrência "quase" funciona e falha em casos específicos.
- **Ciclo entre estados**: se `dp[a]` depende de `dp[b]` e vice-versa, falta dimensão ou o problema não é DP direta (talvez Dijkstra, ou isolar o termo como no Sushi).
- **Contar duas vezes**: em contagem, confira se 1+2 e 2+1 devem ser iguais (ordem dos laços).
- **Guloso disfarçado**: troco com {1, 3, 4} e X = 6 — o guloso dá 3 moedas, a DP dá 2.

## Ordem e inicialização

- **Ordem de cálculo errada**: intervalos por tamanho crescente, árvore em pós-ordem, mochila 0/1 com capacidade decrescente.
- **Valor "não calculado" que é resposta válida**: memo com 0 quando 0 é possível. Use −1 ou um vetor `vis`.
- **∞ mal escolhido**: `INT_MAX + custo` estoura. Use `1e18` em `long long` (ou `0x3f3f3f3f` em `int`, que permite somar duas vezes).
- **Reiniciar entre casos de teste**: `memset` do tamanho certo, ou só as posições usadas (multi-teste com soma de n limitada).
- **Caso base esquecido**: `dp[0] = 1` em contagem, `dp[0] = 0` em mínimo.

## Aritmética

- **Overflow**: produtos `a * b` com a, b < 10⁹+7 precisam de `long long`; comparações de retas no CHT precisam de `__int128`.
- **Mod negativo**: `(a − b) % MOD` pode ser negativo em C++. Use `((a − b) % MOD + MOD) % MOD`.
- **Divisão com mod**: só com inverso modular, e só se MOD for primo (no AtCoder V o módulo é qualquer: use prefixo/sufixo).
- **Ponto flutuante**: imprima com precisão suficiente (`printf("%.10f")`).

## Desempenho

- **Memória**: `long long dp[5000][5000]` = 200 MB. Use rolling array ou `int`.
- **Recursão funda**: top-down com 10⁶ níveis estoura a pilha; prefira bottom-up.
- **`map` como memo**: fator log e constante alta; prefira vetor quando o estado é denso.
- **`vector<vector<…>>` dentro do laço**: alocação repetida. Aloque uma vez.
- **Ordem de acesso**: percorra a última dimensão no laço mais interno (cache).

## Checklist antes de submeter

- [ ] Testei n = 1 e n mínimo do enunciado
- [ ] Testei o maior caso (tempo e memória)
- [ ] Conferi overflow em todas as multiplicações
- [ ] Conferi mod depois de toda subtração
- [ ] Reiniciei as tabelas entre casos de teste

```quiz
{"titulo": "Ache o bug", "perguntas": [
 {"p": "Mochila 0/1 em 1D com `for (c = w; c <= W; c++) dp[c] = max(dp[c], dp[c−w] + v)`. O que acontece?", "opcoes": ["Funciona", "Vira mochila ilimitada: o item pode ser pego várias vezes", "Dá TLE", "Dá overflow"], "certa": 1, "explicacao": "Com c crescente, dp[c−w] já pode incluir o item atual."},
 {"p": "memo inicializado com 0 e `if (memo[i]) return memo[i];` numa contagem em que 0 é resposta comum. Efeito?", "opcoes": ["Resposta errada", "TLE: estados com resposta 0 são recalculados sempre", "Nada", "Estouro de pilha garantido"], "certa": 1, "explicacao": "A resposta fica certa, mas a memoização deixa de funcionar para esses estados."},
 {"p": "`dp[i] = (pre[r] − pre[l−1]) % MOD` e às vezes a saída é negativa. Correção?", "opcoes": ["Usar unsigned", "Somar MOD antes do % final", "Usar double", "Trocar a ordem dos laços"], "certa": 1, "explicacao": "((x % MOD) + MOD) % MOD."},
 {"p": "INF = INT_MAX e `dp[j] + custo` com dp[j] = INF.", "opcoes": ["Fica INF", "Overflow para negativo e vira o mínimo", "Erro de compilação", "Nada demais"], "certa": 1, "explicacao": "Use um INF que suporte somas (1e18 em long long) ou teste dp[j] < INF antes."}
]}
```
