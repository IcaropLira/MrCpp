---
title: Como usar esta trilha
summary: O mapa das 6 fases, quanto tempo cada uma leva, quando passar para a próxima e as regras de ouro.
status: done
complexity: 6–9 meses com ~10 h/semana
tags: dp, estudo, roadmap, plano
---

Com cerca de **10 horas por semana**, este plano leva de **6 a 9 meses** do zero ao nível de quem resolve DP de Div. 1 e de olimpíada. A ordem importa: cada fase usa o que a anterior treinou.

Os checkboxes desta trilha ficam salvos no seu navegador. A barra no topo de cada módulo mostra quanto você já fez.

## As fases

| Fase | Foco | Duração | Você passa quando… |
|---|---|---|---|
| 0 | [Pré-requisitos](/trilha-dp/fase-0-pre-requisitos) | 1–2 semanas | escreve recursão com backtracking sem travar |
| 1 | [Fundamentos](/trilha-dp/fase-1-fundamentos) | 2–3 semanas | define estado e transição de um problema novo sozinho |
| 2 | [Padrões clássicos](/trilha-dp/fase-2-padroes-classicos) | 4–6 semanas | fecha o AtCoder DP Contest de A a N |
| 3 | [DP em estruturas](/trilha-dp/fase-3-dp-em-estruturas) | 6–8 semanas | resolve árvore, bitmask e dígitos sem olhar editorial |
| 4 | [Otimizações](/trilha-dp/fase-4-otimizacoes) | 6–8 semanas | reconhece CHT, D&C ou Knuth só pela fórmula |
| 5 | [Especialista](/trilha-dp/fase-5-especialista) | contínuo | resolve DP de rating 2200+ no Codeforces com frequência |

- [ ] Fase 0 concluída
- [ ] Fase 1 concluída
- [ ] Fase 2 concluída
- [ ] Fase 3 concluída
- [ ] Fase 4 concluída
- [ ] Fase 5: resolvo DP 2200+ com frequência

## Regras de ouro

1. **Antes de codar, escreva no papel**: o que o estado significa em português, a transição, os casos base, a ordem de cálculo e a complexidade.
2. **Tente cada problema por 30–45 min** antes do editorial. Travou? Leia só a definição do estado e tente de novo. Nos módulos desta trilha as soluções vêm em camadas (estado → transição → código) justamente para isso.
3. **Depois de ler um editorial, recodifique do zero no dia seguinte**, sem olhar.
4. **Caderno de padrões**: para cada problema, uma linha com o truque que destravou ("o truque era ___").
5. **Revise**: refaça 2 problemas antigos por semana. Craque é quem reconhece o padrão em segundos, e isso vem de repetição espaçada.
6. **Use C++** (ou Python com cuidado de constante). Em DP o limite de tempo costuma ser apertado.

## Como cada módulo está organizado

- **Conceitos** curtos, com o porquê de cada ideia.
- **Visualizações interativas**: aperte ▶, avance passo a passo ou mude a entrada e recalcule.
- **Exemplos resolvidos** com a solução fechada: tente antes, depois abra.
- **Quizzes** de reconhecimento de padrão.
- **Treino** com checklists que ficam salvos.

## Onde está o resto do material

- Cada problema do AtCoder DP Contest tem um módulo próprio em [AtCoder DP Contest — os 26 problemas](/atcoder-dp-contest).
- As implementações de referência estão nas seções de código ([DP clássica](/dp-classica), [DP avançada](/dp-avancada), [Complementos de DP](/complementos-dp), [DP em árvore avançada](/dp-em-arvore-avancada)).
- A teoria condensada para prova está em [Programação dinâmica — teoria](/teoria-dp).

```quiz
{"titulo": "Antes de começar", "perguntas": [
 {"p": "Você travou num problema há 20 minutos. O que a trilha recomenda?", "opcoes": ["Abrir o editorial inteiro", "Continuar até 30–45 min; se travar, ler só a definição do estado", "Pular o problema para sempre", "Copiar a solução de alguém"], "certa": 1, "explicacao": "Ler só o estado preserva a parte mais valiosa do treino: descobrir a transição sozinho."},
 {"p": "O que entra no caderno de padrões?", "opcoes": ["O código inteiro de cada problema", "Uma linha com o truque que destravou", "A nota do problema", "Só os problemas que você errou"], "certa": 1, "explicacao": "Uma linha curta é o que você consegue revisar rápido e reconhecer depois."}
]}
```
