import { TestQuestion } from '../../types';

export const ATA27_TESTS: TestQuestion[] = [
  {
    id: 'ata27-q01',
    block: 'ata27',
    topic: 'Superficies combinadas y guiñada adversa',
    difficulty: 'trampa',
    question:
      'En un avión con configuración en delta equipado con ELEVONES, y en otro convencional equipado con FLAPERONES, ¿cómo actúa cada superficie?',
    options: [
      'Elevones: deflexión simétrica = balance, asimétrica = cabeceo. Flaperones: simétrica = balance, asimétrica = flap.',
      'Elevones: deflexión simétrica = cabeceo (altura), asimétrica = balance (lateral). Flaperones: asimétrica = control lateral (alerón), simétrica = hipersustentador (flap).',
      'Ambos actúan únicamente de forma asimétrica para compensar la guiñada adversa.',
      'Los elevones sustituyen al timón de dirección y los flaperones sustituyen al THS.',
    ],
    correctIndex: 1,
    explanation:
      'Según ATA 27 Slides 12 y 16: los elevones combinan elevator + aileron (simétrica → cabeceo; asimétrica → balance) y los flaperones combinan flap + aileron (simétrica → flap/hipersustentación; asimétrica → control lateral).',
    trapBreakdown: [
      'Trampa: invierte completamente simétrica vs asimétrica en ambos casos.',
      'Correcta: deflexión simétrica/asimétrica exacta para elevones y flaperones.',
      'Trampa: en deflexión puramente simétrica no producen balance; en el ala delta es cabeceo y en el flaperón es efecto flap.',
      'Trampa: ninguno controla la guiñada directamente como un timón vertical.',
    ],
    reference: 'SA ATA27 — Slides 12 y 16',
  },
  {
    id: 'ata27-q02',
    block: 'ata27',
    topic: 'Spoilers de vuelo y tierra (Sentido de extensión — TRAMPA CLÁSICA)',
    difficulty: 'trampa',
    question:
      'Cuando el piloto manda un giro a la IZQUIERDA (ala izquierda baja, ala derecha sube), ¿en qué ala se extienden los Flight Spoilers, qué ocurre con CL y CD en esa semiala y qué efecto tienen sobre la guiñada?',
    options: [
      'Se extienden en el ala DERECHA (la que sube) aumentando CL y reduciendo CD para ayudar al alerón.',
      'Se extienden en el ala IZQUIERDA (la que baja), disminuyendo CL (↓L) y aumentando CD parásito (↑Dp), SIN generar guiñada adversa (generan guiñada pro-giro).',
      'Se extienden simétricamente en ambas alas como aerofrenos generando guiñada adversa.',
      'Los Ground Spoilers se extienden en vuelo en el ala que baja para aliviar ráfagas.',
    ],
    correctIndex: 1,
    explanation:
      'Trampa clásica de examen: en un viraje, los spoilers de control lateral se extienden en el ala que BAJA (interior del giro, la misma cuyo alerón sube). Reducen la sustentación (↓CL) de esa semiala para hacerla caer y aumentan su resistencia parásita (↑CD), creando un momento de guiñada hacia el interior del giro (NO generan guiñada adversa).',
    trapBreakdown: [
      'Trampa: un spoiler nunca aumenta CL; además, extenderlo en el ala que sube la haría bajar en sentido contrario al mando.',
      'Correcta: ala que baja, ↓CL, ↑CD, sin guiñada adversa.',
      'Trampa: simétricamente actúan como aerofrenos (speedbrakes) en vuelo o lift-dumpers en tierra, no para alabeo.',
      'Trampa: los Ground Spoilers SOLO actúan en deceleración en tierra; los Flight Spoilers hacen las 4 funciones.',
    ],
    reference: 'SA ATA27 — Slides 15–16 y 28–29',
  },
  {
    id: 'ata27-q03',
    block: 'ata27',
    topic: 'Flaps y prevención de asimetrías',
    difficulty: 'trampa',
    question:
      'En el sistema de hipersustentadores (flaps), ¿qué función desempeñan los sensores APPU/SPPU/IPPU/FPPU, el STL y los WTB?',
    options: [
      'El WTB limita el par en el eje central; APPU/FPPU son actuadores hidráulicos de bola.',
      'APPU/SPPU/IPPU/FPPU monitorizan y comparan posición asimétrica/velocidad para detectar discrepancias; el STL (System Torque Limiter) protege la transmisión frente a sobrepar/bloqueo y los WTB (Wing Tip Brakes) bloquean las puntas de ala ante asimetría o runaway.',
      'Los WTB ayudan a aumentar la velocidad de extensión a doble par cuando falla un canal de la PCU.',
      'El STL solo actúa en tierra para bloquear los Ground Spoilers.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 26–27: la comparación redundante entre sensores de posición/velocidad (APPU en puntas de ala, SPPU, IPPU, FPPU en PCU) detiene el sistema si hay asimetría (avisos FLAP ASY / FLAP FAIL). Los STL limitan el par mecánico en la transmisión y los WTB frenan las puntas de ala. Ante fallo de un motor de la PCU funciona a par completo y mitad de velocidad (full torque - half speed).',
    trapBreakdown: [
      'Trampa: invierte STL y WTB y confunde sensores PPU con actuadores.',
      'Correcta: define con precisión cada acrónimo y función según Slides 26–27.',
      'Trampa: ante fallo simple de PCU el sistema va a "full torque – half speed", y los WTB son frenos de bloqueo, no aceleradores.',
      'Trampa: STL = System Torque Limiter del sistema de flaps.',
    ],
    reference: 'SA ATA27 — Slides 26–27',
  },
  {
    id: 'ata27-q04',
    block: 'ata27',
    topic: 'Flap Krüeger vs Slat',
    difficulty: 'trampa',
    question:
      'Compara un dispositivo hipersustentador de borde de ataque tipo Flap Krüeger frente a un Slat. ¿Qué diferencia es CORRECTA?',
    options: [
      'El Krüeger "sopla" la capa límite del extradós y condiciona el perfil en crucero, mientras que el Slat tiene mayor complejidad mecánica y peso.',
      'El Krüeger se despliega del intradós sin condicionar el perfil en configuración limpia/crucero pero tiene mayor complejidad mecánica y peso; el Slat "sopla" la capa límite del extradós, condiciona el perfil en crucero y tiene menor complejidad y peso.',
      'Ambos aumentan enormemente la resistencia aerodinámica y reducen el ángulo de ataque de entrada en pérdida (α_max).',
      'El Krüeger solo se instala en empenajes horizontales y el Slat solo en alas delta.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 23–25: Ambos aumentan CL_max (↓V_stall), retrasan la pérdida (↑α_max), no incrementan significativamente la resistencia y reducen el momento de picado. El Krüeger no condiciona el perfil limpio/crucero pero pesa más y es más complejo mecánicamente; el Slat "sopla" la capa límite, condiciona el perfil de crucero y es más ligero/simple.',
    trapBreakdown: [
      'Trampa: invierte completamente todas las características entre Krüeger y Slat.',
      'Correcta: recoge textualmente la comparativa de las Slides 24–25.',
      'Trampa: aumentan α_max (retrasan la pérdida) y no incrementan resistencia de forma penalizante como los flaps de gran deflexión.',
      'Trampa: ambos son dispositivos de borde de ataque del ala principal (en el A340/B747 conviven en tramos distintos del ala).',
    ],
    reference: 'SA ATA27 — Slides 23–25',
  },
  {
    id: 'ata27-q05',
    block: 'ata27',
    topic: 'SWRS: α_shaker vs α_pusher y variables',
    difficulty: 'trampa',
    question:
      'En un sistema SWRS (Stall Warning and Recovery System), ¿qué relación de ángulos de ataque se cumple y de qué 3 variables explícitas dependen sus umbrales según los apuntes?',
    options: [
      'α_pusher < α_shaker; dependen del número de Mach, tren de aterrizaje y peso del combustible.',
      'α_shaker < α_pusher (primero avisa el shaker y a mayor α actúa el pusher); los umbrales varían con grados de flap, presencia de hielo (AI) y "entry rate" (α̇).',
      'α_shaker = α_pusher; solo dependen de la posición de los spoilers y de la presión estática.',
      'El Stick Pusher vibra la palanca para avisar y el Stick Shaker empuja el morro hacia abajo.',
    ],
    correctIndex: 1,
    explanation:
      'Según Slide 31 y 33: se instala cuando la pérdida natural no cumple CS 25.201–207. Primero actúa el Stick Shaker (aviso por vibración a α_shaker) y, si sigue aumentando el ángulo de ataque, actúa el Stick Pusher (empuja hacia adelante a α_pusher > α_shaker). Ambos umbrales dependen de (°) Flap, existencia de Hielo (AI) y Entry Rate (α̇).',
    trapBreakdown: [
      'Trampa: si α_pusher fuera menor que α_shaker, recuperaría antes de avisar!',
      'Correcta: α_pusher > α_shaker y las 3 variables exactas de la Slide 33.',
      'Trampa: siempre hay margen entre aviso (shaker) y recuperación forzada (pusher).',
      'Trampa: invierte las funciones de Shaker (aviso/vibración) y Pusher (empuje hacia abajo del morro).',
    ],
    reference: 'SA ATA27 — Slides 31–33',
  },
  {
    id: 'ata27-q06',
    block: 'ata27',
    topic: 'Sistemas Reversibles vs Irreversibles (Límites y Trim-Tabs)',
    difficulty: 'trampa',
    question:
      '¿Qué frontera aproximada separa los mandos reversibles de los irreversibles, y por qué NO existen "trim-tabs" aerodinámicos en un sistema de mando irreversible?',
    options: [
      'Frontera ~400 kt y 80.000 kg; los irreversibles sí llevan trim-tabs aerodinámicos en los alerones para anular el momento de charnela en la palanca.',
      'Frontera ~200 kt y 20.000 kg; en un sistema irreversible los actuadores absorben el 100% del momento de charnela y las cargas aerodinámicas NO se transmiten a la cabina, por lo que no sirven trim-tabs aerodinámicos y se necesita restitución artificial de esfuerzos.',
      'Frontera ~100 kt y 5.000 kg; los irreversibles eliminan los actuadores hidráulicos y usan únicamente cables.',
      'No existe ninguna diferencia práctica salvo en la presencia de timón de dirección.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 34 sitúa la frontera en ~200 Knots y 20.000 kg. En sistemas irreversibles (Slides 43–44) los actuadores proporcionan toda la fuerza y no hay retorno de esfuerzos aerodinámicos hacia el piloto: por ello carecen de trim-tabs aerodinámicos (el trimado actúa sobre el sistema de restitución de esfuerzos o el THS) y obligan a instalar un sistema de restitución de esfuerzos (artificial feel).',
    trapBreakdown: [
      'Trampa: los valores de frontera de Slide 34 son 200 kt y 20.000 kg, y los irreversibles NO llevan trim-tabs aerodinámicos.',
      'Correcta: frontera exacta, ausencia de trim-tabs aerodinámicos y necesidad de restitución de esfuerzos.',
      'Trampa: los cables directos sin asistencia son reversibles; los irreversibles llevan actuadores potentes.',
      'Trampa: la diferencia de arquitectura, coste y límites de envolvente es radical.',
    ],
    reference: 'SA ATA27 — Slides 34 y 43–44',
  },
  {
    id: 'ata27-q07',
    block: 'ata27',
    topic: 'Servo-tab vs Trim-tab vs Control Servo',
    difficulty: 'trampa',
    question:
      'En mandos reversibles con asistencia aerodinámica, ¿en qué se diferencia una Aleta de Trim (Trim-tab) de una Servo-aleta (Servo-tab / Balance-tab) y de un Control Servo puro?',
    options: [
      'La Trim-tab reduce dinámicamente el esfuerzo al mover la palanca; la Servo-tab solo actúa en tierra.',
      'La Servo-tab está articulada cinemáticamente a la estructura y deflexiona en sentido opuesto a la superficie para reducir el esfuerzo continuo del piloto; la Trim-tab se ajusta a voluntad del piloto para anular el esfuerzo en un punto de vuelo (F=0); en el Control Servo puro el piloto mueve solo la aleta y la superficie principal flota hasta equilibrio M=0.',
      'La Trim-tab se deflecta siempre en el mismo sentido que la superficie principal para multiplicar la fuerza necesaria en cabina.',
      'En el Control Servo puro la aleta está bloqueada al larguero y el piloto mueve directamente la superficie principal.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 38–39: la Servo-aleta (Balance/Servo tab) reduce los esfuerzos de mando en todo el recorrido mediante varillaje fijo (deflexión opuesta). La Aleta de Trim se comanda desde cabina para equilibrar a F=0 en crucero. En el Control Servo (puro), la palanca actúa únicamente sobre el tab y el momento aerodinámico de este posiciona la superficie principal (equilibrio M=0).',
    trapBreakdown: [
      'Trampa: invierte las funciones y afirma falsamente que el servo-tab solo actúa en tierra.',
      'Correcta: distingue con rigor los tres conceptos de las Slides 38–39.',
      'Trampa: deflectar en el mismo sentido sería un anti-servo tab para aumentar fuerzas, no una trim-tab.',
      'Trampa: en el Control Servo puro el piloto mueve la aleta (tab), no directamente la superficie principal.',
    ],
    reference: 'SA ATA27 — Slides 38–39',
  },
  {
    id: 'ata27-q08',
    block: 'ata27',
    topic: 'Reducción de 3 a 2 circuitos hidráulicos (EHA/EBHA)',
    difficulty: 'media',
    question:
      '¿Qué impacto arquitectónico ha tenido la introducción de actuadores EHA y EBHA en aeronaves modernas como el A380 (5.000 psi) o el A350?',
    options: [
      'Ha obligado a pasar de 2 a 4 circuitos hidráulicos centrales independientes a 1.500 psi.',
      'Ha permitido reducir la red hidráulica central de 3 circuitos (Green/Blue/Yellow, típicos de A320/A340 a 3.000 psi) a 2 circuitos hidráulicos centrales (2H + 2E), manteniendo la disimilaridad y redundancia mediante respaldo eléctrico local.',
      'Ha eliminado completamente cualquier fluido hidráulico incluso dentro de los propios actuadores EHA/EBHA.',
      'Ha sustituido el Fly-by-Wire eléctrico por mandos mecánicos reversibles.',
    ],
    correctIndex: 1,
    explanation:
      'Según SA Hyd&LDG 2025 (Slides 4, 17, 18–20) y ATA 27 (Slides 46–47): los EHA/EBHA proporcionan potencia electrohidrostática autónoma local alimentada eléctricamente (2E), permitiendo reducir los circuitos hidráulicos centrales de 3 (Green/Blue/Yellow) a 2 (2H) y ahorrar peso de tuberías hidráulicas.',
    trapBreakdown: [
      'Trampa: es al revés, pasa de 3 a 2 circuitos centrales y sube presión (5.000 psi en A380).',
      'Correcta: explica el paso de 3H a 2H+2E y el ahorro de peso manteniendo redundancia disimilar.',
      'Trampa: tanto EHA como EBHA siguen usando fluido hidráulico en circuito cerrado local; solo un EMA es puramente electromecánico.',
      'Trampa: los EHA/EBHA potencian el FBW, no vuelven a mandos reversibles.',
    ],
    reference: 'SA Hyd&LDG 2025 (Slides 4, 17, 20) + SA ATA27 (Slides 46–47)',
  },
  {
    id: 'ata27-q09',
    block: 'ata27',
    topic: 'Degradación de leyes Fly-by-Wire (FBW)',
    difficulty: 'media',
    question:
      'En la arquitectura Fly-by-Wire, ¿cuál es la secuencia correcta de degradación de leyes de control y qué superficies quedan disponibles en Mechanical Reversion?',
    options: [
      'Normal Law → Direct Law → Alternate Law → Mechanical Reversion (alerones y elevadores mecánicos).',
      'Normal Law → Alternate Law → Direct Law → Mechanical Reversion (estabilizador horizontal móvil THS y timón de dirección mecánicos).',
      'Alternate Law → Normal Law → Mechanical Reversion → Direct Law.',
      'Normal Law → Mechanical Reversion directa sin leyes intermedias en ningún fallo doble.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 49 y 54: ante la mayoría de fallos dobles (computador, hidráulico, alerones) degrada de Normal Laws a Alternate Laws; ante ciertos fallos triples o dobles no detectados pasa a Direct Laws; ante fallo total final pasa a Mechanical Reversion, donde el piloto controla mecánicamente el THS (cabeceo) y el Rudder (guiñada/balance inducido).',
    trapBreakdown: [
      'Trampa: invierte Alternate y Direct, y en Mechanical Reversion NO hay alerones/elevadores mecánicos sino THS y Rudder.',
      'Correcta: Normal → Alternate → Direct → Mechanical Reversion (THS + Rudder).',
      'Trampa: la ley nominal de operación es Normal Law, no Alternate.',
      'Trampa: los fallos dobles degradan primero a Alternate o Direct, no directamente a Mechanical Reversion.',
    ],
    reference: 'SA ATA27 — Slides 49 y 54',
  },
  {
    id: 'ata27-q10',
    block: 'ata27',
    topic: 'Leyes FBW en Vuelo, Aterrizaje (Flare) y Tierra',
    difficulty: 'trampa',
    question:
      'En Ley Normal (Normal Law) longitudinal de un Airbus FBW según los apuntes, ¿qué parámetro controla el sidestick en Modo Vuelo, en Modo Aterrizaje (Flare) y en Modo Tierra?',
    options: [
      'Modo Vuelo: deflexión directa de elevador | Modo Flare (<50 ft): factor de carga n | Modo Tierra: actitud automática.',
      'Modo Vuelo: factor de carga (n) con auto-trim (+2.5/-1g limpio, +2/0g flaps) | Modo Flare (<50 ft): actitud | Modo Tierra: control directo (con ley VMU / VMCG).',
      'Modo Vuelo: ángulo de ataque constante | Modo Flare (<200 ft): velocidad vertical | Modo Tierra: control de factor de carga.',
      'Modo Vuelo: actitud constante sin protecciones | Modo Flare: control directo sin protección α_max.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 51–53: En Modo Vuelo, el sidestick manda factor de carga n (+2.5/-1g limpio, +2/0g flaps) con compensación automática y las 5 protecciones. Por debajo de 50 ft (Modo Flare/Aterrizaje) pasa a control de Actitud (manteniendo protecciones de n, α_max y actitud). En Modo Tierra pasa a Control Directo con protecciones VMU (longitudinal) y VMCG (lateral/direccional).',
    trapBreakdown: [
      'Trampa: mezcla los modos completamente.',
      'Correcta: Vuelo (n + auto-trim), Flare <50 ft (actitud) y Tierra (control directo + VMU/VMCG).',
      'Trampa: en vuelo longitudinal la demanda es factor de carga n, no α constante, y Flare entra a <50 ft.',
      'Trampa: en Modo Vuelo operan las 5 protecciones de envolvente y en Flare se mantienen protecciones clave.',
    ],
    reference: 'SA ATA27 — Slides 50–53',
  },
  {
    id: 'ata27-q11',
    block: 'ata27',
    topic: 'Computadores FBW y redundancia (PRIM / SEC)',
    difficulty: 'media',
    question:
      'En la arquitectura FBW de transporte pesado mostrada en los apuntes (tipo A330/A340), ¿qué computadores gobiernan las superficies primarias y cómo se reparten los 3 circuitos hidráulicos (G, B, Y)?',
    options: [
      '3 PRIM y 2 SEC; cada superficie crítica (elevadores, timón, THS, spoilers) recibe alimentación de distintos computadores y al menos dos circuitos hidráulicos diferentes (el timón los 3: G, B, Y).',
      '1 único computador central FBW conectado únicamente al circuito Verde para simplificar la certificación.',
      '2 PRIM alimentando solo spoilers y 3 SEC solo para el THS.',
      'No hay segregación de circuitos hidráulicos: Green y Yellow actúan siempre sobre el mismo único actuador.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 54–55 muestran 3 computadores PRIM (P1, P2, P3) y 2 SEC (S1, S2) repartidos entre circuitos Green, Blue y Yellow (ej. Elevador izq. B+G, der. G+Y; Rudder G+B+Y; THS motores hidráulicos B+Y y eléctricos P1-P3; Spoilers 1-6 repartidos Y/G/B).',
    trapBreakdown: [
      'Correcta: 3 PRIM + 2 SEC con segregación hidráulica G/B/Y en todas las superficies.',
      'Trampa: un único computador violaría CS 25.1309 (no single failure).',
      'Trampa: PRIM y SEC se distribuyen como primarios/secundarios a través de las superficies, no uno solo para spoilers y otro para THS.',
      'Trampa: la segregación de circuitos hidráulicos es principio básico de seguridad.',
    ],
    reference: 'SA ATA27 — Slides 54–55',
  },
  {
    id: 'ata27-q12',
    block: 'ata27',
    topic: 'CS 25.143-149: Tabla de fuerzas máximas del piloto',
    difficulty: 'trampa',
    question:
      'Según CS 25.143 (actuación breve y prolongada), ¿cuáles son los límites de fuerza máxima del piloto en CABECEO, BALANCE y GUIÑADA (en libras)?',
    options: [
      'Actuación prolongada: 75 lb cabeceo, 50 lb balance, 150 lb guiñada.',
      'Actuación breve: Cabeceo 75 lb (dos manos) / 50 lb (una mano), Balance 50 lb (dos manos) / 25 lb (una mano), Guiñada 150 lb. Actuación prolongada: Cabeceo 10 lb, Balance 5 lb, Guiñada 20 lb.',
      'Actuación breve: Cabeceo 25 lb, Balance 10 lb, Guiñada 50 lb. Prolongada: 0 lb en todos los ejes.',
      'Solo existen límites en guiñada (200 lb) porque cabeceo y balance son siempre irreversibles.',
    ],
    correctIndex: 1,
    explanation:
      'En CS 25.143 los valores límite son: Actuación breve = Cabeceo 75/50 lb, Balance 50/25 lb, Guiñada 150 lb; Actuación prolongada = Cabeceo 10 lb, Balance 5 lb, Guiñada 20 lb. (Ojo: en la Slide 58 de apuntes hay una errata tipográfica en los asteriscos * y ** entre una y dos manos; físicamente dos manos ejercen más fuerza: 75/50 lb, y una mano 50/25 lb).',
    trapBreakdown: [
      'Trampa: 75/50/150 lb son los máximos de actuación BREVE, no prolongada.',
      'Correcta: valores exactos en los 3 ejes para breve y prolongada.',
      'Trampa: cifras inventadas; la actuación prolongada admite 10, 5 y 20 lb.',
      'Trampa: CS 25.143 aplica a todos los aviones grandes CS-25 y fija límites para los 3 ejes.',
    ],
    reference: 'SA ATA27 — Slide 58 (CS 25.143–149)',
  },
  {
    id: 'ata27-q13',
    block: 'ata27',
    topic: 'CS 25.391-459: Limitadores de mando',
    difficulty: 'trampa',
    question:
      '¿Qué requisito estructural fundamental establece CS 25.391–459 sobre los sistemas limitadores de mando respecto a la fuerza máxima del piloto?',
    options: [
      'La fuerza que soportan los limitadores debe ser SIEMPRE MENOR que la fuerza máxima que puede aplicar el piloto, para que cedan antes de dañar al piloto.',
      'La fuerza de diseño y resistencia del sistema limitador debe garantizar que el limitador soporte las cargas; en los apuntes (Slide 61) se exige textualmente "Fuerza sistemas limitadores < Fuerza max. Pilotos" para dimensionar las cargas máximas introducidas al mando.',
      'Las fuerzas estructurales de las charnelas se calculan asumiendo fuerza nula del piloto.',
      'Los sistemas limitadores solo aplican a los flaps (CS 25.345) y nunca al timón de dirección.',
    ],
    correctIndex: 1,
    explanation:
      'En la Slide 61 (CS 25.391–459) aparece textualmente: "Fuerza sistemas limitadores < Fuerza max. Pilotos" junto con la especificación de fuerzas máximas de pilotos y condiciones asimétricas (los limitadores acotan la fuerza/recorrido por debajo del máximo que el piloto aplicaría, reduciendo las cargas estructurales de diseño; p. ej. Rudder Travel Limiter).',
    trapBreakdown: [
      'Trampa: no es para "ceder antes de dañar al piloto", sino para acotar la carga transmitida a la cadena de mando y estructura.',
      'Correcta: recoge el criterio literal de la Slide 61 sobre cargas estructurales y limitadores.',
      'Trampa: las charnelas deben resistir las cargas máximas especificadas de piloto/actuador y condiciones asimétricas.',
      'Trampa: el ejemplo clásico de limitador en ATA 27 es precisamente el Rudder Travel Limiter (Slide 41).',
    ],
    reference: 'SA ATA27 — Slides 41 y 61',
  },
  {
    id: 'ata27-q14',
    block: 'ata27',
    topic: 'CS 25.161-181: Trim y Estabilidad Estática',
    difficulty: 'media',
    question:
      'De acuerdo con CS 25.171–181 (Estabilidad estática longitudinal), si se suelta la palanca tras una perturbación desde la velocidad de trimado V_TRIM, ¿en qué banda debe regresar la velocidad y qué gradiente mínimo de fuerza debe existir?',
    options: [
      'Debe volver a V_TRIM ± 10% (0,1·V_TRIM) con un gradiente mínimo F > 1 lb / 6 Knots.',
      'Debe volver a V_TRIM ± 50% sin gradiente mínimo de fuerza en cabina.',
      'La fuerza de empuje debe aumentar velocidad disminuyendo el gradiente a cero.',
      'Solo se exige estabilidad direccional y lateral, no longitudinal.',
    ],
    correctIndex: 0,
    explanation:
      'Slide 60 (CS 25.171–181): empujar la palanca aumenta V, tirar disminuye V; al soltar (stick-free), la velocidad debe retornar dentro de V_TRIM ± 0,1·V_TRIM y la curva F(V) debe tener pendiente mínima F > 1 lb por cada 6 nudos.',
    trapBreakdown: [
      'Correcta: valores exactos de la gráfica de Slide 60 (±0,1 V_TRIM y >1 lb / 6 kt).',
      'Trampa: ±50% es excesivo y sí hay pendiente mínima obligatoria.',
      'Trampa: un gradiente cero (estabilidad neutra) no cumple CS 25.173/175.',
      'Trampa: CS 25.171–181 exige estabilidad estática longitudinal, direccional y lateral.',
    ],
    reference: 'SA ATA27 — Slide 60',
  },
  {
    id: 'ata27-q15',
    block: 'ata27',
    topic: 'Actuador EBHA (Modo Normal vs Respaldo)',
    difficulty: 'media',
    question:
      '¿Cómo opera un actuador EBHA (Electrical Backup Hydraulic Actuator) en modo normal y qué ocurre cuando pierde su alimentación hidráulica central o su señal de control primaria?',
    options: [
      'En modo normal usa su bomba eléctrica interna; en fallo pasa a modo hidráulico central.',
      'En modo normal actúa como servoactuador hidráulico convencional (señal primaria → servoválvula → bloque hidráulico alimentado por circuito central); ante pérdida hidráulica central o de señal primaria conmuta a modo EHA (señal secundaria → electrónica → motor eléctrico → bomba bidireccional → bloque hidráulico + acumulador).',
      'Es un actuador puramente electromecánico sin aceite que usa un husillo de bolas en ambos modos.',
      'Cuando pierde hidráulica central se bloquea rígidamente impidiendo el movimiento de la superficie.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 47 de ATA 27 muestra las dos ramas integradas sobre el bloque hidráulico y el cilindro del EBHA: rama hidráulica convencional (Normal: señal primaria + servoválvula + suministro central) y rama EHA de respaldo (señal secundaria + electrónica + motor eléctrico + bomba bidireccional + acumulador).',
    trapBreakdown: [
      'Trampa: invierte el modo normal (hidráulico central) y el modo backup (EHA eléctrico).',
      'Correcta: describe con exactitud los dos modos y los componentes de la Slide 47.',
      'Trampa: el actuador sin aceite de husillo es un EMA, no un EBHA.',
      'Trampa: precisamente existe el modo EHA para seguir actuando la superficie cuando falta el circuito hidráulico central.',
    ],
    reference: 'SA ATA27 — Slide 47',
  },
  {
    id: 'ata27-q16',
    block: 'ata27',
    topic: 'Rudder Booster y Rudder Travel Limiter',
    difficulty: 'media',
    question:
      '¿Cuál es la diferencia funcional entre el Rudder Travel Limiter (RTL) y el Rudder Booster en un avión turbohélice reversible (ej. C295)?',
    options: [
      'El RTL aumenta el recorrido del timón a alta velocidad y el Rudder Booster lo limita tras un fallo de motor.',
      'El RTL limita mecánicamente el ángulo máximo de deflexión del timón conforme aumenta la velocidad V (F(V)) para proteger la estructura; el Rudder Booster da asistencia neumática temporal al pedal tras un fallo de motor.',
      'Ambos son computadores digitales del Fly-by-Wire del A380.',
      'El Rudder Booster actúa en cabeceo para evitar la entrada en pérdida.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 41–42: A alta velocidad (V↑), el RTL (ARTCU + actuador) reduce los topes de recorrido del timón por limitación estructural. En baja velocidad ante fallo de motor (asimetria de empuje, F_pedal↑), el Rudder Booster asiste temporalmente al piloto mediante aire sangrado de los motores y actuador neumático.',
    trapBreakdown: [
      'Trampa: invierte sus funciones.',
      'Correcta: RTL = protección estructural limitando deflexión con V↑; Rudder Booster = asistencia neumática ante fallo de motor.',
      'Trampa: pertenecen a sistemas de mando reversibles/mecánicos convencionales.',
      'Trampa: el Rudder Booster actúa sobre el timón de dirección (guiñada), no sobre el cabeceo.',
    ],
    reference: 'SA ATA27 — Slides 41–42',
  },
  {
    id: 'ata27-q17',
    block: 'ata27',
    topic: 'CS 25.651-703: Diseño y fallos en mandos',
    difficulty: 'media',
    question:
      '¿Qué requisito de diseño fundamental impone CS 25.651–657 y 671–703 sobre el ensamblaje y los fallos de un sistema de mandos de vuelo?',
    options: [
      'Minimizar la posibilidad de montaje erróneo (fool-proofing), ausencia de interferencias en los extremos de recorrido y garantizar el control continuado tras bloqueo (jam) o embalamiento (runaway).',
      'Permitir que los cables de cabeceo y balance sean idénticos e intercambiables para ahorrar costes.',
      'Eliminar las indicaciones de posición de flap y trim en cabina para reducir la carga visual.',
      'Exigir que cualquier bloqueo simple provoque desconexión completa del estabilizador.',
    ],
    correctIndex: 0,
    explanation:
      'Slide 62 recoge explícitamente los requisitos de CS 25.651–657, 671–703: pruebas de carga, ausencia de interferencias en topes, diseño que minimice el montaje erróneo (conectores/terminales asimétricos), control continuado tras fallo (jam/bloqueo, runaway) e indicaciones en cabina (flap, trim).',
    trapBreakdown: [
      'Correcta: recoge todos los puntos de CS 25.651–703 vistos en la Slide 62.',
      'Trampa: hacerlos intercambiables causaría montaje erróneo (cables cruzados); debe evitarse por diseño.',
      'Trampa: las indicaciones de flap y trim en cabina son obligatorias.',
      'Trampa: tras un fallo simple (jam/runaway) debe mantenerse control continuado seguro del avión.',
    ],
    reference: 'SA ATA27 — Slide 62',
  },
];
