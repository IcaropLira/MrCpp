import type { VizSpec } from '../../lib/studyBlocks';
import ChtViz from './ChtViz';
import DpTableViz from './DpTableViz';
import FibViz from './FibViz';
import PatienceViz from './PatienceViz';
import TreeDpViz from './TreeDpViz';
import type { Params } from './dpTables';

/** Escolhe o componente pela chave "tipo" do bloco ```viz. */
export default function Viz({ spec }: { spec: VizSpec }) {
  const s = spec as Record<string, unknown>;
  switch (spec.tipo) {
    case 'fib': return <FibViz n={typeof s.n === 'number' ? s.n : undefined} />;
    case 'tabela': return <DpTableViz problema={String(s.problema ?? '')} params={s as Params} titulo={spec.titulo} />;
    case 'arvore': return <TreeDpViz problema={String(s.problema ?? 'independente')} n={typeof s.n === 'number' ? s.n : undefined} arestas={Array.isArray(s.arestas) ? (s.arestas as [number, number][]) : undefined} />;
    case 'paciencia': return <PatienceViz seq={Array.isArray(s.seq) ? (s.seq as number[]) : undefined} estrita={s.estrita !== false} />;
    case 'cht': return <ChtViz retas={Array.isArray(s.retas) ? (s.retas as [number, number][]) : undefined} />;
    default: return <p className="viz-error">Visualização desconhecida: {spec.tipo}</p>;
  }
}
