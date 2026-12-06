import { useMemo, useState } from 'react';
import Controls from './Controls';
import { layoutTree } from './treeLayout';
import { useStepper } from './useStepper';

type Step = { v: number; labels: Record<number, string>; hi: number[]; note: string };

function movie(problema: string, n: number, edges: [number, number][]) {
  const L = layoutTree(n, edges);
  const post = [...L.order].reverse();
  const steps: Step[] = [];
  const labels: Record<number, string> = {};
  let answer = '';
  if (problema === 'distancias') {
    const sz = Array<number>(n + 1).fill(1), down = Array<number>(n + 1).fill(0), ans = Array<number>(n + 1).fill(0);
    for (const v of post) {
      for (const c of L.kids[v]!) { sz[v] = sz[v]! + sz[c]!; down[v] = down[v]! + down[c]! + sz[c]!; }
      labels[v] = `sz ${sz[v]} · ↓${down[v]}`;
      steps.push({ v, labels: { ...labels }, hi: L.kids[v]!, note: `Subida: sz[${v}] = ${sz[v]}; soma das distâncias dentro da subárvore = Σ (down[filho] + sz[filho]) = ${down[v]}.` });
    }
    const root = L.order[0]!;
    ans[root] = down[root]!;
    labels[root] = `ans ${ans[root]}`;
    steps.push({ v: root, labels: { ...labels }, hi: [], note: `A raiz já tem a resposta completa: ans[${root}] = down[${root}] = ${ans[root]}.` });
    for (const v of L.order.slice(1)) {
      const p = L.par[v]!;
      ans[v] = ans[p]! + n - 2 * sz[v]!;
      labels[v] = `ans ${ans[v]}`;
      steps.push({ v, labels: { ...labels }, hi: [p], note: `Descida (rerooting): ans[${v}] = ans[${p}] + n − 2·sz[${v}] = ${ans[p]} + ${n} − ${2 * sz[v]!} = ${ans[v]}. Os ${sz[v]} vértices da subárvore ficam 1 mais perto, os outros ${n - sz[v]!} ficam 1 mais longe.` });
    }
    answer = `Soma das distâncias de cada vértice: ${[...Array(n).keys()].map((i) => `${i + 1}→${ans[i + 1]}`).join(', ')}.`;
  } else {
    const d0 = Array<number>(n + 1).fill(1), d1 = Array<number>(n + 1).fill(1);
    for (const v of post) {
      for (const c of L.kids[v]!) { d0[v] = d0[v]! * (d0[c]! + d1[c]!); d1[v] = d1[v]! * d0[c]!; }
      labels[v] = `○${d0[v]} ●${d1[v]}`;
      const ks = L.kids[v]!;
      steps.push({ v, labels: { ...labels }, hi: ks, note: ks.length
        ? `${v} branco (○): filhos livres → Π(○+●) = ${d0[v]}. ${v} preto (●): filhos obrigatoriamente brancos → Π ○ = ${d1[v]}.`
        : `${v} é folha: 1 maneira branco, 1 maneira preto.` });
    }
    const r = L.order[0]!;
    answer = `Total = ○ + ● da raiz = ${d0[r]! + d1[r]!} pinturas sem dois pretos vizinhos.`;
  }
  return { L, steps, answer };
}

/** DP em árvore passo a passo: filhos antes do pai (e, no rerooting, depois do pai para os filhos). */
export default function TreeDpViz({ problema = 'independente', n: n0 = 7, arestas }: { problema?: string; n?: number; arestas?: [number, number][] }) {
  const [txt, setTxt] = useState(() => (arestas ?? [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]]).map((e) => e.join('-')).join(', '));
  const [edges, setEdges] = useState<[number, number][]>(() => arestas ?? [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]]);
  const n = Math.min(15, edges.length ? Math.max(...edges.flat()) : n0);
  const m = useMemo(() => movie(problema, n, edges), [problema, n, edges]);
  const st = useStepper(m.steps.length, m);
  const cur = st.step > 0 ? m.steps[st.step - 1] : undefined;
  const labels = cur?.labels ?? {};
  const W = Math.max(360, m.L.width * 92), H = (m.L.depth + 1) * 92 + 30;
  const px = (x: number) => 46 + (m.L.width > 1 ? (x / (m.L.width - 1)) * (W - 92) : (W - 92) / 2);
  const py = (d: number) => 30 + d * 92;
  const titulo = problema === 'distancias' ? 'Rerooting: soma das distâncias para cada raiz' : 'Pintura sem dois pretos vizinhos (Independent Set)';

  return (
    <figure className="viz">
      <figcaption><strong>{titulo}</strong><code>{problema === 'distancias' ? 'ans[filho] = ans[pai] + n − 2·sz[filho]' : '○[v] = Π(○+●) · ●[v] = Π ○'}</code></figcaption>
      <form className="viz-params" onSubmit={(e) => { e.preventDefault(); const es = txt.split(/[,;]/).map((s) => s.trim().split(/[-\s]+/).map(Number)).filter((p) => p.length === 2 && p.every((x) => x >= 1 && x <= 15)) as [number, number][]; if (es.length) setEdges(es); }}>
        <label><span>arestas (até 15 vértices, raiz 1)</span><input value={txt} onChange={(e) => setTxt(e.target.value)} /></label>
        <button type="submit">Recalcular</button>
      </form>
      <div className="dp-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="tree-svg" role="img" aria-label={titulo}>
          {m.L.order.filter((v) => m.L.par[v]).map((v) => (
            <line key={`e${v}`} x1={px(m.L.x[m.L.par[v]!]!)} y1={py(m.L.y[m.L.par[v]!]!)} x2={px(m.L.x[v]!)} y2={py(m.L.y[v]!)} className="edge" />
          ))}
          {m.L.order.map((v) => (
            <g key={v} className={['node', cur?.v === v ? 'cur' : '', cur?.hi.includes(v) ? 'dep' : '', labels[v] ? 'ret' : ''].join(' ')}>
              <circle cx={px(m.L.x[v]!)} cy={py(m.L.y[v]!)} r={18} />
              <text x={px(m.L.x[v]!)} y={py(m.L.y[v]!) + 5}>{v}</text>
              {labels[v] && <text className="val" x={px(m.L.x[v]!)} y={py(m.L.y[v]!) + 36}>{labels[v]}</text>}
            </g>
          ))}
        </svg>
      </div>
      <p className="viz-note">{st.step >= m.steps.length ? m.answer : cur ? cur.note : 'Aperte ▶: as folhas são resolvidas primeiro.'}</p>
      <Controls st={st} total={m.steps.length} />
    </figure>
  );
}
