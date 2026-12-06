import { useState } from 'react';
import type { Quiz } from '../lib/studyBlocks';

/** Quiz de múltipla escolha: responde, vê se acertou e a explicação; placar no fim. */
export default function QuizBlock({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.perguntas.map(() => null));
  const done = answers.filter((a) => a !== null).length;
  const right = answers.filter((a, i) => a !== null && a === quiz.perguntas[i]?.certa).length;

  return (
    <div className="quiz">
      <div className="quiz-head">
        <strong>{quiz.titulo ?? 'Teste rápido'}</strong>
        <span>{done < quiz.perguntas.length ? `${done}/${quiz.perguntas.length} respondidas` : `${right}/${quiz.perguntas.length} certas`}</span>
      </div>
      {quiz.perguntas.map((q, i) => {
        const a = answers[i] ?? null;
        return (
          <div key={i} className="quiz-q">
            <p><b>{i + 1}.</b> {q.p}</p>
            <div className="quiz-opts">
              {q.opcoes.map((o, j) => {
                const state = a === null ? '' : j === q.certa ? 'ok' : j === a ? 'bad' : 'off';
                return (
                  <button key={j} type="button" className={state} disabled={a !== null}
                    onClick={() => setAnswers((prev) => prev.map((x, k) => (k === i ? j : x)))}>
                    <span className="letter">{String.fromCharCode(97 + j)}</span>{o}
                  </button>
                );
              })}
            </div>
            {a !== null && (
              <p className={`quiz-exp ${a === q.certa ? 'ok' : 'bad'}`}>
                {a === q.certa ? 'Certo. ' : `Não: a resposta é (${String.fromCharCode(97 + q.certa)}). `}{q.explicacao}
              </p>
            )}
          </div>
        );
      })}
      {done > 0 && (
        <button type="button" className="quiz-reset" onClick={() => setAnswers(quiz.perguntas.map(() => null))}>Refazer</button>
      )}
    </div>
  );
}
