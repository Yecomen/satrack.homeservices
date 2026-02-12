import { Question, OperatorProfile } from '../types';

export const QUESTIONS: Question[] = [
{
  id: 'q1',
  text: {
    es: 'Cuando el cliente agenda, ¿qué le prometes sobre la llegada?',
    en: 'When a customer books, what do you promise regarding arrival?'
  },
  options: [
  {
    value: 'exact',
    label: {
      es: 'Hora exacta (ej: 2:00 PM)',
      en: 'Exact time (e.g., 2:00 PM)'
    },
    scoreWeight: 1,
    profileWeight: 'reactive-survivor'
  },
  {
    value: 'window',
    label: {
      es: 'Ventana de tiempo (ej: 2-4 PM)',
      en: 'Time window (e.g., 2-4 PM)'
    },
    scoreWeight: 4,
    profileWeight: 'balanced'
  },
  {
    value: 'call-ahead',
    label: {
      es: 'Avisamos cuando vamos en camino',
      en: 'We call when on the way'
    },
    scoreWeight: 5,
    profileWeight: 'ruta-first'
  },
  {
    value: 'depends',
    label: { es: 'Depende del día', en: 'Depends on the day' },
    scoreWeight: 2,
    profileWeight: 'tech-constraint'
  }]

},
{
  id: 'q2',
  text: {
    es: '¿Qué manda más cuando armas la ruta del día?',
    en: 'What dictates the daily route planning?'
  },
  options: [
  {
    value: 'zip',
    label: {
      es: 'Código Postal / Ruta lógica',
      en: 'ZIP Code / Logical route'
    },
    scoreWeight: 5,
    profileWeight: 'ruta-first'
  },
  {
    value: 'urgency',
    label: { es: 'Urgencia del cliente', en: 'Customer urgency' },
    scoreWeight: 3,
    profileWeight: 'reactive-survivor'
  },
  {
    value: 'tech-skill',
    label: { es: 'Habilidad del técnico', en: 'Technician skill' },
    scoreWeight: 4,
    profileWeight: 'tech-constraint'
  },
  {
    value: 'random',
    label: { es: 'Como vayan cayendo', en: 'As they come in' },
    scoreWeight: 1,
    profileWeight: 'tool-dependent'
  }]

},
{
  id: 'q3',
  text: {
    es: '¿Dónde vive tu agenda hoy?',
    en: 'Where does your schedule live today?'
  },
  options: [
  {
    value: 'paper',
    label: { es: 'Papel / Pizarra', en: 'Paper / Whiteboard' },
    scoreWeight: 1,
    profileWeight: 'tool-dependent'
  },
  {
    value: 'calendar',
    label: {
      es: 'Google Calendar / Outlook',
      en: 'Google Calendar / Outlook'
    },
    scoreWeight: 3,
    profileWeight: 'tech-constraint'
  },
  {
    value: 'excel',
    label: { es: 'Excel / Hojas de cálculo', en: 'Excel / Spreadsheets' },
    scoreWeight: 2,
    profileWeight: 'tool-dependent'
  },
  {
    value: 'fsm',
    label: {
      es: 'Software de Field Service (FSM)',
      en: 'Field Service Software (FSM)'
    },
    scoreWeight: 5,
    profileWeight: 'balanced'
  }]

},
{
  id: 'q4',
  text: {
    es: '¿Qué te cuesta más dinero esta semana?',
    en: 'What is costing you the most money this week?'
  },
  options: [
  {
    value: 'no-shows',
    label: {
      es: 'No-shows / Cliente no está',
      en: 'No-shows / Customer not home'
    },
    scoreWeight: 2,
    profileWeight: 'reactive-survivor'
  },
  {
    value: 'drive-time',
    label: { es: 'Tiempo de manejo (Drive time)', en: 'Drive time' },
    scoreWeight: 3,
    profileWeight: 'ruta-first'
  },
  {
    value: 'callbacks',
    label: {
      es: 'Volver por falta de repuestos',
      en: 'Callbacks (missing parts)'
    },
    scoreWeight: 2,
    profileWeight: 'tech-constraint'
  },
  {
    value: 'gaps',
    label: { es: 'Huecos en la agenda', en: 'Schedule gaps' },
    scoreWeight: 3,
    profileWeight: 'balanced'
  }]

},
{
  id: 'q5',
  text: {
    es: 'En un día típico, ¿cuántas veces cambia el plan?',
    en: 'On a typical day, how often does the plan change?'
  },
  options: [
  {
    value: '0-1',
    label: { es: '0 - 1 vez', en: '0 - 1 time' },
    scoreWeight: 5,
    profileWeight: 'balanced'
  },
  {
    value: '2-3',
    label: { es: '2 - 3 veces', en: '2 - 3 times' },
    scoreWeight: 3,
    profileWeight: 'ruta-first'
  },
  {
    value: '4-6',
    label: { es: '4 - 6 veces', en: '4 - 6 times' },
    scoreWeight: 2,
    profileWeight: 'reactive-survivor'
  },
  {
    value: '7+',
    label: { es: '7+ veces (Caos total)', en: '7+ times (Total chaos)' },
    scoreWeight: 1,
    profileWeight: 'tool-dependent'
  }]

},
{
  id: 'q6',
  text: {
    es: '¿Cómo confirmas que el cliente estará disponible?',
    en: 'How do you confirm the customer will be available?'
  },
  options: [
  {
    value: 'auto',
    label: { es: 'Automático (SMS/Email)', en: 'Automatic (SMS/Email)' },
    scoreWeight: 5,
    profileWeight: 'balanced'
  },
  {
    value: 'manual-text',
    label: { es: 'Mensajes de texto manuales', en: 'Manual text messages' },
    scoreWeight: 3,
    profileWeight: 'tech-constraint'
  },
  {
    value: 'calls',
    label: { es: 'Llamadas telefónicas', en: 'Phone calls' },
    scoreWeight: 2,
    profileWeight: 'reactive-survivor'
  },
  {
    value: 'none',
    label: { es: 'No es consistente', en: 'Not consistent' },
    scoreWeight: 1,
    profileWeight: 'tool-dependent'
  }]

}];


