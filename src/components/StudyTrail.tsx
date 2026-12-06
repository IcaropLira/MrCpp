import { Link } from 'react-router-dom';
import { checkKey, readCheck, taskItems, useProgressTick } from '../lib/progress';
import type { Section, Topic } from '../types';

export function topicProgress(section: string, t: Topic) {
  const items = taskItems(t.body);
  const ok = items.filter((x) => readCheck(checkKey(`${section}/${t.slug}`, x))).length;
  return { ok, total: items.length };
}

const count = (body: string, lang: string) => (body.match(new RegExp('^`{3,}' + lang + '\\b', 'gm')) ?? []).length;

function Ring({ ok, total }: { ok: number; total: number }) {
  const r = 15, c = 2 * Math.PI * r, f = total ? ok / total : 0;
  return (
    <svg className="ring" viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
      <circle cx="18" cy="18" r={r} className="ring-bg" />
      {f > 0 && <circle cx="18" cy="18" r={r} className="ring-fg" strokeDasharray={`${c * f} ${c}`} transform="rotate(-90 18 18)" />}
    </svg>
  );
}

/** Seção de estudo como percurso: um módulo depois do outro, com o progresso de cada um. */
export default function StudyTrail({ section }: { section: Section }) {
  useProgressTick();
  return (
    <ol className="trail">
      {section.topics.map((t) => {
        const p = topicProgress(section.slug, t);
        const q = count(t.body, 'quiz'), v = count(t.body, 'viz'), s = count(t.body, 'solucao');
        const extras = [v && `${v} ${v > 1 ? 'visualizações' : 'visualização'}`, s && `${s} ${s > 1 ? 'resoluções' : 'resolução'}`, q && `${q} quiz${q > 1 ? 'zes' : ''}`].filter(Boolean);
        const done = p.total > 0 && p.ok === p.total;
        return (
          <li key={t.slug} className={done ? 'done' : p.ok ? 'started' : ''}>
            <Ring {...p} />
            <Link to={`/${section.slug}/${t.slug}`}>
              <b>{t.title}</b>
              <span className="trail-sum">{t.summary}</span>
              <span className="trail-meta">
                {p.total > 0 && <em>{done ? 'concluído' : `${p.ok}/${p.total} marcados`}</em>}
                {extras.length > 0 && <span>{extras.join(', ')}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
