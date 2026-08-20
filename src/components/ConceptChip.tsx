import { useState } from "react";
import { concepts } from "../data/concepts";

interface Props {
  conceptId: string;
  isFirst: boolean; // primera vez que aparece en todo el bootcamp
}

export function ConceptChip({ conceptId, isFirst }: Props) {
  const c = concepts[conceptId];
  const [open, setOpen] = useState(isFirst); // primera vez: abierto por defecto
  if (!c) return null;

  return (
    <div
      className={`mt-2 overflow-hidden rounded-2xl border-2 ${
        isFirst ? "border-gold/50 bg-gold/[0.08]" : "border-line bg-snow"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left"
      >
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-extrabold uppercase tracking-wide ${
              isFirst ? "text-gold-dim" : "text-mute"
            }`}
          >
            {isFirst ? "💡 Concepto nuevo" : "🔗 Concepto"}
          </span>
          <span className="text-sm font-black text-ink">{c.term}</span>
          {!isFirst && (
            <span className="text-[10px] font-bold text-mute">(ya visto)</span>
          )}
        </span>
        <span
          className="shrink-0 text-mute transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
          aria-hidden
        >
          ▾
        </span>
      </button>

      {!open && <p className="px-3 pb-2 text-xs font-bold text-mute">{c.short}</p>}

      {open && (
        <div className="px-3 pb-3">
          <p className="text-sm font-extrabold text-ink">{c.short}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{c.deep}</p>
          {c.analogy && (
            <p className="mt-2 rounded-xl bg-sky/[0.08] px-3 py-2 text-sm font-semibold italic text-sky-dim">
              ↔ {c.analogy}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
