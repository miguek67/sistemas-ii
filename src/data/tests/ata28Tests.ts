import { TestQuestion } from '../../types';

export const ATA28_TESTS: TestQuestion[] = [
  {
    id: 'ata28-q01',
    block: 'ata28',
    topic: 'Capítulos ATA 28, 47 y 48',
    difficulty: 'trampa',
    question:
      'Relaciona correctamente los capítulos y subcapítulos del sistema de combustible:',
    options: [
      'ATA 28-30: Indicación; ATA 28-40: Vaciado (Jettison); ATA 47: AAR; ATA 48: OBIGGS.',
      'ATA 28-30: Vaciado (Fuel Dump/Jettison); ATA 28-40: Indicación; ATA 47: Inertización (OBIGGS); ATA 48: Reabastecimiento en vuelo (AAR).',
      'ATA 28-10: Distribución; ATA 28-20: Almacenamiento; ATA 47: Venteo NACA; ATA 48: Jettison.',
      'ATA 28-30: Almacenamiento; ATA 28-40: Transferencia; ATA 47: Combustible APU; ATA 48: OBIGGS.',
    ],
    correctIndex: 1,
    explanation:
      'Según Slide 3 de ATA 28: 28-10 Almacenamiento, 28-20 Distribución, 28-30 Vaciado (Jettison), 28-40 Indicación, ATA 47 Inerting (OBIGGS) y ATA 48 Air To Air Refuelling (AAR).',
    trapBreakdown: [
      'Trampa: invierte 28-30 con 28-40 y también invierte ATA 47 con ATA 48.',
      'Correcta: coincide 100% con la tabla oficial de capítulos de la Slide 3.',
      'Trampa: invierte 28-10 (Almacenamiento) y 28-20 (Distribución), además de confundir 47 y 48.',
      'Trampa: asignación errónea de subcapítulos.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slide 3',
  },
  {
    id: 'ata28-q02',
    block: 'ata28',
    topic: 'AAR vs Fuel Jettison (Trampa clásica)',
    difficulty: 'trampa',
    question:
      '¿Cuál de las siguientes afirmaciones sobre el Reabastecimiento en Vuelo (AAR, ATA 48) y el Vaciado rápido de combustible en vuelo (Jettison, ATA 28-30) es CORRECTA?',
    options: [
      'Tanto el AAR como el Jettison son sistemas exclusivos de aviones militares.',
      'El Jettison es exclusivo de aviones militares, mientras que el AAR se instala en comerciales de largo radio.',
      'El AAR es exclusivo de aeronaves militares, mientras que el Fuel Jettison NO es exclusivo militar (también se exige en grandes aviones civiles según prestaciones, CS 25.1161 / 25.1001).',
      'Ninguno de los dos está regulado ni citado en el ámbito civil CS-25.',
    ],
    correctIndex: 2,
    explanation:
      'Es una de las trampas más repetidas del examen: el AAR (ATA 48) se define explícitamente en los apuntes como exclusivo de aviones militares; en cambio, el Jettison (ATA 28-30) NO es exclusivo militar y aparece en grandes aviones comerciales como el B747 cuando la diferencia entre MTOW y MLW lo exige (CS 25.1161 / 25.1001).',
    trapBreakdown: [
      'Trampa: el Jettison es habitual en grandes aeronaves civiles (B747, A340, A380, etc.).',
      'Trampa: es exactamente al revés.',
      'Correcta: AAR = exclusivo militar; Jettison = civil (según actuaciones) y militar.',
      'Trampa: el Jettison sí está regulado en CS 25.1001 / 25.1161.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 6, 7, 34, 37 y 40',
  },
  {
    id: 'ata28-q03',
    block: 'ata28',
    topic: 'Normativa CS-25: Expansión, Interconexión y Bombas',
    difficulty: 'trampa',
    question:
      'Según la normativa CS-25 del sistema de combustible, ¿qué porcentaje mínimo de espacio de expansión térmica exige CS 25.969 y qué requiere CS 25.991 respecto a las bombas?',
    options: [
      'Expansión mínima del 5%; CS 25.991 prohíbe bombas sumergidas eléctricas y exige solo bombas mecánicas.',
      'Expansión mínima del 2%; CS 25.991 exige medios para hacer bypass a cada bomba de desplazamiento positivo del motor y disponer de bombas de emergencia inmediatas tras fallo de cualquier bomba principal.',
      'Expansión mínima del 10%; CS 25.991 regula exclusivamente las bombas de trasvase de la APU.',
      'Expansión mínima del 2% solo en depósitos flexibles; CS 25.991 regula la protección frente a rayos.',
    ],
    correctIndex: 1,
    explanation:
      'CS 25.969 exige un espacio de expansión térmica mínimo del 2% del volumen del depósito. CS 25.991 obliga a prever un bypass para cada bomba de desplazamiento positivo aprobada como parte del motor (25.991(a)) y contar con bombas de emergencia o otra principal que alimente de inmediato si falla una bomba principal (25.991(b)).',
    trapBreakdown: [
      'Trampa: el mínimo reglamentario es 2% (no 5%), y las bombas booster sumergidas son estándar.',
      'Correcta: 2% (CS 25.969) + bypass de bomba volumétrica + bomba de emergencia inmediata (CS 25.991).',
      'Trampa: el sistema de combustible de la APU se regula en CS 25J951 a 25J997.',
      'Trampa: el 2% aplica a los tanques de combustible en general y la protección contra rayos es CS 25.954.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 5–7',
  },
  {
    id: 'ata28-q04',
    block: 'ata28',
    topic: 'Normativa CS-25 Combustible (Artículos clave)',
    difficulty: 'alta',
    question:
      'Empareja correctamente el requisito CS-25 con su objeto: CS 25.953, CS 25.957, CS 25.961 y CS 25.981.',
    options: [
      '25.953: rayos | 25.957: climas cálidos | 25.961: sobrellenado entre tanques | 25.981: combustible no utilizable.',
      '25.953: independencia entre motores | 25.957: flujo entre tanques interconectados (evitar sobrellenado estructural) | 25.961: operación en climas cálidos (vapor lock) | 25.981: prevención de fuentes de ignición e inflamabilidad.',
      '25.953: shutoff | 25.957: jettison | 25.961: instalación de tanques | 25.981: sistema APU.',
      '25.953: independencia | 25.957: expansión 2% | 25.961: combustión en cámara | 25.981: rayos.',
    ],
    correctIndex: 1,
    explanation:
      'CS 25.953 = independencia de alimentación por motor; CS 25.957 = venteo/trasvase entre tanques interconectados sin daño estructural por sobrellenado; CS 25.961 = operación en climas cálidos (evitar burbujas/vapor lock); CS 25.981 = prevención de fuentes de ignición y reducción de inflamabilidad (CRÍTICO).',
    trapBreakdown: [
      'Trampa: mezcla todos los artículos (rayos es 25.954; combustible no utilizable es 25.959).',
      'Correcta: cada uno de los cuatro artículos está definido con exactitud.',
      'Trampa: shutoff es 25.1189, jettison es 25.1161, instalación de tanques es 25.967 y APU es 25J951-997.',
      'Trampa: expansión 2% es 25.969 y rayos 25.954.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 4–7',
  },
  {
    id: 'ata28-q05',
    block: 'ata28',
    topic: 'Tipos de depósitos (Integral vs Flexible vs Rígido)',
    difficulty: 'media',
    question:
      '¿Qué ventaja estructural clave aporta el depósito INTEGRAL en las alas de aviones comerciales frente a los depósitos rígidos o flexibles (bladders)?',
    options: [
      'Permite sustituir fácilmente el depósito completo como una unidad extraíble sin sellantes.',
      'No añade peso de estructura independiente del tanque y el peso del combustible alojado en el ala alivia el momento flector de la sustentación (alivio de flexión alar).',
      'Elimina por completo la necesidad de drenaje de agua y recubrimientos anticorrosión.',
      'Evita el riesgo de microporosidad o grietas al estar fabricado en elastómero vulcanizado.',
    ],
    correctIndex: 1,
    explanation:
      'En los depósitos integrales la propia estructura alar sellada forma el tanque: no hay peso muerto de contenedor adicional y la distribución de masa de combustible a lo largo de la envergadura reduce el momento flector en la raíz del ala en vuelo (Slide 18). Sus contras son la exigencia de sellado y la difícil reparación.',
    trapBreakdown: [
      'Trampa: eso es propio de depósitos rígidos o flexibles; los integrales forman parte de la estructura primaria y son difíciles de reparar.',
      'Correcta: doble ventaja exacta citada en Slides 16 y 18.',
      'Trampa: los integrales requieren sellantes, recubrimientos anticorrosión/antibacterianos y válvulas de drenaje.',
      'Trampa: los de elastómero con riesgo de microporosidad/agrietamiento en mantenimiento son los flexibles (Slide 15).',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 14–18',
  },
  {
    id: 'ata28-q06',
    block: 'ata28',
    topic: 'Corrosión biológica (Cladosporium Resinae)',
    difficulty: 'trampa',
    question:
      '¿Cuál es la causa y los efectos de la corrosión biológica por el hongo *Cladosporium Resinae* en los depósitos de combustible, y cómo se mitiga?',
    options: [
      'Crece en ausencia total de agua cuando el queroseno está muy frío; provoca congelación de filtros y se mitiga calentando el tanque con aire sangrado.',
      'Prolifera en la interfase agua-combustible; produce ácidos y oxígeno, destruye sellantes y degrada aditivos. Se mitiga drenando agua del sumidero, limpieza y biocidas.',
      'Ataca únicamente a depósitos flexibles de aviación general produciendo nitrógeno gaseoso; se mitiga con el sistema OBIGGS.',
      'Es una reacción galvánica entre el aluminio alar y el bronce de las bombas sumergidas; se mitiga con ánodos de sacrificio.',
    ],
    correctIndex: 1,
    explanation:
      'El hongo/bacteria *Cladosporium Resinae* requiere agua libre acumulada en el fondo del tanque. Según Slide 19, sus 4 efectos son: producción de ácidos, producción de oxígeno, destrucción de sellantes y degradación de aditivos. Mitigación: drenaje de agua, limpieza y biocidas.',
    trapBreakdown: [
      'Trampa: necesita agua líquida para crecer (en la interfase agua-fuel), no frío extremo.',
      'Correcta: recoge los 4 efectos exactos y las 3 medidas de mitigación de la Slide 19.',
      'Trampa: afecta críticamente a depósitos integrales con sellantes y produce O2/ácidos, no N2.',
      'Trampa: es corrosión microbiológica, no corrosión galvánica bimetálica.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slide 19',
  },
  {
    id: 'ata28-q07',
    block: 'ata28',
    topic: 'Bombas eyectoras / de trasvase (Efecto Venturi)',
    difficulty: 'trampa',
    question:
      '¿Cómo funciona una bomba de trasvase/recuperadora por efecto Venturi (jet/ejector pump) en el sistema de combustible?',
    options: [
      'Un motor eléctrico sumergido acciona un rodete centrífugo que impulsa el fuel desde el colector al depósito exterior.',
      'Combustible a alta presión procedente de las bombas sumergidas (flujo motriz) pasa por una tobera y un Venturi generando succión que arrastra combustible de la zona de recogida hacia el difusor de salida, sin partes móviles.',
      'Utiliza aire sangrado del motor directamente mezclado con el combustible líquido dentro del tanque.',
      'Funciona únicamente en tierra durante el repostaje por gravedad.',
    ],
    correctIndex: 1,
    explanation:
      'En la Slide 25 se muestra el esquema exacto: combustible motriz de las bombas sumergidas entra a una tobera, acelera en el Venturi del eyector creando depresión en la tubería de succión, arrastra el fuel y desacelera en el difusor hacia el depósito colector. No tiene motor eléctrico ni partes móviles.',
    trapBreakdown: [
      'Trampa: eso describe una bomba centrífuga eléctrica sumergida (booster), no una bomba eyectora Venturi.',
      'Correcta: flujo motriz de las booster + tobera + Venturi + succión + difusor, sin piezas móviles.',
      'Trampa: inyectar aire sangrado directo en combustible líquido crearía riesgo de explosión/cavitación; el eyector usa combustible motriz.',
      'Trampa: opera en vuelo mientras funcionen las bombas sumergidas (booster) que aportan el flujo motriz.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 25 y 38',
  },
  {
    id: 'ata28-q08',
    block: 'ata28',
    topic: 'Alimentación de motor y bombas booster',
    difficulty: 'media',
    question:
      'En un sistema típico de combustible hacia el motor, ¿cuántas bombas sumergidas (booster) suelen instalarse por motor, qué válvulas lleva cada una a su salida y qué ocurre si fallan todas las booster de ese depósito?',
    options: [
      '1 bomba booster sin antirretorno; el motor se apaga instantáneamente porque la bomba mecánica del motor no puede succionar.',
      'Normalmente 2 bombas sumergidas (Normal y Emergencia) con sendas válvulas antirretorno a su salida; si fallan, se puede alimentar por cross-feed desde el otro ala o mediante la bomba propia del motor (succión/bypass según diseño).',
      '3 bombas en serie; si falla una, se interrumpe el flujo porque no llevan válvula de bypass.',
      '2 bombas accionadas por aire sangrado; si fallan, el tanque nodriza cierra automáticamente sus válvulas de clapeta.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 25 y Slide 38 muestran 2 bombas booster eléctricas en paralelo en cada depósito colector (Normal y Emergencia, cumpliendo CS 25.991(b)), cada una con su válvula antirretorno (check valve) para evitar recirculación inversa si una falla. Además existe cross-feed y la bomba propia del motor (EDP).',
    trapBreakdown: [
      'Trampa: CS 25.991(b) exige redundancia inmediata; con 1 sola bomba no cumpliría, y las booster siempre llevan antirretorno.',
      'Correcta: 2 booster en paralelo + antirretorno individual + cross-feed / succión por EDP.',
      'Trampa: van en paralelo, no en serie.',
      'Trampa: las booster son eléctricas sumergidas; las clapetas son pasivas (gravedad/inercia hacia el colector).',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 24–25 y 38',
  },
  {
    id: 'ata28-q09',
    block: 'ata28',
    topic: 'Válvulas de clapeta (Flapper valves) y Nodriza',
    difficulty: 'media',
    question:
      '¿Cuál es la función de las válvulas de clapeta (charnela / flapper valves) situadas en las costillas entre los depósitos exteriores, interiores y el depósito nodriza (collector tank)?',
    options: [
      'Impedir que las bombas sumergidas se queden sin combustible permitiendo el flujo en un solo sentido hacia el depósito nodriza e impidiendo el retorno hacia las puntas de ala en virajes o aceleraciones.',
      'Regular la sobrepresión térmica del depósito durante el ascenso en crucero.',
      'Cortar el suministro de combustible al motor en caso de incendio (Fire Shutoff Valve).',
      'Permitir el vaciado rápido (Jettison) desde el depósito central.',
    ],
    correctIndex: 0,
    explanation:
      'Las válvulas de clapeta/charnela son compuertas unidireccionales mecánicas en las costillas del ala: dejan pasar el combustible hacia adentro (hacia el depósito nodriza/colector donde están las booster) y se cierran si el fuel intenta volver hacia afuera en maniobras, asegurando que las bombas queden sumergidas.',
    trapBreakdown: [
      'Correcta: flujo unidireccional hacia el colector/nodriza para evitar descebado de las booster en maniobras.',
      'Trampa: la regulación de presión la hace el sistema de ventilación (surge tank + NACA + válvulas de sobrepresión).',
      'Trampa: el corte al motor lo hace la Engine S.O.V. / Spar Valve (CS 25.1189).',
      'Trampa: el jettison usa bombas y válvulas motorizadas de vaciado hacia boquillas en punta de ala.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 26 y 38',
  },
  {
    id: 'ata28-q10',
    block: 'ata28',
    topic: 'Ventilación y Surge Tank',
    difficulty: 'media',
    question:
      '¿Para qué sirve el sistema de ventilación (toma NACA, surge tank, float vent valves y flame arrestor) en los depósitos de combustible?',
    options: [
      'Para inyectar nitrógeno puro al 99% procedente de botellas a alta presión.',
      'Para reemplazar con aire el combustible consumido y evitar sobrepresiones (repostaje a presión/ascenso) o depresiones excesivas (descenso), bloqueando además la propagación de llamas desde el exterior.',
      'Para impulsar el combustible del depósito central hacia los motores sin bombas.',
      'Para enfriar el aceite hidráulico mediante intercambio de calor en el surge tank.',
    ],
    correctIndex: 1,
    explanation:
      'Según Slides 28–29, la ventilación iguala presiones (entra aire al consumir combustible o descender, sale al ascender o repostar). El Vent Surge Tank recoge eventuales desbordamientos (que recupera una bomba eyectora), las Float Vent Valves cierran el paso a líquido, la toma NACA mantiene ligera presión positiva y el Flame Arrestor impide entrada de llama.',
    trapBreakdown: [
      'Trampa: eso es el sistema OBIGGS (ATA 47), no la ventilación atmosférica.',
      'Correcta: equilibra presiones en consumo/ascenso/descenso/repostaje e incluye protección frente a llama e hielo.',
      'Trampa: la toma NACA no tiene presión para alimentar motores; solo presuriza levemente los tanques.',
      'Trampa: el intercambio de calor se realiza en el FCOC/Fuel Heater, no en el surge tank.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 28–29',
  },
  {
    id: 'ata28-q11',
    block: 'ata28',
    topic: 'Sistema de Inertización OBIGGS (ATA 47)',
    difficulty: 'trampa',
    question:
      '¿Cuál es el principio de funcionamiento del OBIGGS (ATA 47) basado en separación de aire sangrado y cuál es su objetivo normativo?',
    options: [
      'Enfría el aire sangrado para licuar el oxígeno y enviarlo a los tanques, cumpliendo CS 25.959.',
      'Hace pasar aire sangrado por una membrana de fibra hueca (ASM) que deja permear O2, CO2 y H2O al exterior y envía aire enriquecido en nitrógeno (~95% N2) a los depósitos, reduciendo la inflamabilidad según CS 25.981.',
      'Mezcla halón gaseoso de extinción con el queroseno para elevar su punto de destello.',
      'Inyecta CO2 del sistema de extinción de bodega en el depósito central durante todo el vuelo.',
    ],
    correctIndex: 1,
    explanation:
      'La Slide 30 muestra el separador de membrana donde entra aire sangrado (Bleed Air), permeando O2, CO2 y H2O al venteo y quedando un flujo rico en N2 (NEA, ~95% N2) hacia los tanques para mantener la concentración de oxígeno por debajo del límite de inflamabilidad (CS 25.981). La alternativa son botellas de N2 a bordo.',
    trapBreakdown: [
      'Trampa: enviar oxígeno a los tanques causaría una explosión segura; se busca eliminar el O2.',
      'Correcta: membrana de separación de nitrógeno (ASM) generando NEA para reducir inflamabilidad (CS 25.981).',
      'Trampa: el halón es para extinción de incendios (ATA 26), nunca para inertizar continuamente tanques.',
      'Trampa: no se usa CO2 de bodega.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 7 y 30',
  },
  {
    id: 'ata28-q12',
    block: 'ata28',
    topic: 'AAR (ATA 48): Pértiga vs Receptáculo y Fusible',
    difficulty: 'media',
    question:
      'En el sistema AAR (ATA 48), ¿qué tres configuraciones de aeronave receptora existen y qué función tiene el fusible de 1.316 lb en la sonda?',
    options: [
      'Receptáculo sin pértiga (Flying Boom), pértiga retráctil y pértiga no retráctil (Probe & Drogue); el fusible mecánico es un punto débil calibrado para romperse ante sobrecargas y proteger la estructura del avión.',
      'Solo existen sondas retráctiles; el fusible de 1.316 lb es un disyuntor eléctrico de 28 V DC.',
      'Flying Boom para helicópteros y Probe & Drogue exclusivamente para bombarderos pesados; el fusible corta el flujo por sobrepresión a 1.316 psi.',
      'Toma ventral, toma dorsal y toma en punta de ala; el fusible libera combustible en jettison.',
    ],
    correctIndex: 0,
    explanation:
      'Slides 34–36 muestran las 3 configuraciones receptoras: sin pértiga (F-15/F-16 con Flying Boom), pértiga retráctil (F-18) y pértiga fija/no retráctil (C295). En la Slide 36 se detalla el conjunto: SONDA — FUSIBLE (1.316 lb, eslabón mecánico de rotura controlada) — MÁSTIL.',
    trapBreakdown: [
      'Correcta: 3 configuraciones exactas y función estructural del fusible mecánico calibrado en libras.',
      'Trampa: 1.316 lb es carga mecánica de rotura, no corriente eléctrica ni un disyuntor.',
      'Trampa: los helicópteros usan pértiga (Probe & Drogue), no Flying Boom, y la unidad es lb (fuerza), no psi.',
      'Trampa: confunde AAR con puntos de repostaje en tierra y jettison.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 34–36',
  },
  {
    id: 'ata28-q13',
    block: 'ata28',
    topic: 'FQIS (ATA 28-40): Sondas capacitivas, compensador y densitómetro',
    difficulty: 'trampa',
    question:
      'En el sistema de indicación de cantidad de combustible (FQIS, ATA 28-40), ¿por qué no basta con una sonda capacitiva simple para mostrar la cantidad correcta en kilogramos (KG) en el ECAM?',
    options: [
      'Porque la sonda capacitiva solo mide presión diferencial y no distingue agua de aire.',
      'Porque la permitividad dieléctrica del combustible varía con el tipo/temperatura; hacen falta un compensador (que mide la constante dieléctrica) y un densitómetro (que mide la densidad) para que el computador calcule la masa exacta.',
      'Porque el termopar mide la altura de líquido y el compensador corrige la altitud barométrica del avión.',
      'Porque la capacidad eléctrica es independiente de la altura de combustible en el depósito.',
    ],
    correctIndex: 1,
    explanation:
      'Las sondas capacitivas (aforadores) miden altura mediante variación de capacidad eléctrica (el queroseno tiene mayor constante dieléctrica que el aire). Como la constante dieléctrica y la densidad cambian con la temperatura y lote de fuel, el computador del FQIS usa compensadores y densitómetro para obtener la masa (KG).',
    trapBreakdown: [
      'Trampa: la sonda capacitiva mide capacidad eléctrica entre electrodos concéntricos, no presión diferencial.',
      'Correcta: explica con precisión el papel de sonda capacitiva, compensador, densitómetro y cálculo en masa.',
      'Trampa: el termopar mide temperatura del combustible (Slide 31), no altura.',
      'Trampa: la capacidad sí varía proporcionalmente con la altura de combustible sumergida.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 31–32 y 41',
  },
  {
    id: 'ata28-q14',
    block: 'ata28',
    topic: 'Varillas magnéticas indicadoras (Drip sticks)',
    difficulty: 'media',
    question:
      '¿Cuál es la utilidad operativa y el principio de las varillas magnéticas indicadoras (Magnetic Level Indicators) bajo el ala?',
    options: [
      'Permiten al personal de tierra medir el nivel de combustible sin energía eléctrica en el avión, mediante acoplamiento magnético entre un flotador interno y la varilla graduada extraída por debajo.',
      'Miden la densidad del combustible por electromagnetismo en vuelo de crucero.',
      'Sirven para detectar limallas metálicas procedentes del desgaste de las bombas booster.',
      'Permiten el purgado de aire de las líneas de combustible antes de arrancar el APU.',
    ],
    correctIndex: 0,
    explanation:
      'Según Slides 31–32, las varillas magnéticas tienen un flotador con imán dentro de un tubo guía sellado. Sin alimentación eléctrica en el avión (avión "frío"), el mecánico tira de la varilla graduada bajo el ala hasta notar el enganche magnético con el flotador y lee el nivel.',
    trapBreakdown: [
      'Correcta: lectura manual de nivel en tierra sin corriente eléctrica, garantizando estanqueidad total.',
      'Trampa: la densidad la mide el densitómetro del FQIS.',
      'Trampa: eso son los detectores magnéticos de partículas (chip detectors) de aceite, no de combustible.',
      'Trampa: no son válvulas de purga ni de aire.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 31–32',
  },
  {
    id: 'ata28-q15',
    block: 'ata28',
    topic: 'Estabilidad longitudinal (Trim Tank) y Transferencia',
    difficulty: 'media',
    question:
      'Además de alimentar a los motores y APU, ¿qué función secundaria aerodinámica cumple el trasvase de combustible hacia el depósito de trimado en el estabilizador horizontal (Trim Tank)?',
    options: [
      'Aumentar el peso en el morro para reducir la velocidad de pérdida.',
      'Desplazar el centro de gravedad (CG) hacia atrás en crucero para reducir la carga de equilibrado del estabilizador horizontal y disminuir la resistencia aerodinámica (trim drag).',
      'Evitar que los depósitos alares sufran alivio de flexión durante el aterrizaje.',
      'Servir como reserva exclusiva del sistema de extinción de incendios del motor.',
    ],
    correctIndex: 1,
    explanation:
      'La Slide 10 y Slide 37 citan el control de estabilidad longitudinal (CG trim) como misión de transferencia, y los esquemas de Slide 17, 39 y 40 muestran el Trim Tank en el estabilizador horizontal para retrasar el CG en crucero y minimizar la resistencia de equilibrado.',
    trapBreakdown: [
      'Trampa: el Trim Tank está en la cola (estabilizador horizontal), por lo que retrasa el CG, no lo adelanta.',
      'Correcta: control del CG para reducir la resistencia inducida de equilibrado en crucero.',
      'Trampa: el alivio de flexión alar es beneficioso en vuelo y no se evita trasladando fuel a la cola.',
      'Trampa: el Trim Tank forma parte del sistema de combustible, no de extinción.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slides 10, 17, 37, 39–40',
  },
  {
    id: 'ata28-q16',
    block: 'ata28',
    topic: 'Sistemas de APU y Corte (CS 25J & 25.1189)',
    difficulty: 'media',
    question:
      '¿Qué normativa CS-25 específica regula el sistema de combustible de la APU y qué válvula regula CS 25.1189?',
    options: [
      'CS 25.961 (APU) y CS 25.1189 (indicador magnético de nivel).',
      'CS 25J951 a 25J997 (sistema de combustible de la APU) y CS 25.1189 (medios de corte / shutoff de combustible).',
      'CS 25.954 (APU) y CS 25.1189 (válvula de cross-feed automático).',
      'CS-P (APU) y CS 25.1189 (válvula de sobrepresión del surge tank).',
    ],
    correctIndex: 1,
    explanation:
      'En la Slide 6 se recoge explícitamente: CS 25J951 a 25J997 para el sistema de combustible de la APU (Subparte J de CS-25) y CS 25.1189 para los medios de corte (Shutoff means / Fire Shutoff Valves).',
    trapBreakdown: [
      'Trampa: 25.961 es operación en climas cálidos.',
      'Correcta: Subparte J (25J951–997) para APU y 25.1189 para válvulas de corte (shutoff).',
      'Trampa: 25.954 es protección contra rayos.',
      'Trampa: CS-P es el código de certificación de hélices, no de APU.',
    ],
    reference: 'SA ATA 28 FUEL 2026 — Slide 6',
  },
];
