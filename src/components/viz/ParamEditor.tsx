import { useState } from 'react';
import type { ParamDef, Params } from './dpTables';

const toText = (d: ParamDef, v: unknown): string => {
  if (d.kind === 'pairs') return (Array.isArray(v) ? (v as number[][]) : []).map((p) => p.join(':')).join(', ');
  if (d.kind === 'rows') return (Array.isArray(v) ? (v as string[]) : []).join('/');
  if (d.kind === 'nums') return (Array.isArray(v) ? (v as number[]) : []).join(', ');
  return String(v ?? '');
};
const fromText = (d: ParamDef, s: string): unknown => {
  if (d.kind === 'pairs') return s.split(/[,;]/).map((x) => x.trim()).filter(Boolean).map((x) => x.split(/[:\s]+/).map(Number));
  if (d.kind === 'rows') return s.split('/').map((x) => x.trim()).filter(Boolean);
  if (d.kind === 'nums') return s.split(/[,\s]+/).filter(Boolean).map(Number).filter((x) => Number.isFinite(x));
  if (d.kind === 'num') return Number(s);
  return s.replace(/\s+/g, '');
};

/** Formulário pequeno para trocar a entrada do exemplo e ver a DP recalculada. */
export default function ParamEditor({ defs, value, onChange }: { defs: ParamDef[]; value: Params; onChange: (p: Params) => void }) {
  const [draft, setDraft] = useState<Record<string, string>>(() => Object.fromEntries(defs.map((d) => [d.key, toText(d, value[d.key])])));
  const apply = () => onChange(Object.fromEntries(defs.map((d) => [d.key, fromText(d, draft[d.key] ?? '')])));
  return (
    <form className="viz-params" onSubmit={(e) => { e.preventDefault(); apply(); }}>
      {defs.map((d) => (
        <label key={d.key}>
          <span>{d.label}</span>
          <input value={draft[d.key] ?? ''} onChange={(e) => setDraft({ ...draft, [d.key]: e.target.value })} />
        </label>
      ))}
      <button type="submit">Recalcular</button>
    </form>
  );
}
