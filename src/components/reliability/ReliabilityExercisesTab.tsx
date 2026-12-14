import { useMemo, useState } from 'react';
import { CheckCircle2, Info, Sliders, Zap, ZapOff } from 'lucide-react';
import { RELIABILITY_EXERCISES } from '../../data/reliabilityExercises';
import { useProgress } from '../../context/ProgressContext';
import { MathFormula } from '../common/MathFormula';
import { BlockBadge } from '../common/BlockBadge';

type FaultModeTab = 'ca' | 'cc';

function formatSci(val: number): string {
  if (val === 0) return '0';
  return val.toExponential(2).replace('e', ' \\times 10^{') + '}';
}

function getCs251309Category(pPerFh: number): {
  label: string;
  desc: string;
  classes: string;
} {
  if (pPerFh <= 1e-9) {
    return {
      label: 'Extremely Improbable (≤ 10⁻⁹ /FH)',
      desc: 'Cumple incluso condición Catastrophic (siempre que NO haya fallo simple).',
      classes:
        'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200',
    };
  }
  if (pPerFh <= 1e-7) {
    return {
      label: 'Extremely Remote (≤ 10⁻⁷ /FH)',
      desc: 'Cumple Hazardous / Major / Minor, pero NO alcanza Catastrophic.',
      classes:
        'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200',
    };
  }
  if (pPerFh <= 1e-5) {
    return {
      label: 'Remote (≤ 10⁻⁵ /FH)',
      desc: 'Aceptable para Major / Minor, insuficiente para Hazardous o Catastrophic.',
      classes:
        'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200',
    };
  }
  return {
    label: 'Probable (> 10⁻⁵ /FH)',
    desc: 'Solo admisible para Minor (<10⁻³) o No Safety Effect; inaceptable en Major/Haz/Cat.',
    classes:
      'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200',
  };
}

