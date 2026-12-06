import { useMemo, useState } from 'react';

type Line = { m: number; b: number; id: number };
const val = (l: Line, x: number) => l.m * x + l.b;

/** Envelope inferior (mínimo) de retas: quais retas aparecem e onde cada uma é a melhor. */
function envelope(lines: Line[], x0: number, x1: number) {
  const segs: { id: number; from: number; to: number }[] = [];
  const N = 400;
  let curId = -1, start = x0;
  for (let k = 0; k <= N; k++) {
    const x = x0 + ((x1 - x0) * k) / N;
    let best = lines[0]!;
    for (const l of lines) if (val(l, x) < val(best, x) - 1e-9) best = l;
    if (best.id !== curId) { if (curId >= 0) segs.push({ id: curId, from: start, to: x }); curId = best.id; start = x; }
  }
  if (curId >= 0) segs.push({ id: curId, from: start, to: x1 });
  return segs;
}

export default function ChtViz({ retas }: { retas?: [number, number][] }) {
  const init = retas ?? [[3, -2], [1, 4], [-1, 9], [0.5, 6], [-2, 17]];
  const [txt, setTxt] = useState(init.map(([m, b]) => `${m}x${b >= 0 ? '+' : ''}${b}`).join(', '));
  const [ls, setLs] = useState<Line[]>(init.map(([m, b], id) => ({ m, b, id })));
  const [x, setX] = useState(3);
  const X0 = -1, X1 = 9;
  const segs = useMemo(() => envelope(ls, X0, X1), [ls]);
  const ys = ls.flatMap((l) => [val(l, X0), val(l, X1)]);
  const Y0 = Math.min(...ys, -2), Y1 = Math.max(...ys, 10);
  const W = 520, H = 320, P = 30;
  const sx = (v: number) => P + ((v - X0) / (X1 - X0)) * (W - 2 * P);
  const sy = (v: number) => H - P - ((v - Y0) / (Y1 - Y0)) * (H - 2 * P);
  const best = ls.reduce((b, l) => (val(l, x) < val(b, x) ? l : b), ls[0]!);
  const useful = new Set(segs.map((s) => s.id));

  return (
    <figure className="viz">
      <figcaption><strong>Convex Hull Trick: mínimo de retas</strong><code>dp[i] = min_j (m_j·x_i + b_j)</code></figcaption>
      <form className="viz-params" onSubmit={(e) => {
        e.preventDefault();
        const out: Line[] = [];
        txt.split(',').forEach((s) => { const mm = s.replace(/\s/g, '').match(/^(-?[\d.]*)x([+-][\d.]+)?$/); if (mm) out.push({ m: mm[1] === '' || mm[1] === '-' ? Number(mm[1] + '1') : Number(mm[1]), b: Number(mm[2] ?? 0), id: out.length }); });
        if (out.length) setLs(out.slice(0, 8));
      }}>
        <label><span>retas (ex.: 3x-2, -x+9)</span><input value={txt} onChange={(e) => setTxt(e.target.value)} /></label>
        <button type="submit">Recalcular</button>
      </form>
      <div className="dp-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="cht-svg" role="img" aria-label="Retas e envelope inferior">
          <line x1={P} y1={sy(0)} x2={W - P} y2={sy(0)} className="axis" />
          <line x1={sx(0)} y1={P} x2={sx(0)} y2={H - P} className="axis" />
          {ls.map((l) => (
            <g key={l.id} className={['ln', useful.has(l.id) ? '' : 'useless', best.id === l.id ? 'best' : ''].join(' ')}>
              <line x1={sx(X0)} y1={sy(val(l, X0))} x2={sx(X1)} y2={sy(val(l, X1))} />
              <text x={sx(X1) - 4} y={sy(val(l, X1)) - 4}>r{l.id + 1}</text>
            </g>
          ))}
          {segs.map((s, k) => {
            const l = ls[s.id]!;
            return <line key={k} className="hull" x1={sx(s.from)} y1={sy(val(l, s.from))} x2={sx(s.to)} y2={sy(val(l, s.to))} />;
          })}
          <line x1={sx(x)} y1={P} x2={sx(x)} y2={H - P} className="query" />
          <circle cx={sx(x)} cy={sy(val(best, x))} r={5} className="qpt" />
        </svg>
      </div>
      <div className="viz-params">
        <label className="grow"><span>consulta x = {x.toFixed(1)}</span><input type="range" min={X0} max={X1} step={0.1} value={x} onChange={(e) => setX(Number(e.target.value))} /></label>
      </div>
      <p className="viz-note">
        Em x = {x.toFixed(1)} a melhor é r{best.id + 1} = {best.m}x{best.b >= 0 ? '+' : ''}{best.b}, valor {val(best, x).toFixed(2)}.
        {' '}O envelope (linha grossa) usa {segs.map((s) => `r${s.id + 1}`).join(' → ')}; inclinações decrescem da esquerda para a direita.
        {ls.length > useful.size && ` Retas tracejadas (${ls.filter((l) => !useful.has(l.id)).map((l) => `r${l.id + 1}`).join(', ')}) nunca são o mínimo e o deque do CHT as descarta.`}
      </p>
    </figure>
  );
}
