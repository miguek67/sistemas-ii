import { SchematicNode } from '../types';

export type ElectricalScenarioId = 'normal' | 'gen1-fail' | 'double-gen-fail' | 'ground-gpu';
export type FuelScenarioId = 'normal' | 'booster-fail' | 'crossfeed' | 'refuel';

export const ELECTRICAL_NODES: SchematicNode[] = [
  {
    id: 'gen1',
    number: 1,
    label: 'GEN 1 (Alternador Motor Izq. 115/200 V)',
    category: 'Generación Primaria',
    description:
      'Alternador principal arrastrado por la AGB del motor izquierdo (400 Hz vía CSD/IDG o VF 380–760 Hz según aeronave). Alimenta la Barra Normal G1 AC a través de su contactor CG1/GCB1.',
    examTip: 'Indicar tensión nominal (115/200 V AC trifásico) y frecuencia (400 Hz CF o 380–760 Hz VF).',
  },
  {
    id: 'gen2',
    number: 2,
    label: 'GEN 2 (Alternador Motor Der. 115/200 V)',
    category: 'Generación Primaria',
    description:
      'Alternador principal del motor derecho. Alimenta la Barra Normal G2 AC a través de CG2/GCB2. En operación normal ambos generadores están aislados (no en paralelo permanente).',
    examTip: 'Resalta la segregación izquierda/derecha (CS 25.1309/1310).',
  },
  {
    id: 'apu-gen',
    number: 3,
    label: 'GEN APU (Alternador Auxiliar)',
    category: 'Generación Auxiliar',
    description:
      'Generador trifásico acoplado a la APU (ej. 90 kVA en A400M o idéntico al primario en civiles). Respalda en vuelo ante fallo de GEN1 o GEN2 (clave ETOPS) y suministra potencia en tierra sin GPU.',
    examTip: 'Justificación ETOPS: permite mantener redundancia de barras AC ante fallo de un motor/generador en ruta oceánica.',
  },
  {
    id: 'gpu',
    number: 4,
    label: 'GPU / Toma Exterior (ATA 24-40)',
    category: 'Potencia Externa',
    description:
      'Receptáculo externo para grupo de tierra (115/200 V, 400 Hz) conectado mediante contactor CGPU. Puede alimentar las barras de servicio en tierra (Barra Tierra AC/DC) sin energizar todo el avión.',
    examTip: 'ATA 24-40 corresponde exactamente a Potencia Externa.',
  },
  {
    id: 'btb',
    number: 5,
    label: 'Bus Tie Contactor / BTB (CT1 - CT2)',
    category: 'Conmutación de Red',
    description:
      'Contactores de enlace de barras que permiten transferir energía desde GEN2, GEN APU o GPU hacia la barra que haya perdido su generador primario (lógica "no-break" o selectiva).',
    examTip: 'Permite que 1 solo generador o el APU alimenten ambas barras normales AC (con shedding si es necesario).',
  },
  {
    id: 'bus-normal-ac',
    number: 6,
    label: 'Barras Normales AC (G1 / G2)',
    category: '6 Barras Típicas',
    description:
      'Alimentan las cargas AC normales y no esenciales (galleys, IFE, bombas auxiliares, packs). Son las primeras en sufrir shedding por ELM si falta capacidad.',
    examTip: 'Diferencia siempre Normal AC (1 & 2) de Esencial AC.',
  },
  {
    id: 'bus-esencial-ac',
    number: 7,
    label: 'Barra Esencial AC (Desconectable + Última)',
    category: '6 Barras Típicas',
    description:
      'Suministra a equipos esenciales de vuelo/navegación en AC. Se alimenta normalmente desde Barra Normal G1 (o G2 vía RM3/RM5) y, en emergencia total, desde el Inversor Estático o RAT.',
    examTip: 'En los apuntes (Slide 48) se divide en Barra Esencial Desconectable y Barra Esencial Última AC.',
  },
  {
    id: 'tru',
    number: 8,
    label: 'TR1 / TR2 / TR-ES (Unidades Rectificadoras TRU)',
    category: 'Conversión AC → DC',
    description:
      'Transformadores-Rectificadores que convierten 115 V AC trifásico en 28 V DC para alimentar las Barras Normal DC y Esencial DC y cargar baterías.',
    examTip: 'TRU = Transformador-Rectificador (AC→DC). Nunca confundir con Inversor.',
  },
  {
    id: 'bus-normal-dc',
    number: 9,
    label: 'Barra Normal DC (28 V DC)',
    category: '6 Barras Típicas',
    description:
      'Alimentada por TR1 y TR2. Suministra energía continua a consumidores DC no críticos (iluminación general, servicios secundarios).',
    examTip: 'En pérdida total de generación AC se pierde al quedarse sin TRU.',
  },
  {
    id: 'bus-esencial-dc',
    number: 10,
    label: 'Barra Esencial DC / Emergencia DC (28 V DC)',
    category: '6 Barras Típicas',
    description:
      'Alimentada normalmente por TR/ES (o desde Normal DC vía RM8) y respaldada directamente por las Baterías (CBAT) ante fallo total de alternadores/TRU.',
    examTip: 'Sostiene aviónica esencial, válvulas de corte de fuego/fuel e instrumentación de emergencia (CS 25.1362).',
  },
  {
    id: 'inv-esencial',
    number: 11,
    label: 'Inversor Estático (DC → AC)',
    category: 'Conversión DC → AC',
    description:
      'Ondulador estático que convierte 28 V DC de las baterías en 115 V AC monofásico/400 Hz para sostener la Barra Esencial Última AC cuando caen todos los generadores AC.',
    examTip: 'Imprescindible en pérdida total sin RAT o antes de desplegarla.',
  },
  {
    id: 'bateria',
    number: 12,
    label: 'Baterías + Barra Caliente (Hot Battery Bus)',
    category: 'Almacenamiento / 6 Barras',
    description:
      'Las baterías (28 V DC) están conectadas de forma permanente a la Barra Caliente (protección contra incendios, luces de emergencia, arranque de APU/reloj/memorias) incluso con el interruptor de batería en OFF.',
    examTip: 'La Barra Caliente NUNCA se desconecta por interruptor principal para garantizar extinción de fuego y arranque de APU.',
  },
  {
    id: 'rat',
    number: 13,
    label: 'RAT (Ram Air Turbine — Emergencia)',
    category: 'Generación de Emergencia',
    description:
      'Turbina eólica desplegable automáticamente ante pérdida total de generación AC en vuelo (o fallo doble motor). Mueve un generador eléctrico (o bomba hidráulica → motor generador) para alimentar las barras de emergencia AC/DC.',
    examTip: 'Cumple CS 25.1362 junto con baterías; diferencia tecnológica (energía cinética del aire).',
  },
  {
    id: 'bus-tierra',
    number: 14,
    label: 'Barras de Servicio en Tierra (AC / DC)',
    category: 'Servicio en Tierra',
    description:
      'Barras alimentadas desde la GPU (RT1/RT2 + TRT) o batería para mantenimiento, limpieza, iluminación de bodega y repostaje sin energizar sistemas críticos de cabina.',
    examTip: 'Aparecen explícitamente en los esquemas unifilares de las Slides 48 y 49.',
  },
];