export function ReliabilityExercisesTab() {
  const { state, markReliabilityCompleted } = useProgress();
  const [selectedId, setSelectedId] = useState<string>(RELIABILITY_EXERCISES[0].id);
  const [faultMode, setFaultMode] = useState<FaultModeTab>('ca');
  const [checkAnswers, setCheckAnswers] = useState<Record<string, number>>({});

  const exercise = useMemo(
    () => RELIABILITY_EXERCISES.find((e) => e.id === selectedId) ?? RELIABILITY_EXERCISES[0],
    [selectedId]
  );

  // Interactive numerical parameters for P_FL = lambda * T / 2
  const [lambda1Exp, setLambda1Exp] = useState<number>(-4); // 10^-4
  const [lambda2Exp, setLambda2Exp] = useState<number>(-5); // 10^-5
  const [intervalT, setIntervalT] = useState<number>(exercise.defaultParams.checkIntervalHours);
  const [flightT, setFlightT] = useState<number>(exercise.defaultParams.flightTimeHours);

  const lambda1 = Math.pow(10, lambda1Exp);
  const lambda2 = Math.pow(10, lambda2Exp);
  const pLatent = (lambda2 * intervalT) / 2;
  const pJointPerFh = lambda1 * pLatent + lambda2 * ((lambda1 * flightT) / 2);
  const csBadge = getCs251309Category(pJointPerFh);

  const handleSelectExercise = (id: string) => {
    setSelectedId(id);
    const next = RELIABILITY_EXERCISES.find((e) => e.id === id);
    if (next) {
      setIntervalT(next.defaultParams.checkIntervalHours);
      setFlightT(next.defaultParams.flightTimeHours);
    }
  };

  const handleCheckAnswer = (checkId: string, idx: number, correctIdx: number) => {
    setCheckAnswers((prev) => ({ ...prev, [checkId]: idx }));
    if (idx === correctIdx) {
      markReliabilityCompleted(exercise.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* CA vs CC Reference Strip */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-900 dark:text-sky-200">
            <ZapOff className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>Fallo a Circuito Abierto (CA) → Pérdida de Función</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-sky-800 dark:text-sky-300">
            Un corte de cable, fusible abierto o fallo de bobina impide que la señal/corriente llegue
            al actuador o detector. En un canal único, los elementos van en <strong>SERIE</strong>{' '}
            (basta que falle 1 para perder la función). La redundancia los pone en{' '}
            <strong>PARALELO</strong>.
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200">
            <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>Fallo a Cortocircuito (CC) → Falso Aviso / Caída de Barra</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
            Un contacto pegado o corto a masa provoca activación intempestiva (falso aviso de fuego) o
            sobrecorriente en barra. El fusible protege la barra (convierte el CC en CA local salvo
            que el fusible tenga fallo latente); la votación <strong>AND</strong> pone detectores en{' '}
            <strong>PARALELO</strong> contra falsos avisos.
          </p>
        </div>
      </div>

      {/* Exercise Selector */}
      <div className="flex flex-wrap gap-2">
        {RELIABILITY_EXERCISES.map((ex) => {
          const isActive = ex.id === exercise.id;
          const isDone = state.reliabilityCompleted.includes(ex.id);
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSelectExercise(ex.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'border-sky-500 bg-sky-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              <span>{ex.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Exercise Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <BlockBadge blockId={exercise.block} />
              <span className="text-xs text-slate-500 dark:text-slate-400">{exercise.subtitle}</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
              {exercise.title}
            </h3>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {exercise.scenario}
        </p>

        {/* Interactive Dependence Diagram SVG */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Diagrama de Dependencia Interactivo (CA vs CC)
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setFaultMode('ca')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  faultMode === 'ca'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                Circuito Abierto (CA)
              </button>
              <button
                type="button"
                onClick={() => setFaultMode('cc')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  faultMode === 'cc'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                Cortocircuito (CC)
              </button>
            </div>
          </div>

          {/* Dynamic SVG Block Dependence Diagram */}
          <div className="mt-4 overflow-x-auto">
            <svg viewBox="0 0 760 190" className="mx-auto w-full max-w-3xl">
              <defs>
                <marker
                  id="arrowHead"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
                </marker>
              </defs>

              {exercise.id === 'rel-wiper' && faultMode === 'ca' && (
                <g>
                  <text x="20" y="24" className="fill-sky-600 dark:fill-sky-400 text-xs font-bold">
                    CA (Pérdida de función — 1 rama): SERIE (Cualquier fallo abre el circuito)
                  </text>
                  <line x1="30" y1="95" x2="730" y2="95" stroke="#0284c7" strokeWidth="3" />
                  <circle cx="30" cy="95" r="5" fill="#0284c7" />
                  <circle cx="730" cy="95" r="5" fill="#0284c7" />
                  {[
                    { x: 90, label: 'BUS 28V', sub: 'Serie' },
                    { x: 250, label: 'Fusible F1', sub: 'CA' },
                    { x: 410, label: 'Relé K1', sub: 'CA' },
                    { x: 570, label: 'Motor M1', sub: 'CA' },
                  ].map((b) => (
                    <g key={b.label} transform={`translate(${b.x}, 65)`}>
                      <rect
                        width="115"
                        height="60"
                        rx="8"
                        className="fill-white stroke-sky-500 dark:fill-slate-900"
                        strokeWidth="2"
                      />
                      <text
                        x="57"
                        y="27"
                        textAnchor="middle"
                        className="fill-slate-800 dark:fill-slate-100 text-xs font-bold"
                      >
                        {b.label}
                      </text>
                      <text
                        x="57"
                        y="44"
                        textAnchor="middle"
                        className="fill-sky-600 dark:fill-sky-400 text-[10px]"
                      >
                        {b.sub}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {exercise.id === 'rel-wiper' && faultMode === 'cc' && (
                <g>
                  <text x="20" y="24" className="fill-amber-600 dark:fill-amber-400 text-xs font-bold">
                    CC aguas abajo (Caída de Barra 28V): PARALELO (Corto en cable/motor AND F1 latente)
                  </text>
                  <line x1="40" y1="100" x2="170" y2="100" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="170" y1="55" x2="170" y2="145" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="170" y1="55" x2="590" y2="55" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="170" y1="145" x2="590" y2="145" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="590" y1="55" x2="590" y2="145" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="590" y1="100" x2="720" y2="100" stroke="#d97706" strokeWidth="2.5" />

                  <g transform="translate(260, 28)">
                    <rect
                      width="240"
                      height="52"
                      rx="8"
                      className="fill-white stroke-amber-500 dark:fill-slate-900"
                      strokeWidth="2"
                    />
                    <text
                      x="120"
                      y="23"
                      textAnchor="middle"
                      className="fill-slate-800 dark:fill-slate-100 text-xs font-bold"
                    >
                      Cortocircuito cable / M1 (λ_CC · t)
                    </text>
                    <text
                      x="120"
                      y="40"
                      textAnchor="middle"
                      className="fill-amber-600 dark:fill-amber-400 text-[10px]"
                    >
                      Evento activo en vuelo
                    </text>
                  </g>

                  <g transform="translate(260, 118)">
                    <rect
                      width="240"
                      height="52"
                      rx="8"
                      className="fill-white stroke-rose-500 dark:fill-slate-900"
                      strokeWidth="2"
                    />
                    <text
                      x="120"
                      y="23"
                      textAnchor="middle"
                      className="fill-slate-800 dark:fill-slate-100 text-xs font-bold"
                    >
                      Fusible F1 bloqueado (P_FL = λ_F1·T/2)
                    </text>
                    <text
                      x="120"
                      y="40"
                      textAnchor="middle"
                      className="fill-rose-600 dark:fill-rose-400 text-[10px]"
                    >
                      Fallo latente en protección
                    </text>
                  </g>
                </g>
              )}

              {exercise.id !== 'rel-wiper' && faultMode === 'ca' && (
                <g>
                  <text x="20" y="24" className="fill-sky-600 dark:fill-sky-400 text-xs font-bold">
                    {exercise.id === 'rel-fire'
                      ? 'Detección Fuego (Lógica OR): Barra DC en SERIE + Bucles A y B en PARALELO'
                      : 'Pérdida Total (Canal 1 + Respaldo Latente): PARALELO (Requiere fallo de CH1 AND CH2)'}
                  </text>
                  {exercise.id === 'rel-fire' ? (
                    <g>
                      <line x1="30" y1="100" x2="220" y2="100" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="220" y1="55" x2="220" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="220" y1="55" x2="500" y2="55" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="220" y1="145" x2="500" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="500" y1="55" x2="500" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="500" y1="100" x2="730" y2="100" stroke="#0284c7" strokeWidth="2.5" />

                      <g transform="translate(55, 72)">
                        <rect
                          width="135"
                          height="56"
                          rx="8"
                          className="fill-white stroke-rose-500 dark:fill-slate-900"
                          strokeWidth="2"
                        />
                        <text x="67" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Barra 28V DC
                        </text>
                        <text x="67" y="42" textAnchor="middle" className="fill-rose-500 text-[10px]">
                          Punto único (Serie)
                        </text>
                      </g>

                      <g transform="translate(270, 28)">
                        <rect
                          width="180"
                          height="52"
                          rx="8"
                          className="fill-white stroke-sky-500 dark:fill-slate-900"
                          strokeWidth="2"
                        />
                        <text x="90" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Bucle A + Fusible F_A
                        </text>
                        <text x="90" y="40" textAnchor="middle" className="fill-sky-500 text-[10px]">
                          Paralelo (CA)
                        </text>
                      </g>

                      <g transform="translate(270, 118)">
                        <rect
                          width="180"
                          height="52"
                          rx="8"
                          className="fill-white stroke-sky-500 dark:fill-slate-900"
                          strokeWidth="2"
                        />
                        <text x="90" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Bucle B + Fusible F_B
                        </text>
                        <text x="90" y="40" textAnchor="middle" className="fill-sky-500 text-[10px]">
                          Latente si sin testigo
                        </text>
                      </g>

                      <g transform="translate(545, 72)">
                        <rect
                          width="145"
                          height="56"
                          rx="8"
                          className="fill-white stroke-rose-500 dark:fill-slate-900"
                          strokeWidth="2"
                        />
                        <text x="72" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          FDU (Lógica OR)
                        </text>
                        <text x="72" y="42" textAnchor="middle" className="fill-rose-500 text-[10px]">
                          Común (Serie)
                        </text>
                      </g>
                    </g>
                  ) : (
                    <g>
                      <line x1="60" y1="100" x2="180" y2="100" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="180" y1="55" x2="180" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="180" y1="55" x2="580" y2="55" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="180" y1="145" x2="580" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="580" y1="55" x2="580" y2="145" stroke="#0284c7" strokeWidth="2.5" />
                      <line x1="580" y1="100" x2="700" y2="100" stroke="#0284c7" strokeWidth="2.5" />

                      <g transform="translate(245, 28)">
                        <rect width="270" height="52" rx="8" className="fill-white stroke-sky-500 dark:fill-slate-900" strokeWidth="2" />
                        <text x="135" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Canal Primario CH1 (λ₁ · t)
                        </text>
                        <text x="135" y="40" textAnchor="middle" className="fill-sky-500 text-[10px]">
                          Fallo evidente en vuelo t
                        </text>
                      </g>

                      <g transform="translate(245, 118)">
                        <rect width="270" height="52" rx="8" className="fill-white stroke-violet-500 dark:fill-slate-900" strokeWidth="2" />
                        <text x="135" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Respaldo CH2 Latente (λ₂ · T / 2)
                        </text>
                        <text x="135" y="40" textAnchor="middle" className="fill-violet-500 text-[10px]">
                          Fallo oculto hasta inspección T
                        </text>
                      </g>
                    </g>
                  )}
                </g>
              )}

              {exercise.id !== 'rel-wiper' && faultMode === 'cc' && (
                <g>
                  <text x="20" y="24" className="fill-amber-600 dark:fill-amber-400 text-xs font-bold">
                    {exercise.id === 'rel-fire'
                      ? 'Falso Aviso por CC: Lógica AND (Paralelo → inmune a 1 corto) vs Lógica OR (Serie)'
                      : 'Elemento Común sin Segregación (Common Mode): SERIE (Fallo simple domina)'}
                  </text>
                  {exercise.id === 'rel-fire' ? (
                    <g>
                      <line x1="70" y1="100" x2="210" y2="100" stroke="#d97706" strokeWidth="2.5" />
                      <line x1="210" y1="55" x2="210" y2="145" stroke="#d97706" strokeWidth="2.5" />
                      <line x1="210" y1="55" x2="540" y2="55" stroke="#d97706" strokeWidth="2.5" />
                      <line x1="210" y1="145" x2="540" y2="145" stroke="#d97706" strokeWidth="2.5" />
                      <line x1="540" y1="55" x2="540" y2="145" stroke="#d97706" strokeWidth="2.5" />
                      <line x1="540" y1="100" x2="690" y2="100" stroke="#d97706" strokeWidth="2.5" />
                      <g transform="translate(260, 28)">
                        <rect width="230" height="52" rx="8" className="fill-white stroke-amber-500 dark:fill-slate-900" strokeWidth="2" />
                        <text x="115" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Corto en Bucle A (P_CC,A)
                        </text>
                        <text x="115" y="40" textAnchor="middle" className="fill-amber-600 text-[10px]">
                          Votación AND: requiere ambos
                        </text>
                      </g>
                      <g transform="translate(260, 118)">
                        <rect width="230" height="52" rx="8" className="fill-white stroke-amber-500 dark:fill-slate-900" strokeWidth="2" />
                        <text x="115" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Corto en Bucle B (P_CC,B)
                        </text>
                        <text x="115" y="40" textAnchor="middle" className="fill-amber-600 text-[10px]">
                          Si FDU fuera OR, irían en Serie
                        </text>
                      </g>
                    </g>
                  ) : (
                    <g>
                      <line x1="80" y1="100" x2="680" y2="100" stroke="#e11d48" strokeWidth="3" />
                      <g transform="translate(220, 66)">
                        <rect width="320" height="68" rx="8" className="fill-white stroke-rose-500 dark:fill-slate-900" strokeWidth="2" />
                        <text x="160" y="28" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                          Barra / Mazo Común (λ_común)
                        </text>
                        <text x="160" y="48" textAnchor="middle" className="fill-rose-500 text-[10px]">
                          Viola "No single failure" de CS 25.1309 si es CAT
                        </text>
                      </g>
                    </g>
                  )}
                </g>
              )}
            </svg>
          </div>

          <div className="mt-4 space-y-2 rounded-lg bg-white p-4 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
              <span>Topología:</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono dark:bg-slate-800">
                {faultMode === 'ca'
                  ? exercise.openCircuitAnalysis.topology
                  : exercise.shortCircuitAnalysis.topology}
              </span>
              <span>·</span>
              <span>
                {faultMode === 'ca'
                  ? exercise.openCircuitAnalysis.effect
                  : exercise.shortCircuitAnalysis.effect}
              </span>
            </div>

            <div className="py-2 text-slate-900 dark:text-slate-100">
              <MathFormula
                display
                tex={
                  faultMode === 'ca'
                    ? exercise.openCircuitAnalysis.formulaTex
                    : exercise.shortCircuitAnalysis.formulaTex
                }
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {faultMode === 'ca'
                ? exercise.openCircuitAnalysis.notes
                : exercise.shortCircuitAnalysis.notes}
            </p>
          </div>
        </div>

        {/* Latent Failure Interactive Calculator */}
        <div className="mt-6 rounded-xl border border-violet-200 bg-violet-50/50 p-5 dark:border-violet-900/50 dark:bg-violet-950/20">
          <div className="flex items-center gap-2 text-sm font-bold text-violet-900 dark:text-violet-200">
            <Sliders className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <span>Calculadora Paso a Paso con Fallo Latente (P_FL = λ · T / 2)</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {exercise.latentFailureExplanation}
          </p>

          <div className="mt-3 rounded-lg bg-white p-3 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            <MathFormula display tex={exercise.latentFailureFormulaTex} />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Tasa fallo activo λ₁: 10^({lambda1Exp}) /FH
              </span>
              <input
                type="range"
                min={-6}
                max={-3}
                step={0.5}
                value={lambda1Exp}
                onChange={(e) => setLambda1Exp(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Tasa fallo latente λ₂: 10^({lambda2Exp}) /FH
              </span>
              <input
                type="range"
                min={-6}
                max={-3}
                step={0.5}
                value={lambda2Exp}
                onChange={(e) => setLambda2Exp(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Intervalo chequeo T: {intervalT} h
              </span>
              <input
                type="range"
                min={1}
                max={3000}
                step={50}
                value={intervalT}
                onChange={(e) => setIntervalT(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Duración media vuelo t: {flightT} h
              </span>
              <input
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={flightT}
                onChange={(e) => setFlightT(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="text-slate-500 dark:text-slate-400">Resultado numérico</div>
              <div className="mt-1 space-y-1 font-mono text-slate-900 dark:text-white">
                <div>
                  P_FL = (λ₂·T)/2 ={' '}
                  <MathFormula tex={formatSci(pLatent)} />
                </div>
                <div>
                  P_conjunta / FH ={' '}
                  <MathFormula tex={formatSci(pJointPerFh)} />
                </div>
              </div>
            </div>

            <div className={`rounded-lg border p-3 text-xs ${csBadge.classes}`}>
              <div className="font-bold">Evaluación CS 25.1309: {csBadge.label}</div>
              <div className="mt-1 opacity-90">{csBadge.desc}</div>
            </div>
          </div>
        </div>

        {/* Self-check quiz inside the exercise */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Info className="h-4 w-4 text-sky-500" />
            <span>Comprobación rápida de examen</span>
          </div>

          {exercise.checks.map((chk) => {
            const picked = checkAnswers[chk.id];
            return (
              <div
                key={chk.id}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {chk.prompt}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {chk.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = idx === chk.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300';
                    if (picked !== undefined) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (isPicked) {
                        cls =
                          'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCheckAnswer(chk.id, idx, chk.correctIndex)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <strong>Solución:</strong> {chk.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
