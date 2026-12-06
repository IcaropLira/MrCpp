import { Link } from 'react-router-dom';
import { useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { checkKey, readCheck, useProgressTick, writeCheck } from '../lib/progress';
import { parseQuiz, parseSolucao, parseViz, STUDY_LANGS } from '../lib/studyBlocks';
import QuizBlock from './QuizBlock';
import Viz from './viz/Viz';

type HastNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };

function textOf(node: HastNode | undefined): string {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  if (node.tagName === 'input') return '';
  return (node.children ?? []).map(textOf).join('');
}

function CodeBox({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(ref.current?.innerText ?? '').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div className="code">
      <button type="button" onClick={copy}>{copied ? 'copiado ✓' : 'copiar'}</button>
      <pre ref={ref}>{children}</pre>
    </div>
  );
}

function Solucao({ titulo, corpo, scope }: { titulo: string; corpo: string; scope: string }) {
  return (
    <details className="solucao">
      <summary><span className="sol-title">{titulo}</span><span className="sol-hint">abrir</span></summary>
      <div className="solucao-body"><Markdown scope={scope}>{corpo}</Markdown></div>
    </details>
  );
}

const JUDGES: [RegExp, string][] = [
  [/codeforces\.com/, 'Codeforces'], [/cses\.fi/, 'CSES'], [/atcoder\.jp|^\/atcoder-dp-contest/, 'AtCoder'],
  [/leetcode\.com/, 'LeetCode'], [/oj\.uz/, 'oj.uz'],
];

function firstHref(node: HastNode | undefined): string {
  if (!node) return '';
  if (node.tagName === 'a') return String(node.properties?.href ?? '');
  for (const c of node.children ?? []) { const h = firstHref(c); if (h) return h; }
  return '';
}

function TaskItem({ node, scope, children }: { node?: HastNode; scope: string; children: ReactNode }) {
  useProgressTick();
  const key = checkKey(scope, textOf(node));
  const on = readCheck(key);
  const href = firstHref(node);
  const judge = JUDGES.find(([re]) => re.test(href))?.[1];
  return (
    <li className={`task ${on ? 'done' : ''} ${judge ? 'problem' : ''}`}>
      <label>
        <input type="checkbox" checked={on} onChange={(e) => writeCheck(key, e.target.checked)} />
        {judge && <span className="judge">{judge}</span>}
        <span className="task-text">{children}</span>
      </label>
    </li>
  );
}

function TaskList({ node, scope, children }: { node?: HastNode; scope: string; children: ReactNode }) {
  useProgressTick();
  const items = (node?.children ?? []).filter((c) => c.tagName === 'li');
  const ok = items.filter((li) => readCheck(checkKey(scope, textOf(li)))).length;
  return (
    <div className={`tasklist ${ok === items.length && items.length ? 'complete' : ''}`}>
      {items.length > 2 && <div className="tasklist-head"><span>{ok === items.length ? 'Lista concluída' : `${ok} de ${items.length}`}</span><i style={{ width: `${(ok / items.length) * 100}%` }} /></div>}
      <ul>{children}</ul>
    </div>
  );
}

/** `scope` identifica a página: é o prefixo das chaves dos checklists salvos no navegador. */
export default function Markdown({ children, scope = 'global' }: { children: string; scope?: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { plainText: [...STUDY_LANGS, 'text'] }]]}
        components={{
          pre: ({ node, children: kids }: ComponentPropsWithoutRef<'pre'> & { node?: HastNode }) => {
            const codeEl = node?.children?.find((c) => c.tagName === 'code');
            const cls = codeEl?.properties?.className;
            const lang = (Array.isArray(cls) ? cls : []).map(String).find((c) => c.startsWith('language-'))?.slice(9);
            const raw = textOf(codeEl);
            if (lang === 'quiz') { const q = parseQuiz(raw); if (q) return <QuizBlock quiz={q} />; }
            if (lang === 'solucao') { const s = parseSolucao(raw); return <Solucao titulo={s.titulo} corpo={s.corpo} scope={scope} />; }
            if (lang === 'viz') { const v = parseViz(raw); if (v) return <Viz spec={v} />; }
            return <CodeBox>{kids}</CodeBox>;
          },
          li: ({ node, className, children: kids }: ComponentPropsWithoutRef<'li'> & { node?: HastNode }) => {
            if (className?.includes('task-list-item')) return <TaskItem node={node} scope={scope}>{stripCheckbox(kids)}</TaskItem>;
            return <li className={className}>{kids}</li>;
          },
          ul: ({ node, className, children: kids }: ComponentPropsWithoutRef<'ul'> & { node?: HastNode }) => {
            if (className?.includes('contains-task-list')) return <TaskList node={node} scope={scope}>{kids}</TaskList>;
            return <ul className={className}>{kids}</ul>;
          },
          blockquote: ({ children: kids }: ComponentPropsWithoutRef<'blockquote'>) => <aside className="callout">{kids}</aside>,
          a: ({ href, children: kids }: ComponentPropsWithoutRef<'a'>) => {
            const ext = !!href && /^https?:/.test(href);
            if (href && href.startsWith('/')) return <Link to={href}>{kids}</Link>;
            return <a href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}>{kids}</a>;
          },
        }}
      >{children}</ReactMarkdown>
    </div>
  );
}

/** remark-gfm põe um <input disabled> no começo do item; trocamos pelo nosso checkbox. */
function stripCheckbox(kids: ReactNode): ReactNode {
  const arr = Array.isArray(kids) ? kids : [kids];
  return arr.filter((k) => !(k && typeof k === 'object' && 'type' in k && (k as { type: unknown }).type === 'input'));
}
