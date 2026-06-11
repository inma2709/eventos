import type { ProyectoFinalPhaseContent } from '../../types/proyecto-final-content';

const BASE = 'manual-complementario/punto-extra-1/proyecto-final';
const TPL = '/templates/punto-extra-1-proyecto-final';

export const ALL_PE1_PROYECTO_TEMPLATES = [
  { name: 'Definición del evento', href: `${TPL}/definicion-evento.html`, description: 'Nombre, objetivo, público, ubicación, fecha, aforo y presupuesto inicial.' },
  { name: 'Briefing del cliente', href: `${TPL}/briefing-cliente.html`, description: 'Ficha profesional: necesidades, objetivos, expectativas y restricciones.' },
  { name: 'Presupuesto del evento', href: `${TPL}/presupuesto.html`, description: 'Gastos, ingresos, margen de seguridad y contingencia.' },
  { name: 'Cronograma del proyecto', href: `${TPL}/cronograma.html`, description: 'Fases, hitos, tareas, responsables y fechas límite.' },
  { name: 'Escaleta del evento', href: `${TPL}/escaleta.html`, description: 'Cronograma minuto a minuto del día con responsables.' },
  { name: 'Checklist operativo', href: `${TPL}/checklist.html`, description: 'Montaje, acreditaciones, señalización y cierre.' },
  { name: 'Control de proveedores', href: `${TPL}/control-proveedores.html`, description: 'Selección comparativa y seguimiento contractual.' },
  { name: 'Evaluación final', href: `${TPL}/evaluacion-final.html`, description: 'Informe, objetivos, desviaciones e incidencias.' },
];

const MODALIDADES: { title: string; items: string[] } = {
  title: 'Ejemplos por modalidad (elige una)',
  items: [
    'Boda: 120 invitados, finca, ceremonia civil, PCI emocional — objetivo celebrar unión con experiencia personalizada.',
    'Congreso: 400 delegados, centro de convenciones, ponencias + networking — objetivo transferencia de conocimiento sectorial.',
    'Feria: 80 expositores, IFEMA, stands + conferencias — objetivo generación de leads B2B.',
    'Evento corporativo: 200 empleados, sede empresa, teambuilding + presentación resultados — objetivo alineación cultural.',
    'Presentación de producto: 150 prensa/clientes, hotel boutique, demo + cóctel — objetivo notoriedad de lanzamiento.',
    'Gala benéfica: 300 pax, teatro, cena + subasta — objetivo recaudación y visibilidad de causa.',
    'Festival cultural: 5.000 visitantes, espacio público, conciertos + food trucks — objetivo dinamización territorial.',
    'Evento deportivo: 2.000 espectadores, estadio, carrera + patrocinios — objetivo imagen de marca saludable.',
    'Evento institucional: 100 autoridades, ayuntamiento, acto oficial con precedencias — objetivo solemnidad pública.',
    'Celebración privada: 60 invitados, finca privada, aniversario familiar — objetivo experiencia exclusiva.',
  ],
};

type PhaseInput = Omit<ProyectoFinalPhaseContent, 'phaseNumber' | 'phaseTitle'> & {
  phaseNumber: number;
  phaseTitle: string;
};

function entry(slug: string, data: PhaseInput): [string, ProyectoFinalPhaseContent] {
  const { phaseNumber, phaseTitle, ...rest } = data;
  return [`${BASE}${slug ? `/${slug}` : ''}`, { phaseNumber, phaseTitle, ...rest }];
}

