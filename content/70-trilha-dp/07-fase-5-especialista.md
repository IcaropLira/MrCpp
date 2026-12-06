---
title: Fase 5 — Especialista
summary: No topo, a dificuldade é inventar o estado. Os truques de Div. 1, ICPC e olimpíada, e como continuar treinando.
status: done
complexity: contínuo
tags: dp, estudo, broken profile, slope trick, componentes conexas, cdq, berlekamp-massey, fase 5
---

Aqui as técnicas já são conhecidas; o difícil é **inventar o estado**. Cada truque abaixo é uma forma nova de escolher o que guardar.

## Guardar uma fronteira

**Broken profile**: preencha a grade célula a célula guardando como máscara a fronteira entre o feito e o que falta. Dominós numa grade n×m: O(nm·2ⁿ).

```solucao
Como fica para dominós
Na célula (i, j), o bit i da máscara diz se ela já foi ocupada por uma peça que veio de trás. Se estiver ocupada, limpe o bit e avance. Senão, coloque um dominó horizontal (liga o bit para a próxima coluna) ou vertical (se a célula de baixo estiver livre, ocupa as duas).
```

## Guardar quantos pedaços existem

**Componentes conexas**: insira os elementos em ordem de valor mantendo quantos blocos da resposta final já existem. Cada novo elemento cria um bloco, gruda na ponta de um ou une dois. Resolve contagens de permutações com restrições entre vizinhos (Kangaroo, Ant Man, Skyscrapers). Uma variação é **abrir e fechar grupos** (Group Projects).

## Guardar a forma da função

**Slope trick**: se `dp_i(x)` é convexa e linear por partes, guarde só os pontos de quebra numa heap.

```cpp
// tornar a não decrescente com custo Σ|a_i − b_i| (CF 713C, após a_i −= i)
priority_queue<long long> pq; long long ans = 0;
for (long long x : a) {
    pq.push(x);
    if (pq.top() > x) { ans += pq.top() - x; pq.pop(); pq.push(x); }
}
```

## Mudar o que se conta

- **Trocar o objeto da DP**: se n é grande e a resposta pequena, troque `dp[i] = resposta` por `dp[resposta] = menor i`. Em grades enormes com poucos obstáculos, faça DP sobre os obstáculos.
- **Contribuição**: em vez de somar f sobre todos os objetos, conte quanto cada elemento contribui.
- **Inclusão-exclusão**: conte "exatamente" a partir de "pelo menos".

## Estruturas por baixo da DP

- **Small-to-large**: quando o estado do filho é um mapa ou multiset, herde o do filho maior e insira os menores nele.
- **Meet in the middle**: duas metades de 2^(n/2), combinadas por ordenação ou hash.
- **CDQ divide & conquer**: transições com duas ou três condições de ordem, resolvidas offline sobre o tempo.
- **Berlekamp-Massey**: se a DP segue uma recorrência linear, gere os primeiros termos, descubra a recorrência e calcule o n-ésimo termo rápido.

## Como continuar

Codeforces com a tag dp entre 2000 e 2600, virtuais de AtCoder Regular e Grand Contest, e olimpíadas no [oj.uz](https://oj.uz) (IOI, APIO, CEOI, JOI). Leia o editorial **até dos que acertou**: muitas vezes existe um estado mais elegante que o seu.

## Problemas

- [ ] [626F Group Projects](https://codeforces.com/problemset/problem/626/F) — abrir e fechar grupos
- [ ] [704B Ant Man](https://codeforces.com/problemset/problem/704/B) — componentes conexas
- [ ] [CEOI 2016 Kangaroo](https://oj.uz) — componentes conexas
- [ ] [JOI 2016 Open Skyscrapers](https://oj.uz) — componentes conexas
- [ ] [1515E Phoenix and Computers](https://codeforces.com/problemset/problem/1515/E) — componentes / contagem
- [ ] [Counting Tilings](https://cses.fi/problemset/task/2181) — broken profile
- [ ] POJ 2411 Mondriaan's Dream — broken profile
- [ ] [713C Sonya and Problem Wihtout a Legend](https://codeforces.com/problemset/problem/713/C) — slope trick
- [ ] [865D Buy Low Sell High](https://codeforces.com/problemset/problem/865/D) — slope trick
- [ ] [APIO 2016 Fireworks](https://oj.uz) — slope trick em árvore
- [ ] [722E Research Rover](https://codeforces.com/problemset/problem/722/E) — trocar o objeto da DP

```quiz
{"titulo": "Qual truque?", "perguntas": [
 {"p": "Contar ladrilhamentos de uma grade 10×1000 com dominós.", "opcoes": ["Bitmask sobre todas as células", "Broken profile com fronteira de 10 bits", "CHT", "Matriz 1000×1000"], "certa": 1, "explicacao": "1024 estados de fronteira por célula."},
 {"p": "Permutações em que cada elemento é maior ou menor que os dois vizinhos, inserindo por valor.", "opcoes": ["Componentes conexas", "Dígitos", "Rerooting", "SOS"], "certa": 0, "explicacao": "Cada valor cria, gruda ou une blocos."},
 {"p": "dp(x) é convexa e linear por partes; a cada passo soma-se |x − a_i|.", "opcoes": ["Slope trick", "Li Chao", "Bitset", "Knuth"], "certa": 0, "explicacao": "Os pontos de quebra cabem numa heap."},
 {"p": "Você tem uma DP correta e lenta e precisa do termo 10¹⁸; suspeita de recorrência linear curta.", "opcoes": ["Berlekamp-Massey + exponenciação", "CDQ", "Aliens", "Meet in the middle"], "certa": 0, "explicacao": "Gere uns 100 termos, ache a recorrência e acelere."}
]}
```
