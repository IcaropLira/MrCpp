/**
 * Geradores de "filmes" de DP: cada problema devolve a tabela inicial (casos base) e a lista
 * de passos (célula calculada, células de que ela dependeu, explicação). Sem React aqui,
 * para dar para testar os valores isoladamente.
 */
export type Coord = [number, number];
export type Val = number | string | null;
export type Step = { r: number; c: number; val: Val; deps: Coord[]; best?: Coord[]; note: string };
export type DpMovie = {
  formula: string;
  rowHead: string;
  colHead: string;
  rowLabels: string[];
  colLabels: string[];
  init: Val[][];
  blocked?: boolean[][];
  steps: Step[];
  answer: Coord;
  answerNote: string;
  path?: Coord[];
};

export type ParamKind = 'nums' | 'pairs' | 'str' | 'num' | 'rows';
export type ParamDef = { key: string; label: string; kind: ParamKind };
export type Params = Record<string, unknown>;

const INF = Number.POSITIVE_INFINITY;
const show = (x: number) => (x === INF ? '∞' : x === -INF ? '−∞' : x);
const grid = (r: number, c: number, v: Val = null): Val[][] => Array.from({ length: r }, () => Array<Val>(c).fill(v));
const nums = (p: Params, k: string, d: number[]) => (Array.isArray(p[k]) ? (p[k] as unknown[]).map(Number).filter((x) => Number.isFinite(x)) : d);
const num = (p: Params, k: string, d: number) => (Number.isFinite(Number(p[k])) ? Number(p[k]) : d);
const str = (p: Params, k: string, d: string) => (typeof p[k] === 'string' ? (p[k] as string) : d);

export type Problem = { nome: string; params: ParamDef[]; defaults: Params; build: (p: Params) => DpMovie };

