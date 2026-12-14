import { ReliabilityExercise } from '../types';

export const RELIABILITY_EXERCISES: ReliabilityExercise[] = [
  {
    id: 'rel-wiper',
    title: 'Sistema Limpiaparabrisas (Barra DC + Fusible + Relé)',
    subtitle: 'Análisis de Dependencia CA vs CC y Fallo Latente en Interruptor/Fusible',
    block: 'ata24',
    scenario:
      'Un limpiaparabrisas de parabrisas de cabina (Piloto / Copiloto) se alimenta desde la Barra 28 V DC Esencial a través de un Fusible/CB (F1), un relé/interruptor de mando (K1) y un motor eléctrico (M1). Analiza por separado la condición de pérdida de función (Circuito Abierto, CA) frente al accionamiento intempestivo / falso consumo (Cortocircuito, CC) y cómo influye el fallo latente de la protección.',
    components: [
      {
        code: 'BUS',
        name: 'Barra 28 V DC Esencial',
        role: 'Suministro eléctrico primario',
        lambdaPerFh: 1e-6,
      },
      {
        code: 'F1',
        name: 'Fusible / CB (Protección)',
        role: 'Protege contra sobrecorriente y cortocircuito aguas abajo',
        lambdaPerFh: 2e-6,
      },
      {
        code: 'K1',
        name: 'Relé / Interruptor de Mando',
        role: 'Conmutación ON/OFF del motor',
        lambdaPerFh: 8e-6,
      },
      {
        code: 'M1',
        name: 'Motor + Reductora Limpiaparabrisas',
        role: 'Accionamiento mecánico de la escobilla',
        lambdaPerFh: 2e-5,
      },
    ],
    openCircuitAnalysis: {
      topology: 'Serie',
      effect: 'Pérdida de función (el limpiaparabrisas NO arranca cuando llueve)',
      formulaTex:
        'P_{\\text{pérdida}}(t) \\approx \\left(\\lambda_{\\text{BUS}} + \\lambda_{F1,\\text{CA}} + \\lambda_{K1,\\text{CA}} + \\lambda_{M1,\\text{CA}}\\right)\\cdot t',
      notes:
        'En fallo a Circuito Abierto (CA), basta que falle UNO cualquiera de los elementos de la cadena para interrumpir el paso de corriente. Por tanto, en el diagrama de dependencia todos van en SERIE (puerta OR en el árbol de fallos). Si añadimos un segundo limpiaparabrisas independiente para el copiloto con su propio fusible F2, relé K2 y motor M2, ambos canales quedan en PARALELO respecto a la pérdida total de visibilidad (pero siguen compartiendo en serie la barra común si no se segregan barras).',
    },
    shortCircuitAnalysis: {
      topology: 'Paralelo',
      effect: 'Accionamiento intempestivo o cortocircuito en barra (si falla F1 latente)',
      formulaTex:
        'P_{\\text{corto en barra}} = P_{CC,\\text{cable/motor}} \\cdot P_{FL}(F1) = (\\lambda_{\\text{CC}}\\cdot t)\\cdot \\left(\\frac{\\lambda_{F1,\\text{bloqueo}} \\cdot T}{2}\\right)',
      notes:
        'Un cortocircuito (CC) aguas abajo del fusible F1 solo tumba la Barra 28 V DC si simultáneamente el fusible F1 falla de forma LATENTE (no abre cuando debe). Como el fusible solo se comprueba cada T horas de mantenimiento, su probabilidad de estar fallado al ocurrir el corto es P_FL = λ_F1 · T / 2 (exposición media T/2). Por el contrario, un CC en el interruptor K1 (contacto pegado) provoca funcionamiento continuo indeseado.',
    },
    latentFailureFormulaTex:
      'P_{\\text{FL}} = \\frac{\\lambda_{\\text{latente}} \\cdot T}{2} \\quad \\Longrightarrow \\quad P_{\\text{conjunta}} / \\text{FH} = \\lambda_{\\text{activo}} \\cdot \\left(\\frac{\\lambda_{\\text{latente}} \\cdot T}{2}\\right)',
    latentFailureExplanation:
      'Si un fallo no se detecta en cabina ni durante el vuelo (fallo latente: fusible bloqueado cerrado, línea de respaldo cortada en CA sin testigo, válvula de bypass atascada), su probabilidad media de estar presente en un instante cualquiera del intervalo de inspección T es λ·T/2 (suponiendo λ·T ≪ 1). Multiplicada por la tasa λ_activo del evento desencadenante en vuelo de duración t, la probabilidad media por hora de vuelo es P_conjunta / FH = λ_activo · (λ_latente · T / 2).',
    defaultParams: {
      lambda1: 2e-5,
      lambda2: 5e-6,
      flightTimeHours: 2,
      checkIntervalHours: 1000,
    },
    checks: [
      {
        id: 'wiper-c1',
        prompt:
          'Si analizamos la PÉRDIDA DE FUNCIÓN (fallo a Circuito Abierto, CA) de una sola rama [Barra → Fusible F1 → Relé K1 → Motor M1], ¿cómo se disponen en el diagrama de dependencia?',
        options: [
          'En paralelo, porque hace falta que fallen todos a la vez para perder el motor.',
          'En serie, porque el circuito abierto de cualquiera de ellos (Barra OR F1 OR K1 OR M1) interrumpe el funcionamiento.',
          'F1 y K1 en paralelo y M1 en serie.',
          'Depende de si el fusible está en corto o abierto.',
        ],
        correctIndex: 1,
        explanation:
          'Para pérdida de función por CA, la corriente necesita continuidad en toda la cadena: cualquier interrupción individual anula el servicio, lo que equivale a un bloque en SERIE (puerta OR).',
      },
      {
        id: 'wiper-c2',
        prompt:
          '¿Qué ocurre si el cableado entre K1 y M1 sufre un CORTOCIRCUITO a masa y el fusible F1 funciona correctamente?',
        options: [
          'El motor gira al doble de velocidad de forma continua.',
          'F1 abre el circuito aislando el corto: se pierde el limpiaparabrisas (pérdida de función), pero la Barra 28 V DC queda protegida.',
          'La Barra 28 V DC pierde tensión irreversiblemente aunque F1 abra.',
          'Se produce una condición Catastrófica en la RAT.',
        ],
        correctIndex: 1,
        explanation:
          'La misión del fusible/CB es precisamente convertir un cortocircuito aguas abajo (que tumbaría la barra común) en un fallo aislado de esa rama: F1 funde, protege la Barra 28 V DC y solo se pierde la carga protegida.',
      },
    ],
  },
  {
    id: 'rel-fire',
    title: 'Detección de Fuego de Motor (Bucle Doble A & B — CS 25.1203)',
    subtitle: 'Contraste CA (Pérdida de Detección) vs CC (Falso Aviso) con Fusibles y Barra DC',
    block: 'ata6x7x',
    scenario:
      'Según CS 25.1203 (ATA 26), un sistema de detección de fuego de motor utiliza dos bucles continuos redundantes (Loop A y Loop B) alimentados desde la Barra DC Esencial a través de fusibles independientes F_A y F_B hacia la FDU (Fire Detection Unit). Compara la arquitectura lógica AND vs OR frente a Circuito Abierto (pérdida de aviso ante fuego real) y Cortocircuito (falso aviso de fuego en cabina).',
    components: [
      {
        code: 'DC_BUS',
        name: 'Barra 28 V DC Esencial (común)',
        role: 'Alimentación eléctrica de la FDU',
        lambdaPerFh: 1e-6,
      },
      {
        code: 'LOOP_A',
        name: 'Bucle Detector A + Fusible F_A',
        role: 'Sensor continuo neumático/resistivo canal A',
        lambdaPerFh: 3e-5,
      },
      {
        code: 'LOOP_B',
        name: 'Bucle Detector B + Fusible F_B',
        role: 'Sensor continuo neumático/resistivo canal B',
        lambdaPerFh: 3e-5,
      },
      {
        code: 'FDU',
        name: 'Unidad Lógica FDU (AND / OR)',
        role: 'Procesado de integridad y disparo de aviso FIRE',
        lambdaPerFh: 5e-6,
      },
    ],
    openCircuitAnalysis: {
      topology: 'Mixto (Serie + Paralelo)',
      effect: 'Fallo no detectado / Pérdida de detección ante fuego real (CA)',
      formulaTex:
        'P_{\\text{no detección}} \\approx \\lambda_{\\text{DC\\_BUS}}\\cdot t + \\lambda_{\\text{FDU}}\\cdot t + P_{CA}(A) \\cdot P_{CA}(B)',
      notes:
        'En un fallo a Circuito Abierto (rotura o corte de un cable, CS 25.1203(2)), si la FDU está configurada con lógica OR normal (basta que dispare A o B para avisar), los bucles A y B quedan en PARALELO para la pérdida de detección (hacen falta ambos fallados, uno probablemente latente P_FL = λ_B·T/2!). PERO si la FDU exige AND (A y B simultáneos), un único CA hace perder la detección (pasan a SERIE para pérdida de función). ¡Además la Barra DC común sigue en SERIE!',
    },
    shortCircuitAnalysis: {
      topology: 'Paralelo',
      effect: 'Falso aviso de fuego (FIRE Warning) por Cortocircuito (CC)',
      formulaTex:
        'P_{\\text{falso aviso (lógica AND)}} = P_{CC}(A) \\cdot P_{CC}(B) \\quad \\text{vs} \\quad P_{\\text{falso aviso (lógica OR)}} = P_{CC}(A) + P_{CC}(B)',
      notes:
        'Un cortocircuito en un sensor de fuego antiguo simulaba baja resistencia/alta señal, disparando un FALSO AVISO de fuego (CS 25.1203(3)). Si la FDU vota en lógica AND (ej. detectores de humo en bodega o doble bucle validado), un corto simple en A NO produce falso aviso (A y B en paralelo para el evento indeseado falso aviso). Si vota en OR, un corto en A O en B dispara el falso aviso (en serie para falso aviso).',
    },
    latentFailureFormulaTex:
      'P_{\\text{no det. (OR + 1 bucle latente)}} \\approx \\lambda_{\\text{fuego}} \\cdot \\left(\\frac{\\lambda_{\\text{CA,B}}\\cdot T}{2}\\right) \\cdot \\left(\\lambda_{\\text{CA,A}}\\cdot t\\right)',
    latentFailureExplanation:
      'Si el bucle B tiene un fallo latente a circuito abierto (sin testigo de integridad, P_FL = λ_B·T/2), pasa de ser redundancia activa a estar inoperativo en silencio; durante ese periodo T, un corte en el bucle A (o un fuego con A averiado) produce pérdida total de detección. Por eso los detectores neumáticos modernos incorporan un segundo presostato de INTEGRIDAD (SYSTEM INTEGRITY) para convertir el fallo latente en detectado.',
    defaultParams: {
      lambda1: 3e-5,
      lambda2: 3e-5,
      flightTimeHours: 3,
      checkIntervalHours: 500,
    },
    checks: [
      {
        id: 'fire-c1',
        prompt:
          'En un sistema de detección con 2 bucles (A y B) votando en puerta AND (ambos deben activarse para dar aviso en cabina), ¿qué ocurre ante un fallo a CORTOCIRCUITO (falso disparo) de un solo bucle y ante un CIRCUITO ABIERTO de un solo bucle?',
        options: [
          'El corto simple da falso aviso inmediato; el circuito abierto no afecta.',
          'La puerta AND bloquea el falso aviso ante un corto simple en un bucle (mayor inmunidad a falsas alarmas), pero un circuito abierto no detectado en un bucle inutilizaría el disparo si no hay monitorización de integridad.',
          'La puerta AND hace que cualquier fallo sea Catastrófico sin fuego.',
          'Un fusible fundido en F_A activa automáticamente los extintores de halón.',
        ],
        correctIndex: 1,
        explanation:
          'La lógica AND (como en los detectores de humo de bodega A340 SDCU de ATA 26 Slide 26) evita falsos avisos por fallo/corto de un único detector, pero reduce la disponibilidad ante pérdida (CA) salvo que la FDU degrade automáticamente a bucle único cuando detecta fallo de integridad en el otro canal.',
      },
      {
        id: 'fire-c2',
        prompt:
          'Si un componente tiene tasa de fallo latente λ = 4·10⁻⁵ /FH y solo se comprueba cada T = 500 horas de vuelo, ¿cuál es su probabilidad media de estar fallado (P_FL)?',
        options: ['2,0 × 10⁻²', '1,0 × 10⁻²', '4,0 × 10⁻⁵', '8,0 × 10⁻⁸'],
        correctIndex: 1,
        explanation:
          'Aplicando P_FL = (λ · T) / 2 = (4·10⁻⁵ × 500) / 2 = 2·10⁻² / 2 = 1,0 × 10⁻² (1%).',
      },
    ],
  },
  {
    id: 'rel-latent-sim',
    title: 'Simulador CS 25.1309: Canal Principal + Respaldo Latente',
    subtitle: 'Cálculo paramétrico de P/FH con exposición T/2 y verificación normativa',
    block: 'general',
    scenario:
      'Evalúa la probabilidad media por hora de vuelo de la pérdida total de una función crítica formada por un Canal Primario (tasa λ₁, fallo detectado en vuelo de duración t) y un Canal de Respaldo con fallo LATENTE (tasa λ₂, verificado periódicamente cada T horas de mantenimiento).',
    components: [
      {
        code: 'CH1',
        name: 'Canal Primario Activo',
        role: 'Opera normalmente en vuelo (fallo evidente en cabina)',
        lambdaPerFh: 1e-4,
      },
      {
        code: 'CH2',
        name: 'Canal de Respaldo (Standby / Latente)',
        role: 'Solo actúa si falla CH1; su fallo previo queda oculto hasta chequeo T',
        lambdaPerFh: 2e-5,
      },
    ],
    openCircuitAnalysis: {
      topology: 'Paralelo',
      effect: 'Pérdida total de la función (requiere fallo de CH1 AND fallo latente de CH2)',
      formulaTex:
        'P_{\\text{total}} / \\text{FH} \\approx \\lambda_1 \\cdot \\left(\\frac{\\lambda_2 \\cdot T}{2}\\right) + \\lambda_2 \\cdot \\left(\\frac{\\lambda_1 \\cdot t}{2}\\right) \\approx \\lambda_1 \\cdot \\frac{\\lambda_2 T}{2}',
      notes:
        'Para T ≫ t (ej. T = 1.000 h frente a t = 2 h), el término dominante es siempre el fallo latente del respaldo: λ₁ · (λ₂ · T / 2). Observa que si T es demasiado grande (sin mantenimiento periódico o BIT), una arquitectura redundante puede incumplir el límite Catastrophic (10⁻⁹/FH) o Hazardous (10⁻⁷/FH)!',
    },
    shortCircuitAnalysis: {
      topology: 'Serie',
      effect: 'Elemento común sin segregación (Common Mode / Barra única)',
      formulaTex:
        'P_{\\text{modo común}} / \\text{FH} = \\lambda_{\\text{común}}',
      notes:
        'Si ambos canales comparten una barra eléctrica común o una ruta física EWIS sin separación (CS 25.1707), ese elemento común queda en SERIE y domina la probabilidad total con λ_común (violando además "No single failure" si es Catastrophic).',
    },
    latentFailureFormulaTex:
      'P_{\\text{pérdida}} / \\text{FH} = \\lambda_1 \\cdot P_{\\text{FL},2} = \\lambda_1 \\cdot \\frac{\\lambda_2 \\cdot T}{2}',
    latentFailureExplanation:
      'Cambia los deslizadores de λ₁, λ₂ y el intervalo de inspección T para comprobar en directo cómo el intervalo de mantenimiento T (y el chequeo en pre-vuelo o BIT automático) reduce la probabilidad conjunta por debajo de 10⁻⁷ (Hazardous) o 10⁻⁹ (Catastrophic).',
    defaultParams: {
      lambda1: 1e-4,
      lambda2: 1e-5,
      flightTimeHours: 2,
      checkIntervalHours: 1000,
    },
    checks: [
      {
        id: 'sim-c1',
        prompt:
          'Si tienes λ₁ = 10⁻⁴ /FH y λ₂ = 10⁻⁵ /FH en un fallo Catastrófico (límite ≤ 10⁻⁹ /FH), ¿qué intervalo máximo de comprobación T cumple λ₁·(λ₂·T/2) ≤ 10⁻⁹?',
        options: [
          'T ≤ 2.000 horas',
          'T ≤ 2 horas (ej. chequeo automático BIT antes de cada vuelo)',
          'T ≤ 500 horas',
          'Cumple para cualquier T porque λ₁·λ₂ = 10⁻⁹',
        ],
        correctIndex: 1,
        explanation:
          'λ₁·λ₂ = 10⁻⁴ × 10⁻⁵ = 10⁻⁹ /FH². Al multiplicar por (T/2): 10⁻⁹ × (T/2) ≤ 10⁻⁹ exige T/2 ≤ 1 h, es decir T ≤ 2 horas! Este es un clásico de examen: demuestra por qué un fallo latente obliga a pruebas automáticas pre-vuelo (BIT) cuando las tasas no son bajísimas.',
      },
    ],
  },
];
