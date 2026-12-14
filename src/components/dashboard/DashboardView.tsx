import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Cpu,
  Flame,
  GitBranch,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import { AppView, BlockId } from '../../types';
import { BLOCKS } from '../../data/blocks';
import { DEVELOPMENT_QUESTIONS } from '../../data/developmentQuestions';
import { RELIABILITY_EXERCISES } from '../../data/reliabilityExercises';
import { useProgress } from '../../context/ProgressContext';

interface DashboardViewProps {
  onStartTestBlock: (block: BlockId | 'all', onlyWrong?: boolean) => void;
  onNavigate: (view: AppView) => void;
}

export function DashboardView({ onStartTestBlock, onNavigate }: DashboardViewProps) {
  const {
    state,
    globalStats,
    getBlockStats,
    wrongQuestionIds,
    resetAllProgress,
  } = useProgress();

  const masteredEssays = DEVELOPMENT_QUESTIONS.filter(
    (q) => state.devProgress[q.id]?.status === 'mastered'
  ).length;

  const handleReset = () => {
    if (
      window.confirm(
        '¿Seguro que quieres reiniciar todo tu progreso guardado en este navegador (tests, rachas y borradores de desarrollo)?'
      )
    ) {
      resetAllProgress();
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-6 text-white shadow-lg sm:p-8 dark:border-slate-800">
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
              <span>Ingeniería Aeroespacial · Segundo Parcial</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Entrenador de Sistemas de Aeronaves II
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Domina los 4 bloques ATA (24/MEA, 28, 27, 6X/7X) y la Normativa V&amp;V: test con
              trampas reales de examen, taller interactivo de fiabilidad CA/CC y actuador EBHA,
              esquemas unifilares y banco de desarrollo con rúbrica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartTestBlock('all', false)}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:bg-sky-400"
            >
              <Play className="h-4 w-4" />
              <span>Simulacro Mixto</span>
            </button>

            <button
              type="button"
              disabled={wrongQuestionIds.length === 0}
              onClick={() => onStartTestBlock('all', true)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                wrongQuestionIds.length > 0
                  ? 'border-rose-400/60 bg-rose-500/20 text-rose-100 hover:bg-rose-500/30'
                  : 'cursor-not-allowed border-slate-700 bg-slate-800/60 text-slate-400'
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Repasar solo fallos ({wrongQuestionIds.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Global KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Aciertos globales</span>
            <Target className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {globalStats.accuracy}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({globalStats.attemptedQuestions}/{globalStats.totalQuestions} vistas)
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Racha actual / Récord</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {state.streak}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              mejor: {state.bestStreak} seguidas
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Temas de desarrollo</span>
            <BookOpenCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {masteredEssays}/{DEVELOPMENT_QUESTIONS.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">dominados</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Práctica aplicada</span>
            <Award className="h-4 w-4 text-violet-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              {state.reliabilityCompleted.length}/{RELIABILITY_EXERCISES.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              fiab. · EBHA {state.ebhaZonesInspected.length}/9
            </span>
          </div>
        </div>
      </section>

      {/* Block-by-block progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Progreso por Bloque ATA y Normativa
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cobertura del banco de preguntas tipo test y puntos clave del examen
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar progreso</span>
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {BLOCKS.map((block) => {
            const stats = getBlockStats(block.id);
            const coveragePct =
              stats.total > 0 ? Math.round((stats.attempted / stats.total) * 100) : 0;

            return (
              <div
                key={block.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-0.5 text-xs font-bold ${block.badgeClasses}`}
                    >
                      {block.code}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {stats.attempted}/{stats.total} test
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {block.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {block.subtitle}
                  </p>

                  {/* Progress Bars */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-300">
                        Cobertura: {coveragePct}%
                      </span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Acierto: {stats.totalAttempts > 0 ? `${stats.accuracy}%` : '—'}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${block.barClasses}`}
                        style={{ width: `${coveragePct}%` }}
                      />
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    {block.syllabusHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onStartTestBlock(block.id, false)}
                    className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    Practicar Test ({stats.total})
                  </button>
                  {stats.wrongCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onStartTestBlock(block.id, true)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300"
                    >
                      Fallos ({stats.wrongCount})
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Practical Exam Modules */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Módulos Prácticos y Cuestiones de Examen Escrito
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('reliability')}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Taller de Fiabilidad y Actuador EBHA
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Diagramas serie/paralelo diferenciando Circuito Abierto (CA) vs Cortocircuito (CC),
                fallo latente P = λT/2 y diagrama SVG clicable del EBHA con FTA y RBD.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:translate-x-0.5 transition-transform dark:text-sky-400">
              <span>Abrir taller interactivo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('schematics')}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-600"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
                <GitBranch className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Esquemas Unifilares (ATA 24 &amp; ATA 28)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Esquema eléctrico bimotor + APU/ETOPS y distribución de combustible con modo
                &ldquo;ocultar etiquetas&rdquo; y simulación de fallos para practicar antes del papel.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400">
              <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Practicar esquemas</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              {(state.schematicScores.electricalBest !== undefined ||
                state.schematicScores.fuelBest !== undefined) && (
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Cpu className="mr-1 inline h-3 w-3" />
                  {state.schematicScores.electricalBest ?? 0}% /{' '}
                  {state.schematicScores.fuelBest ?? 0}%
                </span>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('development')}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-600"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                <BookOpenCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Banco de Preguntas de Desarrollo
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {DEVELOPMENT_QUESTIONS.length} cuestiones clásicas de examen con espacio de borrador,
                respuesta modelo estructurada y checklist de puntos obligatorios para el 10.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 group-hover:translate-x-0.5 transition-transform dark:text-emerald-400">
              <span>Entrenar desarrollo escrito</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
