import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldAlert,
  Timer,
  XCircle,
} from 'lucide-react';
import { BlockId, TestQuestion } from '../../types';
import { BLOCKS } from '../../data/blocks';
import { ALL_TEST_QUESTIONS } from '../../data/tests';
import { useProgress } from '../../context/ProgressContext';
import { BlockBadge } from '../common/BlockBadge';

interface TestModeViewProps {
  initialBlock?: BlockId | 'all';
  initialOnlyWrong?: boolean;
  autoStartSignal?: number;
}

type QuizMode = 'free' | 'timed';
type QuizStage = 'setup' | 'active' | 'summary';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatSeconds(total: number): string {
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TestModeView({
  initialBlock = 'all',
  initialOnlyWrong = false,
  autoStartSignal = 0,
}: TestModeViewProps) {
  const { recordTestAnswer, wrongQuestionIds } = useProgress();

  const [selectedBlock, setSelectedBlock] = useState<BlockId | 'all'>(initialBlock);
  const [onlyWrong, setOnlyWrong] = useState<boolean>(initialOnlyWrong);
  const [quizMode, setQuizMode] = useState<QuizMode>('free');
  const [questionCount, setQuestionCount] = useState<number>(15);

  const [stage, setStage] = useState<QuizStage>('setup');
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  const candidatePool = useMemo(() => {
    let pool = ALL_TEST_QUESTIONS;
    if (selectedBlock !== 'all') {
      pool = pool.filter((q) => q.block === selectedBlock);
    }
    if (onlyWrong) {
      const wrongSet = new Set(wrongQuestionIds);
      pool = pool.filter((q) => wrongSet.has(q.id));
    }
    return pool;
  }, [selectedBlock, onlyWrong, wrongQuestionIds]);

  const startSession = (
    blockOverride?: BlockId | 'all',
    onlyWrongOverride?: boolean,
    modeOverride?: QuizMode
  ) => {
    const blk = blockOverride ?? selectedBlock;
    const wrongFlag = onlyWrongOverride ?? onlyWrong;
    const mode = modeOverride ?? quizMode;

    let pool = ALL_TEST_QUESTIONS;
    if (blk !== 'all') {
      pool = pool.filter((q) => q.block === blk);
    }
    if (wrongFlag) {
      const wrongSet = new Set(wrongQuestionIds);
      pool = pool.filter((q) => wrongSet.has(q.id));
    }
    if (pool.length === 0) return;

    const picked = shuffleArray(pool).slice(0, Math.min(questionCount, pool.length));
    setQuestions(picked);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(picked.length * 60); // 1 min por pregunta en simulacro
    setQuizMode(mode);
    setStage('active');
  };

  useEffect(() => {
    setSelectedBlock(initialBlock);
    setOnlyWrong(initialOnlyWrong);
    if (autoStartSignal > 0) {
      startSession(initialBlock, initialOnlyWrong, 'free');
    } else {
      setStage('setup');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialBlock, initialOnlyWrong, autoStartSignal]);

  useEffect(() => {
    if (stage !== 'active' || quizMode !== 'timed') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setStage('summary');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, quizMode]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    const alreadyAnswered = answers[currentQuestion.id] !== undefined;
    if (quizMode === 'free' && alreadyAnswered) return;

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    if (quizMode === 'free') {
      recordTestAnswer(currentQuestion.id, optionIdx === currentQuestion.correctIndex);
    }
  };

  const handleFinishTimed = () => {
    if (quizMode === 'timed') {
      for (const q of questions) {
        const chosen = answers[q.id];
        if (chosen !== undefined) {
          recordTestAnswer(q.id, chosen === q.correctIndex);
        }
      }
    }
    setStage('summary');
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Configurar Test de Examen (Preguntas con Trampa)
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Banco de {ALL_TEST_QUESTIONS.length} preguntas de 4 opciones basadas en confusiones reales
            entre normativas, sistemas, esquemas e instrumentación.
          </p>

          {/* Block selection */}
          <div className="mt-6 space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Selecciona Bloque ATA o Simulacro Mixto
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              <button
                type="button"
                onClick={() => setSelectedBlock('all')}
                className={`rounded-xl border p-3 text-left transition ${
                  selectedBlock === 'all'
                    ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20 dark:bg-sky-950/40'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Simulacro Mixto (Todos)
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {ALL_TEST_QUESTIONS.length} preguntas totales
                </div>
              </button>

              {BLOCKS.map((b) => {
                const count = ALL_TEST_QUESTIONS.filter((q) => q.block === b.id).length;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBlock(b.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      selectedBlock === b.id
                        ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20 dark:bg-sky-950/40'
                        : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {b.code}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {count} preguntas
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode & Filters */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Modalidad de corrección
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuizMode('free')}
                  className={`flex flex-col gap-1 rounded-xl border p-3 text-left transition ${
                    quizMode === 'free'
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    <HelpCircle className="h-4 w-4 text-sky-500" />
                    <span>Práctica Libre</span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Corrección al instante + análisis de cada trampa
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setQuizMode('timed')}
                  className={`flex flex-col gap-1 rounded-xl border p-3 text-left transition ${
                    quizMode === 'timed'
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    <Timer className="h-4 w-4 text-amber-500" />
                    <span>Simulacro</span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Cronometrado (1 min/preg.) y nota al finalizar
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Longitud y Filtro de Fallos
              </label>
              <div className="flex flex-wrap gap-2">
                {[10, 15, 25, 75].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      questionCount === num
                        ? 'border-sky-500 bg-sky-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {num === 75 ? 'Todas' : `${num} preguntas`}
                  </button>
                ))}
              </div>

              <label className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium dark:border-slate-800 dark:bg-slate-800/60">
                <input
                  type="checkbox"
                  checked={onlyWrong}
                  onChange={(e) => setOnlyWrong(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span className="text-slate-700 dark:text-slate-200">
                  Repasar solo preguntas falladas ({wrongQuestionIds.length} disponibles en total)
                </span>
              </label>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Preguntas disponibles con este filtro:{' '}
              <span className="font-bold text-slate-900 dark:text-white">
                {candidatePool.length}
              </span>
            </div>
            <button
              type="button"
              disabled={candidatePool.length === 0}
              onClick={() => startSession()}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              <span>Comenzar Test</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'summary') {
    const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const scorePct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Resultado del {quizMode === 'timed' ? 'Simulacro' : 'Entrenamiento'}
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                {correctCount} / {questions.length} aciertos ({scorePct}%)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Respondidas: {answeredCount} de {questions.length} · Nota sobre 10:{' '}
                <strong className="text-slate-900 dark:text-white">
                  {((correctCount / Math.max(1, questions.length)) * 10).toFixed(2)}
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Nueva configuración</span>
              </button>
              <button
                type="button"
                onClick={() => startSession()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Repetir bloque</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full review breakdown */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`rounded-xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
                  isCorrect
                    ? 'border-emerald-200 dark:border-emerald-900/60'
                    : 'border-rose-200 dark:border-rose-900/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">#{idx + 1}</span>
                    <BlockBadge blockId={q.block} />
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {q.topic}
                    </span>
                  </div>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correcta
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                      <XCircle className="h-4 w-4" />{' '}
                      {chosen === undefined ? 'Sin responder' : 'Fallada'}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                  {q.question}
                </p>

                <div className="mt-3 space-y-1.5">
                  {q.options.map((opt, oIdx) => {
                    const isRight = oIdx === q.correctIndex;
                    const isPicked = oIdx === chosen;
                    return (
                      <div
                        key={oIdx}
                        className={`rounded-lg border px-3 py-2 text-xs ${
                          isRight
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : isPicked
                              ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                              : 'border-slate-100 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
                        }`}
                      >
                        <div className="font-medium">
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </div>
                        <div className="mt-1 text-[11px] opacity-90">{q.trapBreakdown[oIdx]}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                  <span className="font-bold">Explicación: </span>
                  {q.explanation}
                  <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Ref.: {q.reference}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const chosenOption = answers[currentQuestion.id];
  const isAnswered = chosenOption !== undefined;
  const showInstantFeedback = quizMode === 'free' && isAnswered;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Salir</span>
          </button>
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            Pregunta {currentIndex + 1} de {questions.length}
          </span>
          <BlockBadge blockId={currentQuestion.block} />
          {currentQuestion.difficulty === 'trampa' && (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <ShieldAlert className="h-3 w-3" /> Trampa de examen
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {quizMode === 'timed' && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                secondsLeft < 60
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{formatSeconds(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => toggleFlag(currentQuestion.id)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              flagged[currentQuestion.id]
                ? 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                : 'border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Marcar</span>
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {currentQuestion.topic}
        </div>
        <h3 className="mt-2 text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
          {currentQuestion.question}
        </h3>

        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = chosenOption === idx;
            const isRight = idx === currentQuestion.correctIndex;

            let classes =
              'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-sky-400 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-sky-600';

            if (showInstantFeedback) {
              if (isRight) {
                classes =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
              } else if (isSelected) {
                classes =
                  'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
              } else {
                classes =
                  'border-slate-200 bg-slate-50/40 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400';
              }
            } else if (isSelected) {
              classes =
                'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20 text-sky-950 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-100';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${classes}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <div className="flex-1">
                  <div className="font-medium leading-snug">{opt}</div>
                  {showInstantFeedback && (
                    <div className="mt-1.5 text-xs opacity-90">
                      {currentQuestion.trapBreakdown[idx]}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Instant Explanation Box */}
        {showInstantFeedback && (
          <div
            className={`mt-5 rounded-xl border p-4 text-sm ${
              chosenOption === currentQuestion.correctIndex
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100'
                : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {chosenOption === currentQuestion.correctIndex ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>¡Correcto!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span>
                    Respuesta incorrecta — la opción correcta es la{' '}
                    {String.fromCharCode(65 + currentQuestion.correctIndex)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed opacity-95">
              {currentQuestion.explanation}
            </p>
            <div className="mt-2 font-mono text-[11px] opacity-75">
              Fuente: {currentQuestion.reference}
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Anterior</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isCur = idx === currentIndex;
              let dotClass =
                'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
              if (ans !== undefined) {
                if (quizMode === 'free') {
                  dotClass =
                    ans === q.correctIndex
                      ? 'bg-emerald-500 text-white'
                      : 'bg-rose-500 text-white';
                } else {
                  dotClass = 'bg-sky-600 text-white';
                }
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-7 w-7 rounded-md font-mono text-[11px] font-bold transition ${dotClass} ${
                    isCur ? 'ring-2 ring-sky-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                  } ${flagged[q.id] ? 'outline-2 outline-amber-400' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <span>Siguiente</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishTimed}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Finalizar y Ver Resumen</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
