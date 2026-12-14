import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  Fuel,
  HelpCircle,
  Plane,
  RotateCcw,
  Zap,
} from 'lucide-react';
import {
  ELECTRICAL_DRAWING_STEPS,
  ELECTRICAL_NODES,
  ElectricalScenarioId,
  FUEL_DRAWING_STEPS,
  FUEL_NODES,
  FuelScenarioId,
} from '../../data/schematicsData';
import { useProgress } from '../../context/ProgressContext';
import { ElectricalSchematicSvg } from './ElectricalSchematicSvg';
import { FuelSchematicSvg } from './FuelSchematicSvg';

type SchematicTab = 'electrical' | 'fuel';
type ViewMode = 'study' | 'hide' | 'checklist';

export function SchematicsView() {
  const { state, updateSchematicScore } = useProgress();
  const [activeTab, setActiveTab] = useState<SchematicTab>('electrical');
  const [viewMode, setViewMode] = useState<ViewMode>('study');

  // Scenarios
  const [elecScenario, setElecScenario] = useState<ElectricalScenarioId>('normal');
  const [fuelScenario, setFuelScenario] = useState<FuelScenarioId>('normal');

  // Selected node & hidden-label self-quiz
  const [selectedNodeId, setSelectedNodeId] = useState<string>('gen1');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [quizTargetIdx, setQuizTargetIdx] = useState<number>(0);
  const [quizCorrectCount, setQuizCorrectCount] = useState<number>(0);
  const [quizAttempts, setQuizAttempts] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<string>('');

  // Paper drawing checklist
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const currentNodes = activeTab === 'electrical' ? ELECTRICAL_NODES : FUEL_NODES;
  const currentSteps =
    activeTab === 'electrical' ? ELECTRICAL_DRAWING_STEPS : FUEL_DRAWING_STEPS;

  const selectedNode = useMemo(
    () => currentNodes.find((n) => n.id === selectedNodeId) ?? currentNodes[0],
    [currentNodes, selectedNodeId]
  );

  const quizTargetNode = currentNodes[quizTargetIdx % currentNodes.length];

  const handleSwitchTab = (tab: SchematicTab) => {
    setActiveTab(tab);
    setSelectedNodeId(tab === 'electrical' ? ELECTRICAL_NODES[0].id : FUEL_NODES[0].id);
    setRevealedIds(new Set());
    setQuizTargetIdx(0);
    setQuizCorrectCount(0);
    setQuizAttempts(0);
    setQuizFeedback('');
  };

  const handleSelectNodeOnSvg = (id: string) => {
    setSelectedNodeId(id);

    if (viewMode === 'hide') {
      setRevealedIds((prev) => new Set(prev).add(id));

      if (quizTargetNode) {
        const isHit = id === quizTargetNode.id;
        const nextAttempts = quizAttempts + 1;
        const nextCorrect = quizCorrectCount + (isHit ? 1 : 0);
        setQuizAttempts(nextAttempts);
        setQuizCorrectCount(nextCorrect);

        if (isHit) {
          setQuizFeedback(`¡Correcto! Has localizado "${quizTargetNode.label}".`);
          const pct = Math.round((nextCorrect / nextAttempts) * 100);
          updateSchematicScore(activeTab, pct);
          if (quizTargetIdx < currentNodes.length - 1) {
            setQuizTargetIdx((i) => i + 1);
          } else {
            setQuizTargetIdx(0);
          }
        } else {
          const clicked = currentNodes.find((n) => n.id === id);
          setQuizFeedback(
            `Ese elemento (#${clicked?.number}) es "${clicked?.label}". Sigue buscando: "${quizTargetNode.label}".`
          );
        }
      }
    }
  };

  const handleResetQuiz = () => {
    setRevealedIds(new Set());
    setQuizTargetIdx(0);
    setQuizCorrectCount(0);
    setQuizAttempts(0);
    setQuizFeedback('');
  };

  const toggleStep = (stepIdx: number) => {
    const key = `${activeTab}-${stepIdx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      {/* Header + Schematic Switcher */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Esquemas de Arquitectura (Visualizador + Autoevaluación)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Practica la lectura e identificación de componentes con etiquetas ocultas antes de
            dibujar en papel en el examen.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => handleSwitchTab('electrical')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'electrical'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Unifilar Eléctrico (ATA 24)</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab('fuel')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'fuel'
                ? 'bg-amber-600 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            <Fuel className="h-3.5 w-3.5" />
            <span>Distribución Combustible (ATA 28)</span>
          </button>
        </div>
      </div>

      {/* Mode & Scenario Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('study')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'study'
                ? 'bg-slate-900 text-white dark:bg-sky-600'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Modo Estudio</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('hide')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'hide'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            <span>Ocultar Etiquetas (Autoevaluación)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('checklist')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'checklist'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>Guía Dibujo en Papel</span>
          </button>
        </div>

        {/* Operating Simulation Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Simular estado:
          </span>
          {activeTab === 'electrical'
            ? (
                [
                  { id: 'normal', label: 'Normal' },
                  { id: 'gen1-fail', label: 'Fallo GEN 1 (APU)' },
                  { id: 'double-gen-fail', label: 'Emergencia (RAT+Bat)' },
                  { id: 'ground-gpu', label: 'Tierra (GPU)' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setElecScenario(s.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    elecScenario === s.id
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {s.label}
                </button>
              ))
            : (
                [
                  { id: 'normal', label: 'Normal' },
                  { id: 'booster-fail', label: 'Fallo Booster (EDP)' },
                  { id: 'crossfeed', label: 'Cross-Feed' },
                  { id: 'refuel', label: 'Repostaje Presión' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setFuelScenario(s.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    fuelScenario === s.id
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {s.label}
                </button>
              ))}
        </div>
      </div>

      {/* Hide-Labels Quiz Banner */}
      {viewMode === 'hide' && quizTargetNode && (
        <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-rose-900/50 dark:bg-rose-950/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200">
              <HelpCircle className="h-4 w-4" />
              <span>
                Autoevaluación activa ({quizCorrectCount}/{quizAttempts} aciertos · Mejor:{' '}
                {activeTab === 'electrical'
                  ? state.schematicScores.electricalBest ?? 0
                  : state.schematicScores.fuelBest ?? 0}
                %)
              </span>
            </div>
            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
              Haz clic en el esquema sobre: <span className="text-rose-600 dark:text-rose-400">{quizTargetNode.label}</span>
            </p>
            {quizFeedback && (
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{quizFeedback}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar etiquetas</span>
          </button>
        </div>
      )}

      {/* Main Content Grid */}
      {viewMode === 'checklist' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Secuencia recomendada para dibujar el esquema en papel ({activeTab === 'electrical' ? 'ATA 24' : 'ATA 28'})
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Marca cada paso conforme lo dibujes en una hoja en blanco y comprueba después con el
            visualizador.
          </p>
          <div className="mt-4 space-y-2.5">
            {currentSteps.map((step, idx) => {
              const checked = !!checkedSteps[`${activeTab}-${idx}`];
              return (
                <label
                  key={idx}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                      : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(idx)}
                    className="mt-0.5 h-4 w-4 rounded accent-emerald-600"
                  />
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                      PASO {idx + 1}.{' '}
                    </span>
                    <span className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {step}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive SVG Canvas */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950">
            {activeTab === 'electrical' ? (
              <ElectricalSchematicSvg
                nodes={currentNodes}
                selectedNodeId={selectedNodeId}
                hideLabels={viewMode === 'hide'}
                revealedIds={revealedIds}
                scenario={elecScenario}
                onSelectNode={handleSelectNodeOnSvg}
              />
            ) : (
              <FuelSchematicSvg
                nodes={currentNodes}
                selectedNodeId={selectedNodeId}
                hideLabels={viewMode === 'hide'}
                revealedIds={revealedIds}
                scenario={fuelScenario}
                onSelectNode={handleSelectNodeOnSvg}
              />
            )}
          </div>

          {/* Right Detail Panel */}
          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            {selectedNode && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    #{selectedNode.number} · {selectedNode.category}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {viewMode === 'hide' && !revealedIds.has(selectedNode.id)
                    ? `Elemento oculto #${selectedNode.number}`
                    : selectedNode.label}
                </h3>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedNode.description}
                </p>

                <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-200">
                  <strong>Clave de examen: </strong>
                  {selectedNode.examTip}
                </div>
              </div>
            )}

            {/* Quick Node Selector */}
            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Índice de elementos ({currentNodes.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentNodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleSelectNodeOnSvg(n.id)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                      selectedNodeId === n.id
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    #{n.number}{' '}
                    {viewMode === 'hide' && !revealedIds.has(n.id)
                      ? '???'
                      : n.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* APU / ETOPS Justification Card when on Electrical tab */}
      {activeTab === 'electrical' && (
        <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 dark:border-sky-900/50 dark:bg-sky-950/20">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-900 dark:text-sky-200">
            <Plane className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>Justificación de APU y Operaciones ETOPS (Pregunta Clásica)</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            En aeronaves bimotores certificadas para rutas extendidas (<strong>ETOPS</strong>), tras
            el fallo de un motor o su generador primario (GEN 1) durante un desvío de 120–180+
            minutos sobre océano o zonas remotas, no es aceptable depender de un único generador
            remanente ni agotar las baterías en poco tiempo. La <strong>APU</strong> (con su
            alternador dedicado, ej. 90 kVA en A400M) restablece en vuelo una{' '}
            <strong>segunda fuente independiente de potencia AC</strong> hacia el Tie Bus (CT1/CT2),
            manteniendo la redundancia de barras normales y esenciales (además de respaldo neumático).
          </p>
        </div>
      )}
    </div>
  );
}
