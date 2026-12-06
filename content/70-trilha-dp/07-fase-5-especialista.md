---
title: Fase 5 — Nível especialista
summary: Broken profile, componentes conexas, slope trick, trocar o objeto da DP, contribuição, inclusão-exclusão, small-to-large, CDQ e Berlekamp-Massey.
status: done
complexity: contínuo
tags: dp, estudo, broken profile, slope trick, componentes conexas, cdq, berlekamp-massey, fase 5
---

No topo, a dificuldade não está na técnica, mas em **inventar o estado**. Estes são os truques que aparecem em Div. 1, ICPC e olimpíadas internacionais.

## Os truques

### Broken profile (DP de perfil)

Preencha a grade **célula a célula**, guardando a "fronteira" entre o que já foi preenchido e o que falta como máscara de n bits. Clássico: contar ladrilhamentos n×m com dominós em O(n·m·2ⁿ).

```solucao
Esboço para dominós
Estado `dp[mask]` na célula (i, j): bit k de mask = a célula da linha k na coluna corrente já está ocupada por uma peça que veio de trás. Na célula (i, j): se ocupada, só limpa o bit; senão, coloca dominó horizontal (marca o bit para a próxima coluna) ou vertical (se a célula de baixo estiver livre, ocupa as duas). Avança para (i+1, j) ou para a próxima coluna.
```

### DP de componentes conexas

Insira os elementos **em ordem de valor** mantendo quantos "blocos" (pedaços contíguos da resposta final) existem. Cada novo elemento: cria um bloco novo, gruda numa ponta de um bloco ou une dois blocos. Resolve contagem de permutações com restrições entre vizinhos (Kangaroo, Ant Man, Skyscrapers).

### Slope trick

Quando `dp_i(x)` é convexa e linear por partes, guarde só os pontos de quebra numa heap. Operações como "somar |x − a|" ou "tomar mínimo de prefixo" viram pushes e pops. Exemplo: tornar a sequência não decrescente com custo mínimo Σ|a_i − b_i|.

```cpp
// CF 713C (versão não decrescente após a_i -= i)
priority_queue<long long> pq; long long ans = 0;
for (long long x : a) {
    pq.push(x);
    if (pq.top() > x) { ans += pq.top() - x; pq.pop(); pq.push(x); }
}
```

### Trocar o objeto da DP

Se n é grande mas a resposta é pequena, troque `dp[i] = resposta` por `dp[resposta] = menor i` (a mesma ideia do Knapsack 2, levada ao extremo). Em grades enormes com poucos obstáculos, faça DP sobre os obstáculos (Grid 2, Gerald and Giant Chess).

### Técnica de contribuição

Em vez de somar f sobre todos os objetos, conte **quanto cada elemento contribui**. Ex.: soma dos mínimos de todos os subarrays = Σ a_i · (quantos subarrays têm a_i como mínimo), com pilha monotônica.

### Inclusão-exclusão + DP

Contar "exatamente" via "pelo menos": `exatamente(k) = Σ_{j ≥ k} (−1)^{j−k} C(j, k) · pelo_menos(j)`.

### Small-to-large em árvore

Quando o estado do filho é um mapa ou multiset, herde a estrutura do filho maior e insira os menores nela: O(n log² n).

### Meet in the middle

Divida em duas metades de 2^(n/2), resolva cada uma e combine com ordenação ou hash.

### CDQ divide & conquer

Transições com duas ou três condições de ordem (ex.: `j < i`, `a_j < a_i`, `b_j < b_i`): divida pelo tempo, resolva a metade esquerda, propague para a direita com uma BIT e recurse.

### Berlekamp-Massey

Se a DP satisfaz uma recorrência linear (mesmo que você não saiba qual), gere os 2k primeiros termos com a DP lenta, encontre a recorrência com Berlekamp-Massey e calcule o n-ésimo termo rápido.

## Como treinar aqui

Filtre o Codeforces pela tag **dp** em ratings 2000–2600, faça virtual contests de AtCoder Regular/Grand Contest e resolva problemas de olimpíada no [oj.uz](https://oj.uz) (IOI, APIO, CEOI, JOI). **Leia editoriais mesmo dos problemas que acertou**: muitas vezes há um estado mais elegante que o seu.

## Treino

- [ ] Codeforces [626F Group Projects](https://codeforces.com/problemset/problem/626/F) — abrir e fechar grupos
- [ ] Codeforces [704B Ant Man](https://codeforces.com/problemset/problem/704/B) — componentes conexas
- [ ] CEOI 2016 Kangaroo ([oj.uz](https://oj.uz)) — componentes conexas
- [ ] JOI 2016 Open Skyscrapers ([oj.uz](https://oj.uz)) — componentes conexas
- [ ] Codeforces [1515E Phoenix and Computers](https://codeforces.com/problemset/problem/1515/E) — componentes / contagem
- [ ] CSES [Counting Tilings](https://cses.fi/problemset/task/2181) — broken profile
- [ ] POJ 2411 Mondriaan's Dream — broken profile
- [ ] Codeforces [713C Sonya and Problem Wihtout a Legend](https://codeforces.com/problemset/problem/713/C) — slope trick
- [ ] Codeforces [865D Buy Low Sell High](https://codeforces.com/problemset/problem/865/D) — slope trick / guloso
- [ ] APIO 2016 Fireworks ([oj.uz](https://oj.uz)) — slope trick em árvore
- [ ] Codeforces [722E Research Rover](https://codeforces.com/problemset/problem/722/E) — trocar o objeto da DP
- [ ] Virtual de AtCoder Regular Contest
- [ ] Virtual de AtCoder Grand Contest

```quiz
{"titulo": "Truques de especialista", "perguntas": [
 {"p": "Contar ladrilhamentos de uma grade 10×1000 com dominós.", "opcoes": ["Bitmask sobre todas as células", "Broken profile: máscara da fronteira (2¹⁰)", "CHT", "Matriz 1000×1000"], "certa": 1, "explicacao": "Fronteira de 10 células ⇒ 1024 estados por célula."},
 {"p": "Permutações onde cada elemento é maior ou menor que ambos os vizinhos, inserindo por valor.", "opcoes": ["Componentes conexas", "Dígitos", "Rerooting", "SOS"], "certa": 0, "explicacao": "Cada valor cria, gruda ou une blocos."},
 {"p": "dp(x) é convexa e linear por partes; a cada passo soma-se |x − a_i|.", "opcoes": ["Slope trick", "Li Chao", "Bitset", "Knuth"], "certa": 0, "explicacao": "Os pontos de quebra cabem numa heap."},
 {"p": "Você tem uma DP O(n·k²) correta e precisa do termo n = 10¹⁸; suspeita de recorrência linear de ordem ≤ 50.", "opcoes": ["Berlekamp-Massey + exponenciação", "CDQ", "Aliens", "Meet in the middle"], "certa": 0, "explicacao": "Gere ~100 termos, ache a recorrência e use exponenciação de polinômio/matriz."}
]}
```
