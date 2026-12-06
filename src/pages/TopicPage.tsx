import { Link, useParams } from 'react-router-dom';
import Markdown from '../components/Markdown';
import { getSection, getTopic } from '../lib/content';
import { checkKey, readCheck, taskItems, useProgressTick } from '../lib/progress';
import { usePageTitle } from '../lib/usePageTitle';

export default function TopicPage() {
  const { section: sSlug = '', topic: tSlug = '' } = useParams<{ section: string; topic: string }>();
  const section = getSection(sSlug);
  const topic = getTopic(sSlug, tSlug);
  usePageTitle(topic?.title ?? 'Tópico não encontrado');
  useProgressTick();
  if (!section || !topic) return <div className="w page"><h1>Tópico não encontrado</h1><Link to="/">Voltar</Link></div>;
  const i = section.topics.indexOf(topic);
  const prev = section.topics[i - 1];
  const next = section.topics[i + 1];

  return (
    <div className="w topic">
      <aside>
        <Link className="back" to={`/${section.slug}`}>← {section.title}</Link>
        {section.topics.map((t) => (
          <Link key={t.slug} to={`/${section.slug}/${t.slug}`} className={t.slug === topic.slug ? 'cur' : ''}>{t.title}</Link>
        ))}
      </aside>
      <article>
        <div className="k">{section.title}</div>
        <h1>{topic.title}</h1>
        <div className="meta">
          {topic.complexity && <code>{topic.complexity}</code>}
          {topic.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        {topic.status === 'todo' && <div className="notice">Este tópico ainda está em desenvolvimento. Edite <code>content/{`${String(section.order).padStart(2, '0')}-${section.slug}`}/</code> para adicioná-lo.</div>}
        {(() => {
          const items = taskItems(topic.body);
          if (!items.length) return null;
          const scope = `${section.slug}/${topic.slug}`;
          const ok = items.filter((t) => readCheck(checkKey(scope, t))).length;
          return <div className={`progress-box ${ok === items.length ? 'complete' : ''}`} role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={ok} aria-label="Progresso deste módulo"><i style={{ width: `${(ok / items.length) * 100}%` }} /><span>{ok === items.length ? 'Módulo concluído' : `${ok} de ${items.length} itens marcados neste módulo`}</span></div>;
        })()}
        <Markdown scope={`${section.slug}/${topic.slug}`}>{topic.body}</Markdown>
        <nav className="pn">
          {prev ? <Link to={`/${section.slug}/${prev.slug}`}>← {prev.title}</Link> : <span />}
          {next ? <Link to={`/${section.slug}/${next.slug}`}>{next.title} →</Link> : <span />}
        </nav>
      </article>
    </div>
  );
}
