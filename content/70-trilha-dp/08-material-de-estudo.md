---
title: Material de estudo
summary: Livros, sites, vídeos e blogs por fase — use um livro como espinha dorsal e o resto como referência por tópico.
status: done
complexity: leia o módulo da fase em que você está
tags: dp, estudo, livros, referências, blogs
---

Use **um livro como espinha dorsal** e o resto como referência por tópico. Não tente ler tudo: leia o módulo da fase em que você está.

## Livros

| Material | Tipo | Fases | Por que usar |
|---|---|---|---|
| [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) (Antti Laaksonen), cap. 7 e 10 | livro gratuito | 1–3 | curto, direto, casado com a lista do CSES |
| [Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/) (Jeff Erickson), cap. 2–3 | livro gratuito | 1–2 | a melhor explicação de "como pensar recursivamente" |
| Algorithm Design (Kleinberg & Tardos), cap. 6 | livro | 1–2 | rigor: prova de corretude e exemplos clássicos |
| CLRS, cap. "Dynamic Programming" | livro | 1–2 | referência formal (subestrutura ótima, matrizes, LCS, BST ótima) |

## Sites e trilhas

| Material | Fases | Por que usar |
|---|---|---|
| [USACO Guide](https://usaco.guide) — módulos Gold e Platinum de DP | 2–5 | trilha organizada por tópico, com problemas e soluções |
| [cp-algorithms](https://cp-algorithms.com) — seção Dynamic Programming | 4 | D&C, Knuth, CHT, Li Chao bem explicados |
| [Noic](https://noic.com.br) e Neps Academy | 1–3 | aulas de PD em português, foco em OBI |
| [CSES Problem Set](https://cses.fi/problemset/) | 1–3 | a lista que acompanha o Handbook |
| [AtCoder DP Contest](https://atcoder.jp/contests/dp) | 2–4 | os 26 problemas-espinha; resolvidos [aqui](/atcoder-dp-contest) |

## Vídeos

| Material | Fases | Por que usar |
|---|---|---|
| MIT 6.006 — aulas de DP (Erik Demaine) | 1–2 | o método SRTBOT, equivalente ao framework de 5 passos |
| Errichto — série de DP no YouTube | 1–3 | resolução ao vivo, mostra o raciocínio |

## Blogs do Codeforces

| Material | Fases | Por que usar |
|---|---|---|
| [zscoder — Non-trivial DP Tricks and Techniques](https://codeforces.com/blog/entry/47764) | 3–5 | componentes conexas, abrir/fechar intervalos, trocar o objeto da DP |
| [usaxena95 — SOS DP](https://codeforces.com/blog/entry/45223) | 4 | o tutorial de referência de Sum over Subsets, com lista de problemas |
| [zscoder — Slope Trick](https://codeforces.com/blog/entry/47821) | 5 | apresenta a técnica |
| [Kuroni — Slope trick explained](https://codeforces.com/blog/entry/77298) | 5 | formaliza a técnica |

Termos para buscar no Codeforces (blogs que valem a leitura): *DP optimizations*, *Aliens trick*, *Knuth optimization*, *Li Chao tree*, *broken profile*, *rerooting*, *CDQ divide and conquer*.

## Leituras por fase

- [ ] Fase 1: Erickson cap. 2–3 **ou** Handbook cap. 7
- [ ] Fase 1: uma aula de DP do MIT 6.006
- [ ] Fase 2: Handbook cap. 7 completo + USACO Guide Gold "Knapsack" e "Paths on Grids"
- [ ] Fase 3: Handbook cap. 10 (bits) + USACO Guide "DP on Trees", "Bitmask DP", "Digit DP"
- [ ] Fase 4: cp-algorithms "Divide and Conquer DP", "Knuth's Optimization", "Convex Hull Trick"
- [ ] Fase 4: blog de SOS DP (usaxena95)
- [ ] Fase 5: blog de zscoder sobre truques não triviais
- [ ] Fase 5: os dois blogs de slope trick

## Dentro do Mr. C++

- Implementações: [DP clássica](/dp-classica), [DP avançada](/dp-avancada), [Complementos de DP](/complementos-dp), [DP em árvore avançada](/dp-em-arvore-avancada), [Aulas: DP](/aulas-dp).
- Resumos para prova: [Programação dinâmica — teoria](/teoria-dp).