export const PROFILES: Record<
  OperatorProfile,
  {
    title: {es: string;en: string;};
    description: {es: string;en: string;};
    quickWins: {es: string[];en: string[];};
  }> =
{
  'ruta-first': {
    title: { es: 'Estratega de Rutas', en: 'Route Strategist' },
    description: {
      es: 'Tienes buen control geográfico, pero a veces la rigidez te hace perder oportunidades de urgencia.',
      en: 'You have good geographic control, but sometimes rigidity causes you to miss urgent opportunities.'
    },
    quickWins: {
      es: [
      'Implementar "ventanas de llegada" de 2 horas en lugar de rutas fijas.',
      'Usar SMS automáticos 30 min antes de llegar.'],

      en: [
      'Implement 2-hour "arrival windows" instead of fixed routes.',
      'Use automatic SMS 30 mins before arrival.']

    }
  },
  'tech-constraint': {
    title: { es: 'Limitado por Técnicos', en: 'Technician Constrained' },
    description: {
      es: 'Tu agenda depende demasiado de quién sabe hacer qué. Necesitas estandarizar habilidades.',
      en: 'Your schedule depends too much on who knows how to do what. You need to standardize skills.'
    },
    quickWins: {
      es: [
      'Crear una matriz de habilidades simple para tus técnicos.',
      'Agrupar trabajos por tipo, no solo por zona.'],

      en: [
      'Create a simple skills matrix for your technicians.',
      'Group jobs by type, not just by zone.']

    }
  },
  'tool-dependent': {
    title: { es: 'Bombero Manual', en: 'Manual Firefighter' },
    description: {
      es: 'Estás apagando fuegos con herramientas que no escalan (papel/excel). El caos es tu normalidad.',
      en: "You are putting out fires with tools that don't scale (paper/excel). Chaos is your normal."
    },
    quickWins: {
      es: [
      'Mover la agenda a un calendario digital compartido hoy mismo.',
      'Establecer una hora de corte para cambios en la ruta.'],

      en: [
      'Move the schedule to a shared digital calendar today.',
      'Set a cutoff time for route changes.']

    }
  },
  'reactive-survivor': {
    title: { es: 'Sobreviviente Reactivo', en: 'Reactive Survivor' },
    description: {
      es: 'El cliente manda y tú corres. Esto genera altos costos de combustible y estrés en el equipo.',
      en: 'The customer rules and you run. This generates high fuel costs and team stress.'
    },
    quickWins: {
      es: [
      'Cobrar extra por servicios de "emergencia" fuera de ruta.',
      'Confirmar citas el día anterior para evitar viajes en vano.'],

      en: [
      'Charge extra for "emergency" services off-route.',
      'Confirm appointments the day before to avoid wasted trips.']

    }
  },
  balanced: {
    title: { es: 'Operador Balanceado', en: 'Balanced Operator' },
    description: {
      es: 'Tienes un buen sistema. El siguiente paso es la optimización automática y escalar.',
      en: 'You have a good system. The next step is automatic optimization and scaling.'
    },
    quickWins: {
      es: [
      'Automatizar la encuesta de satisfacción post-servicio.',
      'Analizar rentabilidad por código postal.'],

      en: [
      'Automate post-service satisfaction surveys.',
      'Analyze profitability by ZIP code.']

    }
  }
};