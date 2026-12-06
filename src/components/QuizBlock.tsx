import { useState } from 'react';
import type { Quiz } from '../lib/studyBlocks';

const L = (j: number) => String.fromCharCode(65 + j);

/** Quiz de múltipla escolha, uma pergunta por vez, com explicação e placar no fim. */
export default function QuizBlock({ quiz }: { quiz: Quiz }) {
  const n = quiz.perguntas.length;
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.perguntas.map(() => null));
  const [cur, setCur] = useState(0);
  const right = answers.filter((a, i) => a !== null && a === quiz.perguntas[i]?.certa).length;
  const finished = cur >= n;
  const q = quiz.perguntas[Math.min(cur, n - 1)]!;
  const a = answers[cur] ?? null;
  const restart = () => { setAnswers(quiz.perguntas.map(() => null)); setCur(0); };

  return (
    <section className="quiz" aria-label={quiz.titulo ?? 'Quiz'}>
      <div className="quiz-head">
        <strong>{quiz.titulo ?? 'Teste rápido'}</strong>
        {n > 1 && (
          <ol className="quiz-dots" aria-label="Perguntas">
            {quiz.perguntas.map((p, i) => {
              const ai = answers[i];
              const st = ai == null ? '' : ai === p.certa ? 'ok' : 'bad';
              return <li key={i}><button type="button" className={`${st} ${i === cur ? 'on' : ''}`} aria-label={`Pergunta ${i + 1}`} aria-current={i === cur} onClick={() => setCur(i)} /></li>;
            })}
          </ol>
        )}
      </div>

      {finished ? (
        <div className="quiz-end">
          <p className="quiz-score"><b>{right}</b> de {n}</p>
          <p>{right === n ? 'Gabaritou. Volte aqui depois da próxima fase para ver se o reflexo continua.' : 'Revise as que errou — clique nas bolinhas vermelhas para ver a explicação de novo.'}</p>
          <button type="button" className="quiz-btn" onClick={restart}>Refazer</button>
        </div>
      ) : (
        <div className="quiz-q" key={cur}>
          {n > 1 && <span className="quiz-count">Pergunta {cur + 1} de {n}</span>}
          <p className="quiz-p">{q.p}</p>
          <div className="quiz-opts">
            {q.opcoes.map((o, j) => {
              const st = a === null ? '' : j === q.certa ? 'ok' : j === a ? 'bad' : 'off';
              return (
                <button key={j} type="button" className={st} disabled={a !== null}
                  onClick={() => setAnswers((prev) => prev.map((x, k) => (k === cur ? j : x)))}>
                  <span className="letter" aria-hidden="true">{L(j)}</span><span>{o}</span>
                </button>
              );
            })}
          </div>
          {a !== null && (
            <div className={`quiz-exp ${a === q.certa ? 'ok' : 'bad'}`} role="status">
              <b>{a === q.certa ? 'Isso.' : `A resposta é ${L(q.certa)}.`}</b> {q.explicacao}
            </div>
          )}
          {a !== null && (
            <button type="button" className="quiz-btn" onClick={() => setCur(cur + 1)}>{cur + 1 < n ? 'Próxima pergunta' : 'Ver resultado'}</button>
          )}
        </div>
      )}
    </section>
  );
}
