import { TestQuestion } from '../../types';

export const ATA6X7X_TESTS: TestQuestion[] = [
  {
    id: 'ata6x7x-q01',
    block: 'ata6x7x',
    topic: 'Capítulos ATA 60 y 70',
    difficulty: 'trampa',
    question:
      'En la codificación ATA de Planta de Potencia y Hélice presentada en los apuntes, ¿qué cubren los capítulos ATA 61, ATA 73, ATA 75 y ATA 79?',
    options: [
      'ATA 61: Motor de turbina | ATA 73: Aceite | ATA 75: Ignición | ATA 79: Escape.',
      'ATA 61: Propulsores (Hélices) | ATA 73: Control y gestión de combustible | ATA 75: Aire | ATA 79: Aceite.',
      'ATA 61: Rotor de cola | ATA 73: Ignición | ATA 75: Controles del motor | ATA 79: Indicaciones.',
      'ATA 61: Planta de potencia | ATA 73: Aire | ATA 75: Combustible | ATA 79: Escape.',
    ],
    correctIndex: 1,
    explanation:
      'Según Slide 7 de PWP 2026: ATA 60 Hélice/Rotor (61 Propulsores); ATA 70 Motores: 71 Planta de Potencia, 72 Motor de turbina/turboprop, 73 Control y gestión de combustible, 74 Ignición, 75 Aire, 76 Controles del motor, 77 Indicaciones, 78 Escape, 79 Aceite.',
    trapBreakdown: [
      'Trampa: desordena todos los subcapítulos (72 turbina, 74 ignición, 78 escape).',
      'Correcta: coincide exactamente con la lista de la Slide 7.',
      'Trampa: 64 es rotor de cola, 74 ignición, 76 controles y 77 indicaciones.',
      'Trampa: 71 es planta de potencia.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slide 7',
  },
  {
    id: 'ata6x7x-q02',
    block: 'ata6x7x',
    topic: 'Funciones de la Planta de Potencia y Normativa',
    difficulty: 'media',
    question:
      '¿Cuáles son las 4 funciones básicas de la Planta de Potencia en el avión y qué código normativo regula el motor, la hélice y la integración en aeronave?',
    options: [
      'Solo tracción y potencia eléctrica; todo se certifica únicamente bajo CS-E sin aplicar CS-25.',
      'Tracción, Potencia Eléctrica, Potencia Hidráulica y Potencia Neumática (ECS, anti-hielo, actuación). El motor básico sigue CS-E, la hélice CS-P y la integración en avión CS-25 Subparte E (responsabilidad del fabricante del avión).',
      'Tracción, frenado aerodinámico, hidráulica y combustión externa; el Certificado de Tipo CS-E garantiza automáticamente la certificación CS-25.',
      'Empuje, refrigeración de aviónica, generación de oxígeno y tracción de tren; regulado por CS-P únicamente.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 3–8: Las 4 funciones son Tracción, Eléctrica, Hidráulica y Neumática. El motor obtiene su TC bajo CS-E (FAR 33) y la hélice bajo CS-P, pero obtener el TC del motor NO garantiza la certificación CS-25: la integración y normalmente la góndola son responsabilidad del fabricante del avión (CS-25 Subparte E).',
    trapBreakdown: [
      'Trampa: omite las funciones hidráulica y neumática y la CS-25 Subparte E.',
      'Correcta: 4 funciones exactas y reparto CS-E / CS-P / CS-25 Subparte E.',
      'Trampa: Slide 6 subraya explícitamente que el TC CS-E NO garantiza CS-25.',
      'Trampa: funciones y normativa inventadas.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 3, 6 y 8',
  },
  {
    id: 'ata6x7x-q03',
    block: 'ata6x7x',
    topic: 'Instalación: Pilón, Mamparo Cortafuegos y Drenajes',
    difficulty: 'media',
    question:
      'En la instalación de la planta de potencia en el avión, ¿qué papel cumplen el mamparo cortafuegos (CS 25.1191), el pilón/bancada y los drenajes?',
    options: [
      'El mamparo cortafuegos separa zonas de fuego designadas (CS 25.1181) de la estructura del avión/ala; el pilón o bancada transmite cargas y esfuerzos al ala/fuselaje; los drenajes evacuan fugas de fluidos inflamables al exterior.',
      'El mamparo cortafuegos permite refrigerar la cámara de combustión con combustible líquido.',
      'El pilón aloja exclusivamente el depósito de aceite de la hélice y prohíbe el paso de aire sangrado.',
      'Los drenajes devuelven el fluido hidráulico fugado directamente al depósito central de combustible.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 18–21: La bancada (en turbohélices) o el pilón con soportes delantero/trasero (en reactores) fija el motor a la estructura. El mamparo cortafuegos (CS 25.1191) aísla la zona de fuego, y los drenajes en la parte inferior de la góndola evacuan fugas para evitar acumulación inflamable.',
    trapBreakdown: [
      'Correcta: recoge con precisión los elementos de instalación de las Slides 18–21.',
      'Trampa: el mamparo cortafuegos es una barrera ignífuga estructural, no un intercambiador térmico.',
      'Trampa: a través del pilón pasan precisamente conductos neumáticos, combustible, eléctricos e hidráulicos.',
      'Trampa: mezclar fugas de fluido hidráulico o aceite con el depósito de combustible sería catastrófico.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 18–21',
  },
  {
    id: 'ata6x7x-q04',
    block: 'ata6x7x',
    topic: 'AGB vs PGB/RGB (Trampa de ejes y funciones)',
    difficulty: 'trampa',
    question:
      'En un motor turboprop como el PW127G, ¿de qué eje toma potencia la AGB (Accessory Gearbox), a través de qué elementos mecánicos y en qué se diferencia de la PGB/RGB?',
    options: [
      'La AGB toma potencia de la turbina libre de potencia (NP) para mover la hélice; la PGB toma potencia del eje HP para mover el arrancador.',
      'La AGB toma potencia del eje de alta presión (HP / NH) mediante engranajes cónicos (bevel gear) y tower shaft para mover arrancador, bomba de combustible, bomba de aceite, IDG/generador y bomba hidráulica; la PGB/RGB reduce la velocidad de la Turbina de Potencia (NP) para mover la hélice e incluye torque shaft, sonda NP y freno de hélice.',
      'AGB y PGB son exactamente la misma caja de engranajes y giran solidarias al eje LP.',
      'La AGB mueve solo las bombas hidráulicas del tren y la PGB solo genera corriente alterna de 400 Hz.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 31–33: La AGB (Accessory Gearbox) se acciona desde el carrete de alta presión HP mediante bevel gears y tower shaft (vía TGB en turbofanes) para arrastre de accesorios (arrancador, PMA, IDG, bombas hidráulica/combustible/aceite). La PGB/RGB (Propeller/Reduction Gearbox) recibe el par de la Turbina de Potencia libre (NP=20.000→1.200 rpm) para mover la hélice e integra torque shaft, sensores de torque/NP, freno de hélice, PCU/OSG y generador AC.',
    trapBreakdown: [
      'Trampa: invierte completamente AGB y PGB/RGB.',
      'Correcta: eje origen, transmisión (bevel gear + tower shaft) y equipos arrastrados en cada caja.',
      'Trampa: en un turboprop multi-eje (PW127G) son cajas separadas accionadas por turbinas distintas.',
      'Trampa: descripción incompleta e incorrecta.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 24 y 31–33',
  },
  {
    id: 'ata6x7x-q05',
    block: 'ata6x7x',
    topic: 'Sección fría vs Sección caliente',
    difficulty: 'media',
    question:
      '¿Qué componentes pertenecen a la sección fría y cuáles a la sección caliente de un motor de turbina de gas?',
    options: [
      'Sección fría: cámara de combustión y turbina HP. Sección caliente: admisión y compresor LP.',
      'Sección fría: admisión de aire y compresor(es) (LP/HP). Sección caliente: cámara de combustión, turbinas (HP/LP/PT) y sistema de escape.',
      'Sección fría: únicamente la hélice. Sección caliente: únicamente la AGB.',
      'La sección fría alcanza 400–700 °C en operación normal y la caliente −55 a 150 °C.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 23 (y 26–30): Sección fría = Entrada de aire + Compresor (donde las temperaturas de trabajo permiten materiales ligeros). Sección caliente = Cámaras de combustión + Turbina + Escape (sometida a los gases calientes de combustión).',
    trapBreakdown: [
      'Trampa: invierte sección fría y caliente.',
      'Correcta: delimitación exacta de la Slide 23.',
      'Trampa: hélice y AGB son elementos externos/auxiliares, no la división termodinámica del núcleo.',
      'Trampa: invierte las temperaturas de zona caliente vs zona fría.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 23, 26–30',
  },
  {
    id: 'ata6x7x-q06',
    block: 'ata6x7x',
    topic: 'Arranque neumático en 3 fases',
    difficulty: 'alta',
    question:
      'En el arranque neumático de un motor de turbina mediante Air Turbine Starter montado en la AGB, ¿cuáles son las 3 fuentes posibles de aire y la secuencia lógica de las 3 fases del arranque?',
    options: [
      'Fuentes: batería, RAT y combustible presurizado. Fases: ignición en frío, corte de combustible y engrane de arrancador.',
      'Fuentes: APU, equipo de tierra (ASU) o sangrado cruzado (Cross-bleed) del otro motor. Fases: (1) motoring/arrastre neumático del eje HP (NH) hasta velocidad de encendido, (2) introducción de combustible + ignición (light-up), (3) asistencia hasta velocidad autosostenida con desconexión (cutout) de arrancador e ignición por embrague.',
      'Fuentes: únicamente el propio compresor HP antes de girar. Fases: embanderamiento, reversa y ralentí.',
      'El arrancador neumático queda engranado permanentemente girando a 33.300 rpm durante todo el crucero.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 34 detalla las 3 fuentes neumáticas (APU, Ground Start Supply, Cross-feed), la válvula de control de aire y el arrancador con rotor de turbina, reductora y embrague (clutch) hacia la AGB. En operación en 3 fases: (1) giro neumático inicial (motoring) para flujo de aire, (2) ignición + combustible, (3) aceleración asistida hasta velocidad autosostenida donde se cierra la válvula y desembraga el starter.',
    trapBreakdown: [
      'Trampa: las baterías dan potencia eléctrica, no aire comprimido; la RAT es de emergencia en vuelo.',
      'Correcta: 3 fuentes neumáticas exactas de Slide 34 + secuencia completa de las 3 fases de arranque.',
      'Trampa: un compresor parado no genera aire sangrado para arrancarse a sí mismo.',
      'Trampa: el arrancador lleva un embrague (Clutch, Slide 34) precisamente para desacoplarse tras el arranque (starter cutout).',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slide 34',
  },
  {
    id: 'ata6x7x-q07',
    block: 'ata6x7x',
    topic: 'Instrumentación: ITT/EGT por termopar',
    difficulty: 'trampa',
    question:
      '¿Cómo se mide la temperatura entre turbinas o de gases de escape (ITT / EGT) en el motor y qué materiales forman el sensor según los apuntes?',
    options: [
      'Mediante un termómetro de resistencia de platino (RTD) en la admisión del compresor LP.',
      'Mediante un termopar de doble elemento tipo K (Chromel positivo Ni-Cr / Alumel negativo Ni-Al) situado en los estatores (NGV) de entrada a turbina LP.',
      'Mediante una sonda magnética de impulsos y una rueda fónica.',
      'Mediante un tubo de referencia y desfase torsional en la caja reductora PGB.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 37 especifica el sensor de ITT (T495): termopar de doble elemento (Double Element Thermocouple) montado en la 1ª etapa de estatores de turbina LP, tipo K: polo positivo de Chromel (Ni-Cr) y negativo de Alumel (Ni-Al).',
    trapBreakdown: [
      'Trampa: los RTD/sensores de admisión miden Tinlet (T1.8 / T2), no soportarían la temperatura de turbina.',
      'Correcta: termopar tipo K Chromel/Alumel exacto de la Slide 37.',
      'Trampa: las sondas magnéticas con rueda fónica miden velocidades de rotación (NH, NL, NP).',
      'Trampa: el desfase entre tubo de par y tubo de referencia mide Torque en la PGB.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slide 37',
  },
  {
    id: 'ata6x7x-q08',
    block: 'ata6x7x',
    topic: 'Instrumentación: Medida de Torque y Velocidades (NH/NL/NP)',
    difficulty: 'trampa',
    question:
      '¿Cómo se miden las velocidades de giro (NH, NL, NP) y el Torque en el sistema de planta de potencia turbohélice (PW127G)?',
    options: [
      'NH/NL/NP con termopares Chromel-Alumel; el Torque mediante el flujo másico de aire en el difusor.',
      'NH/NL/NP con sondas magnéticas (pulse pick-up) frente a ruedas fónicas; el Torque midiendo el desfase angular (torsión) entre el Torque Tube elástico y un Reference Tube sin carga mediante dos sensores de torque.',
      'Solo se mide NP en la hélice; NH y NL se calculan indirectamente a partir de la EGT.',
      'El Torque se mide siempre por presión diferencial en la cámara de combustión.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 33, 36 y 38: NH (33.300 rpm = 100%), NL (27.700 rpm = 100%) y NP (20.000/1.200 rpm) se miden con sondas magnéticas de pulsos. El Torque (11.576 lb·ft = 100%) se mide en la PGB mediante el desfase angular entre el Torque Tube sometido a par y un Reference Tube concéntrico descargado.',
    trapBreakdown: [
      'Trampa: los termopares miden temperatura (ITT/EGT), no rpm.',
      'Correcta: sondas magnéticas para rpm y desfase angular entre torque tube y reference tube para Torque.',
      'Trampa: en el PW127G existen sondas magnéticas dedicadas para NH (redundante NH1/NH2), NL y NP.',
      'Trampa: los motores alternativos/algunos reactores miden presión hidráulica de torquímetro (PSI en MVP-50), no presión de cámara de combustión.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 24, 33, 36 y 38',
  },
  {
    id: 'ata6x7x-q09',
    block: 'ata6x7x',
    topic: 'Aceite de motor vs Aceite de hélice',
    difficulty: 'media',
    question:
      '¿Qué diferencia funcional clave distingue al circuito de aceite de la caja reductora/hélice (PGB/RGB) del circuito de aceite básico del motor, y qué garantiza la válvula de derivación (bypass) del filtro?',
    options: [
      'El aceite de hélice solo refrigera el escape; la válvula de bypass detiene el motor si el filtro se obstruye.',
      'Además de lubricar y refrigerar la PGB/RGB y actuar como fluido antihielo de la admisión, el aceite de hélice es el medio hidráulico para variar el paso de pala (fino, grueso, abanderamiento). La válvula de bypass garantiza que la lubricación no se interrumpa si el filtro se colmata.',
      'El aceite de motor actúa el paso de la hélice directamente sin pasar por PCM ni tubo de transferencia.',
      'La válvula de bypass mezcla combustible con aceite en caso de baja presión.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 39–40 y 48–52: El aceite del motor lubrica/refrigera rodamientos y AGB e intercambia calor (ACOC/FCOC). El aceite de la PGB/RGB lubrica los engranajes reductores, deshiela la admisión (en PW127) y es el fluido hidráulico enviado por PCM/PCU a través del tubo de transferencia para controlar el paso de hélice. Si el filtro se obstruye, el bypass abre antes que dejar sin aceite al motor.',
    trapBreakdown: [
      'Trampa: cortar el aceite si se obstruye el filtro destruiría los rodamientos; el bypass deja pasar aceite sin filtrar avisando antes por presión diferencial.',
      'Correcta: recoge las funciones diferenciadoras y el papel crítico de seguridad de la válvula bypass.',
      'Trampa: en la hélice la presión hidráulica de paso llega desde PCM/PCU por el tubo concéntrico de transferencia.',
      'Trampa: nunca se mezcla combustible y aceite; solo intercambian calor en el FCOC sin contacto físico.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 39–40 y 48–52',
  },
  {
    id: 'ata6x7x-q10',
    block: 'ata6x7x',
    topic: 'Neumático interno y sellado de rodamientos',
    difficulty: 'media',
    question:
      'Dentro del sistema neumático interno del motor, ¿cómo evitan los sellos de laberinto o carbono que el aceite de las cámaras de rodamientos escape hacia el flujo principal?',
    options: [
      'Aire de sangrado del compresor a mayor presión (p1 > p0) presuriza el exterior del sello impidiendo la fuga de aceite hacia afuera.',
      'Se aplica vacío en la cámara de combustión para aspirar el aceite hacia el compresor.',
      'Los sellos de laberinto son herméticos al 100% por soldadura continua sin aire presurizado.',
      'Se inyecta fluido hidráulico de la hélice en el sello de laberinto.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 41–42: Una de las 7 funciones del aire interno es el sellado de cámaras de cojinetes: aire presurizado p1 > p0 rodea el sello de laberinto/anillo/carbono empujando el aire hacia dentro del cárter (que luego sale por el respiradero centrífugo) e impidiendo fugas de aceite hacia el flujo de gases.',
    trapBreakdown: [
      'Correcta: principio físico exacto mostrado en la Slide 42 (p1 > p0).',
      'Trampa: el aire fluye hacia el cárter por sobrepresión p1 > p0, no por vacío de cámara de combustión.',
      'Trampa: un sello de laberinto sin contacto entre eje giratorio y estátor necesita aire presurizado de sellado.',
      'Trampa: el aceite hidráulico no sella cámaras de turbina.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 41–42',
  },
  {
    id: 'ata6x7x-q11',
    block: 'ata6x7x',
    topic: 'Control de hélice: Contrapesos, PCM y Gobernador',
    difficulty: 'alta',
    question:
      'En una hélice de velocidad constante con actuador de doble efecto, ¿hacia qué sentido tienden a llevar las palas los contrapesos de tungsteno y qué hace el gobernador cuando aumentan las RPM por encima de la consigna?',
    options: [
      'Los contrapesos llevan hacia paso fino; si suben las RPM, el gobernador reduce el ángulo de paso para acelerar más la hélice.',
      'Los contrapesos de tungsteno asisten hacia paso grueso / abanderamiento (coarse/feather); si suben las RPM por encima de consigna, los contrapesos centrífugos del gobernador mueven la válvula piloto para aumentar el paso (paso más grueso) y frenar las RPM.',
      'Las palas de material compuesto llevan un núcleo de plomo para equilibrado pero carecen de funda de níquel antierosión.',
      'La posición BETA y el abanderamiento se activan automáticamente en crucero por fallo eléctrico.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 49–52: Los contrapesos de tungsteno en la raíz ayudan hacia paso grueso/feather (seguridad). En el gobernador (Slide 50), si NP sube, los flyweights vencen al muelle (speeder spring) y dirigen aceite para aumentar el paso de pala (mayor carga aerodinámica → bajan las RPM al valor consignado).',
    trapBreakdown: [
      'Trampa: reducir el ángulo (paso fino) haría girar aún más rápido a la hélice (embalamiento).',
      'Correcta: contrapesos hacia paso grueso/feather y lógica real del gobernador de velocidad constante.',
      'Trampa: según Slide 47, la pala compuesta lleva Nickel Sheath en el borde de ataque y larguero de grafito; la metálica lleva aluminio + fibra + plomo de equilibrado.',
      'Trampa: el modo BETA es operación en tierra/reversa (en vuelo está protegido por Flight Idle stop / PSLPS).',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 47 y 49–52',
  },
  {
    id: 'ata6x7x-q12',
    block: 'ata6x7x',
    topic: 'FADEC: Alimentación y protecciones',
    difficulty: 'media',
    question:
      '¿Cómo se alimenta eléctricamente el FADEC para garantizar independencia frente a fallos eléctricos del avión y qué elementos controla?',
    options: [
      'Se alimenta únicamente de la Barra Normal AC del avión y solo controla las luces de cabina.',
      'Posee un alternador dedicado movido por el propio motor (PMA) con respaldo de 115 V 400 Hz del avión; controla HMU/FMU, ignición, VBV/VSV/HBV, HPTCC/LPTCC, paso de hélice, reversa y protecciones (sobrevelocidad, surge, TCM, auto-feather).',
      'Funciona únicamente con una batería interna de un solo uso de 5 minutos.',
      'Es un regulador puramente mecánico sin buses ARINC ni sensores digitales.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 53–58: El FADEC dispone de su propio PMA (alternador dedicado en la AGB) y respaldo de 115 V 400 Hz del avión. Gestiona la dosificación de combustible (FMU/FMV), geometrías variables (VBV, VSV, HBV, TBC), control de holguras (HPTCC/LPTCC), coordinación con hélice, auto-abanderamiento y protecciones frente a sobrevelocidad, TCM o fallo de eje.',
    trapBreakdown: [
      'Trampa: si dependiera solo de la red del avión, un fallo eléctrico general apagaría los motores; por eso lleva PMA propio.',
      'Correcta: PMA propio + respaldo avión + lista fiel de actuadores y protecciones de Slides 53–58.',
      'Trampa: lleva alternador continuo (PMA), no batería de 5 minutos.',
      'Trampa: FADEC significa Full Authority Digital Electronic Control e integra buses ARINC y electrónica digital.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 53–58',
  },
  {
    id: 'ata6x7x-q13',
    block: 'ata6x7x',
    topic: 'Inversores de empuje (Reversa, CS 25.933)',
    difficulty: 'media',
    question:
      'Sobre los sistemas de inversión de empuje (reversa, CS 25.933) en turbofanes de alto índice de derivación, ¿qué flujo redirigen las puertas pivotantes / cascadas y por qué exigen múltiples bloqueos independientes?',
    options: [
      'Redirigen exclusivamente el chorro caliente de la turbina hacia adelante y se pueden desplegar libremente en crucero para descender.',
      'Las puertas pivotantes o puertas bloqueadoras + cascadas redirigen el flujo frío del fan (bypass) hacia adelante; exigen bloqueos independientes porque un despliegue no comandado en vuelo puede ser Catastrófico (CS 25.933).',
      'Actúan invirtiendo el sentido de giro del rotor del fan mediante la AGB.',
      'Carecen de control hidráulico y se despliegan por la fuerza del viento relativo al tocar pista.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 59 muestra las puertas pivotantes (A340/CFM56-5C) desviando el flujo de descarga del fan mediante actuadores hidráulicos comandados por ECU→HCU. En vuelo un despliegue asimétrico o no comandado es crítico (CS 25.933), por lo que las arquitecturas exigen múltiples bloqueos independientes y validación tierra/ralentí.',
    trapBreakdown: [
      'Trampa: en alto bypass se revierte el flujo frío del fan (el 80%+ del empuje) y nunca se despliegan en crucero.',
      'Correcta: flujo de fan, accionamiento hidráulico y criticidad normativa de bloqueo en vuelo.',
      'Trampa: un turbofán jamás invierte el sentido de giro mecánico del rotor.',
      'Trampa: son actuadores hidráulicos/eléctricos de alta potencia con bloqueos mecánicos.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 4 y 59',
  },
  {
    id: 'ata6x7x-q14',
    block: 'ata6x7x',
    topic: 'Avisos ECAM / EICAS: Warnings (Rojo) vs Cautions (Ámbar)',
    difficulty: 'trampa',
    question:
      'En los avisos ECAM de planta de potencia vistos en los apuntes (C295/A320), ¿cuál de los siguientes grupos contiene ÚNICAMENTE WARNINGS (en ROJO) y NO Cautions (en ÁMBAR)?',
    options: [
      '1/2 FUEL P, 1/2 EEC, 1/2 FIRE DET, BETA MODE.',
      '1/2 E/FIRE, 1/2 E/OIL P, 1/2 NL OVSP, PROP BRK, AUTFTR.',
      '1/2 E/FIRE, 1/2 FUEL C, 1/2 EPC, APR.',
      '1/2 E/OIL P, BETA UNLK, NEW EXCEEDANCES, IEDS.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 66–68: WARNINGS (rojo) = 1/2 E/FIRE, 1/2 E/OIL P, 1/2 NL OVSP, PROP BRK, AUTFTR (y FIRE rojo en primaria). CAUTIONS (ámbar) = 1/2 FUEL P, 1/2 FUEL C, 1/2 FIRE DET, 1/2 EEC, 1/2 EPC, APR, IEDS, y los avisos BETA MODE / BETA UNLK / BETA OVRD. NEW EXCEEDANCES aparece en verde.',
    trapBreakdown: [
      'Trampa: todos esos (FUEL P, EEC, FIRE DET, BETA MODE) son avisos ÁMBAR (Caution/Primaria), no Warnings rojos.',
      'Correcta: los 5 avisos de Slide 67 marcados exactamente como WARNINGS en rojo.',
      'Trampa: FUEL C, EPC y APR son Cautions en ámbar.',
      'Trampa: BETA UNLK es ámbar y NEW EXCEEDANCES es verde.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slides 66–68',
  },
  {
    id: 'ata6x7x-q15',
    block: 'ata6x7x',
    topic: 'Avisos BETA MODE y detén Flight Idle',
    difficulty: 'media',
    question:
      '¿Qué indican los avisos ámbar `BETA UNLK` y `BETA OVRD` en la indicación primaria de un turbohélice como el C295?',
    options: [
      'BETA UNLK indica fallo del sensor de ángulo de resbalamiento β; BETA OVRD indica exceso de torque.',
      'BETA UNLK indica que la protección del detén de ralentí de vuelo (Flight Idle / FI) está abierta; BETA OVRD indica que la protección del detén FI ha sido desactivada.',
      'BETA UNLK indica que la hélice está abanderada en vuelo y BETA OVRD que la APU está arrancando.',
      'Son avisos rojos de fuego en el motor número 1 y 2.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 66 define textualmente los tres avisos ámbar de modo BETA: `BETA MODE` (operación en modo BETA), `BETA UNLK` (protección detén FI abierta) y `BETA OVRD` (protección detén FI desactivada).',
    trapBreakdown: [
      'Trampa: no tiene relación con el ángulo aerodinámico de resbalamiento β, sino con la gama BETA de paso de hélice en tierra/reversa.',
      'Correcta: definiciones literales de la Slide 66.',
      'Trampa: abanderado es feather; el modo BETA corresponde a paso bajo/negativo tras superar el tope de Flight Idle.',
      'Trampa: el fuego de motor es FIRE / E/FIRE en rojo.',
    ],
    reference: 'SA ATA 6X 7X PWP 2026 — Slide 66',
  },
];
