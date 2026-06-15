import { useState } from "react";
import type { QuizItem } from "../data/plan";

interface Props {
  items: QuizItem[];
  title?: string;
  accent?: string;
}

function resultCheer(score: number, total: number) {
  const ratio = score / total;
  if (ratio === 1) return "¡Perfecto! 🎉";
  if (ratio >= 0.7) return "¡Muy bien! 👏";
  if (ratio >= 0.4) return "Vas por buen camino 💪";
  return "Repasa y reintenta 🔁";
}

export function Quiz({ items, title = "Quiz del módulo", accent = "#58cc02" }: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const pick = (qi: number, oi: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  };

  const score = items.reduce(
    (acc, item, i) => (answers[i] === item.answer ? acc + 1 : acc),
    0
  );
  const allAnswered = Object.keys(answers).length === items.length;
  const perfect = score === items.length;

  return (
    <div className="mt-5 rounded-3xl border-2 border-line bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="text-lg">📝</span>
        <h3 className="text-lg font-black text-ink">{title}</h3>
      </div>

      <div className="mt-4 space-y-6">
        {items.map((item, qi) => (
          <div key={qi}>
            <p className="text-[15px] font-extrabold text-ink">
              {qi + 1}. {item.q}
            </p>
            <div className="mt-2 space-y-2">
              {item.options.map((opt, oi) => {
                const chosen = answers[qi] === oi;
                const isCorrect = item.answer === oi;

                let cls = "border-line bg-white text-ink hover:bg-snow";
                let badge = "border-line text-mute";
                if (submitted) {
                  if (isCorrect) {
                    cls = "border-spring bg-spring/[0.1] text-ink";
                    badge = "border-spring text-spring-dim";
                  } else if (chosen) {
                    cls = "border-cardinal bg-cardinal/[0.08] text-ink";
                    badge = "border-cardinal text-cardinal";
                  } else {
                    cls = "border-line bg-white text-mute";
                  }
                } else if (chosen) {
                  cls = "border-sky bg-sky/[0.08] text-ink";
                  badge = "border-sky text-sky-dim";
                }

                return (
                  <button
                    key={oi}
                    onClick={() => pick(qi, oi)}
                    disabled={submitted}
                    className={`flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left text-sm font-bold transition-colors ${cls}`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-black ${badge}`}
                    >
                      {String.fromCharCode(65 + oi)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {submitted && isCorrect && (
                      <span className="text-spring-dim">✓</span>
                    )}
                    {submitted && chosen && !isCorrect && (
                      <span className="text-cardinal">✕</span>
                    )}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-2 rounded-2xl bg-snow px-3 py-2 text-xs font-semibold text-ink">
                {item.explain}
              </p>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={!allAnswered}
          className="duo-btn mt-5 w-full py-3 text-sm text-white"
          style={{ background: allAnswered ? accent : "#d7d7d7" }}
        >
          {allAnswered ? "Corregir" : "Responde todas para corregir"}
        </button>
      ) : (
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-snow px-4 py-3">
          <span className="text-sm font-extrabold text-ink">
            {resultCheer(score, items.length)}{" "}
            <span className={perfect ? "text-spring-dim" : "text-ink"}>
              {score}/{items.length}
            </span>
          </span>
          <button
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="rounded-xl border-2 border-line px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-mute transition-colors hover:text-ink"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
}
