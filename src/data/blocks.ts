import { BlockId, BlockMeta } from '../types';

export const BLOCKS: BlockMeta[] = [
  {
    id: 'ata24',
    code: 'ATA 24 / MEA',
    title: 'Sistema Eléctrico y Concepto MEA',
    shortTitle: 'ATA 24 · Eléctrico',
    subtitle: 'Generación CF/CSD/IDG/VSCF/VF, 6 barras, protecciones, EWIS y MEA',
    accentHex: '#0ea5e9',
    badgeClasses:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60',
    barClasses: 'bg-sky-500',
    borderClasses: 'border-sky-500/40',
    syllabusHighlights: [
      'ATA 24-40 (GPU) y ATA 92 (Instalación)',
      'CS 25.1309/1310/1351-63 + EWIS 25.1707/09/29',
      'CSD/IDG vs VSCF vs VF (380–760 Hz)',
      'ELM → ENM → GCU · CB vs RCCB vs SSPC',
      'Tensiones MEA (28V DC, 115V/230V AC, 270V DC)',
    ],
  },
  {
    id: 'ata28',
    code: 'ATA 28 / 47 / 48',
    title: 'Sistema de Combustible, OBIGGS y AAR',
    shortTitle: 'ATA 28 · Combustible',
    subtitle: 'Depósitos, Cladosporium Resinae, bombas Venturi, inertizado, jettison y FQIS',
    accentHex: '#f59e0b',
    badgeClasses:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    barClasses: 'bg-amber-500',
    borderClasses: 'border-amber-500/40',
    syllabusHighlights: [
      'ATA 28-30 (Vaciado), 28-40 (Indicación), 47 (OBIGGS), 48 (AAR)',
      'CS 25.953–991, 25.969 (mín 2% expansión), 25.1161, 25J951-997',
      'Integrales vs Flexibles vs Rígidos · Cladosporium Resinae',
      'Booster sumergida vs Eyectora Venturi vs EDP',
      'AAR (exclusivo militar) vs Jettison (civil/militar)',
    ],
  },
  {
    id: 'ata27',
    code: 'ATA 27',
    title: 'Mandos de Vuelo y Actuadores EBHA',
    shortTitle: 'ATA 27 · Mandos',
    subtitle: 'Hipersustentadores, spoilers, SWRS, reversible/irreversible, FBW y EBHA',
    accentHex: '#10b981',
    badgeClasses:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
    barClasses: 'bg-emerald-500',
    borderClasses: 'border-emerald-500/40',
    syllabusHighlights: [
      'Asimetrías: APPU/SPPU/IPPU/FPPU, STL, WTB · Krüeger vs Slat',
      'Spoilers: ala que baja (↑CD, ↓CL, sin guiñada adversa)',
      'SWRS: α_pusher > α_shaker · Reversibles (<200 kt / 20 t)',
      'FBW: Normal → Alternate → Direct → Mechanical Reversion',
      'EBHA/EHA (3→2 circuitos hidráulicos) + CS 25.143–703',
    ],
  },
  {
    id: 'ata6x7x',
    code: 'ATA 6X / 7X',
    title: 'Planta de Potencia y Hélice',
    shortTitle: 'ATA 6X/7X · PWP',
    subtitle: 'CS-E/CS-P, AGB vs PGB, arranque neumático, instrumentación, FADEC y ECAM',
    accentHex: '#8b5cf6',
    badgeClasses:
      'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60',
    barClasses: 'bg-violet-500',
    borderClasses: 'border-violet-500/40',
    syllabusHighlights: [
      'ATA 60/61 (Hélices) y 71–79 (Motor) · CS-E, CS-P, CS-25 Subparte E',
      'Pilón, mamparo cortafuegos (25.1191), sección fría/caliente',
      'AGB (eje HP vía tower shaft) vs PGB/RGB (turbina potencia)',
      'NH, NL, NP, Tinlet, ITT/EGT (Chromel/Alumel), Torque (desfase)',
      'Aceite motor vs hélice, FADEC, reversa y avisos ECAM',
    ],
  },
  {
    id: 'general',
    code: 'GENERAL / NORM.',
    title: 'Normativa, Certificación y V&V',
    shortTitle: 'General · Normativa',
    subtitle: 'EASA/Part 21, CS-25, Certificado de Tipo, fases de desarrollo y proceso en V',
    accentHex: '#64748b',
    badgeClasses:
      'bg-slate-200 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    barClasses: 'bg-slate-500',
    borderClasses: 'border-slate-500/40',
    syllabusHighlights: [
      'Validación (requerimientos/cliente) vs Verificación (cumplimiento)',
      'Modelo en V: TLAR/FRD/SRD/PTS ↔ ATR/QTR/SITR/GTR/FTR',
      'Jerarquía EASA: Reg. 2018/1139 → 748/2012 Part 21 → CS/AMC/GM',
      'Subpartes CS-25 (A–J, H=EWIS, J=APU) y DOA/POA/TC/CofA',
      'CS 25.1309, FHA, FMEA, FTA y Fail-Safe Design Concept',
    ],
  },
];

export const BLOCK_MAP: Record<BlockId, BlockMeta> = BLOCKS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BlockId, BlockMeta>
);
