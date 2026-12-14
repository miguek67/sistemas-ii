import { EbhaComponentInfo } from '../types';

export const EBHA_COMPONENTS: EbhaComponentInfo[] = [
  {
    id: 'senal-primaria',
    name: 'Señal de Control Primaria',
    shortLabel: 'Señal Primaria',
    role: 'Orden eléctrica procedente del computador de vuelo primario (ej. PRIM/ELAC) que pilota la servoválvula electrohidráulica en modo Normal.',
    activeModes: ['normal'],
    failureEffect:
      'Si se pierde la señal primaria o el computador primario, el EBHA conmuta automáticamente a modo EHA usando la Señal Secundaria y la electrónica local.',
    examNote: 'Separada físicamente de la señal secundaria para evitar modos comunes (CS 25.1309 / EWIS).',
  },
  {
    id: 'servovalvula',
    name: 'Servoválvula Electrohidráulica',
    shortLabel: 'Servoválvula',
    role: 'Válvula proporcional de dos etapas (motor de par flapper-nozzle + corredera/spool con realimentación mecánica) que dosifica el caudal hidráulico central hacia el cilindro en modo Normal.',
    activeModes: ['normal'],
    failureEffect:
      'Un bloqueo de corredera o fallo eléctrico en su bobina provoca el paso al modo eléctrico de respaldo (EHA) o modo amortiguado (damping).',
    examNote: 'Detalle visto en ATA 27 Slide 48: imán permanente, armadura, flapper, toberas (nozzle), varilla de realimentación y corredera (spool).',
  },
  {
    id: 'bloque-hidraulico',
    name: 'Bloque Hidráulico (Manifold + Selector de Modo)',
    shortLabel: 'Bloque Hid.',
    role: 'Cuerpo hidráulico central del EBHA donde convergen la alimentación hidráulica central (presión/retorno), la rama de la servoválvula y el circuito cerrado de la bomba EHA. Integra las válvulas selectoras de modo, antirretorno, alivio y bypass/damping.',
    activeModes: ['normal', 'eha-backup', 'damping'],
    failureEffect:
      'Aísla la línea hidráulica central cuando cae la presión del circuito general, permitiendo que la bomba local presurice el cilindro sin fugas hacia el circuito central caído.',
    examNote: 'Elemento integrador clave mostrado en ATA 27 Slide 47 entre servoválvula, acumulador, bomba y cilindro.',
  },
  {
    id: 'acumulador',
    name: 'Acumulador Hidráulico Local',
    shortLabel: 'Acumulador',
    role: 'Depósito presurizado integrado que compensa variaciones térmicas de volumen del fluido, absorbe picos de presión y garantiza la presión mínima de aspiración (evitando cavitación) en la bomba bidireccional durante el modo EHA.',
    activeModes: ['normal', 'eha-backup'],
    failureEffect:
      'Pérdida de precarga o fuga reduce el margen anticavitación de la bomba local en modo EHA.',
    examNote: 'Presente tanto en el actuador convencional como en EHA y EBHA (ATA 27 Slide 47).',
  },
  {
    id: 'senal-secundaria',
    name: 'Señal de Control Secundaria',
    shortLabel: 'Señal Secundaria',
    role: 'Orden eléctrica independiente procedente del canal/computador secundario (ej. SEC) que comanda la electrónica de potencia del modo EHA cuando falla el modo hidráulico normal.',
    activeModes: ['eha-backup'],
    failureEffect:
      'Si fallan simultáneamente la vía hidráulica normal y la señal secundaria (o potencia eléctrica), el actuador pasa a modo amortiguado (damping) dejando actuar al actuador hermano de la superficie.',
    examNote: 'Aporta disimilaridad de comando respecto a la señal primaria.',
  },
  {
    id: 'electronica',
    name: 'Electrónica de Control y Potencia (EHA)',
    shortLabel: 'Electrónica',
    role: 'Convierte la señal de mando secundaria y la realimentación de posición (LVDT) en corriente/frecuencia modulada para controlar velocidad y sentido de giro del motor eléctrico.',
    activeModes: ['eha-backup'],
    failureEffect:
      'Su fallo inhabilita el respaldo EHA (si el circuito hidráulico central sigue operativo, el modo Normal hidráulico sigue funcionando).',
    examNote: 'Suele alimentarse de barras eléctricas distintas a las bombas hidráulicas centrales (arquitectura 2H+2E).',
  },
  {
    id: 'motor-electrico',
    name: 'Motor Eléctrico (Sin Escobillas)',
    shortLabel: 'Motor Eléctrico',
    role: 'Acciona mecánicamente la bomba hidráulica bidireccional a velocidad y sentido variables según la demanda de deflexión (power-on-demand).',
    activeModes: ['eha-backup'],
    failureEffect:
      'Pérdida del canal de respaldo eléctrico; solo consume energía eléctrica significativa cuando la superficie se mueve.',
    examNote: 'Al no estar presurizado continuamente en espera, el modo EHA reduce pérdidas térmicas frente a válvulas proporcionales.',
  },
  {
    id: 'bomba',
    name: 'Bomba Hidráulica Bidireccional (EHA)',
    shortLabel: 'Bomba Bidir.',
    role: 'Bomba volumétrica reversible movida por el motor eléctrico que trasvasa aceite directamente de una cámara del cilindro a la otra en circuito cerrado local.',
    activeModes: ['eha-backup'],
    failureEffect:
      'Un agarrotamiento o pérdida de estanqueidad interna impide generar presión diferencial local en modo respaldo.',
    examNote: 'Sustituye la función de la bomba central + servoválvula cuando el actuador opera en modo EHA.',
  },
  {
    id: 'cilindro',
    name: 'Cilindro y Pistón Actuador + LVDT',
    shortLabel: 'Cilindro / Pistón',
    role: 'Actuador lineal común a ambos modos que convierte la presión diferencial entre cámaras en fuerza y desplazamiento sobre la superficie aerodinámica. Incluye sensor de posición (LVDT).',
    activeModes: ['normal', 'eha-backup', 'damping'],
    failureEffect:
      'Un bloqueo mecánico (jam) del vástago sería crítico para esa superficie, por lo que las superficies se segmentan o tienen diseño fail-safe.',
    examNote: 'En fallo total (sin hidráulica central ni eléctrica), las cámaras se comunican por orificio calibrado (modo Damping para evitar flutter).',
  },
];

