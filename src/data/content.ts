import { Question, Profile } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: {
      es: 'Cuando un cliente agenda, ¿cómo confirmas la hora de llegada?',
      en: 'When a customer books, what do they know about your arrival time?'
    },
    options: [
      {
        value: 'exact',
        label: {
          es: 'Hora exacta (ej: 2:00 PM)',
          en: 'Exact time (e.g., 9:00 AM)'
        }
      },
      {
        value: 'window',
        label: {
          es: 'Ventana de llegada (ej: 2–4 PM)',
          en: 'Arrival window (e.g., 9–11 AM)'
        }
      },
      {
        value: 'call-ahead',
        label: {
          es: 'Aviso “vamos en camino” antes de llegar',
          en: 'We call/text when we’re on the way'
        }
      },
      {
        value: 'depends',
        label: {
          es: 'Se ajusta según el día',
          en: 'It depends'
        }
      }
    ]
  },

  {
    id: 'q2',
    text: {
      es: 'Para armar el día, ¿qué manda primero?',
      en: 'When building the day, what drives the schedule first?'
    },
    options: [
      {
        value: 'zip',
        label: {
          es: 'Ruta/ZIP (minimizar manejo)',
          en: 'Route/zip code (minimize drive time)'
        }
      },
      {
        value: 'urgency',
        label: {
          es: 'Urgencia del cliente',
          en: 'Urgency (who needs it now)'
        }
      },
      {
        value: 'tech-skill',
        label: {
          es: 'Disponibilidad/habilidad del técnico',
          en: 'Tech skill/availability'
        }
      },
      {
        value: 'random',
        label: {
          es: 'Como vayan entrando',
          en: 'Whatever comes in'
        }
      }
    ]
  },

  {
    id: 'q3',
    text: {
      es: '¿Dónde coordina tu equipo la agenda hoy?',
      en: 'Where does your schedule live today?'
    },
    options: [
      {
        value: 'paper',
        label: {
          es: 'Papel / Pizarra',
          en: 'Paper / Whiteboard'
        }
      },
      {
        value: 'calendar',
        label: {
          es: 'Google Calendar / Outlook',
          en: 'Google Calendar / Outlook'
        }
      },
      {
        value: 'excel',
        label: {
          es: 'Excel / Hojas de cálculo',
          en: 'Spreadsheets (Excel)'
        }
      },
      {
        value: 'fsm',
        label: {
          es: 'Software de field service (FSM)',
          en: 'FSM software (ServiceTitan, HCP, etc.)'
        }
      }
    ]
  },

  {
    id: 'q4',
    text: {
      es: '¿Qué te está haciendo perder más trabajos esta semana?',
      en: 'Which one happened this week?'
    },
    options: [
      {
        value: 'no-shows',
        label: {
          es: 'No-shows (llegan y no hay nadie)',
          en: 'No-shows (tech arrived, nobody home)'
        }
      },
      {
        value: 'drive-time',
        label: {
          es: 'Mucho manejo entre trabajos',
          en: 'Too much drive time between jobs'
        }
      },
      {
        value: 'callbacks',
        label: {
          es: 'Volver por repuestos / retrabajos',
          en: 'Return trips (parts / rework)'
        }
      },
      {
        value: 'gaps',
        label: {
          es: 'Huecos que no se logran llenar',
          en: 'Gaps you can’t fill'
        }
      }
    ]
  },

  {
    id: 'q5',
    text: {
      es: 'En un día normal, ¿cuántas veces reprogramas?',
      en: 'How close was last week’s plan to reality?'
    },
    options: [
      {
        value: '0-1',
        label: {
          es: '0–1 (casi no cambia)',
          en: 'Almost identical (0–1 change)'
        }
      },
      {
        value: '2-3',
        label: {
          es: '2–3 (ajustes manejables)',
          en: 'Close enough (2–3 changes)'
        }
      },
      {
        value: '4-6',
        label: {
          es: '4–6 (bastante movido)',
          en: 'Pretty different (4–6 changes)'
        }
      },
      {
        value: '7+',
        label: {
          es: '7+ (cambia todo el día)',
          en: 'The plan was a suggestion (7+)'
        }
      }
    ]
  },

  {
    id: 'q6',
    text: {
      es: '¿Cómo confirmas que el cliente SÍ estará disponible?',
      en: 'How do you confirm the customer will be home?'
    },
    options: [
      {
        value: 'auto',
        label: {
          es: 'Automático (SMS/Email)',
          en: 'Automated reminders (SMS/email)'
        }
      },
      {
        value: 'manual-text',
        label: {
          es: 'Texto manual',
          en: 'Manual texts'
        }
      },
      {
        value: 'calls',
        label: {
          es: 'Llamada',
          en: 'Manual calls'
        }
      },
      {
        value: 'none',
        label: {
          es: 'No es consistente',
          en: 'No consistent confirmation'
        }
      }
    ]
  }
];

