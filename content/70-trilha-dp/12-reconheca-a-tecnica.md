---
title: Simulado — reconheça a técnica
summary: 16 enunciados curtos para treinar o reflexo de bater o olho e saber o estado e a técnica, com a explicação de cada resposta.
status: done
complexity: 15 minutos
tags: dp, estudo, quiz, simulado, reconhecimento de padrões
---

Craque é quem reconhece o padrão em segundos. Leia cada enunciado, decida a técnica antes de olhar as opções e só então responda. Refaça este simulado a cada fase concluída.

```quiz
{"titulo": "Bloco 1 — padrões clássicos", "perguntas": [
 {"p": "n ≤ 10⁵ casas em linha com valores; escolha casas sem pegar duas vizinhas maximizando a soma.", "opcoes": ["dp[i] prefixo: max(dp[i−1], dp[i−2] + a_i)", "Bitmask", "Intervalos dp[l][r]", "Guloso pelo maior valor"], "certa": 0, "explicacao": "Prefixo linear clássico (House Robber)."},
 {"p": "Duas strings de tamanho 2000; menor número de operações (inserir, remover, trocar) para transformar uma na outra.", "opcoes": ["LIS", "Distância de edição dp[i][j]", "Hashing", "Bitmask"], "certa": 1, "explicacao": "Estado nos prefixos das duas strings."},
 {"p": "n ≤ 300 números em fila; remover um custa o produto com os vizinhos; maximize o total (Burst Balloons).", "opcoes": ["dp[i] prefixo", "dp[l][r] com o último a ser removido no intervalo", "Mochila", "CHT"], "certa": 1, "explicacao": "Pense no ÚLTIMO elemento removido de [l, r]: ele divide em dois subproblemas independentes."},
 {"p": "n ≤ 2·10⁵; maior subsequência estritamente crescente.", "opcoes": ["dp O(n²)", "Paciência com lower_bound, O(n log n)", "LCS com a ordenada", "Bitmask"], "certa": 1, "explicacao": "n² seria 4·10¹⁰."},
 {"p": "Envelopes (w, h): maior cadeia em que cada um cabe estritamente no próximo.", "opcoes": ["LIS 2D: ordenar por w crescente e h decrescente e fazer LIS em h", "Mochila", "Grafo com Dijkstra", "Intervalos"], "certa": 0, "explicacao": "h decrescente em empates de w impede usar dois envelopes de mesma largura."},
 {"p": "Contar formas de subir n degraus com passos de 1, 2 ou 3, n ≤ 10¹⁸.", "opcoes": ["dp linear", "Exponenciação de matriz 3×3", "Dígitos", "Fórmula fechada com 2ⁿ"], "certa": 1, "explicacao": "Transição linear fixa com n gigante."}
]}
```

```quiz
{"titulo": "Bloco 2 — DP em estruturas", "perguntas": [
 {"p": "Árvore com n ≤ 2·10⁵; maior conjunto de vértices sem dois adjacentes.", "opcoes": ["dp[v][0/1] em pós-ordem", "Bitmask", "Guloso: pegar sempre o vértice de maior grau", "Matriz"], "certa": 0, "explicacao": "O pai só precisa saber se o filho foi escolhido. (O guloso pelas folhas também funciona, mas a DP generaliza para pesos.)"},
 {"p": "Árvore; para cada vértice, a maior distância até outro vértice.", "opcoes": ["BFS de cada vértice", "Rerooting com as duas maiores profundidades dos filhos", "Bitmask", "Dígitos"], "certa": 1, "explicacao": "down[v] e up[v]; guardar o 1º e o 2º maiores para excluir o filho atual."},
 {"p": "n ≤ 16 cidades; menor ciclo que visita todas.", "opcoes": ["dp[mask][último]", "Dijkstra", "Intervalos", "CHT"], "certa": 0, "explicacao": "Caixeiro viajante em O(2ⁿ n²)."},
 {"p": "Quantos números em [L, R] (R ≤ 10¹⁸) não têm dois dígitos vizinhos iguais?", "opcoes": ["Dígitos com estado (pos, último dígito, tight, começou)", "Matriz", "Bitmask", "Força bruta"], "certa": 0, "explicacao": "\"Começou\" é necessário: zeros à esquerda não contam como dígito vizinho."},
 {"p": "Valor esperado de lançamentos de um dado até sair o mesmo número duas vezes seguidas.", "opcoes": ["Esperança \"quanto falta\" com 2 estados", "Bitmask", "Intervalos", "Simulação"], "certa": 0, "explicacao": "E_início = 1 + E_depois; E_depois = 1 + (5/6)·E_depois ⇒ 6; total 7."}
]}
```

```quiz
{"titulo": "Bloco 3 — otimizações", "perguntas": [
 {"p": "dp[i] = min_{j<i} dp[j] + (x_i − x_j)² + C, x crescente, n = 2·10⁵.", "opcoes": ["CHT com deque", "Knuth", "SOS", "Bitset"], "certa": 0, "explicacao": "Termo cruzado x_j·x_i, inclinações e consultas monotônicas."},
 {"p": "Dividir n = 4000 pessoas em k = 800 gôndolas consecutivas minimizando a soma das inimizades dentro de cada gôndola.", "opcoes": ["Divide & Conquer em cada camada", "CHT", "Bitmask", "Matriz"], "certa": 0, "explicacao": "Custo com desigualdade quadrangular ⇒ opt monótono (CF 321E)."},
 {"p": "dp[i] = max_{i−k ≤ j < i} dp[j] + a_i.", "opcoes": ["Fila monotônica", "Knuth", "Li Chao", "Matriz"], "certa": 0, "explicacao": "Máximo numa janela deslizante."},
 {"p": "Para cada x < 2²⁰, quantos a_i são submáscara de x?", "opcoes": ["SOS DP", "Iterar submáscaras de cada x", "Trie", "CHT"], "certa": 0, "explicacao": "n·2ⁿ = 2·10⁷ em vez de 3ⁿ."},
 {"p": "Escolher exatamente k intervalos disjuntos (k até n = 10⁵) maximizando a soma; a resposta é côncava em k.", "opcoes": ["Aliens trick", "D&C", "Knuth", "dp[i][k] direto"], "certa": 0, "explicacao": "Penalidade λ por intervalo + busca binária tira a dimensão k."}
]}
```

## Depois do simulado

- [ ] Acertei 14 ou mais (Fases 1–3 sólidas)
- [ ] Acertei todas as do bloco 3 (pronto para a Fase 5)
