import { useState } from "react";
import type { Lesson, Step } from "../data/plan";
import { ConceptChip } from "./ConceptChip";

function CodeBlock({ code }: { code: { lang: string; content: string } }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div className="mt-2 overflow-hidden rounded-2xl bg-code">
      <div className="flex items-center justify-between px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">
          {code.lang}
        </span>
        <button
          onClick={copy}
          className="rounded-lg bg-white/10 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-gray-200 transition-colors hover:bg-white/20"
        >
          {copied ? "copiado ✓" : "copiar"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 pb-4 text-[12.5px] leading-relaxed text-gray-100">
        <code className="font-mono">{code.content}</code>
      </pre>
    </div>
  );
}

function StepBlock({
  step,
  index,
  total,
  conceptIsFirst,
  accent,
}: {
  step: Step;
  index: number;
  total: number;
  conceptIsFirst: boolean;
  accent: string;
}) {
  const isLast = index === total - 1;
  return (
    <div className="relative pb-1 pl-11">
      {/* connector line */}
      {!isLast && (
        <div
          className="absolute left-[15px] top-8 bottom-0 w-0.5 rounded-full"
          style={{ background: `${accent}33` }}
          aria-hidden
        />
      )}
      {/* numbered step node */}
      <div
        className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full text-sm font-black text-white"
        style={{ background: accent }}
      >
        {index + 1}
      </div>

      <h4 className="pt-1 text-[15px] font-extrabold text-ink">{step.title}</h4>

      {step.conceptId && (
        <ConceptChip conceptId={step.conceptId} isFirst={conceptIsFirst} />
      )}

      {step.text && (
        <p className="mt-2 text-sm leading-relaxed text-ink">{step.text}</p>
      )}

      {step.dependency && (
        <div className="mt-2 overflow-hidden rounded-2xl border-2 border-gold/50 bg-gold/[0.08]">
          <div className="px-3 py-2">
            <span className="text-xs font-extrabold uppercase tracking-wide text-gold-dim">
              📦 Dependencia · {step.dependency.name}
            </span>
          </div>
          <div className="px-3 pb-3">
            <CodeBlock code={{ lang: "xml", content: step.dependency.xml }} />
            {step.dependency.note && (
              <p className="mt-2 text-xs font-bold text-gold-dim">
                {step.dependency.note}
              </p>
            )}
          </div>
        </div>
      )}

      {step.file && (
        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-snow px-3 py-1 font-mono text-[11px] font-bold text-ink">
          📄 {step.file}
        </div>
      )}

      {step.code && <CodeBlock code={step.code} />}

      {step.why && (
        <div className="mt-2 flex gap-2 rounded-2xl bg-sky/[0.08] px-3 py-2 text-sm text-ink">
          <span>💡</span>
          <span>
            <span className="font-extrabold text-sky-dim">Por qué:</span>{" "}
            {step.why}
          </span>
        </div>
      )}
    </div>
  );
}

interface Props {
  data: Lesson;
  done: boolean;
  note: string;
  onToggle: () => void;
  onNote: (value: string) => void;
  // para cada step, si su concepto aparece por primera vez en todo el bootcamp
  firstFlags: boolean[];
  accent: string;
  // número de la lección dentro de su módulo (1, 2, 3...)
  num: number;
}

export function LessonCard({
  data,
  done,
  note,
  onToggle,
  onNote,
  firstFlags,
  accent,
  num,
}: Props) {
  const [open, setOpen] = useState(false);
  const guided = !!data.steps;

  return (
    <div className="flex items-start gap-3">
      {/* path node — tocar para completar */}
      <button
        onClick={onToggle}
        className="relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
        style={
          done
            ? { background: accent, boxShadow: `0 4px 0 rgba(0,0,0,0.18)` }
            : {
                background: "#ffffff",
                color: accent,
                border: `3px solid ${accent}`,
                boxShadow: "0 4px 0 var(--color-line)",
              }
        }
        aria-label={done ? "Marcar como pendiente" : "Marcar como completado"}
      >
        {done ? (
          <span className="pop text-2xl font-black leading-none">✓</span>
        ) : (
          <span className="text-xl font-black leading-none">{num}</span>
        )}
      </button>

      {/* card */}
      <div
        className={`min-w-0 flex-1 rounded-2xl border-2 bg-white transition-colors ${
          done ? "border-line" : "border-line hover:border-line-2"
        }`}
      >
        {/* toda la cabecera es UN solo botón: se despliega tocando cualquier parte */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left"
        >
          <span className="min-w-0">
            <span
              className={`block text-base font-extrabold leading-snug ${
                done ? "text-mute" : "text-ink"
              }`}
            >
              {data.title}
              {data.isNew && (
                <span
                  className="ml-2 inline-block rounded-full px-2 py-0.5 align-middle text-[9px] font-black uppercase tracking-wider text-white"
                  style={{ background: accent }}
                >
                  nuevo
                </span>
              )}
            </span>
            <span className="mt-0.5 block text-sm font-bold text-mute">
              🎯 {data.goal}
            </span>
          </span>
          <span
            className="shrink-0 text-mute transition-transform"
            style={{ transform: open ? "rotate(180deg)" : "none" }}
            aria-hidden
          >
            ▾
          </span>
        </button>

        {open && (
          <div className="rise px-4 pb-4">
            <div
              className="mb-4 rounded-2xl px-4 py-3"
              style={{ background: `${accent}12` }}
            >
              <span
                className="text-xs font-extrabold uppercase tracking-wide"
                style={{ color: accent }}
              >
                🔨 Lo que construyes aquí
              </span>
              <p className="mt-1 text-sm leading-relaxed text-ink">{data.build}</p>
            </div>

            {guided && (
              <div className="space-y-5">
                {data.steps!.map((s, i) => (
                  <StepBlock
                    key={i}
                    step={s}
                    index={i}
                    total={data.steps!.length}
                    conceptIsFirst={firstFlags[i]}
                    accent={accent}
                  />
                ))}
              </div>
            )}

            {!guided && data.summary && (
              <ul className="space-y-2">
                {data.summary.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 rounded-2xl bg-snow px-3 py-2 text-sm font-bold text-ink"
                  >
                    <span style={{ color: accent }}>▸</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            )}

            {data.checkpoint && (
              <div className="mt-4 rounded-2xl border-2 border-spring/40 bg-spring/[0.08] px-4 py-3">
                <span className="text-xs font-extrabold uppercase tracking-wide text-spring-dim">
                  ✅ Checkpoint · pruébalo
                </span>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  {data.checkpoint.text}
                </p>
                {data.checkpoint.code && <CodeBlock code={data.checkpoint.code} />}
              </div>
            )}

            {data.recruiter && (
              <div className="mt-4 rounded-2xl bg-beetle/[0.1] px-4 py-3">
                <span className="text-xs font-extrabold uppercase tracking-wide text-beetle-dim">
                  💼 Para el recruiter
                </span>
                <p className="mt-0.5 text-sm font-bold text-ink">{data.recruiter}</p>
              </div>
            )}

            <textarea
              value={note}
              onChange={(e) => onNote(e.target.value)}
              placeholder="Notas / dudas / qué me costó…"
              className="mt-4 w-full resize-y rounded-2xl border-2 border-line bg-snow px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors placeholder:font-normal placeholder:text-mute focus:border-spring/60"
              rows={2}
            />
          </div>
        )}
      </div>
    </div>
  );
}
