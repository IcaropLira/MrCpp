import { useEffect, useState } from 'react';

/** Controle de "filme": passo atual (0..total), play/pause e velocidade. */
export function useStepper(total: number, resetKey: unknown) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  useEffect(() => { setStep(0); setPlaying(false); }, [resetKey]);
  useEffect(() => {
    if (!playing) return;
    if (step >= total) { setPlaying(false); return; }
    const id = window.setTimeout(() => setStep((s) => Math.min(total, s + 1)), 650 / speed);
    return () => window.clearTimeout(id);
  }, [playing, step, total, speed]);
  return { step, setStep, playing, setPlaying, speed, setSpeed };
}
