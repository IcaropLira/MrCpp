import { useMemo, useState } from 'react';
import Controls from './Controls';
import { useStepper } from './useStepper';

type Step = { i: number; pile: number; piles: number[][]; tops: number[]; note: string };

function movie(a: number[], estrita: boolean) {
  const piles: number[][] = [], tops: number[] = [], steps: Step[] = [];
  const idxs: number[][] = [], prev = Array<number>(a.length).fill(-1);
  a.forEach((x, i) => {
    let lo = 0, hi = tops.length;                       // primeira pilha com topo >= x (estrita) ou > x
    while (lo < hi) { const m = (lo + hi) >> 1; if (estrita ? tops[m]! >= x : tops[m]! > x) hi = m; else lo = m + 1; }
    if (lo === tops.length) { tops.push(x); piles.push([x]); idxs.push([i]); }
    else { tops[lo] = x; piles[lo]!.push(x); idxs[lo]!.push(i); }
    if (lo > 0) prev[i] = idxs[lo - 1]![idxs[lo - 1]!.length - 1]!;
    steps.push({ i, pile: lo, piles: piles.map((p) => [...p]), tops: [...tops], note: lo === tops.length - 1 && piles[lo]!.length === 1
      ? `${x} é maior que todos os topos → abre a pilha ${lo + 1}. A LIS agora tem tamanho ${tops.length}.`
      : `${x} vai para a pilha ${lo + 1} (primeiro topo ${estrita ? '≥' : '>'} ${x}, achado por busca binária). tops[${lo}] = ${x}: menor final possível para uma subsequência de tamanho ${lo + 1}.` });
  });
  const lis: number[] = [];
  if (idxs.length) for (let i = idxs[idxs.length - 1]![idxs[idxs.length - 1]!.length - 1]!; i >= 0; i = prev[i]!) lis.push(i);
  lis.reverse();
  return { steps, lis, len: tops.length };
}

/** LIS em O(n log n): cada carta vai na pilha mais à esquerda cujo topo não é menor que ela. */
export default function PatienceViz({ seq, estrita = true }: { seq?: number[]; estrita?: boolean }) {
  const init = seq ?? [5, 2, 8, 6, 3, 6, 9, 7, 4, 10];
  const [txt, setTxt] = useState(init.join(', '));
  const [a, setA] = useState(init);
  const m = useMemo(() => movie(a, estrita), [a, estrita]);
  const st = useStepper(m.steps.length, m);
  const cur = st.step > 0 ? m.steps[st.step - 1] : undefined;
  const done = st.step >= m.steps.length;
  const piles = cur?.piles ?? [];

  return (
    <figure className="viz">
      <figcaption><strong>LIS pelo método da paciência</strong><code>tops[k] = menor final de uma subsequência {estrita ? 'crescente' : 'não decrescente'} de tamanho k+1</code></figcaption>
      <form className="viz-params" onSubmit={(e) => { e.preventDefault(); const v = txt.split(/[,\s]+/).filter(Boolean).map(Number).filter(Number.isFinite).slice(0, 16); if (v.length) setA(v); }}>
        <label><span>sequência (até 16)</span><input value={txt} onChange={(e) => setTxt(e.target.value)} /></label>
        <button type="submit">Recalcular</button>
      </form>
      <div className="pat-seq">
        {a.map((x, i) => (
          <span key={i} className={['pat-card', cur?.i === i ? 'cur' : '', cur && i < cur.i ? 'used' : '', done && m.lis.includes(i) ? 'path' : ''].join(' ')}>{x}</span>
        ))}
      </div>
      <div className="pat-piles">
        {piles.map((p, k) => (
          <div key={k} className={['pat-pile', cur?.pile === k ? 'cur' : ''].join(' ')}>
            <span className="pat-label">pilha {k + 1}</span>
            {p.map((x, j) => <span key={j} className={['pat-card', j === p.length - 1 ? 'top' : ''].join(' ')}>{x}</span>)}
          </div>
        ))}
        {!piles.length && <p className="viz-empty">As pilhas aparecem aqui.</p>}
      </div>
      <p className="viz-note">{done ? `Fim: ${m.len} pilhas ⇒ LIS = ${m.len}. Uma LIS (reconstruída pelos ponteiros para a pilha anterior): ${m.lis.map((i) => a[i]).join(', ')}.` : cur ? cur.note : 'Aperte ▶ para distribuir as cartas.'}</p>
      <Controls st={st} total={m.steps.length} />
    </figure>
  );
}
