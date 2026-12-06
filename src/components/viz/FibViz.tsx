import { useMemo, useState } from 'react';
import Controls from './Controls';
import { useStepper } from './useStepper';

type Node = { id: number; k: number; parent: number; memo: boolean; kids: number[]; depth: number; x: number; val: number };
type Ev = { id: number; kind: 'call' | 'ret' };

function build(n: number, memo: boolean) {
  const nodes: Node[] = [], evs: Ev[] = [], known = new Map<number, number>();
  const go = (k: number, parent: number, depth: number): number => {
    const id = nodes.length;
    const node: Node = { id, k, parent, memo: false, kids: [], depth, x: 0, val: 0 };
    nodes.push(node);
    if (parent >= 0) nodes[parent]!.kids.push(id);
    evs.push({ id, kind: 'call' });
    if (memo && known.has(k)) { node.memo = true; node.val = known.get(k)!; }
    else if (k <= 1) node.val = k;
    else { const a = go(k - 1, id, depth + 1); node.val = a + go(k - 2, id, depth + 1); }
    if (memo) known.set(k, node.val);
    evs.push({ id, kind: 'ret' });
    return node.val;
  };
  go(n, -1, 0);
  let leaf = 0;
  const place = (id: number): void => {
    const nd = nodes[id]!;
    if (!nd.kids.length) { nd.x = leaf++; return; }
    nd.kids.forEach(place);
    nd.x = (nodes[nd.kids[0]!]!.x + nodes[nd.kids[nd.kids.length - 1]!]!.x) / 2;
  };
  place(0);
  return { nodes, evs, leaves: Math.max(1, leaf) };
}

/** Árvore de chamadas de fib(n): sem memo explode (subproblemas repetidos); com memo vira uma linha. */
export default function FibViz({ n: n0 = 6 }: { n?: number }) {
  const [n, setN] = useState(Math.min(9, Math.max(2, n0)));
  const [memo, setMemo] = useState(false);
  const t = useMemo(() => build(n, memo), [n, memo]);
  const st = useStepper(t.evs.length, t);
  const called = new Set<number>(), returned = new Set<number>();
  t.evs.slice(0, st.step).forEach((e) => (e.kind === 'call' ? called : returned).add(e.id));
  const last = st.step > 0 ? t.evs[st.step - 1] : undefined;
  const depth = Math.max(...t.nodes.map((d) => d.depth));
  const W = Math.max(420, t.leaves * 44), H = (depth + 1) * 64 + 20;
  const px = (x: number) => 24 + (x / Math.max(1, t.leaves - 1)) * (W - 48);
  const py = (d: number) => 28 + d * 64;
  const repeats = new Map<number, number>();
  t.nodes.forEach((d) => repeats.set(d.k, (repeats.get(d.k) ?? 0) + 1));
  const calls = t.nodes.length;

  return (
    <figure className="viz">
      <figcaption><strong>Árvore de recursão de fib({n})</strong><code>fib(n) = fib(n−1) + fib(n−2)</code></figcaption>
      <div className="viz-params">
        <label><span>n</span><input type="number" min={2} max={9} value={n} onChange={(e) => setN(Math.min(9, Math.max(2, Number(e.target.value) || 2)))} /></label>
        <label className="toggle"><input type="checkbox" checked={memo} onChange={(e) => setMemo(e.target.checked)} /><span>com memoização</span></label>
        <span className="viz-stat">{calls} chamadas {memo ? '(cada subproblema calculado uma vez)' : `(fib(1) é chamado ${repeats.get(1) ?? 0} vezes)`}</span>
      </div>
      <div className="dp-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="tree-svg" role="img" aria-label={`Árvore de chamadas de fib(${n})`}>
          {t.nodes.map((d) => d.parent >= 0 && called.has(d.id) && (
            <line key={`e${d.id}`} x1={px(t.nodes[d.parent]!.x)} y1={py(d.depth - 1)} x2={px(d.x)} y2={py(d.depth)} className="edge" />
          ))}
          {t.nodes.map((d) => called.has(d.id) && (
            <g key={d.id} className={['node', d.memo ? 'memo' : '', !memo && (repeats.get(d.k) ?? 0) > 1 && d.k > 1 ? 'rep' : '', last?.id === d.id ? 'cur' : '', returned.has(d.id) ? 'ret' : ''].join(' ')}>
              <circle cx={px(d.x)} cy={py(d.depth)} r={17} />
              <text x={px(d.x)} y={py(d.depth) + 4}>{d.k}</text>
              {returned.has(d.id) && <text className="val" x={px(d.x)} y={py(d.depth) + 31}>={d.val}</text>}
            </g>
          ))}
        </svg>
      </div>
      <p className="viz-note">
        {st.step >= t.evs.length ? `fib(${n}) = ${t.nodes[0]!.val} com ${calls} chamadas. ${memo ? 'Os nós cinza devolvem o valor guardado sem recursão: O(n).' : 'Os nós destacados são subproblemas repetidos: O(φⁿ).'}`
          : last ? `${last.kind === 'call' ? 'Chama' : 'Retorna'} fib(${t.nodes[last.id]!.k})${last.kind === 'ret' ? ` = ${t.nodes[last.id]!.val}` : ''}${t.nodes[last.id]!.memo ? ' (já estava na memória)' : ''}.` : 'Aperte ▶ para seguir as chamadas.'}
      </p>
      <Controls st={st} total={t.evs.length} />
    </figure>
  );
}