const phases: [string, ProyectoFinalPhaseContent][] = [
  entry('', {
    phaseNumber: 0,
    phaseTitle: 'Proyecto Final: Diseña y Organiza tu Propio Evento',
    toc: [
      { id: 'introduccion', title: 'Objetivo' },
      { id: 'explicacion', title: 'Metodología' },
      { id: 'ejemplos', title: 'Modalidades' },
      { id: 'actividades', title: 'Cómo empezar' },
      { id: 'entregables', title: 'Entregables finales' },
    ],
    introduction:
      'Proyecto integrador del manual «El ABC en la Organización de Eventos». Diseñarás un evento completo aplicando PCI, briefing, fases de planificación y producción, protocolo, logística, comunicación y evaluación — como un organizador profesional.',
    explanation: [
      '12 fases guiadas desde la definición del evento hasta la memoria final.',
      'Elige una de 10 modalidades y mantén coherencia en todas las fases.',
      'Cada entregable se basa en conceptos del Capítulo 1 (teoría) y Capítulo 2 (práctica): briefing 2.5.1.3, protocolo 2.6, contingencias 2.5.2.3 y 2.10.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: [
      'Evento = herramienta de comunicación dentro de la PCI (2.1)',
      'Briefing: identidad, imagen, objetivo, cuándo, dónde, cómo, quién (2.5.1.3)',
      'Variables condicionantes: fechas, invitados, presupuesto (2.4)',
      'Fases: planificación informativa + producción + contingencias (2.5–2.10)',
    ],
    examples: [MODALIDADES],
    activities: [{
      title: 'Arranque del proyecto',
      duration: '50–70 horas en 12 fases',
      format: 'Individual o equipo',
      steps: [
        'Elige modalidad de evento y descarga plantillas.',
        'Crea carpeta «Proyecto Final — [nombre evento]».',
        'Avanza secuencialmente: cada fase alimenta la siguiente.',
        'Referencia capítulos del PE1 al justificar decisiones.',
      ],
    }],
    deliverables: ['Dossier portfolio PDF', 'Briefing + presupuesto + cronograma + escaleta', 'Materiales Canva + memoria final'],
    templates: ALL_PE1_PROYECTO_TEMPLATES,
    remember: ['Proyecto realista aplicando metodología del ABC, no ejercicio abstracto.'],
    summary: ['Proyecto final integrador de 12 fases basado en El ABC en la Organización de Eventos.'],
    evaluationCriteria: ['Modalidad elegida y mantenida en todo el dossier.', 'Coherencia con conceptos del manual citados.'],
  }),

  entry('plantillas', {
    phaseNumber: 0,
    phaseTitle: 'Plantillas y recursos',
    toc: [{ id: 'introduccion', title: 'Recursos' }, { id: 'plantillas', title: 'Descargas' }, { id: 'actividades', title: 'Organización' }],
    introduction: 'Kit de 8 plantillas imprimibles o editables para completar el proyecto.',
    explanation: ['Alineadas con las fases PF.1 a PF.12.', 'Imprimir (Ctrl+P → PDF) o replicar en Sheets/Notion/Canva Docs.'],
    activities: [{ title: 'Preparar kit de trabajo', duration: '30 min', format: 'Digital', steps: ['Descargar las 8 plantillas.', 'Renombrar con nombre del evento.', 'Vincular cada una a su fase.'] }],
    deliverables: ['Carpeta con plantillas completadas progresivamente.'],
    templates: ALL_PE1_PROYECTO_TEMPLATES,
    remember: ['Versionado: v1 borrador → vFinal dossier.'],
    summary: ['Centro de descarga del proyecto integrador PE1.'],
    evaluationCriteria: ['Todas las plantillas descargadas y referenciadas en el índice del dossier.'],
  }),

  entry('fase-1-definicion-del-evento', {
    phaseNumber: 1,
    phaseTitle: 'Definición del evento',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'ejemplos', title: 'Modalidades' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Primera decisión estratégica: qué evento organizas, para quién, dónde, cuándo y con qué recursos.',
    explanation: [
      'Sin definición clara no hay briefing ni proyecto viable (2.5.1.1).',
      'Objetivo principal debe alinearse con PCI de la entidad promotora (2.1).',
      'Fechas, aforo y presupuesto son variables condicionantes (2.4).',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Tipología eventos 1.1.5 y 2.7: congreso ≠ acto oficial ≠ feria', 'Target define formato, tono y protocolo'],
    examples: [MODALIDADES],
    activities: [{ title: 'Completar definición del evento', duration: '45 min', format: 'Plantilla', steps: ['Elige modalidad.', 'Nombre comercial del evento.', 'Objetivo SMART.', 'Público objetivo y aforo.', 'Ubicación ciudad + tipo espacio.', 'Fecha y presupuesto inicial.'] }],
    deliverables: ['Ficha definición completada', 'Justificación elección modalidad (½ pág.)'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[0]],
    remember: ['El presupuesto inicial condiciona todas las fases posteriores.'],
    summary: ['Fase 1: definir evento y parámetros base.'],
    evaluationCriteria: ['Objetivo medible y coherente con la modalidad.', 'Aforo y presupuesto realistas para el tipo de evento.'],
  }),

  entry('fase-2-briefing-del-cliente', {
    phaseNumber: 2,
    phaseTitle: 'Briefing del cliente',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Manual ABC' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'El briefing traduce la necesidad del cliente en proyecto ejecutable. Es el contrato conceptual del organizador.',
    explanation: [
      'Estructura del ABC 2.5.1.3: identidad corporativa, imagen, finalidad (por qué), fecha (cuándo), sede (dónde), tipología (cómo), target (quién).',
      'Incluye expectativas, restricciones legales, accesibilidad y requisitos especiales.',
      'Sin briefing validado no se debe avanzar a producción.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Briefing = base del proyecto (2.5.1.3)', 'Identidad vs imagen corporativa (2.5.1.3.1–2)', 'Datos previos al proyecto (2.5.1.2)'],
    activities: [{ title: 'Redactar briefing profesional', duration: '1 h', format: 'Plantilla', steps: ['Simula cliente promotor (empresa, institución, pareja…).', 'Necesidades y objetivos comunicacionales.', 'Expectativas de experiencia del asistente.', 'Restricciones: budget cap, fechas bloqueadas, PMR.', 'Firma simulada cliente-organizador.'] }],
    deliverables: ['Briefing 2-3 pág.', 'Checklist 7 preguntas del briefing ABC respondidas'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[1]],
    remember: ['Briefing incompleto = principal causa de re-trabajo en producción.'],
    summary: ['Fase 2: briefing completo según metodología del manual.'],
    evaluationCriteria: ['Incluye los 7 bloques del briefing del ABC.', 'Restricciones explícitas y verificables.'],
  }),

  entry('fase-3-diseno-del-concepto', {
    phaseNumber: 3,
    phaseTitle: 'Diseño del concepto',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'actividades', title: 'Canva' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Concepto creativo: temática, identidad visual, experiencia del asistente y propuesta de valor.',
    explanation: [
      'Marketing de experiencias (2.7.2.1): el evento materializa valores de marca.',
      'Mensaje principal debe ser único y repetible en todos los touchpoints.',
      'La experiencia del asistente es el producto final del organizador.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Experiencias de marca (2.1)', 'Elementos clave del evento (2.3): sorpresa, novedad, originalidad'],
    activities: [{
      title: 'Moodboard profesional en Canva',
      duration: '1,5 h',
      format: 'Canva',
      steps: ['Statement creativo 3 líneas.', 'Paleta HEX + 2 tipografías.', '10-15 referencias visuales.', 'Mapa experiencia: llegada → clímax → cierre.', 'Exportar PDF A3.'],
      canvaHint: 'Plantilla «Mood board» o «Brand board». Bloques: color, tipografía, decoración, señalética, atmósfera.',
    }],
    deliverables: ['Documento concepto 1 pág.', 'Moodboard Canva PDF'],
    remember: ['Concepto coherente con PCI y briefing.'],
    summary: ['Fase 3: identidad creativa y moodboard.'],
    evaluationCriteria: ['Propuesta de valor diferenciada.', 'Moodboard alineado con modalidad elegida.'],
  }),

  entry('fase-4-planificacion-general', {
    phaseNumber: 4,
    phaseTitle: 'Planificación general',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Fases del evento' },
      { id: 'actividades', title: 'Cronograma' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Plan de proyecto con fases, hitos, tareas, responsables y fechas límite.',
    explanation: [
      'Fase informativa (2.5.1): planificación, proyecto, briefing.',
      'Fase producción (2.5.2): ejecución, compras, coordinación técnica.',
      'Asignar responsables evita solapamientos día D.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Fases del evento 2.5', 'Departamento compras: jurídico, financiero, coordinador técnico (2.5.2.2)'],
    activities: [{ title: 'Cronograma del proyecto', duration: '1 h', format: 'Plantilla', steps: ['Retroplanning desde fecha evento.', 'Hitos: venue, proveedores clave, comunicación, ensayo.', 'Matriz RACI simplificada (R responsable, A aprueba).', 'Fechas límite realistas.'] }],
    deliverables: ['Cronograma proyecto (Gantt o tabla)', 'Lista hitos con responsables'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[3]],
    remember: ['Planificar ensayo general (2.10.1) con antelación.'],
    summary: ['Fase 4: planificación por fases e hitos.'],
    evaluationCriteria: ['Hitos cubren planificación y producción.', 'Responsables asignados en cada tarea crítica.'],
  }),

  entry('fase-5-presupuesto', {
    phaseNumber: 5,
    phaseTitle: 'Presupuesto',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'tablas', title: 'Estructura' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Presupuesto general con partidas, ingresos (si aplica), margen y fondo de contingencia.',
    explanation: [
      'Presupuesto condiciona sede, catering, producción (2.4.3).',
      'Distinguir inversión comunicacional vs gasto logístico.',
      'Contingencia 8-10 % según complejidad; seguros 2.10.2.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Variable presupuesto 2.4.3', 'Área financiera en compras 2.5.2.2.2', 'Seguros y contingencias 2.10'],
    activities: [{ title: 'Elaborar presupuesto', duration: '1,5 h', format: 'Plantilla', steps: ['Partidas según modalidad.', 'Ingresos: entradas, patrocinios, cuotas (si aplica).', 'Margen seguridad 5 % + contingencia 10 %.', 'Cuadre con definición Fase 1.'] }],
    deliverables: ['Presupuesto detallado', 'Gráfico distribución %'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[2]],
    dataTables: [{ caption: 'Partidas orientativas', headers: ['Partida', 'Gasto (€)', 'Ingreso (€)', 'Notas'], rows: [['Venue / espacio', '', '', ''], ['Catering / F&B', '', '', ''], ['Audiovisuales', '', '', ''], ['Decoración', '', '', ''], ['Seguridad', '', '', ''], ['Comunicación', '', '', ''], ['Personal / WP', '', '', ''], ['Contingencia 10 %', '', '', ''], ['TOTAL', '', '', '']] }],
    remember: ['Cada partida vinculada a proveedor Fase 6.'],
    summary: ['Fase 5: presupuesto equilibrado con contingencia.'],
    evaluationCriteria: ['Cuadra con aforo y modalidad.', 'Contingencia justificada.'],
  }),

  entry('fase-6-proveedores', {
    phaseNumber: 6,
    phaseTitle: 'Proveedores',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'tablas', title: 'Evaluación' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Selección justificada de proveedores: espacio, catering, AV, decoración, seguridad, transporte, personal.',
    explanation: [
      'Departamento de compras coordina jurídico, financiero y técnico (2.5.2.2).',
      'OPC y agencias especializadas según tipología (1.3).',
      'Comparar mínimo 2 opciones por categoría crítica.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['OPC y convention bureau (1.3)', 'Coordinador técnico 2.5.2.2.3', 'Contratos área jurídica 2.5.2.2.1'],
    activities: [{ title: 'Selección comparativa', duration: '2 h', format: 'Fichas', steps: ['2 proveedores reales/categoría (web).', 'Puntuar: precio, calidad, disponibilidad, referencias.', 'Elegir y justificar.', 'Completar control proveedores con plazos pago.'] }],
    deliverables: ['7+ proveedores documentados', 'Matriz comparativa 4 categorías'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[6]],
    dataTables: [{ caption: 'Matriz comparativa', headers: ['Criterio', 'Peso', 'Opción A', 'Opción B'], rows: [['Precio', '25 %', '/10', '/10'], ['Calidad/portfolio', '30 %', '/10', '/10'], ['Disponibilidad', '20 %', '/10', '/10'], ['Experiencia sector', '15 %', '/10', '/10'], ['Flexibilidad', '10 %', '/10', '/10']] }],
    remember: ['Contacto backup por categoría crítica.'],
    summary: ['Fase 6: proveedores seleccionados y justificados.'],
    evaluationCriteria: ['Justificación escrita por proveedor elegido.', 'Coherencia con presupuesto Fase 5.'],
  }),

  entry('fase-7-protocolo', {
    phaseNumber: 7,
    phaseTitle: 'Protocolo',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Principios' },
      { id: 'ejemplos', title: 'Casos prácticos' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Aplicar protocolo del manual: precedencias, recepción, intervenciones, autoridades y ceremonial.',
    explanation: [
      'Protocolo ordena actos y protege imagen institucional (2.6).',
      'Clasificación: actos públicos oficiales, no oficiales, privados (2.6.3).',
      'Presidencias y precedencias en actos oficiales (2.6.3.3.1).',
      'Invitados y bases de datos (2.6.1); regalos institucionales (2.6.2).',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Clasificación actos 2.6.3', 'Protocolo sector privado 2.6.3.4', 'Normas jurídicas actos oficiales 2.6.3.5'],
    examples: [{
      title: 'Casos prácticos según modalidad',
      items: [
        'Institucional: autoridad local preside; orden intervenciones: autoridad → organizador → homenajeado.',
        'Corporativo: CEO preside; precedencia clientes VIP > prensa > empleados.',
        'Gala benéfica: mesa principal benefactor + presidenta ONG; padrino abre la subasta.',
        'Congreso: moderador → ponente keynote → Q&A; acreditación por color de credencial.',
      ],
    }],
    activities: [{ title: 'Documento de protocolo', duration: '1,5 h', format: 'Dossier', steps: ['Tipo de acto según ABC.', 'Plano recepción y seating VIP.', 'Orden del ceremonial e intervenciones.', 'Ubicación autoridades y fotografía oficial.', 'Timing protocolo en escaleta.'] }],
    deliverables: ['Memoria protocolo 2 pág.', 'Plano distribución invitados VIP', 'Orden de intervenciones'],
    remember: ['En actos oficiales, precedencia legal prevalece sobre preferencia personal.'],
    summary: ['Fase 7: protocolo aplicado al evento.'],
    evaluationCriteria: ['Precedencias coherentes con tipo de acto.', 'Ceremonial detallado minuto a minuto.'],
  }),

  entry('fase-8-comunicacion-del-evento', {
    phaseNumber: 8,
    phaseTitle: 'Comunicación del evento',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Plan comunicación' },
      { id: 'actividades', title: 'Canva' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Plan de comunicación: convocatoria, invitaciones, difusión, seguimiento. RR.PP. vs publicidad (2.2).',
    explanation: [
      'Evento comunica dentro de PCI; combinar canales relacional y publicitario.',
      'Piezas gráficas coherentes con concepto Fase 3.',
      'Cada soporte tiene objetivo: informar, convocar, acreditar, promocionar.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['RR.PP. vs publicidad 2.2', 'Evento como canal relacional creíble', 'Invitados y bases de datos 2.6.1'],
    activities: [{
      title: 'Suite comunicación en Canva',
      duration: '3-4 h',
      format: 'Canva',
      steps: [
        'Invitación (datos + dress code + RSVP).',
        'Cartel promocional A3.',
        'Programa del evento 1 pág.',
        'Acreditación 9×13 cm (nombre, rol, QR).',
        'Banner web 1200×628 + roll-up 80×200 cm.',
        'Post RRSS 1080×1080 + Story 1080×1920.',
        'Cartel bienvenida en venue.',
      ],
      canvaHint: 'Crea carpeta «Comunicación [evento]». Exporta PDF print para impresos y PNG para digital. Mantén grid y tipografías del moodboard.',
    }],
    deliverables: ['Plan comunicación (calendario pre/durante/post)', '8 piezas Canva exportadas', 'Guía contenido por pieza'],
    remember: ['Invitación ≠ cartel ≠ acreditación: objetivos distintos.'],
    summary: ['Fase 8: comunicación integral + materiales Canva.'],
    evaluationCriteria: ['Cada pieza explicada (objetivo + contenido mínimo).', 'Identidad visual coherente.'],
  }),

  entry('fase-9-logistica-y-produccion', {
    phaseNumber: 9,
    phaseTitle: 'Logística y producción',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Producción' },
      { id: 'actividades', title: 'Checklist' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Montaje, desmontaje, accesos, señalización, acreditaciones, transporte y materiales.',
    explanation: [
      'Ejecución del proyecto (2.5.2.1) y coordinador técnico (2.5.2.2.3).',
      'Seguridad del evento 2.9: acreditaciones, acceso, personal, protección civil.',
      'Checklist operativo = herramienta del productor día D.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Control acreditaciones 2.9.2', 'Control acceso 2.9.4', 'Coordinación técnica producción 2.5.2'],
    activities: [{ title: 'Plan logístico', duration: '1,5 h', format: 'Checklist + croquis', steps: ['Plano accesos: VIP, prensa, staff, PMR.', 'Señalización wayfinding.', 'Cronograma montaje/desmontaje.', 'Inventario materiales y responsables transporte.', 'Punto acreditaciones y flujo invitados.'] }],
    deliverables: ['Plan logístico 2 pág.', 'Checklist operativo completo', 'Croquis accesos (boceto)'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[5], ALL_PE1_PROYECTO_TEMPLATES[4]],
    remember: ['Montaje siempre con margen; nunca a última hora sin plan B.'],
    summary: ['Fase 9: logística y producción operativa.'],
    evaluationCriteria: ['Checklist cubre montaje, acreditaciones y cierre.', 'Flujos de acceso claros.'],
  }),

  entry('fase-10-plan-de-contingencia', {
    phaseNumber: 10,
    phaseTitle: 'Plan de contingencia',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Riesgos' },
      { id: 'ejemplos', title: 'Escenarios' },
      { id: 'actividades', title: 'Ejercicios' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Resolver escenarios críticos: clima, cancelaciones, fallos técnicos, retrasos, proveedores, emergencias sanitarias.',
    explanation: [
      'Previsión contingencias 2.5.2.3 y 2.10: ensayo + seguros.',
      'Plan documentado y comunicado a equipo y proveedores clave.',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Ensayo general 2.10.1', 'Seguros 2.10.2', 'Coordinación protección civil 2.9.1'],
    examples: [{
      title: 'Ejercicios de resolución',
      items: [
        'Lluvia en evento exterior → plan interior + carpas en 45 min.',
        'Cancelación ponente congreso → grabación video + moderador extiende Q&A.',
        'Fallo AV en presentación producto → backup laptop + micrófico de reserva.',
        'Retraso 40 min autoridades → escaleta comprimida sin perder ceremonial.',
        'Proveedor catering no llega → protocolo activación caterings backup contrato.',
        'Emergencia sanitaria → vías evacuación + botiquín + contacto 112.',
      ],
    }],
    activities: [{ title: 'Documento contingencia', duration: '1 h', format: 'Dossier', steps: ['Matriz riesgo (probabilidad × impacto).', '8 escenarios con acción + responsable + teléfono.', 'Kit emergencia on-site.', 'Validar con venue/seguridad.'] }],
    deliverables: ['Plan contingencia 3 pág.', 'Ejercicio resuelto por escrito (2 casos)'],
    remember: ['Contingencia no improvisada: roles asignados antes del evento.'],
    summary: ['Fase 10: gestión de riesgos e incidencias.'],
    evaluationCriteria: ['6+ escenarios con acciones concretas.', 'Incluye emergencia sanitaria y fallo proveedor.'],
  }),

  entry('fase-11-desarrollo-del-evento', {
    phaseNumber: 11,
    phaseTitle: 'Desarrollo del evento',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Escaleta' },
      { id: 'actividades', title: 'Actividad' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantilla' },
    ],
    introduction: 'Escaleta completa del día: cronograma, responsables y puntos críticos.',
    explanation: [
      'La escaleta integra protocolo, producción, AV y catering en una sola línea temporal.',
      'Puntos críticos: cambios de escenario, entradas VIP, momentos simultáneos.',
      'Responsable de cronometraje designado (maestro de ceremonias o WP).',
    ],
    refsSectionTitle: 'Aplicación del manual El ABC',
    libroBlancoRefs: ['Protocolo en actos 2.6.3', 'Ejecución proyecto 2.5.2.1', 'Coordinación técnica AV'],
    activities: [{ title: 'Escaleta profesional', duration: '1,5 h', format: 'Plantilla', steps: ['Franjas 5-15 min.', 'Columnas: hora, actividad, responsable, AV, notas.', 'Integrar ceremonial Fase 7.', 'Marcar puntos críticos en rojo.', 'Versión proveedores + versión equipo.'] }],
    deliverables: ['Escaleta día D (PDF)', 'Lista puntos críticos con plan de acción'],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[4]],
    remember: ['Buffer 10-15 min entre bloques principales.'],
    summary: ['Fase 11: escaleta operativa del evento.'],
    evaluationCriteria: ['Escaleta completa sin lagunas horarias.', 'Responsable en cada bloque.'],
  }),

  entry('fase-12-evaluacion-final', {
    phaseNumber: 12,
    phaseTitle: 'Evaluación final',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Memoria' },
      { id: 'actividades', title: 'Montaje dossier' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Evaluación' },
    ],
    introduction: 'Informe final: objetivos alcanzados, desviaciones presupuestarias, incidencias y mejoras.',
    explanation: [
      'Evaluación cierra ciclo PCI: medir si el evento cumplió objetivos comunicacionales.',
      'Documentar aprendizajes para portfolio y futuros proyectos.',
      'Relacionar resultados con metodología del ABC citada.',
    ],
    activities: [{
      title: 'Memoria final portfolio',
      duration: '3 h',
      format: 'PDF',
      steps: [
        'Portada + índice + resumen ejecutivo.',
        'Incluir: definición, briefing, concepto, planificación, presupuesto, proveedores, protocolo, comunicación, logística, contingencia, escaleta.',
        'Análisis objetivos vs resultados simulados.',
        'Desviaciones presupuesto y lecciones aprendidas.',
        'Autoevaluación con plantilla.',
      ],
    }],
    deliverables: [
      'Memoria final PDF (25+ pág. con anexos)',
      'Informe evaluación completado',
      'Presentación portfolio 10 slides (opcional Canva)',
    ],
    templates: [ALL_PE1_PROYECTO_TEMPLATES[7]],
    remember: ['Dossier = prueba de competencia profesional integrada.'],
    summary: ['Fase 12: cierre, evaluación y portfolio.'],
    evaluationCriteria: [
      'Memoria incluye los 8 entregables finales requeridos.',
      'Objetivos evaluados con indicadores.',
      'Propuestas de mejora concretas y realizables.',
    ],
  }),
];

export const pe1ProyectoFinalContent: Record<string, ProyectoFinalPhaseContent> = Object.fromEntries(phases);

export function getPe1ProyectoFinalContent(path: string): ProyectoFinalPhaseContent | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  if (pe1ProyectoFinalContent[normalized]) return pe1ProyectoFinalContent[normalized];
  const slug = normalized.split('/').pop();
  if (!slug) return undefined;
  for (const [key, value] of Object.entries(pe1ProyectoFinalContent)) {
    if (key.endsWith(`/${slug}`)) return value;
  }
  return undefined;
}

export function isPe1ProyectoFinalPath(path: string): boolean {
  return path.replace(/^\/|\/$/g, '').includes('proyecto-final');
}
