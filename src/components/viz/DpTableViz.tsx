import { useMemo, useState } from 'react';
import Controls from './Controls';
import ParamEditor from './ParamEditor';
import { PROBLEMS, type Coord, type Params } from './dpTables';
import { useStepper } from './useStepper';

const has = (list: Coord[] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c);

export default function DpTableViz({ problema, params, titulo }: { problema: string; params: Params; titulo?: string }) {
  const prob = PROBLEMS[problema];
  const [p, setP] = useState<Params>(() => ({ ...(prob?.defaults ?? {}), ...params }));
  const movie = useMemo(() => prob?.build(p), [prob, p]);
  const total = movie?.steps.length ?? 0;
  const st = useStepper(total, movie);
  if (!prob || !movie) return <div className="viz viz-error">Visualização desconhecida: {problema}</div>;

  const vals = movie.init.map((row) => row.slice());
  movie.steps.slice(0, st.step).forEach((s) => { vals[s.r]![s.c] = s.val; });
  const cur = st.step > 0 ? movie.steps[st.step - 1] : undefined;
  const finished = st.step >= total;

  return (
    <figure className="viz">
      <figcaption><strong>{titulo ?? prob.nome}</strong><code>{movie.formula}</code></figcaption>
      <ParamEditor defs={prob.params} value={p} onChange={setP} />
      <div className="dp-scroll">
        <table className="dp-table">
          <thead>
            <tr><th className="corner">{movie.rowHead}{movie.rowHead && movie.colHead ? ' \\ ' : ''}{movie.colHead}</th>{movie.colLabels.map((l, j) => <th key={j}>{l}</th>)}</tr>
          </thead>
          <tbody>
            {vals.map((row, i) => (
              <tr key={i}>
                <th>{movie.rowLabels[i]}</th>
                {row.map((v, j) => {
                  const cls = [
                    movie.blocked?.[i]?.[j] ? 'blocked' : '',
                    v !== null && v !== undefined ? 'filled' : '',
                    cur && cur.r === i && cur.c === j ? 'cur' : '',
                    cur && has(cur.deps, i, j) ? 'dep' : '',
                    cur && has(cur.best, i, j) ? 'best' : '',
                    finished && has(movie.path, i, j) ? 'path' : '',
                    finished && movie.answer[0] === i && movie.answer[1] === j ? 'ans' : '',
                  ].filter(Boolean).join(' ');
                  return <td key={j} className={cls}>{v ?? ''}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="viz-note" aria-live="polite">
        {finished ? movie.answerNote : cur ? cur.note : 'Casos base preenchidos. Aperte ▶ para calcular a próxima célula.'}
      </p>
      <div className="viz-legend"><span className="cur">calculando</span><span className="dep">dependências</span><span className="best">escolha ótima</span><span className="path">reconstrução</span></div>
      <Controls st={st} total={total} />
    </figure>
  );
}
