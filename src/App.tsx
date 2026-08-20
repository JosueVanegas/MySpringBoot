import { useEffect, useRef, useState } from "react";
import { plan, TOTAL_LESSONS, finalExam, finalProjects } from "./data/plan";
import type { Module } from "./data/plan";
import { useProgress } from "./components/useProgress";
import { LessonCard } from "./components/LessonCard";
import { Quiz } from "./components/Quiz";

// un color por módulo (estilo "unidad" de Duolingo)
const UNIT_COLORS = [
  "#58cc02",
  "#1cb0f6",
  "#ce82ff",
  "#ff9600",
  "#ff4b4b",
  "#2ec4b6",
  "#cc7a00",
  "#7c5cff",
];

function unitColor(moduleNumber: number) {
  if (moduleNumber === 0) return "#ff5fa2"; // módulo de fundamentos
  return UNIT_COLORS[(moduleNumber - 1) % UNIT_COLORS.length];
}

// slides del carrusel: cada módulo + examen + resumen
const EXAM_VIEW = plan.length;
const PROJECTS_VIEW = plan.length + 1;
const TOTAL_VIEWS = plan.length + 2;

function ArchitectureBlock({
  arch,
  accent,
}: {
  arch: NonNullable<Module["architecture"]>;
  accent: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border-2 border-line bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-extrabold" style={{ color: accent }}>
          🗺️ {arch.label}
        </span>
        <span
          className="text-mute transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
          aria-hidden
        >
          ▾
        </span>
      </button>

      {!open && (
        <p className="px-4 pb-3 text-sm text-mute">
          El plano general: cómo se organizan las carpetas y por qué escala.
        </p>
      )}

      {open && (
        <div className="px-4 pb-4">
          <pre className="overflow-x-auto rounded-2xl bg-code px-4 py-4 text-[12px] leading-relaxed text-gray-200">
            <code className="font-mono">{arch.tree}</code>
          </pre>

          <div className="mt-3 space-y-2">
            {arch.notes.map((n) => (
              <div key={n.path} className="flex gap-2 text-sm">
                <span className="shrink-0 font-mono font-bold" style={{ color: accent }}>
                  {n.path}
                </span>
                <span className="text-ink">— {n.desc}</span>
              </div>
            ))}
          </div>

          <div
            className="mt-3 rounded-2xl px-4 py-3"
            style={{ background: `${accent}14` }}
          >
            <span className="text-xs font-extrabold uppercase tracking-wide" style={{ color: accent }}>
              Por qué escala
            </span>
            <p className="mt-1 text-sm leading-relaxed text-ink">{arch.rationale}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Recorre todo el plan en orden y marca la PRIMERA aparición de cada concepto.
function computeFirstConceptFlags() {
  const seen = new Set<string>();
  const map: Record<number, boolean[]> = {};
  for (const mod of plan) {
    for (const lesson of mod.lessons) {
      const flags: boolean[] = [];
      for (const step of lesson.steps ?? []) {
        if (step.conceptId) {
          const first = !seen.has(step.conceptId);
          if (first) seen.add(step.conceptId);
          flags.push(first);
        } else {
          flags.push(false);
        }
      }
      map[lesson.id] = flags;
    }
  }
  return map;
}

const firstFlagsByLesson = computeFirstConceptFlags();

function progressCheer(pct: number) {
  if (pct === 0) return "¡Empieza por la lección 1! 🌱";
  if (pct < 25) return "Buen arranque, sigue así 💪";
  if (pct < 50) return "Vas cogiendo ritmo 🔥";
  if (pct < 75) return "Más de la mitad, ¡imparable! 🚀";
  if (pct < 100) return "Casi lo tienes, último empujón 🏁";
  return "¡Bootcamp completado! 🏆";
}

const VIEW_KEY = "bootcamp.view";

export default function App() {
  const { done, notes, toggle, setNote, reset, completedCount } = useProgress();
  // recuerda en qué slide te quedaste (clamp por si cambió el nº de módulos)
  const [view, setView] = useState(() => {
    const saved = Number(localStorage.getItem(VIEW_KEY));
    return Number.isFinite(saved) ? Math.max(0, Math.min(TOTAL_VIEWS - 1, saved)) : 0;
  });
  const [showExam, setShowExam] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const pct = Math.round((completedCount / TOTAL_LESSONS) * 100);

  const go = (v: number) => setView(Math.max(0, Math.min(TOTAL_VIEWS - 1, v)));

  // guarda el slide actual para volver aquí al recargar
  useEffect(() => {
    localStorage.setItem(VIEW_KEY, String(view));
  }, [view]);

  // al cambiar de slide, lleva el carrusel arriba (no en la carga inicial)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [view]);

  // navegar con flechas del teclado (ignorando inputs)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT") return;
      if (e.key === "ArrowLeft") go(view - 1);
      if (e.key === "ArrowRight") go(view + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  const navLabel =
    view === EXAM_VIEW
      ? "Examen final"
      : view === PROJECTS_VIEW
      ? "Con qué acabas"
      : plan[view].module === 0
      ? "Empieza aquí"
      : plan[view].module === 10
      ? "Referencia · Docker"
      : `Módulo ${plan[view].module}`;
  const navSub =
    view === EXAM_VIEW
      ? "Autoevaluación"
      : view === PROJECTS_VIEW
      ? "Resumen"
      : plan[view].title;

  function renderModule(mod: Module) {
    const accent = unitColor(mod.module);
    const modDone = mod.lessons.filter((l) => done[l.id]).length;
    return (
      <>
        {/* Unit header (colored bar) */}
        <div
          className="rounded-2xl px-5 py-4 text-white"
          style={{ background: accent, boxShadow: "0 4px 0 rgba(0,0,0,0.15)" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] opacity-80">
                {mod.module === 0
                  ? "Empieza aquí"
                  : mod.module === 10
                  ? "Referencia · consulta cuando quieras"
                  : `Módulo ${mod.module}`}
              </div>
              <h2 className="mt-0.5 text-lg font-black leading-tight sm:text-xl">
                {mod.title}
              </h2>
            </div>
            <span className="shrink-0 rounded-full bg-white/25 px-3 py-1 text-sm font-black">
              {modDone}/{mod.lessons.length}
            </span>
          </div>
        </div>

        {/* Project of the module */}
        <div className="mt-3 rounded-2xl border-2 border-line bg-white p-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wide" style={{ color: accent }}>
              🎁 Proyecto del módulo
            </span>
            {!mod.guided && (
              <span className="rounded-full border-2 border-line px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-mute">
                guía en camino
              </span>
            )}
          </div>
          <p className="mt-1 text-lg font-black text-ink">{mod.project.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">{mod.project.desc}</p>
          <p className="mt-2 inline-block rounded-full bg-snow px-3 py-1 font-mono text-xs text-mute">
            {mod.project.stack}
          </p>
        </div>

        {mod.architecture && (
          <ArchitectureBlock arch={mod.architecture} accent={accent} />
        )}

        {/* Lessons path */}
        <div className="relative mt-4">
          <div
            className="absolute bottom-7 left-[27px] top-7 w-1 rounded-full bg-line"
            aria-hidden
          />
          <div className="space-y-3">
            {mod.lessons.map((l, i) => (
              <LessonCard
                key={l.id}
                data={l}
                done={!!done[l.id]}
                note={notes[l.id] ?? ""}
                onToggle={() => toggle(l.id)}
                onNote={(v) => setNote(l.id, v)}
                firstFlags={firstFlagsByLesson[l.id] ?? []}
                accent={accent}
                num={i + 1}
              />
            ))}
          </div>
        </div>

        {mod.quiz && (
          <Quiz items={mod.quiz} title={`Quiz · Módulo ${mod.module}`} accent={accent} />
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <header className="rise">
        <div className="inline-flex items-center gap-2 rounded-full bg-spring/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-spring-dim">
          🌱 Bootcamp · a tu ritmo
        </div>
        <h1 className="mt-3 text-4xl font-black leading-tight text-ink sm:text-5xl">
          Spring Boot <span className="text-spring">por proyectos</span>
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">
          {TOTAL_LESSONS} lecciones. Desde cero: empiezas con la teoría y los
          fundamentos de Java (Módulo 📘) y llegas hasta una arquitectura de
          servicios, pasando por 6 proyectos reales. Avanza paso a paso: toca el
          círculo de una lección para completarla.
        </p>
      </header>

      {/* Progress */}
      <section
        className="mt-7 rounded-3xl border-2 border-line bg-white p-5 rise sm:p-6"
        style={{ animationDelay: "0.08s" }}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-black text-white"
              style={{ background: "#58cc02", boxShadow: "0 4px 0 #46a302" }}
            >
              {pct}%
            </div>
            <div>
              <p className="text-lg font-extrabold text-ink">
                {completedCount} / {TOTAL_LESSONS} lecciones
              </p>
              <p className="text-sm font-bold text-mute">{progressCheer(pct)}</p>
            </div>
          </div>
          <button
            onClick={reset}
            className="rounded-xl border-2 border-line px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-mute transition-colors hover:border-cardinal/50 hover:text-cardinal"
          >
            Reset
          </button>
        </div>
        <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-snow">
          <div
            className="h-full rounded-full bg-spring transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </section>

      {/* Carrusel de módulos */}
      <div ref={carouselRef} className="mt-8 scroll-mt-2">
        {/* Top bar: pestañas de módulos */}
        <div className="sticky top-0 z-20 -mx-4 border-b-2 border-line bg-snow/90 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {plan.map((mod, i) => {
              const accent = unitColor(mod.module);
              const isActive = view === i;
              const allDone =
                mod.lessons.filter((l) => done[l.id]).length === mod.lessons.length;
              return (
                <button
                  key={mod.module}
                  onClick={() => go(i)}
                  className="flex shrink-0 items-center gap-1 rounded-full border-2 px-3 py-1.5 text-sm font-black transition-colors"
                  style={
                    isActive
                      ? {
                          background: accent,
                          borderColor: accent,
                          color: "#fff",
                          boxShadow: "0 3px 0 rgba(0,0,0,0.15)",
                        }
                      : {
                          background: "#fff",
                          borderColor: "var(--color-line)",
                          color: allDone ? accent : "var(--color-mute)",
                        }
                  }
                  title={mod.title}
                >
                  {mod.module === 0 ? "📘" : mod.module === 10 ? "🐳" : `M${mod.module}`}
                  {allDone && <span>✓</span>}
                </button>
              );
            })}
            <button
              onClick={() => go(EXAM_VIEW)}
              className="shrink-0 rounded-full border-2 px-3 py-1.5 text-sm font-black transition-colors"
              style={
                view === EXAM_VIEW
                  ? {
                      background: "#ce82ff",
                      borderColor: "#ce82ff",
                      color: "#fff",
                      boxShadow: "0 3px 0 rgba(0,0,0,0.15)",
                    }
                  : { background: "#fff", borderColor: "var(--color-line)", color: "var(--color-mute)" }
              }
              title="Examen final"
            >
              🎓
            </button>
            <button
              onClick={() => go(PROJECTS_VIEW)}
              className="shrink-0 rounded-full border-2 px-3 py-1.5 text-sm font-black transition-colors"
              style={
                view === PROJECTS_VIEW
                  ? {
                      background: "#2ec4b6",
                      borderColor: "#2ec4b6",
                      color: "#fff",
                      boxShadow: "0 3px 0 rgba(0,0,0,0.15)",
                    }
                  : { background: "#fff", borderColor: "var(--color-line)", color: "var(--color-mute)" }
              }
              title="Con qué acabas"
            >
              🏁
            </button>
          </div>
        </div>

        {/* Control  <-  Módulo N  -> */}
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={() => go(view - 1)}
            disabled={view === 0}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-line bg-white text-xl font-black text-ink transition hover:bg-snow active:translate-y-0.5 disabled:opacity-40"
            style={{ boxShadow: "0 3px 0 var(--color-line)" }}
            aria-label="Anterior"
          >
            ‹
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-lg font-black text-ink">{navLabel}</p>
            <p className="truncate text-xs font-bold text-mute">{navSub}</p>
          </div>
          <button
            onClick={() => go(view + 1)}
            disabled={view === TOTAL_VIEWS - 1}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-line bg-white text-xl font-black text-ink transition hover:bg-snow active:translate-y-0.5 disabled:opacity-40"
            style={{ boxShadow: "0 3px 0 var(--color-line)" }}
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>

        {/* Slide actual */}
        <div key={view} className="mt-4 rise">
          {view < plan.length && renderModule(plan[view])}

          {view === EXAM_VIEW && (
            <section className="rounded-3xl border-2 border-beetle/40 bg-beetle/[0.06] p-6">
              <h2 className="text-xl font-black text-ink">🎓 Examen final</h2>
              <p className="mt-1 text-sm font-bold text-mute">
                Mezcla de todo el bootcamp. Úsalo para autoevaluarte antes de una
                entrevista.
              </p>
              {!showExam ? (
                <button
                  onClick={() => setShowExam(true)}
                  className="duo-btn mt-4 bg-beetle px-6 py-3 text-sm text-white"
                >
                  Empezar examen
                </button>
              ) : (
                <Quiz items={finalExam} title="Examen final" accent="#ce82ff" />
              )}
            </section>
          )}

          {view === PROJECTS_VIEW && (
            <section className="rounded-3xl border-2 border-line bg-white p-6">
              <h2 className="text-xl font-black text-ink">🧠 Con qué acabas</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {finalProjects.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-start gap-3 rounded-2xl border-2 border-line bg-snow p-3"
                  >
                    <span className="text-2xl">{p.emoji}</span>
                    <div>
                      <p className="text-sm font-black text-ink">{p.name}</p>
                      <p className="text-xs font-bold text-mute">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Nav inferior */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => go(view - 1)}
            disabled={view === 0}
            className="duo-btn bg-white px-5 py-2.5 text-sm text-ink"
            style={{ border: "2px solid var(--color-line)", borderBottomWidth: "4px" }}
          >
            ← Anterior
          </button>
          <span className="text-xs font-extrabold text-mute">
            {view + 1} / {TOTAL_VIEWS}
          </span>
          <button
            onClick={() => go(view + 1)}
            disabled={view === TOTAL_VIEWS - 1}
            className="duo-btn px-5 py-2.5 text-sm text-white"
            style={{ background: "#58cc02" }}
          >
            Siguiente →
          </button>
        </div>
      </div>

      <footer className="mt-10 text-center text-xs font-bold text-mute">
        Progreso guardado en tu navegador · localStorage · usa ← → para navegar
      </footer>
    </div>
  );
}