export const ELECTRICAL_DRAWING_STEPS = [
  'Dibuja arriba las fuentes primarias: GEN 1 (motor izq.) y GEN 2 (motor der.) con sus contactores CG1 / CG2 hacia las Barras Normales AC 1 y AC 2.',
  'Añade la línea de enlace (Tie Bus) entre ambas barras con los contactores BTB / CT1 y CT2, conectando ahí el GEN APU (con CGAPU) y la Toma Exterior GPU (con CGPU).',
  'Deriva hacia abajo desde Normal AC las Barras de Servicio en Tierra (AC y DC vía TRT) y la Barra Esencial AC (Desconectable → Última) con sus relés de prioridad.',
  'Coloca los convertidores TRU (TR1, TR2 hacia Barra Normal DC 28 V; TR/ES hacia Barra Esencial DC 28 V).',
  'Dibuja las Baterías alimentando directamente la Barra Caliente (Hot Bus) y conectadas por CBAT a la Barra Esencial / Emergencia DC.',
  'Cierra el lazo de emergencia con el Inversor Estático (DC→AC desde Batería/Esencial DC hacia Barra Esencial Última AC) y la RAT (Ram Air Turbine) como respaldo aerodinámico en vuelo.',
];

export const FUEL_NODES: SchematicNode[] = [
  {
    id: 'surge-tank',
    number: 1,
    label: 'Surge Vent Tank + Toma NACA + Flame Arrestor',
    category: 'Ventilación (ATA 28-10)',
    description:
      'Depósito de expansión/venteo en punta de ala conectado por conductos de ventilación y Float Vent Valves. La toma NACA mantiene ligera presión positiva y el arrestallamas impide ignición externa.',
    examTip: 'Incluye tubería de recuperación (scavenge) por si entra combustible en maniobras o sobrellenado.',
  },
  {
    id: 'outboard-tank',
    number: 2,
    label: 'Depósito Exterior (Outboard Tank)',
    category: 'Almacenamiento Alar',
    description:
      'Tanque integral en la zona externa del ala. Recibe combustible en el repostaje a presión y descarga hacia el depósito interior a través de válvulas de clapeta (flapper) por gravedad/diedro.',
    examTip: 'Mantener combustible en alas externas ayuda al alivio de flexión estructural (Slide 18).',
  },
  {
    id: 'flapper-valve',
    number: 3,
    label: 'Válvulas de Clapeta / Charnela (Flapper Valves)',
    category: 'Control Pasivo en Costillas',
    description:
      'Compuertas unidireccionales mecánicas instaladas en las costillas alares. Permiten el paso del fuel desde Outboard → Inboard → Nodriza, cerrándose si el combustible tiende a desplazarse hacia las puntas en virajes.',
    examTip: 'Aseguran que el depósito nodriza permanezca siempre lleno.',
  },
  {
    id: 'inboard-tank',
    number: 4,
    label: 'Depósito Interior (Inboard Tank)',
    category: 'Almacenamiento Alar',
    description:
      'Tanque alar intermedio entre el exterior y el depósito nodriza. En su punto más bajo aloja la bomba eyectora de recuperación (scavenge jet pump).',
    examTip: 'Contiene sondas capacitivas del FQIS y drenaje de agua en sumidero.',
  },
  {
    id: 'ejector-pump',
    number: 5,
    label: 'Bomba Eyectora / Trasvase (Efecto Venturi)',
    category: 'Bombeo sin Partes Móviles',
    description:
      'Recibe flujo motriz a alta presión desde la salida de las bombas sumergidas (booster), pasa por una tobera y crea succión en el Venturi para aspirar el remanente del depósito interior hacia el nodriza.',
    examTip: 'Clásico de examen: no lleva motor eléctrico ni piezas móviles (Slide 25).',
  },
  {
    id: 'collector-tank',
    number: 6,
    label: 'Depósito Nodriza / Colector (Collector Tank)',
    category: 'Alimentación Continua',
    description:
      'Compartimento más interno del ala, mantenido siempre lleno mediante clapetas y bombas de trasvase/eyectoras, donde van sumergidas las dos bombas booster de cada motor.',
    examTip: 'Garantiza alimentación sin cavitación ni descebado en cualquier actitud de vuelo (CS 25.955).',
  },
  {
    id: 'booster-pumps',
    number: 7,
    label: 'Bombas Sumergidas / Booster (Normal + Emergencia)',
    category: 'Bombeo Eléctrico',
    description:
      'Dos electrobombas centrífugas sumergidas en paralelo por motor (CS 25.991(b)) con filtro de entrada. Entregan caudal presurizado para arranque, alimentación continua y flujo motriz de eyectores.',
    examTip: 'Cada bomba lleva a su salida una válvula antirretorno (NRV) obligatoria.',
  },
  {
    id: 'check-valve',
    number: 8,
    label: 'Válvulas Antirretorno (Check / NRV)',
    category: 'Protección Hidráulica',
    description:
      'Impiden que la presión de la bomba operativa (o del cross-feed) retorne combustible a través de una bomba booster parada o hacia otro depósito.',
    examTip: 'Imprescindible dibujarlas inmediatamente aguas abajo de cada booster y de la eyectora.',
  },
  {
    id: 'crossfeed',
    number: 9,
    label: 'Válvula Cross-Feed (Alimentación Cruzada)',
    category: 'Gestión y Equilibrado',
    description:
      'Válvula motorizada que interconecta el colector de alimentación izquierdo y derecho. Normalmente cerrada (CS 25.953); se abre para alimentar un motor desde el lado opuesto o corregir desequilibrios laterales.',
    examTip: 'En operación normal va CERRADA para mantener independencia entre motores (CS 25.953).',
  },
  {
    id: 'engine-sov',
    number: 10,
    label: 'Válvula de Corte Motor (LP Shutoff / Spar Valve)',
    category: 'Corte y Fuego (CS 25.1189)',
    description:
      'Válvula motorizada ubicada en el larguero/pilón que corta inmediatamente el paso de combustible hacia el motor al tirar del tirador de fuego o cerrar Engine Master.',
    examTip: 'Requerida por CS 25.1189 fuera de la zona de fuego.',
  },
  {
    id: 'edp-bypass',
    number: 11,
    label: 'Bomba Propia del Motor (EDP) + Bypass / Succión',
    category: 'Motor (ATA 73 / CS 25.991)',
    description:
      'Bomba mecánica de desplazamiento positivo arrastrada por la AGB del motor. Según CS 25.991(a), debe existir bypass si es de desplazamiento positivo y capacidad de alimentación por succión/gravedad o booster de emergencia.',
    examTip: 'Recuerda citar CS 25.991(a) sobre el bypass de bomba de desplazamiento positivo.',
  },
  {
    id: 'refuel-defuel',
    number: 12,
    label: 'Boca de Repostaje a Presión + Válvulas Refuel/Defuel',
    category: 'Servicio en Tierra',
    description:
      'Acoplamiento único de carga a presión que reparte hacia las Refuel S.O.V. de los depósitos exteriores. Al abrir las válvulas de Defuel, las propias booster pueden vaciar los tanques en tierra.',
    examTip: 'El repostaje a presión exige también protección de venteo para no dañar la estructura por sobrellenado (CS 25.957).',
  },
  {
    id: 'apu-feed',
    number: 13,
    label: 'Alimentación de Combustible a APU (CS 25J)',
    category: 'Subparte J',
    description:
      'Derivación desde la línea izquierda/colector (con bomba DC auxiliar si no hay AC disponible) y doble válvula de corte/aislamiento hasta la APU.',
    examTip: 'Normativa específica: CS 25J951 a 25J997.',
  },
];

