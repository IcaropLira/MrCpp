/**
 * Blocos de estudo escritos dentro do Markdown como cercas de código:
 *
 *   ```quiz      JSON { "perguntas": [{ "p": "...", "opcoes": ["..."], "certa": 0, "explicacao": "..." }] }
 *   ```solucao   1ª linha = título; o resto é Markdown que fica escondido até clicar
 *   ```viz       JSON { "tipo": "...", ... } (ver src/components/viz)
 *
 * No site viram componentes interativos. Nas exportações (PDF/LaTeX) `printableMarkdown`
 * troca cada bloco por texto equivalente (perguntas com gabarito, solução aberta, aviso da visualização).
 */

export type QuizQuestion = { p: string; opcoes: string[]; certa: number; explicacao?: string };
export type Quiz = { titulo?: string; perguntas: QuizQuestion[] };

export const STUDY_LANGS = ['quiz', 'solucao', 'viz'] as const;
export type StudyLang = (typeof STUDY_LANGS)[number];

export function parseQuiz(src: string): Quiz | null {
  try {
    const q = JSON.parse(src) as Quiz;
    if (!Array.isArray(q.perguntas)) return null;
    return q;
  } catch {
    return null;
  }
}

export function parseSolucao(src: string): { titulo: string; corpo: string } {
  const nl = src.indexOf('\n');
  if (nl < 0) return { titulo: src.trim() || 'Solução', corpo: '' };
  return { titulo: src.slice(0, nl).trim() || 'Solução', corpo: src.slice(nl + 1) };
}

export type VizSpec = { tipo: string; titulo?: string; [k: string]: unknown };
export function parseViz(src: string): VizSpec | null {
  try {
    const v = JSON.parse(src) as VizSpec;
    return typeof v.tipo === 'string' ? v : null;
  } catch {
    return null;
  }
}

const VIZ_DESC: Record<string, string> = {
  fib: 'árvore de recursão de Fibonacci, com e sem memoização',
  tabela: 'tabela da DP preenchida passo a passo',
  arvore: 'DP em árvore calculada de baixo para cima',
  paciencia: 'LIS pelo método da paciência',
  cht: 'envelope inferior de retas (Convex Hull Trick)',
  bitmask: 'transições de DP em bitmask',
};

/** Converte os blocos de estudo em Markdown "imprimível" para as exportações. */
export function printableMarkdown(md: string): string {
  return md.replace(/^(`{3,})(quiz|solucao|viz)[^\n]*\n([\s\S]*?)^\1[ \t]*$/gm, (_all, _fence: string, lang: string, inner: string) => {
    if (lang === 'quiz') {
      const q = parseQuiz(inner);
      if (!q) return '';
      const out = [`**${q.titulo ?? 'Quiz'}**`, ''];
      q.perguntas.forEach((p, i) => {
        out.push(`${i + 1}. ${p.p}`);
        p.opcoes.forEach((o, j) => out.push(`   - ${String.fromCharCode(97 + j)}) ${o}${j === p.certa ? ' ✓' : ''}`));
        if (p.explicacao) out.push(`   - Por quê: ${p.explicacao}`);
      });
      return out.join('\n') + '\n';
    }
    if (lang === 'solucao') {
      const s = parseSolucao(inner);
      return `**${s.titulo}**\n\n${s.corpo}\n`;
    }
    const v = parseViz(inner);
    const what = v ? VIZ_DESC[v.tipo] ?? 'visualização' : 'visualização';
    return `> Visualização interativa no site: ${v?.titulo ?? what}.\n`;
  });
}
