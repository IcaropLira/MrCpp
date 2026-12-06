import type { useStepper } from './useStepper';

export default function Controls({ st, total }: { st: ReturnType<typeof useStepper>; total: number }) {
  const { step, setStep, playing, setPlaying, speed, setSpeed } = st;
  return (
    <div className="viz-controls">
      <button type="button" onClick={() => setStep(0)} aria-label="Voltar ao início" title="Início">⏮</button>
      <button type="button" onClick={() => setStep(Math.max(0, step - 1))} aria-label="Passo anterior" title="Anterior">◀</button>
      <button type="button" className="play" onClick={() => { if (step >= total) setStep(0); setPlaying(!playing); }}>{playing ? 'Pausar' : step >= total ? 'Repetir' : 'Animar'}</button>
      <button type="button" onClick={() => setStep(Math.min(total, step + 1))} aria-label="Próximo passo" title="Próximo">▶</button>
      <button type="button" onClick={() => setStep(total)} aria-label="Ir para o fim" title="Fim">⏭</button>
      <input type="range" min={0} max={total} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-label="Passo" />
      <span className="viz-count">{step}/{total}</span>
      <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Velocidade">
        <option value={0.5}>0,5×</option><option value={1}>1×</option><option value={2}>2×</option><option value={4}>4×</option>
      </select>
    </div>
  );
}
