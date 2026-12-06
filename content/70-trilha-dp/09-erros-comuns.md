---
title: Erros comuns
summary: Os bugs que derrubam uma ideia certa — estado incompleto, ordem errada, overflow, mod negativo, memória e casos base.
status: done
complexity: releia antes de cada prova
tags: dp, estudo, bugs, erros, debug
---

Uma ideia certa com um destes bugs dá WA ou TLE do mesmo jeito.

| Sintoma | Causa provável | Correção |
|---|---|---|
| Quase sempre certo, falha em casos específicos | o estado não guarda algo que a transição usa (última escolha, de quem é a vez, se já começou) | acrescente a dimensão |
| Dependência circular entre estados | estado incompleto, ou não é DP direta | mais uma dimensão, ou isole o termo (Sushi) |
| Conta o dobro | ordem dos laços em contagem | moedas por fora = combinações |
| Mochila 0/1 pega o item duas vezes | laço de capacidade crescente | de W para baixo |
| TLE com memoização | memo começa em 0 e 0 é resposta válida | use −1 ou um `vis` |
| Valor negativo absurdo | `INT_MAX + custo` estourou | INF = 1e18 em `long long` |
| Resposta negativa com mod | `(a − b) % MOD` | `((a − b) % MOD + MOD) % MOD` |
| WA só em casos grandes | produto de dois `int` | `long long`; `__int128` no CHT |
| MLE | `long long dp[5000][5000]` = 200 MB | rolling array ou `int` |
| Erro em execução com n grande | recursão funda demais | bottom-up |
| Erro no segundo caso de teste | tabela não reiniciada | reinicie só o que usou |
| Divisão dá lixo | módulo não é primo | prefixo e sufixo em vez de inverso |

## Antes de submeter

- [ ] Testei n = 1 e o menor caso do enunciado
- [ ] Testei o maior caso (tempo e memória)
- [ ] Conferi overflow nas multiplicações
- [ ] Conferi mod depois de cada subtração
- [ ] Reiniciei as tabelas entre casos de teste

```quiz
{"titulo": "Ache o bug", "perguntas": [
 {"p": "Mochila 0/1 em 1D com `for (c = w; c <= W; c++) dp[c] = max(dp[c], dp[c−w] + v)`.", "opcoes": ["Funciona", "Vira mochila ilimitada", "Dá TLE", "Dá overflow"], "certa": 1, "explicacao": "Com c crescente, dp[c−w] já pode incluir o item atual."},
 {"p": "memo começa em 0 e o código faz `if (memo[i]) return memo[i];`, numa contagem em que 0 é comum.", "opcoes": ["Resposta errada", "TLE: os estados com 0 são recalculados sempre", "Nada", "Estouro de pilha"], "certa": 1, "explicacao": "A resposta sai certa, mas a memoização deixa de valer para esses estados."},
 {"p": "INF = INT_MAX e o código faz dp[j] + custo com dp[j] = INF.", "opcoes": ["Continua INF", "Estoura para negativo e vira o mínimo", "Não compila", "Nada demais"], "certa": 1, "explicacao": "Use um INF que aguente somas, ou teste dp[j] < INF antes."}
]}
```
