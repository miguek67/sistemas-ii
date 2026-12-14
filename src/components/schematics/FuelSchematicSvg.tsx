import { FuelScenarioId } from '../../data/schematicsData';
import { SchematicNode } from '../../types';

interface FuelSchematicSvgProps {
  nodes: SchematicNode[];
  selectedNodeId: string;
  hideLabels: boolean;
  revealedIds: Set<string>;
  scenario: FuelScenarioId;
  onSelectNode: (id: string) => void;
}

export function FuelSchematicSvg({
  nodes,
  selectedNodeId,
  hideLabels,
  revealedIds,
  scenario,
  onSelectNode,
}: FuelSchematicSvgProps) {
  const getLabel = (id: string, fallback: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return fallback;
    if (!hideLabels || revealedIds.has(id)) return fallback;
    return `#${node.number}`;
  };

  const boxClass = (id: string, highlight = false) => {
    if (selectedNodeId === id) return 'fill-amber-500/20 stroke-amber-400';
    if (highlight) return 'fill-white dark:fill-slate-900 stroke-amber-500';
    return 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700';
  };

  const crossfeedOpen = scenario === 'crossfeed';
  const refuelActive = scenario === 'refuel';
  const leftBoosterRunning = scenario === 'normal' || scenario === 'crossfeed';
  const rightBoosterRunning = scenario === 'normal';

  return (
    <svg viewBox="0 0 820 460" className="w-full select-none">
      {/* Wing Tank Compartments (Left side = Outboard -> Inboard -> Collector) */}
      {/* Surge Tank Left */}
      <g onClick={() => onSelectNode('surge-tank')} className="cursor-pointer">
        <rect x="20" y="60" width="75" height="125" rx="8" strokeWidth="2" className={boxClass('surge-tank', true)} />
        <text x="57" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('surge-tank', 'SURGE')}
        </text>
        <text x="57" y="128" textAnchor="middle" className="fill-slate-500 text-[9px]">
          NACA / Vent
        </text>
      </g>

      {/* Outboard Tank Left */}
      <g onClick={() => onSelectNode('outboard-tank')} className="cursor-pointer">
        <rect x="102" y="60" width="115" height="125" rx="8" strokeWidth="2" className={boxClass('outboard-tank', true)} />
        <text x="159" y="115" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('outboard-tank', 'EXTERIOR')}
        </text>
        <text x="159" y="131" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Outboard IZQ
        </text>
      </g>

      {/* Inboard Tank Left */}
      <g onClick={() => onSelectNode('inboard-tank')} className="cursor-pointer">
        <rect x="225" y="60" width="115" height="125" rx="8" strokeWidth="2" className={boxClass('inboard-tank', true)} />
        <text x="282" y="102" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('inboard-tank', 'INTERIOR')}
        </text>
        <text x="282" y="118" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Inboard IZQ
        </text>
      </g>

      {/* Collector Tank Left */}
      <g onClick={() => onSelectNode('collector-tank')} className="cursor-pointer">
        <rect x="348" y="60" width="105" height="125" rx="8" strokeWidth="2.5" className={boxClass('collector-tank', true)} />
        <text x="400" y="84" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
          {getLabel('collector-tank', 'NODRIZA')}
        </text>
      </g>

      {/* Right Side Mirror Summary */}
      <g onClick={() => onSelectNode('collector-tank')} className="cursor-pointer">
        <rect x="468" y="60" width="105" height="125" rx="8" strokeWidth="2.5" className={boxClass('collector-tank', true)} />
        <text x="520" y="84" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
          {getLabel('collector-tank', 'NODRIZA DER')}
        </text>
      </g>

      <g onClick={() => onSelectNode('inboard-tank')} className="cursor-pointer">
        <rect x="581" y="60" width="105" height="125" rx="8" strokeWidth="2" className={boxClass('inboard-tank', true)} />
        <text x="633" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('inboard-tank', 'INTERIOR DER')}
        </text>
      </g>

      <g onClick={() => onSelectNode('outboard-tank')} className="cursor-pointer">
        <rect x="694" y="60" width="105" height="125" rx="8" strokeWidth="2" className={boxClass('outboard-tank', true)} />
        <text x="746" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('outboard-tank', 'EXTERIOR DER')}
        </text>
      </g>

      {/* Flapper Valves (between outboard->inboard->collector) */}
      <g onClick={() => onSelectNode('flapper-valve')} className="cursor-pointer">
        <rect x="207" y="148" width="26" height="22" rx="4" strokeWidth="2" className={boxClass('flapper-valve', true)} />
        <text x="220" y="163" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('flapper-valve') ? '#3' : '▶'}
        </text>
        <rect x="331" y="148" width="26" height="22" rx="4" strokeWidth="2" className={boxClass('flapper-valve', true)} />
        <text x="344" y="163" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('flapper-valve') ? '#3' : '▶'}
        </text>
        <text x="280" y="50" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
          {getLabel('flapper-valve', 'Válvulas de clapeta (▶ flujo hacia nodriza)')}
        </text>
      </g>

      {/* Venturi Ejector Pump in Left Inboard */}
      <g onClick={() => onSelectNode('ejector-pump')} className="cursor-pointer">
        <rect x="242" y="138" width="80" height="36" rx="6" strokeWidth="2" className={boxClass('ejector-pump', leftBoosterRunning)} />
        <text x="282" y="154" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {getLabel('ejector-pump', 'Eyectora')}
        </text>
        <text x="282" y="167" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[8px]">
          Venturi
        </text>
      </g>

      {/* Booster Pumps inside Collector Left & Right */}
      <g onClick={() => onSelectNode('booster-pumps')} className="cursor-pointer">
        <circle cx="378" cy="135" r="16" strokeWidth="2" className={boxClass('booster-pumps', leftBoosterRunning)} />
        <text x="378" y="139" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('booster-pumps') ? '#7' : 'B1'}
        </text>
        <circle cx="424" cy="135" r="16" strokeWidth="2" className={boxClass('booster-pumps', leftBoosterRunning)} />
        <text x="424" y="139" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('booster-pumps') ? '#7' : 'B2'}
        </text>

        <circle cx="498" cy="135" r="16" strokeWidth="2" className={boxClass('booster-pumps', rightBoosterRunning)} />
        <text x="498" y="139" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('booster-pumps') ? '#7' : 'B3'}
        </text>
        <circle cx="544" cy="135" r="16" strokeWidth="2" className={boxClass('booster-pumps', rightBoosterRunning)} />
        <text x="544" y="139" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {hideLabels && !revealedIds.has('booster-pumps') ? '#7' : 'B4'}
        </text>
      </g>

      {/* Motive Flow line from Left Booster back to Venturi Ejector */}
      <path
        d="M 378 215 L 282 215 L 282 174"
        fill="none"
        stroke={leftBoosterRunning ? '#0ea5e9' : '#64748b'}
        strokeWidth="2"
        strokeDasharray="5 3"
        className={leftBoosterRunning ? 'animate-flow-slow' : ''}
      />

      {/* Check Valves (NRV) */}
      <line x1="378" y1="151" x2="378" y2="240" stroke={leftBoosterRunning ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />
      <line x1="424" y1="151" x2="424" y2="240" stroke={leftBoosterRunning ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />
      <line x1="498" y1="151" x2="498" y2="240" stroke={rightBoosterRunning || crossfeedOpen ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />
      <line x1="544" y1="151" x2="544" y2="240" stroke={rightBoosterRunning || crossfeedOpen ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />

      <g onClick={() => onSelectNode('check-valve')} className="cursor-pointer">
        <rect x="358" y="190" width="85" height="22" rx="4" strokeWidth="2" className={boxClass('check-valve', true)} />
        <text x="400" y="205" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {getLabel('check-valve', 'NRV (Antirretorno)')}
        </text>
      </g>

      {/* Main Feed Manifolds & Cross-Feed */}
      <line x1="360" y1="240" x2="424" y2="240" stroke={leftBoosterRunning ? '#f59e0b' : '#64748b'} strokeWidth="3" />
      <line x1="498" y1="240" x2="562" y2="240" stroke={rightBoosterRunning || crossfeedOpen ? '#f59e0b' : '#64748b'} strokeWidth="3" />
      <line
        x1="424"
        y1="240"
        x2="498"
        y2="240"
        stroke={crossfeedOpen ? '#10b981' : '#64748b'}
        strokeWidth="3"
        className={crossfeedOpen ? 'animate-flow' : ''}
      />

      <g onClick={() => onSelectNode('crossfeed')} className="cursor-pointer">
        <rect
          x="426"
          y="224"
          width="70"
          height="32"
          rx="6"
          strokeWidth="2.5"
          className={boxClass('crossfeed', crossfeedOpen)}
        />
        <text x="461" y="244" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[9px] font-bold">
          {getLabel('crossfeed', 'X-FEED')}
        </text>
      </g>

      {/* Engine Feed Lines Down */}
      <line
        x1="360"
        y1="240"
        x2="360"
        y2="345"
        stroke={leftBoosterRunning || scenario === 'booster-fail' ? '#f59e0b' : '#64748b'}
        strokeWidth="3"
        className={leftBoosterRunning || scenario === 'booster-fail' ? 'animate-flow' : ''}
      />
      <line
        x1="562"
        y1="240"
        x2="562"
        y2="345"
        stroke={rightBoosterRunning || crossfeedOpen || scenario === 'booster-fail' ? '#f59e0b' : '#64748b'}
        strokeWidth="3"
        className={rightBoosterRunning || crossfeedOpen || scenario === 'booster-fail' ? 'animate-flow' : ''}
      />

      {/* Engine S.O.V */}
      <g onClick={() => onSelectNode('engine-sov')} className="cursor-pointer">
        <rect x="310" y="275" width="100" height="32" rx="6" strokeWidth="2" className={boxClass('engine-sov', true)} />
        <text x="360" y="295" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('engine-sov', 'Engine S.O.V. 1')}
        </text>

        <rect x="512" y="275" width="100" height="32" rx="6" strokeWidth="2" className={boxClass('engine-sov', true)} />
        <text x="562" y="295" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('engine-sov', 'Engine S.O.V. 2')}
        </text>
      </g>

      {/* EDP + Bypass */}
      <g onClick={() => onSelectNode('edp-bypass')} className="cursor-pointer">
        <rect x="295" y="340" width="130" height="44" rx="8" strokeWidth="2" className={boxClass('edp-bypass', true)} />
        <text x="360" y="359" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('edp-bypass', 'EDP Motor 1 + Bypass')}
        </text>
        <text x="360" y="374" textAnchor="middle" className="fill-slate-500 text-[9px]">
          {scenario === 'booster-fail' ? 'Succión activa (25.991)' : 'Bomba mecánica'}
        </text>

        <rect x="497" y="340" width="130" height="44" rx="8" strokeWidth="2" className={boxClass('edp-bypass', true)} />
        <text x="562" y="359" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('edp-bypass', 'EDP Motor 2 + Bypass')}
        </text>
        <text x="562" y="374" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Bomba mecánica
        </text>
      </g>

      {/* APU Feed */}
      <path d="M 360 256 L 195 256 L 195 310" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 3" />
      <g onClick={() => onSelectNode('apu-feed')} className="cursor-pointer">
        <rect x="135" y="310" width="120" height="40" rx="8" strokeWidth="2" className={boxClass('apu-feed', false)} />
        <text x="195" y="329" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('apu-feed', 'Alimentación APU')}
        </text>
        <text x="195" y="343" textAnchor="middle" className="fill-slate-500 text-[9px]">
          CS 25J951-997
        </text>
      </g>

      {/* Refuel / Defuel Gallery */}
      <path
        d="M 159 185 L 159 420 L 746 420 L 746 185"
        fill="none"
        stroke={refuelActive ? '#10b981' : '#64748b'}
        strokeWidth="2.5"
        className={refuelActive ? 'animate-flow' : 'opacity-50'}
      />
      <g onClick={() => onSelectNode('refuel-defuel')} className="cursor-pointer">
        <rect
          x="335"
          y="402"
          width="250"
          height="36"
          rx="8"
          strokeWidth="2"
          className={boxClass('refuel-defuel', refuelActive)}
        />
        <text x="460" y="424" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
          {getLabel('refuel-defuel', 'Boca Repostaje Presión + Refuel/Defuel S.O.V.')}
        </text>
      </g>
    </svg>
  );
}
