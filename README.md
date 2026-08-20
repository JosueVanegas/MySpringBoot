# Spring Boot Bootcamp · por proyectos

Bootcamp de Spring Boot orientado a **proyectos**, **a tu ritmo** (sin bloqueos
entre módulos). Del primer endpoint al **monolito modular endurecido para
producción** y, de ahí, a una **arquitectura de servicios** real.

- Cada **módulo** = un proyecto que construyes paso a paso.
- Cada **lección** se despliega como guía: qué construyes → pasos (concepto, ruta
  de archivo, código, dependencias y "por qué se conecta") → **checkpoint**.
- Los **conceptos** se explican a fondo la **primera vez** (dropdown) y luego solo
  se referencian. El glosario vive en `src/data/concepts.ts`.
- Las **dependencias** vienen con su snippet de `pom.xml` listo para pegar.
- Cada módulo cierra con un **quiz**, y hay un **examen final** acumulativo.

## Módulos
- 📘 M0 — Punto de partida: teoría (backend, HTTP, API, JSON) + Java desde cero (tipos, control de flujo, colecciones, OOP, Java moderno, Maven) — guía completa
- 🟢 M1 — Task API (fundamentos, CORS) — guía completa + arquitectura
- 🟡 M2 — Sistema de Reservas (JPA, N+1, transacciones) — guía completa
- 🔵 M3 — E-commerce backend (Security, JWT, roles) — outline
- 🏆 M4 — Marketplace tipo Uber/Airbnb + entrevista — outline
- 🐳 M5 — Docker + Git — guía completa
- ⚛️ M6 — Frontend React + TypeScript (consume la API) — guía completa + arquitectura
- 🚀 M7 — Listo para producción (Flyway, config/secretos 12-factor, Actuator, ProblemDetail) — guía completa + arquitectura
- 🧩 M8 — Arquitectura de servicios: del monolito modular a microservicios (bounded contexts, OpenFeign, Resilience4j, API Gateway, Kafka/Outbox, tracing) — guía completa + arquitectura
- 🏦 M9 — Bank Insights: un microservicio de banca real y DESPLEGADO (dinero con BigDecimal, ingesta idempotente, insights agregados, seguro por usuario, Docker + PaaS con Postgres gestionado) — guía completa + arquitectura
- 🐳 M10 — Docker a fondo: sección de **referencia** (contenedor vs VM, capas y caché, Dockerfile multi-stage, volúmenes, redes, compose, chuleta de comandos, errores típicos) — pensada para releerse

Cada módulo guiado incluye un bloque de **Arquitectura** (árbol de carpetas + por
qué escala), desplegable bajo el proyecto.

## Stack del tracker
Vite + React 18 + TypeScript + Tailwind CSS v4.

## Arrancar
```bash
npm install
npm run dev
```

## Editar contenido
- Conceptos del glosario: `src/data/concepts.ts`
- Lecciones, pasos, quizzes: `src/data/plan.ts` (usa M1/M2 como plantilla para
  desarrollar M3/M4: añade `steps`, `checkpoint` y `quiz`).

## Estructura
```
src/
  data/
    concepts.ts   # glosario (definir una vez)
    plan.ts       # módulos, lecciones, quizzes, examen final
  components/
    useProgress.ts  ConceptChip.tsx  Quiz.tsx  LessonCard.tsx
  App.tsx  main.tsx  index.css
```
