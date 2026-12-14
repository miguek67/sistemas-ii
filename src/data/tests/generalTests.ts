import { TestQuestion } from '../../types';

export const GENERAL_TESTS: TestQuestion[] = [
  {
    id: 'gen-q01',
    block: 'general',
    topic: 'Proceso V&V (Validación vs Verificación)',
    difficulty: 'trampa',
    question:
      'En el proceso de Validación y Verificación (V&V) aeronáutico, ¿qué diferencia conceptual separa la VALIDACIÓN de la VERIFICACIÓN?',
    options: [
      'La Validación comprueba en laboratorio que una pieza cumple su plano de fabricación; la Verificación comprueba si el cliente está satisfecho con el precio.',
      'La Validación asegura que los requerimientos son CORRECTOS y COMPLETOS (y al final, que el producto satisface las necesidades implícitas del cliente); la Verificación aporta evidencias de que el diseño y el producto CUMPLEN con los requerimientos definidos.',
      'La Validación ocurre únicamente tras el primer vuelo y la Verificación únicamente antes de la PDR.',
      'Son sinónimos en el modelo en V según ARP 4754.',
    ],
    correctIndex: 1,
    explanation:
      'Según las Slides 22–24 de `11476305.pdf`: Validación de requerimientos = asegurar que los requerimientos son correctos y completos para seguridad y cliente ("¿estamos construyendo el sistema correcto?"); Verificación = probar con evidencias que el diseño/producto cumple esos requerimientos ("¿estamos construyendo el sistema correctamente?").',
    trapBreakdown: [
      'Trampa: invierte ambos conceptos.',
      'Correcta: definiciones literales de Validación y Verificación de las Slides 23–24.',
      'Trampa: la validación de requerimientos empieza en la rama izquierda de la V (TLAR/FRD/SRD/PTS) y culmina en la validación final del producto.',
      'Trampa: son procesos complementarios pero distintos en ambas ramas del modelo en V.',
    ],
    reference: '11476305.pdf — Slides 22–24 y 31',
  },
  {
    id: 'gen-q02',
    block: 'general',
    topic: 'Modelo en V: Documentos y Ensayos',
    difficulty: 'trampa',
    question:
      'En el diagrama en V del proceso V&V, ¿qué documentos pertenecen a la rama descendente (definición/validación de requerimientos) y qué niveles de ensayo corresponden a la rama ascendente (verificación)?',
    options: [
      'Descendente: ATR, QTR, GTR, FTR. Ascendente: TLAR, SRD, SDD, EIRD.',
      'Descendente: TLAR → FRD/TLSRD → SRD/SDD → SID/SIRD → PTS/DS/EIRD. Ascendente: Equipment Test (ATR/QTR) → System/Multi-System Test (LTR/SITR) → Ground Test (GTR) → Flight Test (FTR) → Route Proving.',
      'Descendente: únicamente CS-25 y Subpart J. Ascendente: solo análisis por FMEA.',
      'Descendente: Flight Test y Route Proving. Ascendente: Concept Phase y Feasibility.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 22 de `11476305.pdf` muestra el modelo en V completo: bajando desde A/C Functional Requirements (TLAR, FRD, SRD, SDD, SID, SIRD, PTS, EIRD) hacia desarrollo/producción, y subiendo con verificación mediante ATR, QTR, LTR, SITR, GTR y FTR hasta la Certificación de la Aeronave.',
    trapBreakdown: [
      'Trampa: invierte la rama descendente (requisitos) con la ascendente (requisitos/ensayos de verificación).',
      'Correcta: refleja fielmente todos los acrónimos de la Slide 22.',
      'Trampa: CS-25 es documento normativo de partida, no el desglose completo de especificaciones e integración.',
      'Trampa: Flight Test y Route Proving están arriba a la derecha (verificación final).',
    ],
    reference: '11476305.pdf — Slides 22, 28–30',
  },
  {
    id: 'gen-q03',
    block: 'general',
    topic: 'Fases de desarrollo y compromiso de coste',
    difficulty: 'media',
    question:
      'En el ciclo de desarrollo aeronáutico, ¿entre qué hitos de revisión técnica se sitúa la Fase de Definición y qué porcentaje aproximado del coste del producto queda ya fijado al llegar al Go Ahead (entrada en Desarrollo)?',
    options: [
      'Entre el primer vuelo y la puesta en servicio; solo un 15% del coste está fijado.',
      'Entre PDR (Preliminary Design Review) y CDR (Critical Design Review); hacia el final de la Definición (Go Ahead) alrededor del 70%–85% del coste total del producto ya queda comprometido.',
      'Antes de la Fase Conceptual; el 95% del coste se decide en la fase de producción en serie.',
      'Entre la certificación de tipo y la entrega al primer cliente; el coste se fija al 100% en pruebas en vuelo.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 14–15 de `11476305.pdf`: PDR separa la Fase Conceptual de la Fase de Definición, y CDR separa Definición de Desarrollo. La curva de compromiso de costes muestra ~40% tras Study, ~70% tras Concept y ~85% al entrar en Development (Go Ahead), cuando los pagos reales aún son bajos.',
    trapBreakdown: [
      'Trampa: en primer vuelo la definición detallada ya terminó hace tiempo (95% ya fijado).',
      'Correcta: PDR → Definición → CDR, y 70–85% de coste comprometido antes de desarrollo/fabricación.',
      'Trampa: el 95% se alcanza ya entrando en producción, pero casi todo se decidió mucho antes en concepto y definición.',
      'Trampa: en vuelos de certificación la libertad de cambio es casi nula.',
    ],
    reference: '11476305.pdf — Slides 14–16',
  },
  {
    id: 'gen-q04',
    block: 'general',
    topic: 'Jerarquía normativa EASA y Part 21',
    difficulty: 'trampa',
    question:
      'Dentro del marco legal EASA, ¿cuál es la jerarquía correcta entre Reglamento Base, Reglamentos de Implementación (IR), CS, AMC y GM?',
    options: [
      'Los GM son ley vinculante europea; los Reglamentos (UE) 2018/1139 y 748/2012 son meras recomendaciones no obligatorias.',
      'Hard Rule (rango de ley, ¿QUÉ?): Reg. (UE) 2018/1139. Implementing Rules (ley, ¿CÓMO?): Reg. (UE) 748/2012 Anexo Part 21. Soft Rules: CS (obligadas una vez fijadas como base de certificación), AMC (recomendadas) y GM (material guía no obligatorio).',
      'Part 21 regula la operación de aerolíneas (AOC) y CS-25 es una norma exclusiva de la OTAN.',
      'Las AMC sustituyen automáticamente al Certificado de Tipo sin intervención de la DOA.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 16–20 de `SA Normativa_slides_2026.pdf`: Hard Rule = Reglamento Base (UE) 2018/1139; IR de aeronavegabilidad inicial = Reg. (UE) 748/2012 Part 21; Soft Rules = CS (obligatorias tras elegir base de certificación), AMC (medios aceptables recomendados) y GM (no obligatorio).',
    trapBreakdown: [
      'Trampa: invierte por completo la obligatoriedad jurídica.',
      'Correcta: distingue Hard Rules, Implementing Rules (Part 21) y Soft Rules (CS/AMC/GM).',
      'Trampa: Part 21 es aeronavegabilidad inicial (diseño/producción); las normas militares OTAN son STANAG/AQAP/PECAL.',
      'Trampa: AMC son medios aceptables de cumplimiento, no sustituyen al Certificado de Tipo ni a la DOA.',
    ],
    reference: 'SA Normativa_slides_2026.pdf — Slides 16–20',
  },
  {
    id: 'gen-q05',
    block: 'general',
    topic: 'Subpartes de Part 21 (DOA, POA, TC, CofA)',
    difficulty: 'media',
    question:
      'En el Anexo Part 21 (Reg. 748/2012), ¿qué subpartes regulan respectivamente el Certificado de Tipo (TC), la Organización de Producción Aprobada (POA), la Organización de Diseño Aprobada (DOA) y qué 3 documentos exige 21A.173 para el CofA individual?',
    options: [
      'TC: Subparte G | POA: Subparte J | DOA: Subparte B. Para CofA basta una factura comercial.',
      'TC/RTC: Subparte B | POA: Subparte G | DOA: Subparte J (y CofA: Subparte H). Para solicitar CofA según 21A.173 se exige Statement of Conformity, informe de Weight & Balance y Flight Manual (AFM).',
      'TC: Subparte M | POA: Subparte O | DOA: Subparte P. Para CofA solo se pide el plan de mantenimiento.',
      'DOA y POA no son necesarios nunca para solicitar un Certificado de Tipo de aeronave grande.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 20, 29 y 37 de `SA Normativa_slides_2026.pdf`: Part 21 Subparte B = TC/RTC, G = POA, H = CofA, J = DOA. Según 21A.14 el solicitante de TC debe demostrar capacidad mediante DOA, y según 21A.173 el CofA individual exige Declaración de Conformidad, Peso y Centrado (W&B) y Manual de Vuelo (AFM).',
    trapBreakdown: [
      'Trampa: permuta B, G y J y omite la documentación 21A.173.',
      'Correcta: Subpartes exactas y los 3 documentos de 21A.173.',
      'Trampa: M es Reparaciones, O es ETSO y P es Permit to Fly.',
      'Trampa: 21A.14 exige DOA para solicitantes de TC/RTC.',
    ],
    reference: 'SA Normativa_slides_2026.pdf — Slides 20, 29 y 37',
  },
  {
    id: 'gen-q06',
    block: 'general',
    topic: 'Estructura de CS-25 (Subpartes A–J)',
    difficulty: 'trampa',
    question:
      '¿Qué subpartes componen el código CS-25 de grandes aeronaves y qué cubren específicamente las Subpartes E, F, H y J?',
    options: [
      'Subpartes A a I; H cubre Hélices y J no existe.',
      'Subpartes A–H y J (no hay Subparte I): E = Powerplant, F = Equipment, H = EWIS (Electrical Wiring Interconnection Systems) y J = Gas Turbine APU Installation.',
      'Subpartes A–F únicamente; EWIS y APU están dentro de la Subparte B (Flight).',
      'Subparte E = Estructuras, F = Vuelo, H = Evacuación de emergencia, J = Motores de pistón.',
    ],
    correctIndex: 1,
    explanation:
      'Slide 22 de `SA Normativa_slides_2026.pdf`: CS-25 tiene Book 1 (CS) y Book 2 (AMC), con Subpartes A (General), B (Flight), C (Structure), D (Design & Construction), E (Powerplant), F (Equipment), G (Operating Limitations & Info), H (EWIS) y J (APU), más Apéndices. No existe Subparte I.',
    trapBreakdown: [
      'Trampa: en CS-25 no existe Subparte I (se salta de H a J) y hélices es CS-P.',
      'Correcta: estructura exacta de CS-25 vista en Slide 22.',
      'Trampa: EWIS es H y APU es J; B es Flight.',
      'Trampa: C es Structure, B es Flight y D incluye 25.803 evacuación (≤90 s para >44 pax).',
    ],
    reference: 'SA Normativa_slides_2026.pdf — Slides 22–23',
  },
  {
    id: 'gen-q07',
    block: 'general',
    topic: 'CS 25.1309: Severidad vs Probabilidad',
    difficulty: 'media',
    question:
      'Según la relación inversa de CS 25.1309, ¿qué probabilidad máxima media por hora de vuelo corresponde a las condiciones de fallo Minor, Major, Hazardous y Catastrophic?',
    options: [
      'Minor < 10^-9 | Major < 10^-7 | Hazardous < 10^-5 | Catastrophic < 10^-3.',
      'Minor: Probable (del orden de <10^-3, sin análisis cuantitativo obligatorio) | Major: Remote (≤10^-5) | Hazardous: Extremely Remote (≤10^-7) | Catastrophic: Extremely Improbable (≤10^-9 y no fallo simple).',
      'Todas las condiciones deben cumplir ≤10^-9 sin distinción de severidad.',
      'Catastrophic admite fallo simple siempre que su probabilidad sea menor que 10^-5.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 21–25 de `593104.pdf`: Minor = Probable (<10^-3 ref.), Major = Remote (≤10^-5), Hazardous = Extremely Remote (≤10^-7), Catastrophic = Extremely Improbable (≤10^-9 + no single failure).',
    trapBreakdown: [
      'Trampa: invierte por completo las probabilidades de menor a mayor gravedad.',
      'Correcta: tabla exacta de CS 25.1309 (AMC 25.1309).',
      'Trampa: el principio de CS 25.1309 es precisamente la relación inversa severidad-probabilidad.',
      'Trampa: CS 25.1309(b)(1)(ii) prohíbe explícitamente que un fallo simple sea Catastrophic.',
    ],
    reference: '593104.pdf — Slides 6 y 21–25',
  },
  {
    id: 'gen-q08',
    block: 'general',
    topic: 'Herramientas Safety Assessment (FHA, FMEA, FTA, CCA)',
    difficulty: 'trampa',
    question:
      'Diferencia correctamente FMEA, FTA (Fault Tree Analysis) y Common Cause Analysis (CCA):',
    options: [
      'FMEA es deductivo (arriba-abajo) y FTA es inductivo (abajo-arriba).',
      'FMEA es un análisis inductivo (abajo-arriba) para evaluar efectos de fallos de componentes; FTA / Diagramas de Dependencia es deductivo (arriba-abajo) partiendo de una condición de fallo hacia sus causas; CCA incluye Zonal Safety Analysis (ZSA), Particular Risk Analysis (PRA) y Common Mode Analysis (CMA).',
      'El Particular Risk Analysis (PRA) sirve para confirmar el diseño de software DO-178 únicamente.',
      'El Common Mode Analysis (CMA) solo estudia el impacto de rayo y choque de aves.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 30 y 35 de `593104.pdf`: FMEA = inductivo abajo→arriba; FTA/Dependence Diagrams = deductivo arriba→abajo. CCA = ZSA (instalación por zonas), PRA (riesgos externos: fuego, fugas, rayo, aves) y CMA (verificar independencia de eventos asumidos independientes).',
    trapBreakdown: [
      'Trampa: invierte inductivo (FMEA) y deductivo (FTA).',
      'Correcta: recoge las definiciones exactas de las Slides 30 y 35.',
      'Trampa: PRA estudia riesgos externos físicos (fuego, fluidos, aves, rayo), no software DO-178.',
      'Trampa: rayo y choque de aves son ejemplos de PRA; CMA verifica la independencia frente a modos comunes.',
    ],
    reference: '593104.pdf — Slides 30 y 35',
  },
  {
    id: 'gen-q09',
    block: 'general',
    topic: 'Fail-Safe Design Concept',
    difficulty: 'media',
    question:
      'Según el Fail-Safe Design Concept de CS 25.1309, ¿qué ocurre con los fallos posteriores (detected or latent) durante el mismo vuelo tras un primer fallo simple?',
    options: [
      'Se ignoran porque la probabilidad conjunta nunca importa.',
      'Deben asumirse también (detectados o latentes) y sus combinaciones, salvo que se demuestre que su probabilidad conjunta con el primer fallo es extremadamente improbable (≤10^-9).',
      'Solo se analizan los fallos detectados en cabina; los fallos latentes están exentos.',
      'Basta con aplicar un único principio fail-safe (por ejemplo, inspección) para todo el avión.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 44–45 de `593104.pdf`: (i) cualquier fallo simple en un vuelo debe asumirse con probabilidad 1 (no catastrófico), y (ii) deben asumirse fallos subsiguientes detectados o latentes salvo probabilidad conjunta extremadamente improbable. Raramente basta un único principio fail-safe.',
    trapBreakdown: [
      'Trampa: la probabilidad conjunta con fallos latentes es clave en certificaciones.',
      'Correcta: literal de Slide 44.',
      'Trampa: los fallos latentes (no detectados) son precisamente los más críticos al acumular exposición T.',
      'Trampa: Slide 45 advierte que raramente basta un solo principio; suelen combinarse dos o más.',
    ],
    reference: '593104.pdf — Slides 44–46',
  },
  {
    id: 'gen-q10',
    block: 'general',
    topic: 'Documentos de partida y estándares (ARP/DO/PECAL)',
    difficulty: 'media',
    question:
      'Relaciona los estándares citados en `11476305.pdf`: ARP 4754, ARP 4761, DO-160 y DO-178.',
    options: [
      'DO-160: Software | DO-178: Ensayos ambientales | ARP 4754: Fuego | ARP 4761: Hélice.',
      'ARP 4754: Certificación de sistemas altamente integrados/complejos | ARP 4761: Métodos de Safety Assessment | DO-160: Condiciones y ensayos ambientales | DO-178: Certificación de software embarcado.',
      'Todos son normas militares españolas PECAL para armamento.',
      'ARP 4761 sustituye a CS-25 Subparte E para motores de turbina.',
    ],
    correctIndex: 1,
    explanation:
      'Slides 25–26 de `11476305.pdf`: Militar = PECAL 2110/2210/2310/160. Civil (Certification Basis) = ARP 4754 (sistemas complejos), ARP 4761 (Safety Assessment), DO-160 (ensayos ambientales), DO-178 (software), EN9100 (calidad) e ISO 2685 (fuego).',
    trapBreakdown: [
      'Trampa: invierte DO-160 y DO-178 y confunde las ARP.',
      'Correcta: correspondencia exacta de la Slide 26.',
      'Trampa: las normas militares españolas citadas son PECAL 2110/2210/2310/160.',
      'Trampa: ARP 4761 es la guía metodológica de seguridad (FHA, FMEA, FTA), no sustituye a CS-25 Subparte E.',
    ],
    reference: '11476305.pdf — Slides 25–26',
  },
];
