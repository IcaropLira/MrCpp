/** Layout simples de árvore enraizada: x pela ordem das folhas (DFS), y pela profundidade. */
export type TreeLayout = { n: number; par: number[]; kids: number[][]; order: number[]; x: number[]; y: number[]; depth: number; width: number };

export function layoutTree(n: number, edges: [number, number][], root = 1): TreeLayout {
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) { if (a >= 1 && b >= 1 && a <= n && b <= n) { adj[a]!.push(b); adj[b]!.push(a); } }
  adj.forEach((l) => l.sort((p, q) => p - q));
  const par = Array<number>(n + 1).fill(0), kids: number[][] = Array.from({ length: n + 1 }, () => []);
  const y = Array<number>(n + 1).fill(0), x = Array<number>(n + 1).fill(0);
  const order: number[] = [];
  const seen = Array<boolean>(n + 1).fill(false);
  const st = [root]; seen[root] = true;
  while (st.length) {                                    // pré-ordem (pai antes dos filhos)
    const v = st.pop()!;
    order.push(v);
    for (let i = adj[v]!.length - 1; i >= 0; i--) {
      const u = adj[v]![i]!;
      if (!seen[u]) { seen[u] = true; par[u] = v; y[u] = y[v]! + 1; st.push(u); }
    }
  }
  for (const v of order) if (par[v]) kids[par[v]!]!.push(v);
  let leaf = 0;
  const place = (v: number): void => {
    if (!kids[v]!.length) { x[v] = leaf++; return; }
    kids[v]!.forEach(place);
    x[v] = (x[kids[v]![0]!]! + x[kids[v]![kids[v]!.length - 1]!]!) / 2;
  };
  place(root);
  return { n, par, kids, order, x, y, depth: Math.max(...y), width: Math.max(1, leaf) };
}
