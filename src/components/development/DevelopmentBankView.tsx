import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
} from 'lucide-react';
import { BlockId, EssayStatus } from '../../types';
import { BLOCKS } from '../../data/blocks';
import { DEVELOPMENT_QUESTIONS } from '../../data/developmentQuestions';
import { useProgress } from '../../context/ProgressContext';
import { BlockBadge } from '../common/BlockBadge';
import { MathFormula } from '../common/MathFormula';

export function DevelopmentBankView() {
  const { state, updateDevDraft, toggleDevChecklistPoint, setDevStatus } = useProgress();

  const [blockFilter, setBlockFilter] = useState<BlockId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<EssayStatus | 'all'>('all');
  const [search, setSearch] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string>(DEVELOPMENT_QUESTIONS[0].id);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEVELOPMENT_QUESTIONS.filter((item) => {
      if (blockFilter !== 'all' && item.block !== blockFilter) return false;
      const curStatus = state.devProgress[item.id]?.status ?? 'pending';
      if (statusFilter !== 'all' && curStatus !== statusFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.prompt.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [blockFilter, statusFilter, search, state.devProgress]);

  const masteredCount = DEVELOPMENT_QUESTIONS.filter(
    (q) => state.devProgress[q.id]?.status === 'mastered'
  ).length;

  const toggleReveal = (id: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Banco de Preguntas de Desarrollo Clásicas
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Redacta tu esquema mental en el borrador, despliega la respuesta modelo y verifica el
            checklist de puntos obligatorios para sacar la máxima nota.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          <span>
            Dominadas: {masteredCount} / {DEVELOPMENT_QUESTIONS.length}
          </span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBlockFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              blockFilter === 'all'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Todos ({DEVELOPMENT_QUESTIONS.length})
          </button>
          {BLOCKS.map((b) => {
            const count = DEVELOPMENT_QUESTIONS.filter((d) => d.block === b.id).length;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setBlockFilter(b.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  blockFilter === b.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {b.code} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tema (ej. VF/WF, MEA, servo-tab, FBW, termopar, V&V...)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Todos los estados' },
                { id: 'pending', label: 'Pendiente' },
                { id: 'review', label: 'Repasar' },
                { id: 'mastered', label: 'Dominada' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st.id
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-600'
                    : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Essay Cards */}
      <div className="space-y-4">
        {filteredQuestions.map((item) => {
          const isOpen = expandedId === item.id;
          const isRevealed = !!revealedAnswers[item.id];
          const progress = state.devProgress[item.id] ?? {
            status: 'pending' as EssayStatus,
            draft: '',
            checkedPoints: [],
          };
          const checkedPct = Math.round(
            (progress.checkedPoints.length / item.mandatoryChecklist.length) * 100
          );

          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Card Header */}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : item.id)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <BlockBadge blockId={item.block} />
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <Clock className="h-3 w-3" />~{item.estimatedMinutes} min
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                        progress.status === 'mastered'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : progress.status === 'review'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {progress.status === 'mastered'
                        ? 'Dominada'
                        : progress.status === 'review'
                          ? 'Repasar'
                          : 'Pendiente'}
                    </span>
                    {progress.checkedPoints.length > 0 && (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Checklist: {progress.checkedPoints.length}/{item.mandatoryChecklist.length} (
                        {checkedPct}%)
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-slate-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                )}
              </button>

              {/* Expanded Workspace */}
              {isOpen && (
                <div className="space-y-5 border-t border-slate-100 p-5 dark:border-slate-800">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Enunciado de examen</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed font-medium text-slate-900 dark:text-slate-100">
                      {item.prompt}
                    </p>
                  </div>

                  {/* Student Mental Outline / Answer Draft */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Tu esquema mental / borrador de respuesta (se guarda automáticamente):
                    </label>
                    <textarea
                      rows={5}
                      value={progress.draft}
                      onChange={(e) => updateDevDraft(item.id, e.target.value)}
                      placeholder="Escribe aquí los puntos clave, fórmulas, artículos CS-25 o esquemas antes de comprobar la solución modelo..."
                      className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  {/* Reveal Button + Mastery Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-500"
                    >
                      {isRevealed ? (
                        <>
                          <EyeOff className="h-4 w-4" />
                          <span>Ocultar Respuesta Modelo + Checklist</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4" />
                          <span>Mostrar Respuesta Modelo + Checklist</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-500 dark:text-slate-400">Marcar como:</span>
                      {(
                        [
                          { id: 'pending', label: 'Pendiente' },
                          { id: 'review', label: 'Repasar' },
                          { id: 'mastered', label: 'Dominada' },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setDevStatus(item.id, st.id)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                            progress.status === st.id
                              ? st.id === 'mastered'
                                ? 'border-emerald-500 bg-emerald-600 text-white'
                                : st.id === 'review'
                                  ? 'border-amber-500 bg-amber-500 text-white'
                                  : 'border-slate-600 bg-slate-700 text-white'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Model Answer + Mandatory Checklist */}
                  {isRevealed && (
                    <div className="grid gap-5 border-t border-slate-100 pt-5 lg:grid-cols-12 dark:border-slate-800">
                      <div className="space-y-4 lg:col-span-7">
                        <h4 className="text-sm font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                          Respuesta Modelo Estructurada
                        </h4>
                        {item.modelAnswerSections.map((sec, idx) => (
                          <div key={idx} className="space-y-2">
                            <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                              {sec.heading}
                            </h5>
                            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                              {sec.body}
                            </p>
                            {sec.formulaTex && (
                              <div className="rounded-lg bg-slate-50 p-2.5 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                                <MathFormula display tex={sec.formulaTex} />
                              </div>
                            )}
                            {sec.table && (
                              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                                <table className="w-full text-left text-xs">
                                  <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                    <tr>
                                      {sec.table.headers.map((h) => (
                                        <th key={h} className="px-3 py-2 font-bold">
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                    {sec.table.rows.map((row, rIdx) => (
                                      <tr
                                        key={rIdx}
                                        className="bg-white dark:bg-slate-900"
                                      >
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className="px-3 py-2 text-slate-700 dark:text-slate-300"
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        ))}

                        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          <div>
                            <strong>Consejo de examen: </strong>
                            {item.examTips}
                          </div>
                        </div>
                      </div>

                      {/* Mandatory Checklist */}
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 lg:col-span-5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                            Checklist Puntos Obligatorios
                          </h4>
                          <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                            {checkedPct}%
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                          Marca los conceptos que incluiste en tu esquema mental para asegurar la
                          máxima puntuación:
                        </p>

                        <div className="mt-3 space-y-2">
                          {item.mandatoryChecklist.map((point, pIdx) => {
                            const pointId = `p-${pIdx}`;
                            const checked = progress.checkedPoints.includes(pointId);
                            return (
                              <label
                                key={pointId}
                                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 text-xs transition ${
                                  checked
                                    ? 'border-emerald-400 bg-white dark:border-emerald-700 dark:bg-slate-900'
                                    : 'border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/60'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleDevChecklistPoint(item.id, pointId)}
                                  className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
                                />
                                <span className="leading-snug text-slate-800 dark:text-slate-200">
                                  {point}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