export const EBHA_MODES = [
  {
    id: 'normal' as const,
    label: 'Modo Normal (Hidráulico Central)',
    badge: 'Hidráulico Activo',
    description:
      'La presión procede del circuito hidráulico central (ej. Green o Yellow a 3.000 / 5.000 psi). La Señal Primaria pilota la Servoválvula, que envía caudal al Cilindro a través del Bloque Hidráulico. La rama eléctrica (EHA) permanece en espera (standby).',
  },
  {
    id: 'eha-backup' as const,
    label: 'Modo Fallo Hidráulico (Respaldo EHA)',
    badge: 'Eléctrico Local (EHA)',
    description:
      'Al perderse la presión del circuito hidráulico central o la Señal Primaria, el Bloque Hidráulico aísla las líneas centrales y activa el modo EHA: la Señal Secundaria comanda la Electrónica y el Motor Eléctrico, que mueve la Bomba Bidireccional en circuito cerrado con apoyo del Acumulador.',
  },
  {
    id: 'damping' as const,
    label: 'Modo Fallo Doble (Damping / Bypass)',
    badge: 'Amortiguado Pasivo',
    description:
      'Si fallan tanto el circuito hidráulico central como el respaldo eléctrico EHA, el Bloque Hidráulico conecta ambas cámaras del cilindro a través de un restrictor calibrado (damping), evitando el bloqueo rígido o flameo (flutter) mientras el segundo actuador gobierna la superficie.',
  },
];
