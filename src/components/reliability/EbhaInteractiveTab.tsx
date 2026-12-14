import { useMemo, useState } from 'react';
import { CheckCircle2, Cpu, GitMerge, ShieldCheck } from 'lucide-react';
import { EBHA_COMPONENTS, EBHA_MODES } from '../../data/ebhaData';
import { useProgress } from '../../context/ProgressContext';
import { MathFormula } from '../common/MathFormula';

type EbhaMode = 'normal' | 'eha-backup' | 'damping';

export function EbhaInteractiveTab() {
  const { state, markEbhaZoneInspected } = useProgress();
  const [activeMode, setActiveMode] = useState<EbhaMode>('normal');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('bloque-hidraulico');

  const selectedZone = useMemo(
    () => EBHA_COMPONENTS.find((c) => c.id === selectedZoneId) ?? EBHA_COMPONENTS[0],
    [selectedZoneId]
  );

  const currentModeInfo = EBHA_MODES.find((m) => m.id === activeMode) ?? EBHA_MODES[0];

  const handleSelectZone = (id: string) => {
    setSelectedZoneId(id);
    markEbhaZoneInspected(id);
  };

  const zoneStyle = (id: string, isNormalBranch: boolean, isEhaBranch: boolean) => {
    const isSelected = selectedZoneId === id;
    const isActive =
      (activeMode === 'normal' && isNormalBranch) ||
      (activeMode === 'eha-backup' && isEhaBranch) ||
      (activeMode === 'damping' && (id === 'bloque-hidraulico' || id === 'cilindro'));

    if (isSelected) {
      return 'stroke-sky-400 fill-sky-500/20 dark:fill-sky-400/20';
    }
    if (isActive) {
      return activeMode === 'normal'
        ? 'stroke-amber-500 fill-amber-500/10'
        : activeMode === 'eha-backup'
          ? 'stroke-emerald-500 fill-emerald-500/10'
          : 'stroke-slate-400 fill-slate-500/10';
    }
    return 'stroke-slate-300 fill-white dark:stroke-slate-700 dark:fill-slate-900';
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher + Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                ATA 27 / 29 · 3→2 Circuitos Hidráulicos
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Zonas exploradas: {state.ebhaZonesInspected.length}/{EBHA_COMPONENTS.length}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
              Actuador EBHA (Electrical Backup Hydraulic Actuator)
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {EBHA_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMode(m.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  activeMode === m.id
                    ? m.id === 'normal'
                      ? 'border-amber-500 bg-amber-500 text-white'
                      : m.id === 'eha-backup'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-600 bg-slate-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">{currentModeInfo.badge}: </strong>
          {currentModeInfo.description}
        </p>

        {/* Interactive EBHA SVG + Detail Inspector */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Haz clic en cualquier bloque del actuador para inspeccionar su función</span>
              <span className="font-mono">Base: SA ATA27 Slide 47</span>
            </div>
            <svg viewBox="0 0 760 410" className="w-full">
              {/* Central hydraulic supply/return lines */}
              <path
                d="M 40 48 L 285 48 L 285 110"
                fill="none"
                stroke={activeMode === 'normal' ? '#f59e0b' : '#64748b'}
                strokeWidth={activeMode === 'normal' ? 3.5 : 2}
                className={activeMode === 'normal' ? 'animate-flow' : 'opacity-45'}
              />
              <path
                d="M 40 72 L 265 72 L 265 110"
                fill="none"
                stroke={activeMode === 'normal' ? '#0ea5e9' : '#64748b'}
                strokeWidth={activeMode === 'normal' ? 3 : 2}
                className={activeMode === 'normal' ? 'animate-flow' : 'opacity-45'}
              />
              <text x="15" y="42" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
                Presión Hidr. Central (G/B/Y)
              </text>
              <text x="15" y="88" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-bold">
                Retorno Hidr. Central
              </text>

              {/* Signal lines */}
              <line
                x1="150"
                y1="145"
                x2="215"
                y2="145"
                stroke={activeMode === 'normal' ? '#f59e0b' : '#64748b'}
                strokeWidth="2.5"
                className={activeMode === 'normal' ? 'animate-flow' : 'opacity-40'}
              />
              <line
                x1="150"
                y1="265"
                x2="180"
                y2="265"
                stroke={activeMode === 'eha-backup' ? '#10b981' : '#64748b'}
                strokeWidth="2.5"
                className={activeMode === 'eha-backup' ? 'animate-flow' : 'opacity-40'}
              />
              <line
                x1="285"
                y1="265"
                x2="310"
                y2="265"
                stroke={activeMode === 'eha-backup' ? '#10b981' : '#64748b'}
                strokeWidth="2.5"
              />
              <line
                x1="405"
                y1="265"
                x2="430"
                y2="265"
                stroke={activeMode === 'eha-backup' ? '#10b981' : '#64748b'}
                strokeWidth="3"
              />
              {/* Pump to Hydraulic Block */}
              <path
                d="M 475 235 L 475 185 L 420 185"
                fill="none"
                stroke={activeMode === 'eha-backup' ? '#10b981' : '#64748b'}
                strokeWidth={activeMode === 'eha-backup' ? 3.5 : 2}
                className={activeMode === 'eha-backup' ? 'animate-flow' : 'opacity-45'}
              />
              {/* Accumulator to Hydraulic Block */}
              <line
                x1="415"
                y1="138"
                x2="455"
                y2="138"
                stroke={activeMode !== 'damping' ? '#0ea5e9' : '#64748b'}
                strokeWidth="2.5"
              />
              {/* Hydraulic Block to Cylinder */}
              <line
                x1="420"
                y1="152"
                x2="565"
                y2="152"
                stroke={
                  activeMode === 'normal'
                    ? '#f59e0b'
                    : activeMode === 'eha-backup'
                      ? '#10b981'
                      : '#94a3b8'
                }
                strokeWidth="3.5"
                className={activeMode !== 'damping' ? 'animate-flow' : ''}
              />
              <line
                x1="420"
                y1="172"
                x2="565"
                y2="172"
                stroke={
                  activeMode === 'normal'
                    ? '#0ea5e9'
                    : activeMode === 'eha-backup'
                      ? '#10b981'
                      : '#94a3b8'
                }
                strokeWidth="3.5"
                className={activeMode !== 'damping' ? 'animate-flow' : ''}
              />

              {/* 1. Señal Primaria */}
              <g
                onClick={() => handleSelectZone('senal-primaria')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="20"
                  y="118"
                  width="130"
                  height="54"
                  rx="8"
                  strokeWidth="2"
                  className={zoneStyle('senal-primaria', true, false)}
                />
                <text x="85" y="142" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Señal Primaria
                </text>
                <text x="85" y="158" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  PRIM / ELAC
                </text>
              </g>

              {/* 2. Servoválvula */}
              <g
                onClick={() => handleSelectZone('servovalvula')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="215"
                  y="115"
                  width="95"
                  height="60"
                  rx="8"
                  strokeWidth="2"
                  className={zoneStyle('servovalvula', true, false)}
                />
                <text x="262" y="142" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Servo-Válvula
                </text>
                <text x="262" y="158" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Flapper-Nozzle
                </text>
              </g>

              {/* 3. Bloque Hidráulico */}
              <g
                onClick={() => handleSelectZone('bloque-hidraulico')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="325"
                  y="110"
                  width="95"
                  height="88"
                  rx="8"
                  strokeWidth="2.5"
                  className={zoneStyle('bloque-hidraulico', true, true)}
                />
                <text x="372" y="148" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Bloque Hid.
                </text>
                <text x="372" y="164" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Selector / Damping
                </text>
              </g>

              {/* 4. Acumulador */}
              <g
                onClick={() => handleSelectZone('acumulador')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="455"
                  y="108"
                  width="85"
                  height="52"
                  rx="18"
                  strokeWidth="2"
                  className={zoneStyle('acumulador', true, true)}
                />
                <text x="497" y="132" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Acumulador
                </text>
                <text x="497" y="147" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Presión reserva
                </text>
              </g>

              {/* 5. Señal Secundaria */}
              <g
                onClick={() => handleSelectZone('senal-secundaria')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="20"
                  y="238"
                  width="130"
                  height="54"
                  rx="8"
                  strokeWidth="2"
                  className={zoneStyle('senal-secundaria', false, true)}
                />
                <text x="85" y="262" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Señal Secundaria
                </text>
                <text x="85" y="278" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  SEC (Backup EHA)
                </text>
              </g>

              {/* 6. Electrónica */}
              <g
                onClick={() => handleSelectZone('electronica')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="180"
                  y="238"
                  width="105"
                  height="54"
                  rx="8"
                  strokeWidth="2"
                  className={zoneStyle('electronica', false, true)}
                />
                <text x="232" y="262" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Electrónica
                </text>
                <text x="232" y="278" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Potencia + LVDT
                </text>
              </g>

              {/* 7. Motor Eléctrico */}
              <g
                onClick={() => handleSelectZone('motor-electrico')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="310"
                  y="238"
                  width="95"
                  height="54"
                  rx="8"
                  strokeWidth="2"
                  className={zoneStyle('motor-electrico', false, true)}
                />
                <text x="357" y="262" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Motor Eléctr.
                </text>
                <text x="357" y="278" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Brushless
                </text>
              </g>

              {/* 8. Bomba Bidireccional */}
              <g
                onClick={() => handleSelectZone('bomba')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <circle
                  cx="475"
                  cy="265"
                  r="34"
                  strokeWidth="2.5"
                  className={zoneStyle('bomba', false, true)}
                />
                <text x="475" y="262" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Bomba
                </text>
                <text x="475" y="277" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Bidirecc.
                </text>
              </g>

              {/* 9. Cilindro y Pistón */}
              <g
                onClick={() => handleSelectZone('cilindro')}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <rect
                  x="565"
                  y="118"
                  width="135"
                  height="84"
                  rx="8"
                  strokeWidth="2.5"
                  className={zoneStyle('cilindro', true, true)}
                />
                <line x1="632" y1="120" x2="632" y2="200" stroke="#64748b" strokeWidth="4" />
                <line x1="632" y1="160" x2="735" y2="160" stroke="#475569" strokeWidth="6" />
                <polygon points="735,148 752,160 735,172" fill="#0ea5e9" />
                <text x="632" y="220" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
                  Cilindro Actuador + LVDT
                </text>
                <text x="632" y="236" textAnchor="middle" className="fill-slate-500 text-[10px]">
                  Superficie de mando
                </text>
              </g>

              {/* Legend */}
              <g transform="translate(20, 335)">
                <rect
                  width="720"
                  height="58"
                  rx="8"
                  className="fill-white/80 stroke-slate-200 dark:fill-slate-900/90 dark:stroke-slate-800"
                />
                <text x="16" y="22" className="fill-slate-700 dark:fill-slate-200 text-xs font-bold">
                  Arquitectura Dual: Convencional (Normal) + EHA (Respaldo Eléctrico Local)
                </text>
                <text x="16" y="42" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
                  Permite pasar de 3 circuitos hidráulicos centrales (G/B/Y) a 2 circuitos + 2 redes
                  eléctricas (2H+2E) ahorrando peso en líneas hidráulicas.
                </text>
              </g>
            </svg>
          </div>

          {/* Inspector Side Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                  <Cpu className="h-4 w-4" />
                  <span>Componente seleccionado</span>
                </span>
                {state.ebhaZonesInspected.includes(selectedZone.id) && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                )}
              </div>

              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {selectedZone.name}
              </h4>

              <div className="space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="text-slate-900 dark:text-white">Función: </strong>
                  {selectedZone.role}
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">Efecto ante fallo: </strong>
                  {selectedZone.failureEffect}
                </p>
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-2.5 text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-200">
                  <strong>Nota de examen: </strong>
                  {selectedZone.examNote}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-700">
              {EBHA_COMPONENTS.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => handleSelectZone(comp.id)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    comp.id === selectedZone.id
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {comp.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fault Tree (AND/OR) + Reliability Block Diagram */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* FTA */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <GitMerge className="h-4 w-4 text-rose-500" />
            <span>Árbol de Fallos (FTA) — Pérdida Total del EBHA</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Para perder la actuación del EBHA (modo Damping) deben fallar el canal hidráulico normal{' '}
            <strong>AND</strong> el canal eléctrico EHA (o bien producirse un fallo mecánico común
            del cilindro).
          </p>

          <svg viewBox="0 0 500 280" className="mt-3 w-full">
            {/* Top Event */}
            <rect x="135" y="10" width="230" height="36" rx="6" className="fill-rose-50 stroke-rose-500 dark:fill-rose-950/50" strokeWidth="2" />
            <text x="250" y="32" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-xs font-bold">
              Pérdida de Actuación EBHA
            </text>
            <line x1="250" y1="46" x2="250" y2="68" stroke="#64748b" strokeWidth="2" />

            {/* Top OR gate */}
            <path d="M230,96 Q250,82 270,96 L265,68 Q250,62 235,68 Z" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950" strokeWidth="2" />
            <text x="250" y="84" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[10px] font-bold">
              OR
            </text>

            {/* Branches from OR */}
            <line x1="150" y1="110" x2="395" y2="110" stroke="#64748b" strokeWidth="2" />
            <line x1="250" y1="90" x2="250" y2="110" stroke="#64748b" strokeWidth="2" />
            <line x1="150" y1="110" x2="150" y2="132" stroke="#64748b" strokeWidth="2" />
            <line x1="395" y1="110" x2="395" y2="132" stroke="#64748b" strokeWidth="2" />

            {/* Common mechanical fault */}
            <circle cx="395" cy="162" r="30" className="fill-rose-50 stroke-rose-500 dark:fill-rose-950/40" strokeWidth="2" />
            <text x="395" y="159" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">
              Fallo Mec.
            </text>
            <text x="395" y="172" textAnchor="middle" className="fill-slate-500 text-[9px]">
              Cilindro / Jam
            </text>

            {/* AND Gate */}
            <path d="M128,162 L128,142 Q150,124 172,142 L172,162 Z" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950" strokeWidth="2" />
            <text x="150" y="154" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[10px] font-bold">
              AND
            </text>

            <line x1="75" y1="180" x2="225" y2="180" stroke="#64748b" strokeWidth="2" />
            <line x1="150" y1="162" x2="150" y2="180" stroke="#64748b" strokeWidth="2" />
            <line x1="75" y1="180" x2="75" y2="202" stroke="#64748b" strokeWidth="2" />
            <line x1="225" y1="180" x2="225" y2="202" stroke="#64748b" strokeWidth="2" />

            {/* Hydraulic Loss OR */}
            <rect x="12" y="202" width="126" height="58" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/40" strokeWidth="1.5" />
            <text x="75" y="222" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
              Fallo Canal Normal
            </text>
            <text x="75" y="237" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
              Hidr. Central OR
            </text>
            <text x="75" y="250" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
              Señal Prim. OR Servoválv.
            </text>

            {/* EHA Loss OR */}
            <rect x="162" y="202" width="126" height="58" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40" strokeWidth="1.5" />
            <text x="225" y="222" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
              Fallo Canal EHA
            </text>
            <text x="225" y="237" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
              Eléctrica/SEC OR Electrón.
            </text>
            <text x="225" y="250" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">
              OR Motor OR Bomba (Latente)
            </text>
          </svg>
        </div>

        {/* Reliability Block Diagram */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Diagrama de Fiabilidad (RBD) y Ecuación de Fallo</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            El canal Normal y el canal EHA están en <strong>paralelo</strong>, conectados en{' '}
            <strong>serie</strong> con el Bloque Hidráulico común y el Cilindro Actuador.
          </p>

          <svg viewBox="0 0 500 185" className="mt-3 w-full">
            <line x1="15" y1="92" x2="70" y2="92" stroke="#64748b" strokeWidth="2.5" />
            <line x1="70" y1="45" x2="70" y2="140" stroke="#64748b" strokeWidth="2.5" />
            <line x1="70" y1="45" x2="290" y2="45" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="70" y1="140" x2="290" y2="140" stroke="#10b981" strokeWidth="2.5" />
            <line x1="290" y1="45" x2="290" y2="140" stroke="#64748b" strokeWidth="2.5" />
            <line x1="290" y1="92" x2="485" y2="92" stroke="#64748b" strokeWidth="2.5" />

            {/* Normal branch */}
            <rect x="95" y="22" width="170" height="46" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/40" strokeWidth="2" />
            <text x="180" y="42" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
              Rama Normal Hidráulica
            </text>
            <text x="180" y="57" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px]">
              Hidr. + Señal 1ª + Servoválv.
            </text>

            {/* EHA branch */}
            <rect x="95" y="117" width="170" height="46" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/40" strokeWidth="2" />
            <text x="180" y="137" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
              Rama Respaldo EHA
            </text>
            <text x="180" y="152" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px]">
              SEC + Electr. + Motor + Bomba
            </text>

            {/* Common Series Block */}
            <rect x="315" y="64" width="150" height="56" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40" strokeWidth="2" />
            <text x="390" y="88" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
              Bloque Hid. + Cilindro
            </text>
            <text x="390" y="105" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px]">
              Elementos en Serie
            </text>
          </svg>

          <div className="mt-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
            <MathFormula
              display
              tex="P_{\text{pérdida EBHA}} \approx P_{\text{mec. común}} + P_{\text{Normal}} \cdot P_{\text{EHA,latente}}"
            />
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              Nota: como el canal EHA está en espera (standby) durante operación normal, el chequeo
              periódico BIT al encender/arrancar evita que su fallo sea latente durante miles de horas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