export const FUEL_DRAWING_STEPS = [
  'Traza simétricamente las alas izquierda y derecha divididas en 3 compartimentos: Exterior (Outboard), Interior (Inboard) y Nodriza/Colector (Collector) en el centro, más el Surge Vent Tank en cada punta de ala.',
  'Dibuja las Válvulas de Clapeta (flapper) en las costillas permitiendo flujo en un único sentido hacia el depósito Nodriza.',
  'Dentro de cada Nodriza dibuja 2 Bombas Sumergidas (Booster) en paralelo, cada una con su válvula Antirretorno (check valve) a la salida.',
  'Conecta las salidas de las booster de cada ala hacia su Motor pasando por la Engine S.O.V. (LP Shutoff / Spar Valve) y luego a la Bomba Propia del Motor (EDP).',
  'Une la línea izquierda y derecha antes de las Engine S.O.V. mediante la válvula de Cross-Feed (normalmente cerrada), y saca la derivación para la APU.',
  'Dibuja la línea de retorno motriz (desde la salida de las booster) hacia la Bomba Eyectora (Venturi) en el fondo del depósito Interior, descargando vía antirretorno dentro del Nodriza.',
  'Completa por debajo la galería de Repostaje a Presión (Refuel coupling → Refuel S.O.V. hacia depósitos exteriores) y las válvulas de Defuel unidas a la descarga de las booster.',
];
