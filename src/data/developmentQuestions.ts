import { DevelopmentQuestion } from '../types';

export const DEVELOPMENT_QUESTIONS: DevelopmentQuestion[] = [
  {
    id: 'dev-ata24-gen',
    block: 'ata24',
    title: 'Comparativa de generación AC: CF (CSD/IDG) vs VSCF vs Frecuencia Variable (VF/WF)',
    prompt:
      'Explica los tres métodos principales de generación eléctrica AC en aeronaves a partir de un eje de motor de velocidad variable (~2:1): Frecuencia Constante hidromecánica (CSD/IDG), VSCF y Frecuencia Variable (VF/WF). Incluye rango de frecuencias, arquitectura interna, ventajas/inconvenientes y ejemplos de flota.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Problema base y relación síncrona',
        body: 'El eje del motor de turbina varía su régimen aproximadamente en relación 2:1 entre ralentí y máximo empuje. Un alternador síncrono cumple:',
        formulaTex: 'n = \\frac{60 \\cdot f}{p}',
      },
      {
        heading: '2. Frecuencia Constante hidromecánica (CF — CSD / IDG)',
        body: 'Interpone un variador hidromecánico (bomba hidráulica de desplazamiento variable + motor hidráulico fijo + diferencial planetario) entre la AGB y el alternador para entregar 400 Hz constantes (115/200 V). El CSD es unidad separada; el IDG integra CSD + alternador en una única carcasa. Ventaja: estándar consolidado (A320 2×90 kVA, B747 4×120 kVA). Inconvenientes: complejidad mecánica, elevado coste de adquisición y mantenimiento y monopolio de un único proveedor.',
      },
      {
        heading: '3. VSCF (Variable Speed Constant Frequency)',
        body: 'El alternador gira directamente con la relación 2:1 y un convertidor de electrónica de potencia fija la salida a 400 Hz constantes (115 V AC). Existen dos topologías: DC-Link (rectificación + inversor) y Cicloconvertidor (conversión directa AC-AC, la más prometedora). No demostró robustez suficiente como generación primaria en desarrollos civiles (B777, MD-90), aunque sí se implantó en aeronaves militares (F-18, U2, F-117).',
      },
      {
        heading: '4. Frecuencia Variable (VF / WF)',
        body: 'El generador se acopla directamente al eje de la AGB sin CSD ni etapa convertidora de potencia primaria, entregando 115 V o 230 V AC entre 380 y 760 Hz (relación 2:1). Es el método más simple, barato y fiable; sin embargo, exige adaptar subsistemas consumidores y emplear controladores electrónicos de motores. Ejemplos: A380 (4×150 kVA, 115 V VF), A400M (4×75 kVA VF) y B787 (4×250 kVA, 230 V VF).',
      },
    ],
    mandatoryChecklist: [
      'Relación 2:1 del eje motor y fórmula síncrona n = 60f/p (400 Hz estándar).',
      'Funcionamiento de CSD/IDG (bomba variable + motor fijo + diferencial planetario) y diferencia de carcasa única en IDG.',
      'Inconvenientes de CSD/IDG: alto coste de mantenimiento/compra y monopolio de proveedor.',
      'VSCF: dos topologías (DC-Link y Cicloconvertidor), uso militar (F-18/U2/F-117) vs no primaria civil (B777/MD-90).',
      'VF/WF: rango exacto 380–760 Hz, mayor simplicidad/fiabilidad/menor coste y necesidad de controladores de motores.',
      'Ejemplos de flota con potencias: A320 (2×90), B747 (4×120), A380 (4×150 115V VF), B787 (4×250 230V VF), A400M (4×75 VF).',
    ],
    examTips:
      'No confundas IDG con VSCF ni digas que el VSCF es la generación primaria del B787 o A380: ambos grandes aviones modernos usan VF (Wild Frequency) 380–760 Hz.',
  },
  {
    id: 'dev-ata24-mea',
    block: 'ata24',
    title: 'Concepto MEA (More Electric Aircraft) por capítulos ATA, tensiones y consumidores',
    prompt:
      'Describe el concepto MEA (More Electric Aircraft) frente a una aeronave convencional/FBW: salto de potencia instalada, impacto por capítulos ATA (neumática, hidráulica, mandos, combustible, frenos, hielo), niveles de tensión empleados, ranking de consumidores eléctricos y uso de actuadores EHA/EBHA/EMA.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Salto de potencia y justificación',
        body: 'Mientras un avión FBW de generación anterior requiere 200–400 kVA (ej. A320 180 kVA, B747 480 kVA), un MEA alcanza 800–1.300 kVA (B787: 4×250 kVA = 1.000 kVA para ~230 t MTOW, rompiendo la tendencia lineal por peso del A380 de ~600 kVA). Se busca eliminar circuitos neumáticos de sangrado (bleedless) y reducir circuitos hidráulicos centrales para ganar eficiencia propulsiva y mantenibilidad.',
      },
      {
        heading: '2. Transformación por capítulos ATA',
        body: 'ATA 21 (ECS): compresores eléctricos de cabina en lugar de bleed air. ATA 30 (Antihielo): mantas electrotérmicas en borde de ataque alar (WIPS) en lugar de aire caliente sangrado. ATA 27/29 (Mandos e Hidráulica): reducción de 3 a 2 circuitos hidráulicos centrales con actuadores electrohidrostáticos (EHA/EBHA) y electromecánicos (EMA). ATA 32 (Frenos y dirección): frenos eléctricos (EMA). ATA 71/80 (Arranque): arrancadores/generadores eléctricos en lugar de aire comprimido.',
      },
      {
        heading: '3. Niveles de tensión y ranking de consumidores',
        body: 'Para transportar 1 MW sin penalizar el peso del cobre (P = V·I) ni las pérdidas I²R se sube la tensión: 230 V AC VF (380–760 Hz, B787), 270 V DC (F-22, 2×70 kVA) o ±270 V DC internos, junto a las barras clásicas de 115 V AC y 28 V DC (aviónica). El orden de consumidores de mayor a menor potencia es: (1) ECS eléctrico, (2) Antihielo de ala, (3) Actuadores de vuelo y frenos (EHA/EBHA/EMA), (4) Galleys/IFE, (5) Bombas de combustible, (6) Aviónica e iluminación. Además, los fuselajes de CFRP obligan a diseñar retornos de corriente dedicados.',
      },
    ],
    mandatoryChecklist: [
      'Comparativa numérica de potencia: FBW (200–400 kVA) vs MEA (800–1.300 kVA; B787 1.000 kVA vs A380 600 kVA).',
      'Desglose por capítulos ATA: ATA 21 (ECS eléctrico), ATA 30 (antihielo), ATA 27/29 (EHA/EBHA/EMA), ATA 32 (frenos), ATA 7X/80 (arranque).',
      'Niveles de tensión: 230 V AC VF, 270 V DC (±270 V DC), 115 V AC y 28 V DC, justificando la reducción de intensidad y peso de cobre.',
      'Orden de consumidores de mayor a menor potencia (ECS > Antihielo > Actuadores > Galleys/IFE > Bombas > Aviónica).',
      'Mención al reto de retorno de corriente en estructura de CFRP ("Accommodate to CFRP").',
    ],
    examTips:
      'Si pones un pequeño gráfico cualitativo de kVA vs MTOW señalando el salto vertical del B787 frente al A380 (como en Slide 13), ganas puntos extra inmediatos.',
  },
  {
    id: 'dev-ata24-prot',
    block: 'ata24',
    title: 'Las 6 barras típicas, protecciones (CB/RCCB/SSPC) y coordinación ELM → ENM → GCU',
    prompt:
      'Enumera las barras típicas de distribución en un avión de transporte civil pesado junto con los convertidores que las interconectan. Compara después CB/Fusible, RCCB y SSPC, y explica la coordinación temporal de protecciones ELM → ENM → GCU frente a una sobrecarga.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Arquitectura de barras y conversión',
        body: 'En transporte civil pesado se distinguen: Barra Normal AC (1 & 2), Barra Normal DC, Barra Esencial AC, Barra Esencial DC, Barra de Emergencia (sostenida por Baterías / RAT) y Barra Caliente (Hot Battery Bus, siempre energizada desde batería para extinción de fuego y arranque APU), además de barras de servicio en tierra. Los TRU convierten 115 V AC → 28 V DC y el Inversor Estático convierte 28 V DC → 115 V AC en emergencia.',
      },
      {
        heading: '2. Comparativa CB/Fusible vs RCCB vs SSPC',
        table: {
          headers: ['Dispositivo', 'Protección cable', 'GFI (Fallo a tierra)', 'Arc Fault (AFD)', 'Función Relé (ON/OFF)'],
          rows: [
            ['CB / Fusible', 'Térmica', 'No', 'No', 'No'],
            ['RCCB', 'I²t', 'Sí', 'No', 'Sí'],
            ['SSPC (estado sólido)', 'I²t', 'Sí', 'Sí', 'Sí'],
          ],
        },
        body: 'Los dos criterios de dimensionado de cables (Slide 41) son: máxima caída de tensión admisible y máxima intensidad de corriente (temperatura máxima).',
      },
      {
        heading: '3. Coordinación de disparo ELM → ENM → GCU',
        body: 'En las curvas corriente-tiempo (I-t), ante una sobrecarga debe disparar primero el ELM (Electrical Load Management, curva más rápida) haciendo shedding de cargas no esenciales (galleys, IFE). Si la sobrecarga persiste tras un retardo T1, actúa el ENM (Electrical Network Management) reconfigurando barras. Solo si continúa tras un segundo retardo T2 dispara la GCU/GGPCU desconectando el generador para protegerlo.',
      },
    ],
    mandatoryChecklist: [
      'Las 6 barras típicas (Normal AC/DC, Esencial AC/DC, Emergencia, Barra Caliente) y papel de TRU + Inversor Estático.',
      'Tabla comparativa exacta: CB/Fuse (térmica, todo No), RCCB (I²t, GFI Sí, AFD No, Relé Sí), SSPC (I²t, GFI Sí, AFD Sí, Relé Sí).',
      'Orden de coordinación ELM → retardo T1 → ENM → retardo T2 → GCU/GGPCU y su justificación (evitar tirar el generador).',
      'Criterios de dimensionado de cables (caída de tensión e intensidad/temperatura máxima) + CS 25.1310 (shedding).',
    ],
    examTips:
      'Dibuja siempre las 3 curvas I-t escalonadas de izquierda a derecha: ELM (roja), ENM (azul, +T1) y GCU (negra, +T2).',
  },
  {
    id: 'dev-ata24-norm',
    block: 'ata24',
    title: 'Normativa eléctrica CS-25, EWIS (25.1707/09/29) y clasificación de cargas MIL',
    prompt:
      'Resume los requisitos CS-25 clave del sistema eléctrico (25.1309, 25.1310, 25.1351–63) y EWIS (25.1707/09/29), e indica cómo se clasifican las cargas según MIL-E-7016F y MIL-W-5088L.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Normativa CS-25 Subparte F y H (EWIS)',
        body: 'CS 25.1309 exige que la pérdida total eléctrica sea Catastrófica (≤10⁻⁹/FH, sin fallo simple, DAL A) mediante redundancia Normal/Emergencia, segregación y disimilaridad tecnológica. CS 25.1310 exige segregación Esencial/No Esencial (shedding) y rutas distintas. CS 25.1351 (generación suficiente e independencia) y 25.1355 (distribución aislada de fallos) se demuestran con MIL-E-7016F. Completan: 25.1353 (equipos sin humos/EMI), 25.1357 (fusibles/CB), 25.1360 (choques/quemaduras), 25.1362 (emergencia con batería/RAT), 25.1363 (ensayos tierra/vuelo). En EWIS (Subparte H): 25.1707 (separación de sistemas: eléctrico, hidráulico, fuel, O₂), 25.1709 (seguridad PRA/FMEA) y 25.1729 (ICA y análisis zonal).',
      },
      {
        heading: '2. Clasificación MIL-E-7016F y MIL-W-5088L',
        body: 'MIL-E-7016F tabula las cargas por fases de vuelo y por tiempo de operación (Continuo, Intermitente, Instantáneo) comprobando márgenes de crecimiento y diagrama unifilar. MIL-W-5088L las clasifica por función en 4 grupos: (1) Cualidades de vuelo (mandos, ignición, instrumentación, hidráulico/fuel), (2) Navegación y comunicaciones, (3) Calentamiento y acondicionamiento (iluminación, ECS, antihielo, confort/IFE) y (4) Armamento.',
      },
    ],
    mandatoryChecklist: [
      'CS 25.1309 (CAT 10^-9, No single failure, DAL A, disimilaridad) y CS 25.1310 (shedding).',
      'CS 25.1351/55 vinculados explícitamente a MIL-E-7016F + 25.1357 (protecciones), 25.1362 (emergencia) y 25.1363 (ensayos).',
      'EWIS: 25.1707 (separación), 25.1709 (PRA/FMEA), 25.1729 (ICA/análisis zonal).',
      'MIL-E-7016F (Continuo, Intermitente, Instantáneo) vs MIL-W-5088L (4 categorías funcionales).',
    ],
    examTips:
      'No confundas 25.1707 (separación física EWIS) con 25.1709 (análisis de seguridad PRA/FMEA).',
  },
  {
    id: 'dev-ata28-tanks',
    block: 'ata28',
    title: 'Depósitos de combustible (Integrales vs Flexibles vs Rígidos) y corrosión biológica',
    prompt:
      'Compara los tipos de depósitos de combustible aeronáuticos (rígidos, flexibles e integrales) indicando ventajas, inconvenientes y aplicaciones. Explica la normativa de expansión (CS 25.969) y la problemática de la corrosión biológica (*Cladosporium Resinae*).',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Comparativa de depósitos',
        body: 'Rígidos: tanques independientes metálicos o compuestos con tabiques interiores (baffles), doble venteo, sumidero y grifo de drenaje. Flexibles (bladders): elastómero adaptado a la cavidad, típicos de aviación general; buena resistencia a vibración/impacto y fácil montaje, pero alto coste, peso añadido y riesgo de microporosidad o grietas en mantenimiento. Integrales: la propia estructura primaria sellada (alas, cajón central, estabilizador horizontal en grandes aviones); no añaden peso muerto, maximizan volumen y generan alivio estructural de la flexión alar en vuelo, pero exigen sellado riguroso y reparación compleja.',
      },
      {
        heading: '2. Expansión térmica y corrosión biológica',
        body: 'CS 25.969 exige un volumen mínimo adicional del 2% para expansión térmica del combustible. La corrosión biológica se debe a bacterias y hongos (en concreto *Cladosporium Resinae*) que proliferan en el agua condensada en el fondo del depósito (interfase agua-queroseno). Efectos: producción de ácidos, producción de oxígeno, destrucción de sellantes y degradación de aditivos. Mitigación: drenaje periódico de agua en sumideros (pulsadores inferiores), limpieza y empleo de biocidas.',
      },
    ],
    mandatoryChecklist: [
      'Definición, pros y contras de Rígidos, Flexibles (microporosidad/grietas/aviación general) e Integrales (sin peso añadido, alivio flexión alar, sellado complejo).',
      'Mínimo 2% de espacio de expansión térmica según CS 25.969.',
      'Nombre exacto *Cladosporium Resinae* y requisito de presencia de agua.',
      'Los 4 efectos (ácidos, O₂, destrucción de sellantes, degradación de aditivos) y 3 mitigaciones (drenaje, limpieza, biocidas).',
    ],
    examTips:
      'Dibuja el diagrama de cargas del ala (Sustentación hacia arriba vs Peso estructura + Motores + Fuel hacia abajo) para justificar visualmente el alivio de flexión alar.',
  },
  {
    id: 'dev-ata28-safety',
    block: 'ata28',
    title: 'Ventilación, OBIGGS (ATA 47), AAR (ATA 48) y Fuel Jettison (ATA 28-30)',
    prompt:
      'Explica la función e integración de los sistemas de ventilación, inertización (OBIGGS — ATA 47), reabastecimiento en vuelo (AAR — ATA 48) y vaciado rápido de combustible (Jettison — ATA 28-30), aclarando su ámbito civil/militar y normativa CS-25.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Ventilación de depósitos',
        body: 'Reemplaza con aire el combustible consumido y evita sobrepresiones (repostaje a presión/ascenso) o depresiones (descenso). En el ala (ej. A320) conecta al Vent Surge Tank exterior mediante conductos, Float Vent Valves (cierran al paso de líquido), válvulas antirretorno, protectores de sobrepresión, toma NACA y arrestallamas (Flame Arrestor + Ice Protector).',
      },
      {
        heading: '2. OBIGGS (ATA 47) y CS 25.981',
        body: 'Responde al requisito crítico CS 25.981 (prevención de ignición e inflamabilidad, tras 17 eventos y 542 fallecidos desde 1959). Reduce la concentración de O₂ en el espacio vacío del tanque inyectando aire enriquecido en nitrógeno (NEA, ~95% N₂). Tipos: sistema de separación de nitrógeno por membrana de fibra hueca (ASM) alimentado con aire sangrado (permean O₂, CO₂ y H₂O al exterior) o botellas de N₂ a bordo.',
      },
      {
        heading: '3. AAR (ATA 48) vs Jettison (ATA 28-30)',
        body: 'AAR (ATA 48) es EXCLUSIVO de aeronaves militares: permite carga en vuelo mediante receptáculo sin pértiga (Flying Boom), pértiga retráctil o pértiga fija (Probe & Drogue, con sonda-fusible calibrado a 1.316 lb-mástil). Por el contrario, el Fuel Jettison (ATA 28-30, CS 25.1161 / 25.1001) NO es exclusivo militar: se instala también en grandes aviones civiles (ej. B747) cuando las actuaciones exigen reducir rápidamente peso en emergencia hasta el MLW.',
      },
    ],
    mandatoryChecklist: [
      'Ventilación: Surge Tank, toma NACA, Float Vent Valves y Flame Arrestor.',
      'OBIGGS (ATA 47): CS 25.981, ~95% N₂ (NEA), membrana ASM desde aire sangrado vs botellas de N₂.',
      'AAR (ATA 48): EXCLUSIVO militar, 3 configuraciones (sin pértiga/Flying Boom, pértiga retráctil, pértiga fija) y fusible mecánico (1.316 lb).',
      'Jettison (ATA 28-30): NO exclusivo militar (civil grande + militar), CS 25.1161.',
    ],
    examTips:
      'Destaca en mayúsculas la distinción AAR = exclusivo militar vs Jettison = NO exclusivo militar; suele caer directamente como pregunta trampa.',
  },
  {
    id: 'dev-ata28-fqis',
    block: 'ata28',
    title: 'Sistema de Indicación de Combustible (FQIS — ATA 28-40) y Bombas Venturi',
    prompt:
      'Describe todos los elementos del sistema de indicación de combustible (ATA 28-40) explicando por qué se necesitan sondas capacitivas, compensadores y densitómetro para mostrar la masa en cabina, además del papel de las varillas magnéticas y termopares. Explica también la bomba eyectora por efecto Venturi.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Indicación capacitiva (FQIS, ATA 28-40)',
        body: 'El computador de combustible (Fuel Quantity Computer) calcula la masa total (KG) integrando: (a) Sondas capacitivas (aforadores) que miden altura de combustible según variación de capacidad eléctrica entre placas; (b) Compensadores sumergidos que miden la constante dieléctrica real del lote/temperatura de combustible; (c) Densitómetro que mide la densidad ρ para convertir volumen en masa; (d) Termopar para temperatura del fuel y sensores de flujo/presión/bajo nivel.',
      },
      {
        heading: '2. Varillas magnéticas indicadoras (Drip Sticks)',
        body: 'Permiten lectura manual desde tierra bajo el ala sin energía eléctrica en la aeronave: un flotador con imán rodea un tubo guía sellado y el mecánico extrae la varilla graduada hasta acoplarse magnéticamente con el flotador.',
      },
      {
        heading: '3. Bombas sumergidas vs Eyectoras por efecto Venturi',
        body: 'Las bombas booster sumergidas son electrobombas centrífugas (normalmente 2 por motor en el depósito nodriza con sus antirretorno, CS 25.991(b)). Parte de su flujo a alta presión actúa como flujo motriz en una tobera Venturi (bomba eyectora/scavenge, Slide 25): al acelerar crea succión que arrastra combustible de tanques auxiliares hacia el nodriza a través de un difusor, sin partes móviles ni consumo eléctrico adicional.',
      },
    ],
    mandatoryChecklist: [
      'Sonda capacitiva (altura vía ε), Compensador (constante dieléctrica) y Densitómetro (densidad → masa en kg).',
      'Termopar de temperatura, aviso de bajo nivel y sensor de flujo.',
      'Varillas magnéticas: lectura mecánica en tierra sin corriente eléctrica y manteniendo estanqueidad.',
      'Bomba eyectora Venturi: flujo motriz de booster → tobera → depresión/succión → difusor → nodriza, sin partes móviles.',
    ],
    examTips:
      'Dibuja el corte esquemático del Venturi (entrada motriz de booster, tobera, tubería de succión inferior y difusor de salida) y cita CS 25.991.',
  },
  {
    id: 'dev-ata27-tabs',
    block: 'ata27',
    title: 'Sistemas Reversibles vs Irreversibles: Servo-tab vs Trim-tab, límites y restitución de esfuerzos',
    prompt:
      'Explica la frontera y diferencias entre mandos de vuelo reversibles e irreversibles. Detalla las técnicas de asistencia aerodinámica (Cornadura, Handley Page, Servo-tab, Trim-tab y Control Servo puro) y justifica por qué los sistemas irreversibles carecen de trim-tabs aerodinámicos pero requieren restitución de esfuerzos y EHA/EBHA.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Reversibles vs Irreversibles',
        body: 'La frontera empírica está en torno a 200 Knots y 20.000 kg de MTOW. En los reversibles el esfuerzo aerodinámico de charnela (proporcional a ½ρV²·Sc·Cc) se transmite por cables/varillas hasta la palanca: menores costes de desarrollo y mantenimiento, pero limitados en V y MTOW. En los irreversibles los actuadores hidráulicos/eléctricos aportan el 100% de la fuerza sin retorno a cabina: eliminan los límites de V y MTOW y habilitan leyes de control avanzadas, a costa de mayor peso, coste y necesidad obligatoria de sistema de restitución de esfuerzos (artificial feel: muelles, varillas dinamométricas, feel unit).',
      },
      {
        heading: '2. Asistencia aerodinámica y ausencia de Trim-Tab en irreversibles',
        body: 'En reversibles se reduce el momento de charnela mediante: Cornadura / Handley Page (superficie por delante del eje de charnela); Servo-aleta / Balance-tab (unida cinemáticamente a la estructura fija, deflexiona en sentido opuesto a la superficie principal reduciendo el esfuerzo en todo desplazamiento); Aleta de Trim / Trim-tab (ajustada por el piloto para anular esfuerzos F=0 en una condición estacionaria); y Control Servo puro (el piloto mueve solo el tab y la superficie principal flota hasta M=0). En un mando irreversible NO existen trim-tabs aerodinámicos porque el actuador absorbe el momento de charnela y el piloto no siente la superficie; el trimado se hace desplazando el punto neutro del sistema de restitución de esfuerzos o moviendo el THS.',
      },
      {
        heading: '3. Reducción de 3 a 2 circuitos hidráulicos con EHA/EBHA',
        body: 'La introducción de actuadores EHA/EBHA (con respaldo eléctrico local autónomo) permite sustituir la arquitectura clásica de 3 circuitos hidráulicos centrales (Green/Blue/Yellow a 3.000 psi en A320/A340) por 2 circuitos hidráulicos centrales + 2 redes eléctricas (2H+2E, ej. A380 a 5.000 psi / A350 Green & Blue), ahorrando tuberías y peso.',
      },
    ],
    mandatoryChecklist: [
      'Frontera aproximada 200 kt y 20.000 kg + ecuación de esfuerzo F ∝ ½ρV².',
      'Cornadura / Handley Page + diferencia precisa entre Servo-tab (asistencia dinámica opuesta), Trim-tab (equilibrio estacionario F=0) y Control Servo puro (M=0).',
      'Por qué los irreversibles NO llevan trim-tabs aerodinámicos y SÍ requieren restitución de esfuerzos.',
      'Reducción de 3 a 2 circuitos hidráulicos centrales mediante EHA/EBHA (2H+2E).',
    ],
    examTips:
      'Subraya en una frase destacada: "En sistemas irreversibles NO hay trim-tabs aerodinámicos". Es una pregunta clásica de corrección rápida.',
  },
  {
    id: 'dev-ata27-fbw',
    block: 'ata27',
    title: 'Leyes Fly-by-Wire (FBW): Degradación y modos en Vuelo, Aterrizaje y Tierra',
    prompt:
      'Explica la cadena completa de degradación de leyes de control en un sistema Fly-by-Wire (Airbus) y describe en detalle qué controla el piloto y qué protecciones actúan en Normal Law durante los modos Vuelo (Flight), Aterrizaje (Flare) y Tierra (Ground), tanto longitudinal como lateralmente.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Cadena de degradación (ATA 27 Slide 49)',
        body: 'Normal Laws → (ante la mayoría de fallos dobles de computador, hidráulica o alerones) → Alternate Laws → (ante ciertos fallos triples o dobles no detectados) → Direct Laws (recuperable a Alternate mediante intervención de la tripulación) → (ante fallo total final) → Mechanical Reversion, donde únicamente permanecen operativos mecánicamente el estabilizador horizontal móvil (THS) y el timón de dirección (Rudder).',
      },
      {
        heading: '2. Ley Normal: Modos Longitudinal y Lateral/Direccional',
        body: 'Longitudinal — Modo Vuelo: parámetro de control = factor de carga (n), compensación automática de cabeceo (auto-trim) y 5 protecciones de envolvente (Actitud de cabeceo, Factor de carga +2.5/-1g limpio o +2/0g flaps + alivio de ráfagas, Ángulo de alabeo, Alto ángulo de ataque α_max y Sobrevelocidad V_MO). Modo Aterrizaje (Flare, h < 50 ft): pasa a control de Actitud conservando protecciones de n, α_max y actitud. Modo Tierra: Control Directo con ley de protección VMU. Lateral/Direccional — Modo Vuelo/Aterrizaje: control de ángulo de balance con protección de alabeo máximo, coordinación de giro, amortiguación de balanceo holandés y control de resbalamiento β. Modo Tierra: Control Directo con ley VMCG (actuación automática de spoilers y timón ante fallo de motor en carrera de despegue).',
      },
    ],
    mandatoryChecklist: [
      'Cadena exacta: Normal → Alternate → Direct → Mechanical Reversion (con THS y Rudder mecánicos).',
      'Las 5 protecciones de Flight Mode (actitud, factor de carga n, bank angle, High AOA/α_max, V_MO).',
      'Longitudinal Vuelo: demanda n (+2.5/-1g limpio, +2/0g flaps) + auto-trim.',
      'Longitudinal Flare (<50 ft): demanda Actitud.',
      'Modo Tierra: Control Directo + protección VMU (cabeceo) y VMCG (direccional).',
      'Lateral Vuelo: coordinación de giro, amortiguación Dutch Roll y control de β.',
    ],
    examTips:
      'Recuerda anotar el umbral de entrada a Flare Mode (< 50 ft) y los límites g limpios (+2.5/-1g) frente a configuración con flaps (+2/0g).',
  },
  {
    id: 'dev-ata27-spoilers-flaps',
    block: 'ata27',
    title: 'Spoilers, Flaps (prevención de asimetrías), Krüeger vs Slat y SWRS',
    prompt:
      'Explica: (1) el sentido de extensión y efecto aerodinámico de los Flight y Ground Spoilers; (2) el mecanismo de prevención de asimetrías en flaps (APPU/SPPU/IPPU/FPPU, STL, WTB) y diferencia Krüeger vs Slat; y (3) el sistema SWRS (α_shaker vs α_pusher y variables de umbral).',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Flight Spoilers y Ground Spoilers',
        body: 'En control lateral, los Flight Spoilers se extienden en el ala que BAJA (interior del giro), reduciendo su sustentación (↓CL) y aumentando la resistencia parásita (↑CD), ayudando al alabeo sin generar guiñada adversa (generan guiñada pro-giro). A mayor deflexión progresiva sirven también para: deceleración en vuelo (speedbrakes simétricos), alivio de cargas de ráfaga (MLA, desplazando sustentación hacia el encastre) y deceleración en tierra. Los Ground Spoilers solo actúan en deceleración en tierra (lift dumping total para cargar las ruedas y frenar).',
      },
      {
        heading: '2. Flaps: Asimetrías y Krüeger vs Slat',
        body: 'La unidad de control compara de forma redundante los sensores de posición/velocidad APPU (puntas de ala), SPPU, IPPU y FPPU (en PCU). Ante discrepancia, detiene el sistema y bloquea mediante WTB (Wing Tip Brakes) con avisos FLAP ASY / FLAP FAIL; los STL (System Torque Limiter) limitan el par en ejes de transmisión. Ante fallo simple de motor en PCU trabaja a "full torque – half speed". Frente al Slat (que "sopla" la capa límite, condiciona el perfil en crucero y es más ligero/simple), el Flap Krüeger no condiciona el perfil limpio/crucero pero tiene mayor peso y complejidad mecánica.',
      },
      {
        heading: '3. SWRS (Stall Warning and Recovery System)',
        body: 'Se instala cuando la pérdida natural no cumple CS 25.201–207. Primero activa el Stick Shaker (aviso táctil por vibración) y a mayor ángulo de ataque el Stick Pusher (empuje de recuperación morro abajo), cumpliéndose siempre α_shaker < α_pusher. Sus umbrales son variables según 3 parámetros: deflexión de Flap (°), detección de Hielo (AI) y velocidad de entrada en pérdida ("entry rate" α̇).',
      },
    ],
    mandatoryChecklist: [
      'Spoilers en viraje: ala que baja, ↓CL, ↑CD, SIN guiñada adversa.',
      '4 funciones de Flight Spoilers vs única función en tierra de Ground Spoilers.',
      'Acrónimos de asimetría en flaps: APPU/SPPU/IPPU/FPPU, STL, WTB, PCU (full torque - half speed).',
      'Krüeger (no condiciona crucero, más peso/complejidad) vs Slat (sopla capa límite, condiciona crucero, menor peso).',
      'SWRS: α_shaker < α_pusher y las 3 variables (Flap, Hielo/AI, Entry rate α̇).',
    ],
    examTips:
      'Nunca pongas α_pusher < α_shaker ni que el spoiler sale en el ala que sube; son los dos errores más penalizados de ATA 27.',
  },
  {
    id: 'dev-ata27-cs25',
    block: 'ata27',
    title: 'Normativa CS-25 de Mandos de Vuelo y Tabla de Fuerzas Máximas del Piloto',
    prompt:
      'Expón los bloques normativos de CS-25 aplicables a mandos de vuelo (25.143–149 con tabla completa de fuerzas máximas del piloto, 25.161–181 trim y estabilidad, 25.201–207 pérdida, 25.391–459 cargas y limitadores, y 25.651–703 diseño y fallos).',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Control y Maniobrabilidad (CS 25.143–149)',
        body: 'Exige vuelo seguro con piloto de habilidad normal en todas las fases, pesos/CG y fallo(s) de motor, respetando la tabla de fuerzas máximas en cabina (en libras):',
        table: {
          headers: ['Mando', 'Breve — Dos manos', 'Breve — Una mano', 'Prolongada'],
          rows: [
            ['Cabeceo (Pitch)', '75 lb (~334 N)', '50 lb (~222 N)', '10 lb (~44.5 N)'],
            ['Balance (Roll)', '50 lb (~222 N)', '25 lb (~111 N)', '5 lb (~22.2 N)'],
            ['Guiñada (Yaw)', '150 lb (~667 N)', '—', '20 lb (~89 N)'],
          ],
        },
      },
      {
        heading: '2. Trim, Estabilidad, Cargas Estructurales y Diseño',
        body: 'CS 25.161 exige poder trimar en los 3 ejes (fuerza = 0) incluso con motor crítico inoperativo. CS 25.171–181 exige estabilidad estática longitudinal (retorno a V_TRIM ± 0,1·V_TRIM y pendiente mínima F > 1 lb / 6 kt), direccional y lateral. CS 25.201–207 regula pérdida sin caída de ala y pérdida en giro. CS 25.391–459 impone resistencia de charnelas, condiciones asimétricas, cargas de flaps (25.345) y el principio "Fuerza sistemas limitadores < Fuerza máx. Pilotos". CS 25.651–703 exige pruebas de carga, ausencia de interferencias, diseño anti-montaje erróneo (fool-proofing), control tras bloqueo (jam) o runaway e indicaciones de flap/trim.',
      },
    ],
    mandatoryChecklist: [
      'Tabla completa de fuerzas máximas (Pitch 75/50/10 lb, Roll 50/25/5 lb, Yaw 150/20 lb).',
      'CS 25.161 (trimado en 3 ejes a F=0, motor crítico) y CS 25.171–181 (V_TRIM ± 0,1 V_TRIM y >1 lb / 6 kt).',
      'CS 25.391–459: Fuerza sistemas limitadores < Fuerza máx. Pilotos.',
      'CS 25.651–703: fool-proofing (montaje erróneo), jam/runaway e indicaciones.',
    ],
    examTips:
      'Memoriza la columna prolongada (10 / 5 / 20 lb) y breve dos manos (75 / 50 / 150 lb); en un examen escrito te dará la tabla completa sin dudar.',
  },
  {
    id: 'dev-ata6x7x-inst',
    block: 'ata6x7x',
    title: 'Tabla completa de Instrumentación de Planta de Potencia y Hélice (ATA 77 / 61)',
    prompt:
      'Construye la tabla de instrumentación de motor y hélice (NH, NL, NP, Tinlet, ITT/EGT, Torque, Flujo de Combustible, Presión/Temp de Aceite, Vibración y EPR), indicando qué mide cada parámetro, ubicación aproximada, principio físico/tipo de sensor y unidades.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: 'Tabla maestra de instrumentación (PW127G / Turbofán)',
        table: {
          headers: ['Parámetro', 'Magnitud medida', 'Principio / Tipo de Sensor', 'Unidades'],
          rows: [
            ['NH (N2/N3)', 'Velocidad eje alta presión (HP)', 'Sonda magnética de impulsos + rueda fónica (dual NH1/NH2)', '% (33.300 rpm = 100%)'],
            ['NL (N1)', 'Velocidad eje baja presión / Fan', 'Sonda magnética de impulsos (Intercompressor Case)', '% (27.700 rpm = 100%)'],
            ['NP', 'Velocidad turbina potencia / hélice', 'Sonda magnética en RGB y sensores magnéticos en hélice', '% / RPM (1.200 prop rpm)'],
            ['Tinlet (T1.8/T2)', 'Temperatura admisión aire motor', 'Sensor térmico en carcasa de admisión', '°C / K'],
            ['ITT / EGT (T495/T5)', 'Temperatura inter-turbina / gases escape', 'Termopar doble elemento Tipo K: Chromel (+) / Alumel (−) en NGV LP', '°C'],
            ['Torque (TRQ/TQ)', 'Par entregado al eje de hélice', 'Desfase angular entre Torque Tube elástico y Reference Tube (o presión aceite)', 'lb·ft (11.576) / % / PSI'],
            ['Fuel Flow (FF)', 'Caudal de combustible a cámara', 'Caudalímetro (Flow Meter) en línea de alimentación', 'KG/H · lbs/s · GPH'],
            ['Oil P / T / Qty', 'Presión, temp y cantidad aceite', 'Transmisor presión + switch baja presión + ΔP filtro + RTD + Chip Detector', 'PSI, °C, QT'],
            ['VIB (E / P)', 'Vibración motor y hélice', 'Acelerómetros / sensores de vibración en ECAM secundaria', 'Unidades adim.'],
            ['EPR', 'Relación de presiones del motor', 'Transductores de presión total admisión/escape (P5/P2)', 'Ratio adim.'],
          ],
        },
        body: 'Recuerda además que la AGB (arrastrada desde eje HP vía bevel gears y tower shaft) mueve accesorios del motor/avión, mientras que la PGB/RGB reduce la velocidad de la Turbina de Potencia libre (NP) hasta la hélice e integra los sensores de Torque y NP.',
      },
    ],
    mandatoryChecklist: [
      'NH, NL, NP mediante sondas magnéticas + rueda fónica.',
      'ITT/EGT mediante termopar Tipo K (Chromel positivo / Alumel negativo).',
      'Torque mediante desfase angular entre Torque Tube y Reference Tube (en PGB/RGB).',
      'Tinlet, Fuel Flow, Aceite (P/T/ΔP filtro/chip detector), Vibración y EPR con sus unidades.',
      'Diferencia de ejes entre AGB (eje HP) y PGB/RGB (turbina libre NP).',
    ],
    examTips:
      'Dos detalles que siempre distinguen el 10 en esta pregunta: escribir "Chromel (+) / Alumel (−)" en el termopar de ITT y "desfase entre Torque Tube y Reference Tube" en la medida de par.',
  },
  {
    id: 'dev-ata6x7x-start',
    block: 'ata6x7x',
    title: 'Arranque neumático en 3 fases, AGB vs PGB y aceite motor vs hélice',
    prompt:
      'Explica: (1) las fuentes y hardware del arranque neumático y sus 3 fases secuenciales; (2) las diferencias entre AGB y PGB/RGB (accionamiento, ubicación y equipos movidos); y (3) las diferencias funcionales entre el sistema de aceite del motor y el de la hélice.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Arranque neumático (hardware y 3 fases)',
        body: 'Fuentes de aire comprimido (Slide 34): (a) APU, (b) equipo de tierra (Ground Start Supply / ASU) o (c) sangrado cruzado (Cross-bleed) desde otro motor en marcha. El aire atraviesa el pilón y la válvula de control de aire (Starter Air Valve) hacia el arrancador de turbina de aire montado en la AGB, que transmite par por reductora y embrague (Clutch). Fases: Fase 1 (Motoring / Giro en frío): la válvula abre y el aire acelera el eje HP (NH) creando flujo de aire limpio en cámara; Fase 2 (Ignición y Combustible): al alcanzar el régimen de encendido se energizan los excitadores/bujías y se abre el paso de combustible (light-up, comprobando subida de EGT/ITT); Fase 3 (Aceleración y Corte): el motor asiste hasta velocidad autosostenida, momento en que cierra la Starter Air Valve, corta la ignición y el embrague desacopla el arrancador.',
      },
      {
        heading: '2. AGB vs PGB/RGB',
        body: 'AGB (Accessory Gearbox): toma potencia del eje HP mediante engranajes cónicos (bevel gears) y tower shaft. Mueve arrancador, bomba de combustible, bomba de aceite, respiradero centrífugo, PMA del FADEC, IDG/generador y bombas hidráulicas. PGB/RGB (Propeller/Reduction Gearbox): acoplada a la turbina libre de potencia (NP), reduce de 20.000 rpm a 1.200 rpm para la hélice e integra torque shaft/sensores, freno de hélice, sonda NP, bomba PCU/OSG y generador AC.',
      },
      {
        heading: '3. Aceite de motor vs Aceite de hélice',
        body: 'El aceite de motor lubrica y refrigera rodamientos y AGB e intercambia calor con aire (ACOC) y combustible (FCOC); lleva válvula de alivio y válvula de bypass en el filtro para jamás cortar la lubricación si se colmata. El aceite de hélice (RGB/PGB), además de lubricar engranajes y calentar la admisión (anti-hielo), actúa como fluido de potencia hidráulica enviado por PCM/PCU a través del tubo de transferencia concéntrico para variar el paso de pala (fino, grueso, abanderamiento con ayuda de contrapesos de tungsteno).',
      },
    ],
    mandatoryChecklist: [
      '3 fuentes neumáticas: APU, equipo de tierra (ASU) y Cross-bleed.',
      'Hardware: Starter Air Valve, turbina de arranque, reductora y embrague (Clutch) en la AGB.',
      'Las 3 fases lógicas del arranque (motoring inicial → ignición + combustible → velocidad autosostenida y cutout/desembrague).',
      'AGB (desde eje HP vía bevel gears + tower shaft) vs PGB/RGB (desde turbina de potencia NP hacia hélice).',
      'Aceite motor (lubricación/refrigeración/bypass filtro) vs aceite hélice (medio hidráulico de paso + contrapesos de tungsteno).',
    ],
    examTips:
      'No olvides mencionar el embrague (Clutch) en el arrancador: evita que el motor arrastrara al arrancador a sobrevelocidad tras alcanzar régimen autosostenido.',
  },
  {
    id: 'dev-ata6x7x-fadec-ecam',
    block: 'ata6x7x',
    title: 'FADEC, Neumático Interno, Reversa y Avisos ECAM/EICAS',
    prompt:
      'Explica la arquitectura y funciones del FADEC, las funciones del sistema neumático interno del motor (sellado, refrigeración, bleed), el funcionamiento básico de las reversas (CS 25.933) y la clasificación de avisos ECAM (Warnings rojos vs Cautions ámbar vs Beta).',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. FADEC y Neumático Interno',
        body: 'El FADEC se alimenta de su alternador dedicado (PMA) con respaldo de 115 V 400 Hz del avión. Controla HMU/FMU, ignición, VBV/VSV/HBV, HPTCC/LPTCC, paso de hélice, reversa y protecciones (sobrevelocidad, surge, TCM, PSLPS, auto-feather). El neumático interno cumple 7 funciones: refrigeración de cámara/NGV/álabes/discos, estabilidad de compresor (HBV), refrigeración de accesorios, sellado de cámaras de rodamientos por sobrepresión p1 > p0 en sellos de laberinto/carbono, control de carga axial, antihielo del motor y sangrado para ECS/AICE/OBOGGS.',
      },
      {
        heading: '2. Reversas (CS 25.933) y Avisos ECAM',
        body: 'Las reversas en turbofán (puertas pivotantes o bloqueadoras + cascadas) redirigen hacia adelante el flujo frío del fan mediante actuación hidráulica (ECU → HCU) con múltiples bloqueos independientes para impedir despliegue en vuelo. En ECAM: WARNINGS (rojo, acción inmediata) = 1/2 E/FIRE, 1/2 E/OIL P, 1/2 NL OVSP, PROP BRK, AUTFTR. CAUTIONS (ámbar) = 1/2 FUEL P, 1/2 FUEL C, 1/2 FIRE DET, 1/2 EEC, 1/2 EPC, APR, IEDS, y los avisos ámbar de paso tierra/reversa BETA MODE, BETA UNLK (detén FI abierto) y BETA OVRD (detén FI desactivado).',
      },
    ],
    mandatoryChecklist: [
      'FADEC alimentado por PMA propio + respaldo 115 V AC y lista de lazos/protecciones (HMU, VBV/VSV, PSLPS, auto-feather).',
      'Sellado de cojinetes por aire presurizado p1 > p0 en sellos de laberinto/carbono + HBV + sangrados.',
      'Reversa sobre flujo de fan (CS 25.933) con bloqueos independientes anti-despliegue en vuelo.',
      'Distinción exacta entre WARNINGS rojos (E/FIRE, E/OIL P, NL OVSP, PROP BRK, AUTFTR) y CAUTIONS ámbar (FUEL P/C, FIRE DET, EEC, EPC, BETA).',
    ],
    examTips:
      'Si recuerdas que el aceite de rodamientos se sella con aire del compresor a p1 > p0 y no con una junta hermética por contacto rígido, evitarás una confusión típica.',
  },
  {
    id: 'dev-gen-vv',
    block: 'general',
    title: 'Proceso de Validación y Verificación (Modelo en V) y Fases de Desarrollo',
    prompt:
      'Define con precisión Validación frente a Verificación (a nivel de requerimientos y de producto), dibuja y explica el Modelo en V aeronáutico con su documentación y niveles de ensayo, y relaciona las fases del proyecto con la curva de compromiso de costes.',
    estimatedMinutes: 12,
    modelAnswerSections: [
      {
        heading: '1. Validación vs Verificación',
        body: 'Validación de Requerimientos: asegurar que los requisitos son CORRECTOS y COMPLETOS para alcanzar la seguridad y satisfacer al cliente bajo las restricciones del programa. Validación del Producto: demostrar que el producto final cumple las necesidades implícitas del cliente. Verificación (del Diseño / Producto): aportar evidencias objetivas (análisis, inspección, ensayo) de que el diseño y el producto cumplen los requerimientos especificados.',
      },
      {
        heading: '2. Ramas del Modelo en V (Slide 22)',
        body: 'Rama izquierda descendente (Validación de requisitos): A/C Functional Requirements (TLAR) → FRD/TLSRD → SRD/SDD → SID/SIRD → PTS/DS/EIRD → Desarrollo/Fabricación de equipo. Rama derecha ascendente (Verificación e integración): Equipment Test (ATR/QTR) → System & Multi-System Test (LTR/SITR) → Ground Test (GTR) → Flight Test (FTR) → Route Proving → Certificación de la Aeronave.',
      },
      {
        heading: '3. Fases y compromiso de costes',
        body: 'Fases: Estudio/Viabilidad → Conceptual (hasta PDR) → Definición (PDR hasta CDR / Go Ahead) → Desarrollo/Puesta a punto (hasta 1er Artículo / EIS) → Serie. Hacia el final de la Definición (~Go Ahead) queda ya comprometido entre el 70% y el 85% del coste total del ciclo de vida, pese a haberse ejecutado aún un porcentaje pequeño de pagos reales.',
      },
    ],
    mandatoryChecklist: [
      'Definición literal de Validación (correctos/completos + necesidades cliente) vs Verificación (evidencias de cumplimiento de requisitos).',
      'Rama izquierda descendente completa: TLAR → FRD/TLSRD → SRD/SDD → SID/SIRD → PTS/DS/EIRD.',
      'Rama derecha ascendente completa: ATR/QTR → LTR/SITR → GTR → FTR → Route Proving → Certificación.',
      'Hitos PDR / CDR y fases Conceptual, Definición, Desarrollo, Serie.',
      'Curva de costes: 70%–85% del coste comprometido antes de entrar en Desarrollo.',
    ],
    examTips:
      'Dibuja la "V" grande con flechas de trazabilidad horizontales desde SRD/SDD/PTS hacia el bloque central de Test Requirements (ATR, QTR, LTR, SITR, GTR, FTR).',
  },
  {
    id: 'dev-gen-norm',
    block: 'general',
    title: 'Certificado de Tipo, Jerarquía Normativa EASA (Part 21) y Estructura CS-25',
    prompt:
      'Explica la jerarquía legal EASA (Hard Rules, Implementing Rules, Soft Rules), el papel de DOA/POA en Part 21, el proceso hasta el Certificado de Tipo (TC) y Certificado de Aeronavegabilidad (CofA), y la estructura completa de subpartes de CS-25.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Jerarquía legal EASA y Part 21',
        body: 'Nivel 1 — Hard Rule (Ley, ¿QUÉ?): Reglamento Base (UE) 2018/1139. Nivel 2 — Implementing Rules (Ley, ¿CÓMO?): Reglamento (UE) 748/2012 (Aeronavegabilidad Inicial), Anexo Part 21. Nivel 3 — Soft Rules (EASA): CS (obligatorias una vez fijada la base de certificación), AMC (medios aceptables recomendados) y GM (guía no obligatoria). En Part 21 destacan: Subparte B (TC/RTC), Subparte G (POA), Subparte H (CofA), Subparte J (DOA), Subparte K/M/O/P.',
      },
      {
        heading: '2. De la DOA al TC y al CofA individual',
        body: 'El solicitante de TC debe acreditar capacidad mediante DOA (21A.14), presentar plano 3D y datos preliminares (21A.15), acordar la base de certificación (CS-25/34/36, 21A.16–.17) y demostrar cumplimiento con inspecciones y ensayos en tierra y vuelo (21A.20, .31–.34). Cada avión de serie producido bajo POA (Subparte G, sistema de calidad 21A.139) obtiene su CofA individual (21A.173) presentando: (1) Statement of Conformity, (2) Weight & Balance report y (3) Flight Manual (AFM).',
      },
      {
        heading: '3. Estructura de CS-25',
        body: 'Book 1 (CS) y Book 2 (AMC). Subpartes: A (General), B (Flight), C (Structure), D (Design & Construction, ej. 25.803 evacuación ≤90 s para >44 pax), E (Powerplant), F (Equipment), G (Operating Limitations & Info), H (EWIS) y J (Gas Turbine APU Installation) — sin Subparte I — más Apéndices (C hielo, F fuego, I ATTCS, J evacuación).',
      },
    ],
    mandatoryChecklist: [
      'Jerarquía: Reg. 2018/1139 (Hard) → Reg. 748/2012 Part 21 (IR) → CS / AMC / GM (Soft).',
      'Subpartes Part 21 clave: B (TC), G (POA), H (CofA), J (DOA).',
      '3 documentos del CofA individual (21A.173): Statement of Conformity, Weight & Balance, AFM.',
      'Todas las Subpartes de CS-25: A, B, C, D, E, F, G, H (EWIS), J (APU) y ausencia de Subparte I.',
    ],
    examTips:
      'Mencionar el límite de 17 de octubre de 2003 (CS-25) y el Changed Product Rule (21A.101) redondea la respuesta normativa.',
  },
  {
    id: 'dev-gen-251309',
    block: 'general',
    title: 'CS 25.1309, Herramientas de Safety Assessment (FHA/FMEA/FTA/CCA) y Fail-Safe',
    prompt:
      'Explica el principio de relación inversa de CS 25.1309 (clasificación de severidades y límites de probabilidad), distingue las herramientas FHA, FMEA, FTA y CCA (ZSA/PRA/CMA) y resume el Fail-Safe Design Concept.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Relación inversa de CS 25.1309',
        body: 'Cuanto más grave es la Condición de Fallo sobre el avión, tripulación y ocupantes, menor debe ser su probabilidad media por hora de vuelo: No Safety Effect (sin requisito), Minor → Probable (<10⁻³ ref.), Major → Remote (≤10⁻⁵), Hazardous → Extremely Remote (≤10⁻⁷), Catastrophic → Extremely Improbable (≤10⁻⁹/FH Y no puede resultar de un fallo simple, CS 25.1309(b)). Además 25.1309(c) clasifica alertas en Warning (acción inmediata), Caution (conciencia inmediata y acción posterior), Advisory y Message.',
      },
      {
        heading: '2. Herramientas de análisis y Fail-Safe',
        body: 'FHA (Functional Hazard Assessment): examen sistemático funcional inicial para fijar severidades y objetivos. FMEA: análisis inductivo (abajo → arriba) de efectos de cada fallo de componente. FTA / Diagramas de Dependencia: análisis deductivo (arriba → abajo) con puertas lógicas AND/OR y cálculo booleano de probabilidades. CCA (Common Cause Analysis): ZSA (seguridad zonal), PRA (riesgos particulares externos: fuego, fugas, rayo, aves) y CMA (verificar independencia de eventos). Fail-Safe: asumir cualquier fallo simple en vuelo (no catastrófico), evaluar fallos posteriores detectados o latentes (P = λT/2) y combinar ≥2 principios (redundancia, segregación, integridad, detectabilidad, error-tolerance).',
      },
    ],
    mandatoryChecklist: [
      'Las 5 severidades con sus términos cualitativos y umbrales (10^-3, 10^-5, 10^-7, 10^-9) + regla "No single failure" en Catastrophic.',
      'Clasificación de alertas 25.1309(c): Warning, Caution, Advisory, Message.',
      'FMEA (inductivo abajo-arriba) vs FTA (deductivo arriba-abajo).',
      'CCA: Zonal (ZSA), Particular Risk (PRA) y Common Mode (CMA).',
      'Fail-Safe: fallo simple + fallos subsiguientes detectados o latentes y combinación de principios.',
    ],
    examTips:
      'No confundas nunca inductivo (FMEA) con deductivo (FTA); es el detalle que más miran los profesores al corregir seguridad de sistemas.',
  },
  {
    id: 'dev-ata24-unifilar',
    block: 'ata24',
    title: 'Esquema Unifilar Eléctrico (Bimotor) y Justificación APU / ETOPS',
    prompt:
      'Explica cómo se estructura el esquema unifilar eléctrico de un bimotor de transporte (2 generadores primarios, APU, toma exterior GPU, barras normales/esenciales/emergencia/tierra, TRUs, baterías e inversor) y justifica el papel de la APU en operaciones ETOPS.',
    estimatedMinutes: 10,
    modelAnswerSections: [
      {
        heading: '1. Estructura del Esquema Unifilar',
        body: 'En cabecera se sitúan GEN1 y GEN2 (115/200 V 400 Hz o VF) conectados vía CG1/CG2 a las Barras Normales AC G1 y G2, enlazadas por la barra tie mediante contactores CT1/CT2 (BTB). A esa línea tie acometen el GEN APU (CGAPU) y la Toma Exterior GPU (CGPU), que además puede energizar las Barras de Servicio en Tierra (AC y DC por TRT). Desde las barras normales AC se alimentan la Barra Esencial AC (Desconectable → Última) y los transformadores-rectificadores TR1, TR2 (hacia Barra Normal DC) y TR/ES (hacia Barra Esencial Última DC). Las Baterías conectan directamente a la Barra Caliente y por CBAT a la Barra Esencial Última DC, alimentando el Inversor Estático (DC→AC) que sostiene la Barra Esencial Última AC en emergencia total (apoyado por la RAT en aviones equipados).',
      },
      {
        heading: '2. Justificación APU / ETOPS',
        body: 'En operaciones ETOPS (Extended-range Twin-engine Operational Performance Standards), un bimotor debe garantizar la continuidad segura del vuelo y desvíos prolongados de hasta 120–180+ minutos tras el fallo de un motor (y por tanto de su generador primario) y eventuales fallos adicionales. Si falla GEN1, queda un único generador operativo (GEN2); arrancar y mantener en línea el generador de la APU restablece la doble fuente independiente de generación AC (evitando operar con fuente única o agotar baterías en un desvío largo) y suministra además aire sangrado de respaldo.',
      },
    ],
    mandatoryChecklist: [
      'Generadores primarios (GEN1/GEN2) + tie bus (CT1/CT2 o BTB) + APU + GPU.',
      'Barras normales AC/DC, Esencial AC/DC, Tierra AC/DC y Barra Caliente.',
      'TRUs (AC→DC) + Baterías + Inversor Estático (DC→AC) + RAT.',
      'Justificación ETOPS: tras pérdida de un motor/generador en ruta extendida, la APU restaura redundancia eléctrica (y neumática) sin depender solo de 1 generador ni agotar baterías.',
    ],
    examTips:
      'Practica dibujando primero el esquema en papel en la pestaña "Esquemas (Modo Ocultar Etiquetas)" antes del examen.',
  },
];