export const PROBLEMS: Record<string, Problem> = {
  sapo: {
    nome: 'Sapo (saltos de 1 a K)',
    params: [{ key: 'h', label: 'alturas', kind: 'nums' }, { key: 'k', label: 'K', kind: 'num' }],
    defaults: { h: [10, 30, 40, 50, 20], k: 3 },
    build: (p) => {
      const h = nums(p, 'h', [10, 30, 40, 20]).slice(0, 14), k = Math.max(1, num(p, 'k', 2)), n = h.length;
      const dp = Array<number>(n).fill(INF), from = Array<number>(n).fill(-1);
      const init = grid(1, n); dp[0] = 0; init[0]![0] = 0;
      const steps: Step[] = [];
      for (let i = 1; i < n; i++) {
        const deps: Coord[] = [];
        for (let j = Math.max(0, i - k); j < i; j++) {
          deps.push([0, j]);
          const v = dp[j]! + Math.abs(h[i]! - h[j]!);
          if (v < dp[i]!) { dp[i] = v; from[i] = j; }
        }
        const j = from[i]!;
        steps.push({ r: 0, c: i, val: dp[i]!, deps, best: [[0, j]], note: `dp[${i}] = min sobre j ∈ [${Math.max(0, i - k)}, ${i - 1}] de dp[j] + |h[${i}] − h[j]|. Melhor: j = ${j}: ${dp[j]} + |${h[i]} − ${h[j]}| = ${dp[i]}.` });
      }
      const path: Coord[] = [];
      for (let i = n - 1; i >= 0; i = from[i]!) { path.push([0, i]); if (i === 0) break; }
      return { formula: 'dp[i] = min_{i−K ≤ j < i} dp[j] + |h_i − h_j|', rowHead: '', colHead: 'pedra i', rowLabels: ['dp'], colLabels: h.map((x, i) => `${i} (h=${x})`), init, steps, answer: [0, n - 1], answerNote: `Custo mínimo até a última pedra: ${dp[n - 1]}. Em verde, as pedras do caminho ótimo.`, path };
    },
  },

  mochila: {
    nome: 'Mochila 0/1',
    params: [{ key: 'itens', label: 'itens (peso:valor)', kind: 'pairs' }, { key: 'W', label: 'capacidade W', kind: 'num' }],
    defaults: { itens: [[3, 30], [4, 50], [5, 60]], W: 8 },
    build: (p) => {
      const itens = (Array.isArray(p.itens) ? (p.itens as number[][]) : [[3, 30], [4, 50], [5, 60]]).slice(0, 8);
      const W = Math.min(20, Math.max(1, num(p, 'W', 8))), n = itens.length;
      const dp = Array.from({ length: n + 1 }, () => Array<number>(W + 1).fill(0));
      const init = grid(n + 1, W + 1); init[0] = Array<Val>(W + 1).fill(0);
      const steps: Step[] = [];
      for (let i = 1; i <= n; i++) {
        const [wi = 0, vi = 0] = itens[i - 1]!;
        for (let w = 0; w <= W; w++) {
          const skip = dp[i - 1]![w]!;
          const deps: Coord[] = [[i - 1, w]];
          let val = skip, best: Coord = [i - 1, w], note = `Item ${i} (peso ${wi}) não cabe em ${w}: copia de cima → ${skip}.`;
          if (w >= wi) {
            deps.push([i - 1, w - wi]);
            const take = dp[i - 1]![w - wi]! + vi;
            note = `max(não pegar = ${skip}, pegar = dp[${i - 1}][${w - wi}] + ${vi} = ${take})`;
            if (take > skip) { val = take; best = [i - 1, w - wi]; }
          }
          dp[i]![w] = val;
          steps.push({ r: i, c: w, val, deps, best: [best], note });
        }
      }
      const path: Coord[] = [];
      for (let i = n, w = W; i >= 1; i--) {
        path.push([i, w]);
        const [wi = 0] = itens[i - 1]!;
        if (dp[i]![w] !== dp[i - 1]![w]) w -= wi;
        if (i === 1) path.push([0, w]);
      }
      return { formula: 'dp[i][w] = max(dp[i−1][w], dp[i−1][w − wᵢ] + vᵢ)', rowHead: 'itens usados', colHead: 'capacidade w', rowLabels: ['∅', ...itens.map(([w, v], i) => `${i + 1}: ${w}kg, $${v}`)], colLabels: [...Array(W + 1).keys()].map(String), init, steps, answer: [n, W], answerNote: `Melhor valor com capacidade ${W}: ${dp[n]![W]}. Em verde, o caminho da reconstrução: onde o valor muda ao subir uma linha, o item foi pego.`, path };
    },
  },

  'troco-combinacoes': {
    nome: 'Troco: nº de combinações (ordem não importa)',
    params: [{ key: 'moedas', label: 'moedas', kind: 'nums' }, { key: 'X', label: 'valor X', kind: 'num' }],
    defaults: { moedas: [1, 2, 5], X: 7 },
    build: (p) => {
      const moedas = nums(p, 'moedas', [1, 2, 5]).filter((c) => c > 0).slice(0, 6), X = Math.min(20, Math.max(1, num(p, 'X', 7))), k = moedas.length;
      const dp = Array.from({ length: k + 1 }, () => Array<number>(X + 1).fill(0));
      dp[0]![0] = 1;
      const init = grid(k + 1, X + 1); init[0] = dp[0]!.slice();
      const steps: Step[] = [];
      for (let i = 1; i <= k; i++) {
        const c = moedas[i - 1]!;
        for (let x = 0; x <= X; x++) {
          const deps: Coord[] = [[i - 1, x]];
          let v = dp[i - 1]![x]!;
          let note = `Sem usar a moeda ${c}: ${v}`;
          if (x >= c) { deps.push([i, x - c]); v += dp[i]![x - c]!; note += ` + usando ao menos uma ${c}: dp[${i}][${x - c}] = ${dp[i]![x - c]} → ${v}`; }
          dp[i]![x] = v;
          steps.push({ r: i, c: x, val: v, deps, note });
        }
      }
      return { formula: 'dp[i][x] = dp[i−1][x] + dp[i][x − cᵢ]  (moedas no laço de fora)', rowHead: 'moedas disponíveis', colHead: 'valor x', rowLabels: ['∅', ...moedas.map((_c, i) => `até ${moedas.slice(0, i + 1).join(',')}`)], colLabels: [...Array(X + 1).keys()].map(String), init, steps, answer: [k, X], answerNote: `${dp[k]![X]} maneiras de formar ${X} sem considerar ordem (1+2 e 2+1 contam uma vez só).` };
    },
  },

  'troco-sequencias': {
    nome: 'Troco: nº de sequências (ordem importa)',
    params: [{ key: 'moedas', label: 'moedas', kind: 'nums' }, { key: 'X', label: 'valor X', kind: 'num' }],
    defaults: { moedas: [1, 2, 5], X: 7 },
    build: (p) => {
      const moedas = nums(p, 'moedas', [1, 2, 5]).filter((c) => c > 0).slice(0, 6), X = Math.min(20, Math.max(1, num(p, 'X', 7)));
      const dp = Array<number>(X + 1).fill(0); dp[0] = 1;
      const init = grid(1, X + 1); init[0]![0] = 1;
      const steps: Step[] = [];
      for (let x = 1; x <= X; x++) {
        const deps: Coord[] = []; const parts: string[] = [];
        for (const c of moedas) if (x >= c) { deps.push([0, x - c]); dp[x] = dp[x]! + dp[x - c]!; parts.push(`dp[${x - c}]`); }
        steps.push({ r: 0, c: x, val: dp[x]!, deps, note: `Última moeda pode ser qualquer uma: ${parts.join(' + ') || '0'} = ${dp[x]}` });
      }
      return { formula: 'dp[x] = Σ_c dp[x − c]  (valor no laço de fora)', rowHead: '', colHead: 'valor x', rowLabels: ['dp'], colLabels: [...Array(X + 1).keys()].map(String), init, steps, answer: [0, X], answerNote: `${dp[X]} sequências ordenadas somando ${X} (1+2 e 2+1 contam separado).` };
    },
  },

  'troco-minimo': {
    nome: 'Troco: mínimo de moedas',
    params: [{ key: 'moedas', label: 'moedas', kind: 'nums' }, { key: 'X', label: 'valor X', kind: 'num' }],
    defaults: { moedas: [1, 3, 4], X: 6 },
    build: (p) => {
      const moedas = nums(p, 'moedas', [1, 3, 4]).filter((c) => c > 0).slice(0, 6), X = Math.min(20, Math.max(1, num(p, 'X', 6)));
      const dp = Array<number>(X + 1).fill(INF), from = Array<number>(X + 1).fill(-1); dp[0] = 0;
      const init = grid(1, X + 1); init[0]![0] = 0;
      const steps: Step[] = [];
      for (let x = 1; x <= X; x++) {
        const deps: Coord[] = [];
        for (const c of moedas) if (x >= c) { deps.push([0, x - c]); if (dp[x - c]! + 1 < dp[x]!) { dp[x] = dp[x - c]! + 1; from[x] = x - c; } }
        steps.push({ r: 0, c: x, val: show(dp[x]!), deps, best: from[x]! >= 0 ? [[0, from[x]!]] : [], note: from[x]! >= 0 ? `min de dp[x − c] + 1: melhor vem de dp[${from[x]}] = ${dp[from[x]!]} usando a moeda ${x - from[x]!}` : 'nenhuma moeda cabe: ∞' });
      }
      const path: Coord[] = [];
      if (dp[X]! < INF) for (let x = X; x >= 0; x = from[x]!) { path.push([0, x]); if (x === 0) break; }
      return { formula: 'dp[x] = 1 + min_c dp[x − c]', rowHead: '', colHead: 'valor x', rowLabels: ['dp'], colLabels: [...Array(X + 1).keys()].map(String), init, steps, answer: [0, X], answerNote: dp[X]! < INF ? `${dp[X]} moedas. Note que o guloso (pegar a maior primeiro) erraria em casos como X = 6 com {1, 3, 4}: 4+1+1 em vez de 3+3.` : 'Impossível formar X.', path };
    },
  },

  lcs: {
    nome: 'Maior subsequência comum (LCS)',
    params: [{ key: 's', label: 's', kind: 'str' }, { key: 't', label: 't', kind: 'str' }],
    defaults: { s: 'axyb', t: 'abyxb' },
    build: (p) => {
      const s = str(p, 's', 'axyb').slice(0, 10), t = str(p, 't', 'abyxb').slice(0, 10), n = s.length, m = t.length;
      const dp = Array.from({ length: n + 1 }, () => Array<number>(m + 1).fill(0));
      const init = grid(n + 1, m + 1);
      for (let i = 0; i <= n; i++) init[i]![0] = 0;
      for (let j = 0; j <= m; j++) init[0]![j] = 0;
      const steps: Step[] = [];
      for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
        if (s[i - 1] === t[j - 1]) {
          dp[i]![j] = dp[i - 1]![j - 1]! + 1;
          steps.push({ r: i, c: j, val: dp[i]![j]!, deps: [[i - 1, j - 1]], best: [[i - 1, j - 1]], note: `'${s[i - 1]}' = '${t[j - 1]}': diagonal + 1 = ${dp[i]![j]}` });
        } else {
          const up = dp[i - 1]![j]!, lf = dp[i]![j - 1]!;
          dp[i]![j] = Math.max(up, lf);
          steps.push({ r: i, c: j, val: dp[i]![j]!, deps: [[i - 1, j], [i, j - 1]], best: [up >= lf ? [i - 1, j] : [i, j - 1]], note: `'${s[i - 1]}' ≠ '${t[j - 1]}': max(cima ${up}, esquerda ${lf})` });
        }
      }
      const path: Coord[] = []; let r = '';
      for (let i = n, j = m; i > 0 && j > 0;) {
        path.push([i, j]);
        if (s[i - 1] === t[j - 1]) { r = s[i - 1] + r; i--; j--; } else if (dp[i - 1]![j]! >= dp[i]![j - 1]!) i--; else j--;
      }
      return { formula: 'dp[i][j] = s_i = t_j ? dp[i−1][j−1] + 1 : max(dp[i−1][j], dp[i][j−1])', rowHead: 's', colHead: 't', rowLabels: ['ε', ...s.split('')], colLabels: ['ε', ...t.split('')], init, steps, answer: [n, m], answerNote: `LCS tem tamanho ${dp[n]![m]}: "${r}". A reconstrução (verde) volta do canto pela diagonal quando as letras são iguais.`, path };
    },
  },

  edicao: {
    nome: 'Distância de edição',
    params: [{ key: 's', label: 's', kind: 'str' }, { key: 't', label: 't', kind: 'str' }],
    defaults: { s: 'gato', t: 'pato' },
    build: (p) => {
      const s = str(p, 's', 'kitten').slice(0, 9), t = str(p, 't', 'sitting').slice(0, 9), n = s.length, m = t.length;
      const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
      const init = grid(n + 1, m + 1);
      for (let i = 0; i <= n; i++) init[i]![0] = i;
      for (let j = 0; j <= m; j++) init[0]![j] = j;
      const steps: Step[] = [];
      for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
        const del = dp[i - 1]![j]! + 1, ins = dp[i]![j - 1]! + 1, sub = dp[i - 1]![j - 1]! + (s[i - 1] === t[j - 1] ? 0 : 1);
        const v = Math.min(del, ins, sub);
        dp[i]![j] = v;
        const best: Coord = v === sub ? [i - 1, j - 1] : v === del ? [i - 1, j] : [i, j - 1];
        steps.push({ r: i, c: j, val: v, deps: [[i - 1, j], [i, j - 1], [i - 1, j - 1]], best: [best], note: `min(apagar ${del}, inserir ${ins}, ${s[i - 1] === t[j - 1] ? 'manter' : 'trocar'} ${sub}) = ${v}` });
      }
      return { formula: 'dp[i][j] = min(dp[i−1][j] + 1, dp[i][j−1] + 1, dp[i−1][j−1] + [sᵢ ≠ tⱼ])', rowHead: 's', colHead: 't', rowLabels: ['ε', ...s.split('')], colLabels: ['ε', ...t.split('')], init, steps, answer: [n, m], answerNote: `Distância de edição entre "${s}" e "${t}": ${dp[n]![m]}.` };
    },
  },

  grid: {
    nome: 'Caminhos na grade (direita/baixo)',
    params: [{ key: 'grade', label: 'grade (linhas separadas por /)', kind: 'rows' }],
    defaults: { grade: ['...#', '.#..', '....'] },
    build: (p) => {
      const g = (Array.isArray(p.grade) ? (p.grade as string[]) : ['...#', '.#..', '....']).slice(0, 8).map((r) => r.slice(0, 10));
      const H = g.length, W = Math.max(...g.map((r) => r.length));
      const dp = Array.from({ length: H }, () => Array<number>(W).fill(0));
      const blocked = g.map((r) => Array.from({ length: W }, (_, j) => r[j] === '#'));
      const init = grid(H, W);
      const steps: Step[] = [];
      for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) {
        if (blocked[i]![j]) { init[i]![j] = '#'; continue; }
        if (i === 0 && j === 0) { dp[0]![0] = 1; init[0]![0] = 1; continue; }
        const deps: Coord[] = [];
        if (i) deps.push([i - 1, j]);
        if (j) deps.push([i, j - 1]);
        dp[i]![j] = (i ? dp[i - 1]![j]! : 0) + (j ? dp[i]![j - 1]! : 0);
        steps.push({ r: i, c: j, val: dp[i]![j]!, deps, note: `vem de cima (${i ? dp[i - 1]![j] : 0}) + da esquerda (${j ? dp[i]![j - 1] : 0}) = ${dp[i]![j]}` });
      }
      return { formula: 'dp[i][j] = dp[i−1][j] + dp[i][j−1]  (0 nas paredes)', rowHead: 'linha', colHead: 'coluna', rowLabels: g.map((_, i) => String(i + 1)), colLabels: [...Array(W).keys()].map((j) => String(j + 1)), init, blocked, steps, answer: [H - 1, W - 1], answerNote: `${dp[H - 1]![W - 1]} caminhos até o canto.` };
    },
  },

  lis: {
    nome: 'Maior subsequência crescente (O(n²))',
    params: [{ key: 'a', label: 'sequência', kind: 'nums' }],
    defaults: { a: [3, 1, 4, 1, 5, 9, 2, 6] },
    build: (p) => {
      const a = nums(p, 'a', [3, 1, 4, 1, 5, 9, 2, 6]).slice(0, 14), n = a.length;
      const dp = Array<number>(n).fill(1), from = Array<number>(n).fill(-1);
      const init = grid(1, n);
      const steps: Step[] = [];
      for (let i = 0; i < n; i++) {
        const deps: Coord[] = [];
        for (let j = 0; j < i; j++) if (a[j]! < a[i]!) { deps.push([0, j]); if (dp[j]! + 1 > dp[i]!) { dp[i] = dp[j]! + 1; from[i] = j; } }
        steps.push({ r: 0, c: i, val: dp[i]!, deps, best: from[i]! >= 0 ? [[0, from[i]!]] : [], note: deps.length ? `1 + max dp[j] com a[j] < ${a[i]}: melhor j = ${from[i]} (dp = ${dp[from[i]!]}) → ${dp[i]}` : `ninguém antes é menor que ${a[i]}: começa uma sequência nova → 1` });
      }
      let end = 0; for (let i = 1; i < n; i++) if (dp[i]! > dp[end]!) end = i;
      const path: Coord[] = []; for (let i = end; i >= 0; i = from[i]!) { path.push([0, i]); if (from[i]! < 0) break; }
      return { formula: 'dp[i] = 1 + max_{j<i, a_j<a_i} dp[j]', rowHead: '', colHead: 'i (a[i])', rowLabels: ['dp'], colLabels: a.map((x, i) => `${i} (${x})`), init, steps, answer: [0, end], answerNote: `LIS = ${dp[end]}: ${path.map(([, c]) => a[c]).reverse().join(' < ')}. Com busca binária (paciência) dá O(n log n).`, path };
    },
  },

  intervalos: {
    nome: 'DP de intervalos (Slimes)',
    params: [{ key: 'a', label: 'tamanhos', kind: 'nums' }],
    defaults: { a: [10, 20, 30, 40] },
    build: (p) => {
      const a = nums(p, 'a', [10, 20, 30, 40]).slice(0, 8), n = a.length;
      const pre = [0]; a.forEach((x) => pre.push(pre[pre.length - 1]! + x));
      const dp = Array.from({ length: n }, () => Array<number>(n).fill(0));
      const init = grid(n, n);
      for (let i = 0; i < n; i++) init[i]![i] = 0;
      const steps: Step[] = [];
      for (let len = 2; len <= n; len++) for (let l = 0; l + len - 1 < n; l++) {
        const r = l + len - 1; let best = INF, bm = l;
        const deps: Coord[] = [];
        for (let m = l; m < r; m++) { deps.push([l, m], [m + 1, r]); const v = dp[l]![m]! + dp[m + 1]![r]!; if (v < best) { best = v; bm = m; } }
        const sum = pre[r + 1]! - pre[l]!;
        dp[l]![r] = best + sum;
        steps.push({ r: l, c: r, val: dp[l]![r]!, deps, best: [[l, bm], [bm + 1, r]], note: `[${l}, ${r}] (tamanho ${len}): melhor corte depois de ${bm}: ${dp[l]![bm]} + ${dp[bm + 1]![r]} + soma ${sum} = ${dp[l]![r]}` });
      }
      return { formula: 'dp[l][r] = min_{l≤m<r} dp[l][m] + dp[m+1][r] + soma(l, r)', rowHead: 'l', colHead: 'r', rowLabels: a.map((x, i) => `${i} (${x})`), colLabels: a.map((x, i) => `${i} (${x})`), init, steps, answer: [0, n - 1], answerNote: `Custo mínimo para juntar tudo: ${dp[0]![n - 1]}. A tabela é preenchida por diagonais: intervalos menores antes dos maiores.` };
    },
  },
};
