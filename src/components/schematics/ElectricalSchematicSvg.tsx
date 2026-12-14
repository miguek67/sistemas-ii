import { ElectricalScenarioId } from '../../data/schematicsData';
import { SchematicNode } from '../../types';

interface ElectricalSchematicSvgProps {
  nodes: SchematicNode[];
  selectedNodeId: string;
  hideLabels: boolean;
  revealedIds: Set<string>;
  scenario: ElectricalScenarioId;
  onSelectNode: (id: string) => void;
}

export function ElectricalSchematicSvg({
  nodes,
  selectedNodeId,
  hideLabels,
  revealedIds,
  scenario,
  onSelectNode,
}: ElectricalSchematicSvgProps) {
  const getLabel = (id: string, fallback: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return fallback;
    if (!hideLabels || revealedIds.has(id)) return fallback;
    return `#${node.number}`;
  };

  const gen1Active = scenario === 'normal';
  const gen2Active = scenario === 'normal' || scenario === 'gen1-fail';
  const apuActive = scenario === 'gen1-fail';
  const gpuActive = scenario === 'ground-gpu';
  const normalAcActive = scenario !== 'double-gen-fail';
  const essentialAcActive = true;
  const normalDcActive = scenario !== 'double-gen-fail';
  const essentialDcActive = true;
  const invActive = scenario === 'double-gen-fail';
  const ratActive = scenario === 'double-gen-fail';

  const boxClass = (id: string, active: boolean, activeColor = 'stroke-sky-500') => {
    const selected = selectedNodeId === id;
    if (selected) return 'fill-sky-500/20 stroke-sky-400';
    if (active) return `fill-white dark:fill-slate-900 ${activeColor}`;
    return 'fill-slate-100 dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700 opacity-60';
  };

  return (
    <svg viewBox="0 0 820 470" className="w-full select-none">
      {/* Tie Bus & Source Feeders */}
      <line
        x1="150"
        y1="85"
        x2="150"
        y2="138"
        stroke={gen1Active ? '#0ea5e9' : '#64748b'}
        strokeWidth="3"
        className={gen1Active ? 'animate-flow' : ''}
      />
      <line
        x1="670"
        y1="85"
        x2="670"
        y2="138"
        stroke={gen2Active ? '#0ea5e9' : '#64748b'}
        strokeWidth="3"
        className={gen2Active ? 'animate-flow' : ''}
      />
      {/* Tie line */}
      <line
        x1="180"
        y1="115"
        x2="640"
        y2="115"
        stroke={apuActive || gpuActive ? '#f59e0b' : '#64748b'}
        strokeWidth="2.5"
        className={apuActive || gpuActive ? 'animate-flow' : ''}
      />
      <line
        x1="340"
        y1="85"
        x2="340"
        y2="115"
        stroke={apuActive ? '#f59e0b' : '#64748b'}
        strokeWidth="2.5"
      />
      <line
        x1="480"
        y1="85"
        x2="480"
        y2="115"
        stroke={gpuActive ? '#10b981' : '#64748b'}
        strokeWidth="2.5"
      />

      {/* GEN 1 */}
      <g onClick={() => onSelectNode('gen1')} className="cursor-pointer">
        <rect
          x="75"
          y="25"
          width="150"
          height="58"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('gen1', gen1Active)}
        />
        <text x="150" y="50" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('gen1', 'GEN 1 (115V AC)')}
        </text>
        <text x="150" y="68" textAnchor="middle" className="fill-slate-500 text-[10px]">
          CG1 / GCB1
        </text>
      </g>

      {/* GEN APU */}
      <g onClick={() => onSelectNode('apu-gen')} className="cursor-pointer">
        <rect
          x="275"
          y="25"
          width="130"
          height="58"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('apu-gen', apuActive, 'stroke-amber-500')}
        />
        <text x="340" y="50" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('apu-gen', 'GEN APU')}
        </text>
        <text x="340" y="68" textAnchor="middle" className="fill-slate-500 text-[10px]">
          CGAPU (ETOPS)
        </text>
      </g>

      {/* GPU */}
      <g onClick={() => onSelectNode('gpu')} className="cursor-pointer">
        <rect
          x="420"
          y="25"
          width="120"
          height="58"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('gpu', gpuActive, 'stroke-emerald-500')}
        />
        <text x="480" y="50" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('gpu', 'GPU (24-40)')}
        </text>
        <text x="480" y="68" textAnchor="middle" className="fill-slate-500 text-[10px]">
          CGPU Tierra
        </text>
      </g>

      {/* GEN 2 */}
      <g onClick={() => onSelectNode('gen2')} className="cursor-pointer">
        <rect
          x="595"
          y="25"
          width="150"
          height="58"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('gen2', gen2Active)}
        />
        <text x="670" y="50" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('gen2', 'GEN 2 (115V AC)')}
        </text>
        <text x="670" y="68" textAnchor="middle" className="fill-slate-500 text-[10px]">
          CG2 / GCB2
        </text>
      </g>

      {/* BTB / CT1-CT2 */}
      <g onClick={() => onSelectNode('btb')} className="cursor-pointer">
        <rect
          x="355"
          y="100"
          width="110"
          height="28"
          rx="6"
          strokeWidth="2"
          className={boxClass('btb', scenario !== 'normal', 'stroke-amber-500')}
        />
        <text x="410" y="118" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('btb', 'BTB / CT1-CT2')}
        </text>
      </g>

      {/* Normal AC Buses */}
      <g onClick={() => onSelectNode('bus-normal-ac')} className="cursor-pointer">
        <rect
          x="45"
          y="140"
          width="240"
          height="36"
          rx="6"
          strokeWidth="3"
          className={boxClass('bus-normal-ac', normalAcActive)}
        />
        <text x="165" y="162" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('bus-normal-ac', 'BARRA NORMAL G1 — AC')}
        </text>

        <rect
          x="535"
          y="140"
          width="240"
          height="36"
          rx="6"
          strokeWidth="3"
          className={boxClass('bus-normal-ac', normalAcActive)}
        />
        <text x="655" y="162" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('bus-normal-ac', 'BARRA NORMAL G2 — AC')}
        </text>
      </g>

      {/* Ground Service Bus */}
      <line x1="480" y1="128" x2="480" y2="145" stroke={gpuActive ? '#10b981' : '#64748b'} strokeWidth="2" />
      <g onClick={() => onSelectNode('bus-tierra')} className="cursor-pointer">
        <rect
          x="325"
          y="145"
          width="170"
          height="32"
          rx="6"
          strokeWidth="2"
          className={boxClass('bus-tierra', gpuActive, 'stroke-emerald-500')}
        />
        <text x="410" y="165" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('bus-tierra', 'BARRAS TIERRA AC/DC')}
        </text>
      </g>

      {/* Downward connections to Essential AC & TRUs */}
      <line x1="115" y1="176" x2="115" y2="225" stroke={normalAcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />
      <line x1="230" y1="176" x2="230" y2="225" stroke={normalAcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />
      <line x1="620" y1="176" x2="620" y2="225" stroke={normalAcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />
      <line x1="410" y1="177" x2="410" y2="225" stroke={normalAcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />

      {/* TRU 1 / TRU 2 / TR-ES */}
      <g onClick={() => onSelectNode('tru')} className="cursor-pointer">
        <rect
          x="65"
          y="225"
          width="100"
          height="42"
          rx="6"
          strokeWidth="2"
          className={boxClass('tru', normalDcActive)}
        />
        <text x="115" y="250" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('tru', 'TR 1 (AC→DC)')}
        </text>

        <rect
          x="570"
          y="225"
          width="100"
          height="42"
          rx="6"
          strokeWidth="2"
          className={boxClass('tru', normalDcActive)}
        />
        <text x="620" y="250" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('tru', 'TR 2 (AC→DC)')}
        </text>

        <rect
          x="355"
          y="225"
          width="110"
          height="42"
          rx="6"
          strokeWidth="2"
          className={boxClass('tru', normalDcActive)}
        />
        <text x="410" y="250" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('tru', 'TR / ES')}
        </text>
      </g>

      {/* Barra Esencial AC */}
      <g onClick={() => onSelectNode('bus-esencial-ac')} className="cursor-pointer">
        <rect
          x="185"
          y="225"
          width="145"
          height="44"
          rx="6"
          strokeWidth="2.5"
          className={boxClass('bus-esencial-ac', essentialAcActive, 'stroke-amber-500')}
        />
        <text x="257" y="245" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('bus-esencial-ac', 'ESENCIAL AC')}
        </text>
        <text x="257" y="260" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Desconect. + Última
        </text>
      </g>

      {/* Normal DC Bus */}
      <line x1="115" y1="267" x2="115" y2="305" stroke={normalDcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />
      <line x1="620" y1="267" x2="620" y2="305" stroke={normalDcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />
      <line x1="115" y1="305" x2="620" y2="305" stroke={normalDcActive ? '#0ea5e9' : '#64748b'} strokeWidth="2.5" />

      <g onClick={() => onSelectNode('bus-normal-dc')} className="cursor-pointer">
        <rect
          x="525"
          y="290"
          width="210"
          height="36"
          rx="6"
          strokeWidth="2.5"
          className={boxClass('bus-normal-dc', normalDcActive)}
        />
        <text x="630" y="312" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('bus-normal-dc', 'BARRA NORMAL — 28V DC')}
        </text>
      </g>

      {/* Static Inverter */}
      <line x1="257" y1="269" x2="257" y2="310" stroke={invActive ? '#f43f5e' : '#64748b'} strokeWidth="2.5" className={invActive ? 'animate-flow' : ''} />
      <g onClick={() => onSelectNode('inv-esencial')} className="cursor-pointer">
        <rect
          x="195"
          y="310"
          width="125"
          height="42"
          rx="6"
          strokeWidth="2"
          className={boxClass('inv-esencial', invActive, 'stroke-rose-500')}
        />
        <text x="257" y="329" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('inv-esencial', 'INVERSOR (DC→AC)')}
        </text>
        <text x="257" y="343" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Emergencia AC
        </text>
      </g>

      {/* Esencial DC Bus */}
      <line x1="410" y1="267" x2="410" y2="375" stroke={essentialDcActive ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />
      <line x1="257" y1="352" x2="257" y2="395" stroke={invActive ? '#f43f5e' : '#64748b'} strokeWidth="2.5" />
      <line x1="257" y1="395" x2="340" y2="395" stroke={invActive ? '#f43f5e' : '#64748b'} strokeWidth="2.5" />

      <g onClick={() => onSelectNode('bus-esencial-dc')} className="cursor-pointer">
        <rect
          x="340"
          y="375"
          width="215"
          height="40"
          rx="6"
          strokeWidth="3"
          className={boxClass('bus-esencial-dc', essentialDcActive, 'stroke-amber-500')}
        />
        <text x="447" y="394" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('bus-esencial-dc', 'BARRA ESENCIAL / EMERG. DC')}
        </text>
        <text x="447" y="408" textAnchor="middle" className="fill-slate-500 text-[9px]">
          28 V DC (CS 25.1362)
        </text>
      </g>

      {/* Batteries + Hot Bus */}
      <line x1="555" y1="395" x2="600" y2="395" stroke="#f59e0b" strokeWidth="2.5" />
      <g onClick={() => onSelectNode('bateria')} className="cursor-pointer">
        <rect
          x="600"
          y="368"
          width="175"
          height="54"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('bateria', true, 'stroke-rose-500')}
        />
        <text x="687" y="391" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
          {getLabel('bateria', 'BATERÍAS + BARRA CALIENTE')}
        </text>
        <text x="687" y="408" textAnchor="middle" className="fill-rose-500 text-[9px]">
          Hot Bus siempre energizada
        </text>
      </g>

      {/* RAT */}
      <line x1="115" y1="246" x2="185" y2="246" stroke="transparent" />
      <path
        d="M 105 395 L 185 255"
        fill="none"
        stroke={ratActive ? '#f43f5e' : '#64748b'}
        strokeWidth="2.5"
        strokeDasharray="6 4"
        className={ratActive ? 'animate-flow' : 'opacity-40'}
      />
      <g onClick={() => onSelectNode('rat')} className="cursor-pointer">
        <rect
          x="35"
          y="372"
          width="125"
          height="46"
          rx="8"
          strokeWidth="2.5"
          className={boxClass('rat', ratActive, 'stroke-rose-500')}
        />
        <text x="97" y="393" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold">
          {getLabel('rat', 'RAT (Emergencia)')}
        </text>
        <text x="97" y="408" textAnchor="middle" className="fill-slate-500 text-[9px]">
          Ram Air Turbine
        </text>
      </g>
    </svg>
  );
}
