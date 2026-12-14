import { TestQuestion } from '../../types';

export const ATA24_TESTS: TestQuestion[] = [
  {
    id: 'ata24-q01',
    block: 'ata24',
    topic: 'Capítulos ATA 24 y 92',
    difficulty: 'trampa',
    question:
      'En la codificación ATA del sistema eléctrico de una aeronave, ¿qué cubre exactamente el subcapítulo ATA 24-40 y a qué capítulo corresponde el cableado e instalación física (EWIS/rutado)?',
    options: [
      'ATA 24-40 cubre la generación AC principal y ATA 92 la distribución DC.',
      'ATA 24-40 cubre la potencia externa (GPU) y ATA 92 la instalación eléctrica.',
      'ATA 24-40 cubre la potencia externa (GPU) y ATA 24-60 la instalación física.',
      'ATA 24-40 cubre la conversión TRU/inversores y ATA 92 las baterías de emergencia.',
    ],
    correctIndex: 1,
    explanation:
      'Según los apuntes de ATA 24: 24-10 es manejo del generador, 24-20 generación AC, 24-30 generación DC, 24-40 potencia externa (toma exterior/GPU), 24-50 distribución AC y 24-60 distribución DC; la instalación eléctrica física corresponde al capítulo ATA 92.',
    trapBreakdown: [
      'Trampa: 24-20 es generación AC y 24-60 es distribución DC; ATA 92 no es distribución DC.',
      'Correcta: 24-40 = Potencia Externa y ATA 92 = Instalación Eléctrica.',
      'Trampa: 24-60 es distribución de carga eléctrica en corriente continua, no la instalación física.',
      'Trampa: mezcla conversión con potencia externa y baterías con ATA 92.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slide 3',
  },
  {
    id: 'ata24-q02',
    block: 'ata24',
    topic: 'Normativa CS-25 Eléctrica',
    difficulty: 'trampa',
    question:
      '¿Qué par de requisitos CS-25 se demuestran habitualmente mediante la norma militar MIL-E-7016F (análisis de cargas eléctricas y capacidad de generación)?',
    options: [
      'CS 25.1309 y CS 25.1310',
      'CS 25.1351 y CS 25.1355',
      'CS 25.1357 y CS 25.1362',
      'CS 25.1707 y CS 25.1709',
    ],
    correctIndex: 1,
    explanation:
      'La norma MIL-E-7016F (inventario de cargas, análisis por fase de vuelo y tiempos continuo/intermitente/instantáneo, márgenes de crecimiento) es la referencia estándar para demostrar el cumplimiento de CS 25.1351 (General: generación suficiente e independencia) y CS 25.1355 (Sistema de distribución).',
    trapBreakdown: [
      'Trampa: 25.1309 es seguridad/fallos (DAL A, 10^-9) y 25.1310 es capacidad/segregación esencial vs no esencial (shedding).',
      'Correcta: MIL-E-7016F demuestra CS 25.1351 y CS 25.1355.',
      'Trampa: 25.1357 regula protecciones (CB/fusibles) y 25.1362 el suministro de emergencia tras pérdida total.',
      'Trampa: 25.1707 y 25.1709 pertenecen a la Subparte H (EWIS: separación de sistemas y seguridad/PRA/FMEA).',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 4, 8 y 35',
  },
  {
    id: 'ata24-q03',
    block: 'ata24',
    topic: 'CS 25.1362 vs CS 25.1363 vs CS 25.1357',
    difficulty: 'media',
    question:
      'Tras una pérdida total de generación principal en vuelo, ¿qué artículo de CS-25 exige garantizar alimentación (batería o RAT) para instrumentación, comunicaciones y mandos críticos, y cuál obliga a ensayar en tierra y vuelo todos los modos de fallo?',
    options: [
      'CS 25.1357 (emergencia) y CS 25.1362 (ensayos).',
      'CS 25.1362 (emergencia) y CS 25.1363 (ensayos).',
      'CS 25.1353 (emergencia) y CS 25.1360 (ensayos).',
      'CS 25.1310 (emergencia) y CS 25.1729 (ensayos).',
    ],
    correctIndex: 1,
    explanation:
      'CS 25.1362 regula el suministro eléctrico para condiciones de emergencia (batería/RAT) y CS 25.1363 obliga a demostrar mediante ensayos en tierra y en vuelo todos los modos de fallo y cargas.',
    trapBreakdown: [
      'Trampa: 25.1357 trata de dispositivos de protección de circuitos (fusibles y CB), no de emergencia.',
      'Correcta: 25.1362 (condiciones de emergencia) y 25.1363 (ensayos tierra/vuelo).',
      'Trampa: 25.1353 es instalación/equipos (sin humos, EMI) y 25.1360 es protección contra choques eléctricos y quemaduras.',
      'Trampa: 25.1310 es shedding/capacidad y 25.1729 es ICA/análisis zonal EWIS.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 4–6',
  },
  {
    id: 'ata24-q04',
    block: 'ata24',
    topic: 'EWIS (Subparte H)',
    difficulty: 'media',
    question:
      'Dentro de los requisitos EWIS de CS-25, ¿qué artículo exige la separación física entre sistemas redundantes y entre el cableado eléctrico y conducciones hidráulicas, de combustible u oxígeno?',
    options: [
      'CS 25.1707',
      'CS 25.1709',
      'CS 25.1729',
      'CS 25.1353',
    ],
    correctIndex: 0,
    explanation:
      'CS 25.1707 exige la separación de sistemas (redundancia, eléctrico, hidráulico, combustible, oxígeno). CS 25.1709 aborda la seguridad del sistema (PRA, FMEA) y CS 25.1729 las Instrucciones de Aeronavegabilidad Continuada (ICA) y análisis zonal.',
    trapBreakdown: [
      'Correcta: CS 25.1707 = System Separation.',
      'Trampa: CS 25.1709 es System Safety (PRA y FMEA del EWIS).',
      'Trampa: CS 25.1729 es ICA (Instructions for Continued Airworthiness) y análisis zonal.',
      'Trampa: CS 25.1353 pertenece a la Subparte F (equipos eléctricos, EMI, baterías).',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slide 6',
  },
  {
    id: 'ata24-q05',
    block: 'ata24',
    topic: 'CS 25.1309 y Diseño Eléctrico',
    difficulty: 'alta',
    question:
      'Según los apuntes de ATA 24, la pérdida total del sistema eléctrico en transporte civil se clasifica como:',
    options: [
      'Hazardous (10^-7 / FH), DAL B, admitiendo un fallo simple si está monitorizado.',
      'Catastrophic (10^-9 / FH), DAL A, con criterio de fallo no simple (No single failure).',
      'Major (10^-5 / FH), DAL C, resuelto únicamente con desconexión de galleys (shedding).',
      'Catastrophic (10^-7 / FH), DAL A, sin requerimiento de disimilaridad tecnológica.',
    ],
    correctIndex: 1,
    explanation:
      'CS 25.1309 clasifica la pérdida eléctrica como Catastrophic (10^-9/FH), sin fallo simple posible y nivel DAL A, aplicando redundancia Normal/Emergencia, segregación física y diferencia tecnológica.',
    trapBreakdown: [
      'Trampa: la pérdida total no es Hazardous (10^-7) sino Catastrophic (10^-9), y prohíbe fallo simple.',
      'Correcta: CAT (10^-9/FH), No single failure, DAL A.',
      'Trampa: Major/shedding corresponde a pérdida parcial o gestión de carga (CS 25.1310).',
      'Trampa: Catastrophic exige 10^-9 (no 10^-7) y los apuntes destacan explícitamente la diferencia tecnológica.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 7 y 11',
  },
  {
    id: 'ata24-q06',
    block: 'ata24',
    topic: 'Clasificación de cargas MIL-W-5088L vs MIL-E-7016F',
    difficulty: 'trampa',
    question:
      'Al clasificar las cargas eléctricas, ¿cuál de las siguientes agrupaciones corresponde a la clasificación por FUNCIÓN según MIL-W-5088L (y NO por tiempo de operación de MIL-E-7016F)?',
    options: [
      'Continuo, Intermitente e Instantáneo.',
      'Cualidades de vuelo, Navegación y comunicaciones, Calentamiento/acondicionamiento y Armamento.',
      'Normal, Esencial, Caliente y Exclusivo de tierra.',
      'Primario AC, Secundario DC y Emergencia por batería.',
    ],
    correctIndex: 1,
    explanation:
      'MIL-W-5088L clasifica las cargas por función en 4 categorías: Cualidades de vuelo, Navegación y comunicaciones, Calentamiento y acondicionamiento, y Armamento. En cambio, Continuo/Intermitente/Instantáneo es por tiempo de operación (MIL-E-7016F) y Normal/Esencial/Caliente/Tierra es por barra de distribución.',
    trapBreakdown: [
      'Trampa: Continuo, Intermitente e Instantáneo es la clasificación por tiempo de operación (MIL-E-7016F).',
      'Correcta: son exactamente las 4 categorías funcionales de MIL-W-5088L.',
      'Trampa: esa es la clasificación por barra de distribución.',
      'Trampa: describe niveles/modos de suministro, no la norma MIL-W-5088L.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slide 35',
  },
  {
    id: 'ata24-q07',
    block: 'ata24',
    topic: 'Potencias y Flota (FBW vs MEA)',
    difficulty: 'trampa',
    question:
      '¿Cuál es la configuración de generación primaria correcta entre los aviones de referencia estudiados en clase?',
    options: [
      'A320: 2×150 kVA (VF); A380: 4×150 kVA (CF 400 Hz); B787: 4×250 kVA (115 V VF).',
      'A320: 2×90 kVA (115 V CF); B747-X: 4×120 kVA (115 V CF); A380: 4×150 kVA (115 V VF); B787: 4×250 kVA (230 V VF).',
      'A400M: 4×90 kVA (CF 400 Hz) + APU 75 kVA; F-22: 2×70 kVA a 115 V AC.',
      'B787: 4×250 kVA (270 V DC); A380: 4×230 kVA (VF 380–760 Hz).',
    ],
    correctIndex: 1,
    explanation:
      'Según las tablas de los apuntes: A320 lleva 2×90 kVA (115 V, 400 Hz CF); B747-X 4×120 kVA (115 V, 400 Hz CF); A380 4×150 kVA (115 V, 380–760 Hz VF, 600 kVA totales); B787 4×250 kVA (230 V, 380–760 Hz VF, 1000 kVA totales); F-22 2×70 kVA a 270 V DC; A400M 4×75 kVA VF + APU 90 kVA + RAT.',
    trapBreakdown: [
      'Trampa: el A320 es 2×90 kVA CF (no 150 VF), el A380 es VF (no CF), y el B787 es 230 V (no 115 V).',
      'Correcta: todos los valores de potencia, tensión y tipo de generación coinciden exactamente.',
      'Trampa: en el A400M invierte los valores (son 4×75 kVA VF y APU de 90 kVA), y el F-22 genera a 270 V DC.',
      'Trampa: el B787 usa 230 V AC VF (no 270 V DC como generación primaria de motor) y el A380 4×150 kVA.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 13, 15 y 50',
  },
  {
    id: 'ata24-q08',
    block: 'ata24',
    topic: 'Generación CF (CSD / IDG)',
    difficulty: 'trampa',
    question:
      'Respecto a los sistemas de generación AC a frecuencia constante mediante CSD o IDG, ¿cuál de estas afirmaciones es VERDADERA?',
    options: [
      'La diferencia entre CSD e IDG es que el IDG utiliza electrónica de potencia (cicloconvertidor) en lugar de diferencial planetario.',
      'El IDG integra el CSD y el alternador en una misma carcasa; su principal inconveniente es el alto coste de adquisición/mantenimiento y el monopolio de un único fabricante.',
      'Solo operan en motores de velocidad fija, por lo que no admiten variaciones de 2:1 en el eje del motor.',
      'El CSD es más ligero y fiable que la generación en frecuencia variable (VF), razón por la que se eligió en el A380 y el B787.',
    ],
    correctIndex: 1,
    explanation:
      'Tanto el CSD como el IDG usan un variador hidromecánico (bomba hidráulica variable + motor fijo + diferencial planetario) para compensar una relación 2:1 del eje del motor y dar 400 Hz constantes. En el IDG ambos van en una carcasa única. Sus desventajas clave son el alto coste y el monopolio de proveedor único.',
    trapBreakdown: [
      'Trampa: la electrónica de potencia (cicloconvertidor o DC-link) corresponde a VSCF, no a IDG.',
      'Correcta: define con precisión la integración en carcasa única del IDG y sus dos inconvenientes citados.',
      'Trampa: precisamente su misión es absorber una variación ~2:1 de rpm del eje del turbofán.',
      'Trampa: la generación más simple, barata y fiable es VF (usada en A380, B787 y A400M), no el CSD.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 24–28',
  },
  {
    id: 'ata24-q09',
    block: 'ata24',
    topic: 'Generación VSCF vs VF',
    difficulty: 'trampa',
    question:
      'Sobre los sistemas VSCF (Variable Speed Constant Frequency), ¿qué afirmación coincide con lo visto en clase?',
    options: [
      'Se han implantado como generación primaria estándar en la mayoría de los aviones comerciales recientes (B777, MD-90, B787).',
      'Existen dos arquitecturas (DC-Link y Cicloconvertidor); el cicloconvertidor es la más prometedora y se ha usado principalmente en aviones militares (F-18, U2, F-117), sin implantación como generación primaria civil en B777/MD-90.',
      'Generan directamente a frecuencia variable 380–760 Hz sin convertidor estático.',
      'El esquema DC-Link prescinde por completo de rectificadores e inversores.',
    ],
    correctIndex: 1,
    explanation:
      'En VSCF el alternador produce frecuencia variable y un convertidor de electrónica de potencia (DC-Link o Cicloconvertidor) la fija a 400 Hz. No demostró suficiente robustez como primaria en desarrollos civiles (B777, MD-90), pero sí se usó en militares (F-18, U2, F-117).',
    trapBreakdown: [
      'Trampa: en B777 y MD-90 NO se implantó como generación primaria y el B787 usa VF (230 V, 380–760 Hz).',
      'Correcta: resume fielmente las dos arquitecturas, su madurez y la diferencia civil vs militar.',
      'Trampa: generar 380–760 Hz directamente a las barras sin convertir es VF/WF, no VSCF.',
      'Trampa: DC-Link rectifica AC a DC y luego invierte DC a 400 Hz AC.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 29–30',
  },
  {
    id: 'ata24-q10',
    block: 'ata24',
    topic: 'Frecuencia síncrona y alternadores',
    difficulty: 'media',
    question:
      'Un alternador aeronáutico de 400 Hz gira a 12.000 rpm. Según $n = 60f/p$, ¿cuántos pares de polos ($p$) tiene? Y ¿por qué no se aumenta indefinidamente la frecuencia por encima de 400 Hz?',
    options: [
      'p = 2 pares de polos (4 polos); frecuencias excesivas aumentan las caídas de tensión inductivas y las interferencias electromagnéticas (EMI).',
      'p = 4 pares de polos (8 polos); frecuencias excesivas reducen la relación peso/potencia del hierro.',
      'p = 3 pares de polos (6 polos); a mayor frecuencia disminuye la velocidad síncrona necesaria.',
      'p = 1 par de polos (2 polos); a 400 Hz se requieren escobillas para evitar el efecto piel.',
    ],
    correctIndex: 0,
    explanation:
      'Con n = 60·400 / p = 24.000 / p, para n = 12.000 rpm resulta p = 2 pares de polos. Subir a 400 Hz reduce el peso de hierro y cobre frente a 50/60 Hz, pero frecuencias excesivas disparan la caída de tensión (reactancia inductiva ωL) y las EMI.',
    trapBreakdown: [
      'Correcta: 24.000 / 2 = 12.000 rpm y recoge exactamente las dos limitaciones (caída de tensión y EMI).',
      'Trampa: p = 4 da 6.000 rpm, no 12.000 rpm.',
      'Trampa: p = 3 da 8.000 rpm, no 12.000 rpm.',
      'Trampa: p = 1 da 24.000 rpm, y los alternadores AC modernos son sin escobillas (brushless).',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 22–23',
  },
  {
    id: 'ata24-q11',
    block: 'ata24',
    topic: 'Generadores DC vs AC',
    difficulty: 'media',
    question:
      '¿Cuál de las siguientes NO es una limitación típica de los antiguos generadores primarios de corriente continua (28 V DC) frente a los alternadores AC sin escobillas?',
    options: [
      'Desgaste acelerado de escobillas en altura y generación de EMI por chispeo.',
      'Limitación de corriente en torno a 400 A y elevada relación peso/potencia.',
      'Necesidad obligatoria de un CSD hidromecánico para mantener la tensión constante a 28 V.',
      'Dificultad para transformar directamente el nivel de tensión sin choppers/inversores.',
    ],
    correctIndex: 2,
    explanation:
      'Los generadores DC no necesitan frecuencia constante y por tanto NO llevan CSD (regulan tensión por excitación). Sus problemas reales frente a AC brushless eran: límite ~400 A, desgaste de escobillas en altura, EMI por arco/chispeo, mayor peso/potencia y peor transformación de tensión.',
    trapBreakdown: [
      'Trampa: SÍ es una limitación real del generador DC con escobillas.',
      'Trampa: SÍ es una limitación real citada explícitamente en Slide 20 (límite 400 A).',
      'Correcta (es la NO limitación): el CSD solo es necesario para mantener 400 Hz en alternadores AC de frecuencia constante, nunca en generadores DC.',
      'Trampa: SÍ es una desventaja de la DC frente a la facilidad de transformar AC con transformadores.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 20–21',
  },
  {
    id: 'ata24-q12',
    block: 'ata24',
    topic: 'Arquitectura de barras y convertidores',
    difficulty: 'trampa',
    question:
      'En una aeronave de transporte civil con arquitectura clásica de barras (Normal AC/DC, Esencial AC/DC, Emergencia y Barra Caliente), ¿qué equipo alimenta la Barra Esencial AC en emergencia cuando fallan todos los generadores y el APU, y cuál conecta las barras normales AC con las barras DC?',
    options: [
      'La Barra Esencial AC se alimenta por un TRU desde la batería; las barras normales AC alimentan las DC mediante un Inversor Estático.',
      'La Barra Esencial AC se alimenta mediante el Inversor Estático (DC→AC) desde baterías o la RAT; las barras normales AC alimentan las DC mediante TRU (Transformador-Rectificador).',
      'La Barra Caliente alimenta directamente las cargas de 115 V AC sin conversión; el BTB convierte AC en DC.',
      'Las baterías alimentan la Barra Normal AC a través del contactor CGPU y un chopper reductor.',
    ],
    correctIndex: 1,
    explanation:
      'Un TRU (Transformer Rectifier Unit) convierte 115 V AC en 28 V DC para alimentar barras DC desde barras AC. En pérdida total de generación AC, las baterías (28 V DC) alimentan el Inversor Estático (DC→AC) para sostener la Barra Esencial Última AC (o bien entra la RAT en aviones equipados).',
    trapBreakdown: [
      'Trampa: invierte los convertidores! TRU es AC→DC e Inversor es DC→AC.',
      'Correcta: Inversor Estático (DC→AC) o RAT en emergencia AC; TRU (AC→DC) para barras DC.',
      'Trampa: la Barra Caliente es DC directa de batería (28 V DC), y el BTB (Bus Tie Breaker) solo une barras AC.',
      'Trampa: CGPU es el contactor de toma exterior en tierra, y un chopper solo cambia nivel DC-DC.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 38–39 y 47–49',
  },
  {
    id: 'ata24-q13',
    block: 'ata24',
    topic: 'Protecciones: CB/Fuse vs RCCB vs SSPC',
    difficulty: 'trampa',
    question:
      'Compara los dispositivos de protección y conmutación (P/CD) vistos en los apuntes. ¿Qué afirmación distingue correctamente al RCCB del SSPC y del CB/Fusible convencional?',
    options: [
      'El CB/Fusible incorpora función relé (ON/OFF remoto) y protección I²t, mientras que el RCCB solo tiene protección térmica.',
      'Tanto el RCCB como el SSPC ofrecen protección I²t, aislamiento de fallo a tierra (GFI) y función relé, pero solo el SSPC detecta arco eléctrico (Arc Fault Detection).',
      'El RCCB detecta arco eléctrico (AFD) pero carece de GFI, mientras que el SSPC es exclusivamente mecánico sin estado sólido.',
      'Ninguno de los tres dispone de función de conmutación (relé) integrada.',
    ],
    correctIndex: 1,
    explanation:
      'Según la tabla comparativa (Slide 43–44): CB/Fuse = protección térmica, sin GFI, sin AFD, sin relé. RCCB = I²t, GFI SÍ, AFD NO, relé SÍ. SSPC = I²t, GFI SÍ, AFD SÍ, relé SÍ.',
    trapBreakdown: [
      'Trampa: el CB/Fusible tiene protección térmica y NO tiene función relé remota ni GFI ni AFD.',
      'Correcta: reproduce con exactitud la matriz comparativa CB/Fuse vs RCCB vs SSPC.',
      'Trampa: es justo al revés: RCCB tiene GFI pero NO AFD; SSPC es Solid State Power Controller.',
      'Trampa: tanto RCCB como SSPC integran la función relé (conmutación comandada).',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 43–44',
  },
  {
    id: 'ata24-q14',
    block: 'ata24',
    topic: 'Coordinación de protecciones (ELM → ENM → GCU)',
    difficulty: 'trampa',
    question:
      'Ante una sobrecarga persistente en la red eléctrica, ¿en qué orden temporal deben actuar las curvas de disparo de coordinación para evitar apagar innecesariamente el generador?',
    options: [
      'GCU (disparo instantáneo) → ENM → ELM.',
      'ENM (desconexión de red) → GCU → ELM.',
      'ELM (shedding de cargas no esenciales) → retardo T1 → ENM (gestión de red) → retardo T2 → GCU/GGPCU (desconexión del generador).',
      'SSPC de barras esenciales → ELM → apagado automático de la RAT.',
    ],
    correctIndex: 2,
    explanation:
      'La coordinación selectiva (Slide 45) actúa de menor a mayor impacto: primero dispara el ELM (Electrical Load Management, curva más rápida, desconecta cargas no esenciales); si persiste tras T1, actúa ENM (Electrical Network Management); si aún persiste tras T2, dispara la GCU/GGPCU protegiendo al generador.',
    trapBreakdown: [
      'Trampa: si la GCU disparase primero, una simple sobrecarga tiraría todo el generador antes de hacer shedding.',
      'Trampa: el shedding de cargas (ELM) siempre debe ir antes que la reconfiguración de red (ENM) y el disparo de GCU.',
      'Correcta: ELM → T1 → ENM → T2 → GCU/GGPCU.',
      'Trampa: nunca se desconectan primero las barras esenciales.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slide 45',
  },
  {
    id: 'ata24-q15',
    block: 'ata24',
    topic: 'Concepto MEA y niveles de tensión',
    difficulty: 'media',
    question:
      'En el concepto MEA (More Electric Aircraft, ej. B787 frente a generación FBW clásica), ¿por qué se eleva la tensión alterna primaria de 115 V AC a 230 V AC (y aparecen redes de 270 V DC)?',
    options: [
      'Para poder aumentar la intensidad de corriente I y reducir el diámetro del aislamiento.',
      'Porque al duplicar la tensión se reduce a la mitad la corriente para una misma potencia, disminuyendo drásticamente el peso del cableado (sección de cobre) y las pérdidas I²R.',
      'Para eliminar la necesidad de transformadores en la alimentación de aviónica de 28 V DC.',
      'Porque las normas CS-25 prohíben el uso de 115 V AC en aeronaves con fuselaje de CFRP.',
    ],
    correctIndex: 1,
    explanation:
      'Con potencias de 800–1.300 kVA en un MEA, mantener 115 V AC exigiría corrientes altísimas y mazos de cables muy pesados. Subir a 230 V AC VF (380–760 Hz) o 270 V DC reduce la corriente y el peso del cobre, aunque el fuselaje de CFRP exige además soluciones específicas de retorno de corriente.',
    trapBreakdown: [
      'Trampa: subir tensión disminuye la corriente I = P/V, no la aumenta.',
      'Correcta: P = V·I; mayor tensión implica menor corriente y menor peso de cableado y pérdidas.',
      'Trampa: la aviónica sigue requiriendo 28 V DC (y 115 V AC), por lo que siguen existiendo convertidores/ATRU.',
      'Trampa: el A380 tiene elementos CFRP y usa 115 V AC VF; el reto del CFRP es el retorno estructural de corriente, no una prohibición de 115 V.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 9, 12–15',
  },
  {
    id: 'ata24-q16',
    block: 'ata24',
    topic: 'Concepto MEA: Consumidores por potencia',
    difficulty: 'alta',
    question:
      'En una aeronave More Electric Aircraft (MEA) como el B787 (donde se sustituye la neumática de sangrado y gran parte de la hidráulica central), ¿qué orden de consumidores eléctricos refleja correctamente de MAYOR a MENOR potencia demandada?',
    options: [
      'Aviónica y pantallas > Iluminación de cabina > Sistema de Control Ambiental (ECS/packs eléctricos) > Antihielo de ala.',
      'Sistema de Control Ambiental (ECS eléctrico) y Protección Antihielo (WIPS) > Actuadores de vuelo/frenos (EHA/EBHA/EMA) > Galleys/IFE > Bombas de combustible > Aviónica.',
      'Bombas de combustible > Aviónica > Actuadores primarios > Sistema de Control Ambiental (ECS).',
      'Frenos eléctricos > Iluminación exterior > ECS > Antihielo eléctrico de ala.',
    ],
    correctIndex: 1,
    explanation:
      'En un MEA (como el B787 sin sangrado neumático para ECS/WIPS), los mayores consumidores eléctricos con diferencia son los compresores del ECS y el antihielo térmico de alas (cientos de kW), seguidos por actuadores de potencia (EHA/EBHA/EMA/frenos), galleys/IFE, bombas y finalmente aviónica/iluminación.',
    trapBreakdown: [
      'Trampa: la aviónica e iluminación consumen muy poca potencia relativa frente a ECS y antihielo.',
      'Correcta: orden físico coherente en arquitecturas MEA (térmico/neumático electrificado > potencia mecánica > servicios > bombas > electrónica).',
      'Trampa: bombas y aviónica no superan al ECS eléctrico.',
      'Trampa: los frenos eléctricos actúan de forma intermitente en tierra y no superan la potencia continua del ECS.',
    ],
    reference: 'Concepto MEA (Temario ATA 24/MEA + B787)',
  },
  {
    id: 'ata24-q17',
    block: 'ata24',
    topic: 'Dimensionado de cableado y CFRP',
    difficulty: 'media',
    question:
      '¿Cuáles son los dos criterios fundamentales de dimensionado de la sección de un cable eléctrico aeronáutico y qué particularidad introduce un fuselaje de material compuesto (CFRP)?',
    options: [
      'Rigidez mecánica a tracción y frecuencia de resonancia; el CFRP mejora el retorno por estructura.',
      'Máxima caída de tensión admisible y máxima intensidad de corriente (límite térmico); el CFRP obliga a adaptar el retorno de corriente al no ser tan conductor como el aluminio.',
      'Caída de tensión exclusiva en arranque y resistencia al fluido hidráulico; el CFRP prohíbe usar 28 V DC.',
      'Factor de potencia unitario y blindaje contra rayos; el CFRP elimina la necesidad de EWIS.',
    ],
    correctIndex: 1,
    explanation:
      'La Slide 41 establece explícitamente los dos criterios de dimensionado del cableado: (1) máxima caída de tensión y (2) máxima intensidad de corriente (temperatura máxima). Además, la Slide 9 subraya como prestación específica adaptarse al CFRP (*Accommodate to CFRP*) por el retorno de corriente.',
    trapBreakdown: [
      'Trampa: el CFRP tiene peor conductividad que el aluminio, empeorando el retorno estructural y exigiendo mallas/retornos dedicados.',
      'Correcta: los dos criterios exactos de Slide 41 más el impacto estructural en CFRP de Slide 9.',
      'Trampa: el 28 V DC se sigue usando en aviones de CFRP.',
      'Trampa: el CFRP requiere aún mayor cuidado en EWIS, retorno de masa y protección frente a rayo.',
    ],
    reference: 'SA ATA 24 ELECT 2026 — Slides 9 y 41',
  },
];