export const PROFILES: Record<string, Profile> = {
  'ruta-first': {
    title: {
      es: 'Optimizador de Ruta',
      en: 'Route Optimizer'
    },
    description: {
      es: 'Tienes el día pensado por zonas y eso baja el drive time. El reto es mantener flexibilidad para meter urgencias sin romper la agenda.',
      en: 'You prioritize route density and minimize drive time — great. The opportunity is adding flexibility without breaking the day.'
    },
    quickWins: {
      es: [
        'Reserva 1 “slot flexible” al día para urgencias (y rellénalo si no se usa).',
        'Envía “en camino” + ventana de llegada por SMS para bajar llamadas y no-shows.'
      ],
      en: [
        'Reserve one flexible “buffer slot” per day and protect it.',
        'Send “on my way” + arrival windows to reduce calls and no-shows.'
      ]
    }
  },

  'tech-constraint': {
    title: {
      es: 'Agenda por Especialidades',
      en: 'Skill-Constrained Scheduler'
    },
    description: {
      es: 'La agenda depende de quién puede hacer qué. Si estandarizas habilidades y repuestos, puedes llenar huecos más rápido y evitar retrabajos.',
      en: 'Your schedule is driven by tech skills and constraints. Standardization unlocks faster scheduling and fewer callbacks.'
    },
    quickWins: {
      es: [
        'Crea una matriz simple de habilidades (tech × tipo de trabajo) y úsala al agendar.',
        'Checklist de repuestos por tipo de servicio para reducir “volver por falta de piezas”.'
      ],
      en: [
        'Create a simple skills matrix (tech × job type) and use it at booking.',
        'Use parts checklists by job type to reduce return trips.'
      ]
    }
  },

  'tool-dependent': {
    title: {
      es: 'Control Manual',
      en: 'Tool-Dependent Dispatcher'
    },
    description: {
      es: 'Mucho depende de tu memoria, papel o Excel. Eso dificulta seguimiento, confirmación y llenar huecos cuando hay cambios.',
      en: 'Your operation depends heavily on your main tool. If it fails, the whole day suffers.'
    },
    quickWins: {
      es: [
        'Pasa a un calendario compartido (aunque sea Google Calendar) para que todos vean lo mismo.',
        'Regla de confirmación: 24h antes + 2h antes (texto) para evitar viajes en vano.'
      ],
      en: [
        'Move the schedule into a shared calendar for team visibility.',
        'Adopt a 24h + 2h confirmation rule to cut wasted trips.'
      ]
    }
  },

  'reactive-survivor': {
    title: {
      es: 'Modo Urgencias',
      en: 'Reactive Survivor'
    },
    description: {
      es: 'Respondes rápido, pero la agenda se vuelve frágil: más reprogramaciones, más manejo y más huecos. Con reglas simples, puedes recuperar control.',
      en: 'You handle chaos fast, but the schedule is fragile. Simple rules can restore control.'
    },
    quickWins: {
      es: [
        'Cambia a ventanas de llegada de 2 horas para absorber retrasos sin “caos”.',
        'Bloquea un “slot de emergencia” diario (2–4 PM funciona bien) y protégelo.'
      ],
      en: [
        'Switch to 2-hour arrival windows to absorb delays.',
        'Block one daily “emergency slot” and protect it.'
      ]
    }
  },

  balanced: {
    title: {
      es: 'Listo para Escalar',
      en: 'Balanced Operator'
    },
    description: {
      es: 'Tienes una base sólida. Con confirmación y seguimiento más consistentes, puedes capturar más trabajos sin quemar al equipo.',
      en: 'You have a solid mix of structure and flexibility. A few upgrades can level you up fast.'
    },
    quickWins: {
      es: [
        'Automatiza recordatorios/confirmación (SMS) para bajar no-shows.',
        'Agrupa trabajos por zona 2 días a la semana para abrir más espacios por técnico.'
      ],
      en: [
        'Automate confirmations to reduce no-shows.',
        'Batch jobs by zip code to open more capacity per tech.'
      ]
    }
  }
};
