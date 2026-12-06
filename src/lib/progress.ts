import { useEffect, useState } from 'react';

/** Progresso de estudo guardado no navegador (localStorage). Falhas de storage são ignoradas. */
const PREFIX = 'mrcpp:check:';
const EVENT = 'mrcpp-progress';

export function checkKey(scope: string, text: string) {
  return PREFIX + scope + ':' + text.trim().replace(/\s+/g, ' ').slice(0, 160);
}

export function readCheck(key: string): boolean {
  try { return localStorage.getItem(key) === '1'; } catch { return false; }
}

export function writeCheck(key: string, on: boolean) {
  try {
    if (on) localStorage.setItem(key, '1'); else localStorage.removeItem(key);
  } catch { /* storage indisponível: o estado fica só na tela */ }
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Re-renderiza quando qualquer checklist muda (na mesma aba ou em outra). */
export function useProgressTick() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    window.addEventListener(EVENT, bump);
    window.addEventListener('storage', bump);
    return () => { window.removeEventListener(EVENT, bump); window.removeEventListener('storage', bump); };
  }, []);
  return tick;
}

/** Itens "- [ ] texto" de um Markdown (o mesmo texto vira a chave do checkbox). */
export function taskItems(md: string): string[] {
  const out: string[] = [];
  const noFences = md.replace(/^```[\s\S]*?^```/gm, '');
  for (const m of noFences.matchAll(/^\s*[-*] \[[ xX]\] (.+)$/gm)) out.push(plainText(m[1] ?? ''));
  return out;
}

/** Texto visível aproximado de uma linha de Markdown (links, ênfase e código inline). */
export function plainText(s: string) {
  return s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/<([^>]+)>/g, '$1').trim();
}
