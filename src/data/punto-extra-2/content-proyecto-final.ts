import type { ProyectoFinalPhaseContent } from '../../types/proyecto-final-content';

const BASE = 'manual-complementario/punto-extra-2/proyecto-final';
const TPL = '/templates/proyecto-final';

export const ALL_PROYECTO_TEMPLATES = [
  { name: 'Briefing inicial de la pareja', href: `${TPL}/briefing-inicial.html`, description: 'Ficha completa del cliente ficticio: datos, presupuesto, estilo y restricciones.' },
  { name: 'Presupuesto por partidas', href: `${TPL}/presupuesto.html`, description: 'Tabla editable con distribución económica e imprevistos (10 %).' },
  { name: 'Checklist integral de la boda', href: `${TPL}/checklist.html`, description: 'Listado de tareas desde 12 meses antes hasta el día D.' },
  { name: 'Cronograma profesional', href: `${TPL}/cronograma.html`, description: 'Planificación anual, mensual, semanal y minuto a minuto del evento.' },
  { name: 'Control de proveedores', href: `${TPL}/control-proveedores.html`, description: 'Ficha comparativa y seguimiento de contratos y pagos.' },
  { name: 'Evaluación final del proyecto', href: `${TPL}/evaluacion-final.html`, description: 'Rúbrica de autoevaluación y memoria de entrega.' },
];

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
    phaseTitle: 'Proyecto Final: Diseña tu Propia Boda Profesional',
    toc: [
      { id: 'introduccion', title: 'Objetivo del proyecto' },
      { id: 'explicacion', title: 'Metodología' },
      { id: 'actividades', title: 'Cómo empezar' },
      { id: 'entregables', title: 'Resultado final' },
    ],
    introduction:
      'Este proyecto final convierte el Libro Blanco de las Bodas en acción profesional. Diseñarás una boda completa para una pareja ficticia, aplicando tendencias reales del sector, presupuestos medios españoles (20.500 €), comportamiento digital de los novios y criterios de selección de proveedores.',
    explanation: [
      'Actuarás como wedding planner / organizador de eventos: briefing, concepto, presupuesto, cronograma, proveedores, papelería, UX del invitado, comunicación y contingencias.',
      'Cada fase incluye explicación, ejemplo, actividad y entregable. Al completar las 11 fases tendrás un dossier portfolio listo para presentar.',
      'Estudia primero los capítulos del Libro Blanco y usa sus datos como justificación en tu memoria.',
    ],
    libroBlancoRefs: [
      'Coste medio boda España: 20.500 € · 10 proveedores medios por pareja',
      '91 % busca ideas online · 62 % descubre el venue en internet',
      '130 invitados medios · 15 % no-show · 12 meses preparación modal',
      '67 % decisiones en pareja · 56 % interés en wedding planner',
    ],
    activities: [{
      title: 'Cómo abordar el proyecto',
      duration: '40–60 horas repartidas en 11 fases',
      format: 'Individual o pareja de trabajo',
      steps: [
        'Descarga las plantillas desde «Plantillas y recursos».',
        'Crea una carpeta digital (Drive, Notion o Canva) para tu dossier.',
        'Avanza fase a fase sin saltar entregables.',
        'Documenta capturas de Canva y justifica decisiones con datos del Libro Blanco.',
      ],
    }],
    deliverables: [
      'Dossier profesional completo (PDF)',
      'Presupuesto, cronograma y papelería Canva',
      'Memoria final con conclusiones',
    ],
    templates: ALL_PROYECTO_TEMPLATES,
    remember: ['Proyecto realista, no teórico: cada cifra debe ser coherente.', 'El dossier puede formar parte de tu portfolio profesional.'],
    summary: ['Proyecto guiado de 11 fases basado en el Libro Blanco.', 'Incluye plantillas descargables y actividades en Canva.'],
  }),

  entry('plantillas', {
    phaseNumber: 0,
    phaseTitle: 'Plantillas y recursos',
    toc: [
      { id: 'introduccion', title: 'Recursos' },
      { id: 'plantillas', title: 'Descargas' },
      { id: 'actividades', title: 'Organización' },
    ],
    introduction: 'Kit de plantillas reutilizables. Abre cada documento, complétalo e imprímelo o guárdalo como PDF.',
    explanation: [
      'Plantillas alineadas con las fases del proyecto y prácticas del sector nupcial español.',
      'Puedes duplicarlas en Google Sheets, Notion o Canva Docs.',
    ],
    activities: [{
      title: 'Organiza tu espacio de trabajo',
      duration: '30 min',
      format: 'Digital',
      steps: [
        'Crea carpeta «Proyecto Final — [Nombre pareja]».',
        'Descarga las 6 plantillas.',
        'Abre cuenta en Canva (canva.com) si no la tienes.',
        'Vincula cada plantilla a su fase en tu índice.',
      ],
    }],
    deliverables: ['Carpeta con las 6 plantillas descargadas.'],
    templates: ALL_PROYECTO_TEMPLATES,
    remember: ['Conserva versiones sucesivas hasta el dossier definitivo.'],
    summary: ['Centro de descarga del kit completo del proyecto.'],
  }),

  entry('fase-1-definicion-del-cliente', {
    phaseNumber: 1,
    phaseTitle: 'Definición del cliente',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'ejemplos', title: 'Ejemplos' },
      { id: 'tablas', title: 'Tabla briefing' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantillas' },
    ],
    introduction: 'Toda boda profesional empieza por un briefing sólido. Crearás una pareja ficticia coherente con el perfil actual del sector.',
    explanation: [
      'El Libro Blanco sitúa la edad media en 34 años, 130 invitados y presupuesto moderado en el 69 % de las bodas.',
      'El briefing define límites: sin cliente claro no hay concepto, presupuesto ni cronograma válidos.',
      'Incluye restricciones reales: alergias, accesibilidad, hijos, plazos exprés, ceremonia civil/religiosa.',
    ],
    libroBlancoRefs: ['Edad media 34 años · 20 % parejas con hijos · 50 % noviazgo 4-9 años', '81 % control exacto presupuesto · pagan contrayentes'],
    examples: [{ title: 'Perfil orientativo', items: ['Laura (32) y Marcos (34), Madrid, 120 invitados, 22.000 €', 'Estilo elegante-contemporáneo, ceremonia civil, prioridad gastronomía y foto', 'Restricción: accesibilidad PMR; 2 niños en ceremonia'] }],
    activities: [{ title: 'Completar el briefing inicial', duration: '45 min', format: 'Plantilla', steps: ['Descarga plantilla Briefing inicial.', 'Define nombres, edades, profesión, ciudad.', 'Fija invitados y presupuesto (15.000–25.000 € recomendado).', 'Lista 5 prioridades y 3 restricciones.', 'Redacta «voz del cliente» en un párrafo.'] }],
    deliverables: ['Briefing completado (1-2 pág.)', 'Ficha pareja ficticia'],
    templates: [ALL_PROYECTO_TEMPLATES[0]],
    dataTables: [{ caption: 'Campos obligatorios', headers: ['Campo', 'Respuesta'], rows: [['Novios (nombre, edad)', ''], ['Profesión / ciudad', ''], ['Nº invitados', ''], ['Presupuesto (€)', ''], ['Estilo', ''], ['Prioridades', ''], ['Restricciones', '']] }],
    remember: ['El briefing es contrato creativo con tu cliente ficticio.'],
    summary: ['Fase 1: crear pareja ficticia con briefing profesional.'],
  }),

  entry('fase-2-concepto-del-evento', {
    phaseNumber: 2,
    phaseTitle: 'Concepto del evento',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'ejemplos', title: 'Estilos' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Traduce el briefing en propuesta creativa: temática, estética y experiencia emocional.',
    explanation: [
      '59,4 % novias eligen vestido acorde a su estilo; personalización = tendencia central.',
      'El concepto unifica ceremonia, decoración, papelería, música y comunicación.',
      'Responde: ¿qué sentirán los invitados al entrar, durante y al despedirse?',
    ],
    libroBlancoRefs: ['56 % ceremonias civiles · mercado de valor (lugar bonito > precio)'],
    examples: [{ title: 'Estilos de referencia', items: ['Rústica: finca, madera, lavanda, km 0', 'Boho: pampas, tierra, aire libre', 'Clásica: blanco-oro, protocolo', 'Elegante: líneas limpias, flor alta', 'Minimalista: tipografía protagonista', 'Sostenible: local, zero waste, digital', 'Destino: 30-50 pax, multiday'] }],
    activities: [{ title: 'Documento concept creativo', duration: '1 h', format: 'Dossier', steps: ['Statement 3 líneas (para qué, quién, emoción).', 'Temática, paleta HEX, tipografías.', 'Tipo ceremonia justificado.', 'Frase memorable de experiencia.'] }],
    deliverables: ['Concepto 1 pág.', 'Paleta + 3 adjetivos de marca'],
    remember: ['Concepto coherente con presupuesto y perfil Fase 1.'],
    summary: ['Fase 2: definir identidad creativa del evento.'],
  }),

  entry('fase-3-investigacion-y-benchmark', {
    phaseNumber: 3,
    phaseTitle: 'Investigación y benchmark',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Replicarás el proceso de investigación online que realizan el 91 % de las parejas.',
    explanation: ['91 % busca ideas online; benchmark identifica patrones y diferenciación.', 'Moodboard = alineación con cliente y proveedores.'],
    libroBlancoRefs: ['62 % venue por internet · 45 % fotógrafo vía web'],
    activities: [
      { title: 'Moodboard en Canva', duration: '1,5 h', format: 'Canva', steps: ['Lienzo A3 horizontal.', '15-20 imágenes: flores, mesa, luz, arquitectura.', 'Tipografías y colores del concepto.', '2 anti-referencias.', 'Exportar PDF.'], canvaHint: 'Plantilla «wedding moodboard». Bloques: decoración, flores, iluminación, mesa, papelería. Notas adhesivas explicando cada elección.' },
      { title: 'Benchmark 3 bodas', duration: '45 min', format: 'Análisis', steps: ['3 bodas reales mismo estilo.', 'Analiza venue, invitados, diferencial.', 'Qué aplicar / qué evitar.'] },
    ],
    deliverables: ['Moodboard Canva PDF', 'Informe benchmark 1 pág.'],
    remember: ['Investigar como novio experto del Libro Blanco.'],
    summary: ['Fase 3: inspiración y benchmark profesional.'],
  }),

  entry('fase-4-presupuesto', {
    phaseNumber: 4,
    phaseTitle: 'Presupuesto',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'tablas', title: 'Distribución' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantillas' },
    ],
    introduction: 'Presupuesto realista alineado con medias del sector y perfil de pareja.',
    explanation: ['Media 20.500 €; desviación <10 %; reserva 8-10 % imprevistos.', 'Venue+catering ~14.000 €; foto 1.500 €; vídeo 950 €.'],
    libroBlancoRefs: ['229 €/inv Navarra vs 108 € Andalucía · 33 % menú presupuesto ilimitado'],
    activities: [{ title: 'Presupuesto por partidas', duration: '1,5 h', format: 'Plantilla', steps: ['Plantilla presupuesto.', 'Distribuir según prioridades.', 'Coste/invitado.', 'Reserva 10 %.', 'Justificar vs Libro Blanco.'] }],
    deliverables: ['Presupuesto 12+ partidas', 'Tabla % por categoría'],
    templates: [ALL_PROYECTO_TEMPLATES[1]],
    dataTables: [{ caption: 'Distribución orientativa (%)', headers: ['Partida', '%', '€'], rows: [['Venue+catering', '55-65', ''], ['Foto+vídeo', '10-12', ''], ['Vestuario+belleza', '8-10', ''], ['Música', '5-7', ''], ['Flores+deco', '5-8', ''], ['Papelería+detalles', '2-4', ''], ['WP', '3-5', ''], ['Imprevistos', '8-10', '']] }],
    remember: ['Decoración y detalles = principales desviaciones.'],
    summary: ['Fase 4: presupuesto profesional con reserva.'],
  }),

  entry('fase-5-cronograma', {
    phaseNumber: 5,
    phaseTitle: 'Cronograma',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantillas' },
    ],
    introduction: 'Planificación desde 12 meses antes hasta el minuto a minuto del día D.',
    explanation: ['12 meses modal; cronograma = coordinación pareja + proveedores.', 'Incluir hitos pago, menú, save-the-date, ensayo.'],
    libroBlancoRefs: ['84 % invitaciones impresas · 46,7 % dudas con mesas'],
    activities: [
      { title: 'Cronograma anual/mensual', duration: '1 h', format: 'Plantilla', steps: ['-12: concepto, venue. -9: foto, música. -6: vestido, invitaciones. -3: seating. -1: briefing final.'] },
      { title: 'Timeline día D en Canva', duration: '1 h', format: 'Canva', steps: ['Franjas horarias 10:00–02:00.', 'Ceremonia, cóctel, banquete, baile.', 'Responsable por bloque.', 'PDF para proveedores.'], canvaHint: 'Plantilla Timeline vertical. Iconos por momento. Buffer 15 min entre bloques.' },
    ],
    deliverables: ['Cronograma 12 meses', 'Timeline día D Canva'],
    templates: [ALL_PROYECTO_TEMPLATES[2], ALL_PROYECTO_TEMPLATES[3]],
    remember: ['Buffer temporal obligatorio día D.'],
    summary: ['Fase 5: planificación integral temporal.'],
  }),

  entry('fase-6-proveedores', {
    phaseNumber: 6,
    phaseTitle: 'Proveedores',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'tablas', title: 'Evaluación' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Plantillas' },
    ],
    introduction: 'Selección y evaluación con criterios reales del mercado.',
    explanation: ['76 % dificultades con algún proveedor.', 'Foto: estilo 72 %, precio 48 %, especialización 37 %.'],
    libroBlancoRefs: ['95 % flexibles · imposición venue fotógrafo solo 4 %'],
    activities: [{ title: 'Selección comparativa', duration: '2 h', format: 'Fichas', steps: ['2 candidatos reales/categoría.', 'Puntuar 1-10 seis criterios.', 'Elegir ganador justificado.', 'Plantilla control proveedores.'] }],
    deliverables: ['9 proveedores seleccionados', 'Matriz comparativa 4+ categorías'],
    templates: [ALL_PROYECTO_TEMPLATES[4]],
    dataTables: [{ caption: 'Matriz evaluación', headers: ['Criterio', 'A', 'B', 'Peso'], rows: [['Estilo', '/10', '/10', '30%'], ['Precio', '/10', '/10', '25%'], ['Opiniones', '/10', '/10', '20%'], ['Disponibilidad', '/10', '/10', '15%'], ['Trato', '/10', '/10', '10%']] }],
    remember: ['Documentar contacto backup por categoría.'],
    summary: ['Fase 6: proveedores evaluados profesionalmente.'],
  }),

  entry('fase-7-papeleria-del-evento', {
    phaseNumber: 7,
    phaseTitle: 'Papelería del evento',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Explicación' },
      { id: 'ejemplos', title: 'Piezas' },
      { id: 'actividades', title: 'Canva' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Identidad gráfica en todos los touchpoints impresos y digitales.',
    explanation: ['84 % impresas; save-the-date en alza.', 'Coherencia visual = concepto Fase 2.'],
    examples: [{ title: 'Sistema gráfico (8 piezas)', items: ['Save the date', 'Invitación', 'Minuta', 'Seating plan', 'Meseros', 'Números mesa', 'Cartel bienvenida', 'Programa + agradecimiento'] }],
    activities: [{ title: 'Suite gráfica Canva', duration: '3-4 h', format: 'Canva', steps: ['Kit marca: monograma, paleta, tipografías.', 'Save-the-date + invitación doble cara.', 'Minuta A5, seating A3, números mesa.', 'Cartel bienvenida + tarjeta gracias.'], canvaHint: '«Wedding invitation suite». Exportar PDF print + PNG redes.' }],
    deliverables: ['8 piezas Canva', 'Guía envío por pieza'],
    remember: ['Cada pieza: objetivo + contenido + buenas prácticas documentadas.'],
    summary: ['Fase 7: papelería completa del evento.'],
  }),

  entry('fase-8-experiencia-del-invitado', {
    phaseNumber: 8,
    phaseTitle: 'Experiencia del invitado',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'UX eventos' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'tablas', title: 'Journey' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'UX aplicada a eventos: journey del invitado pre, durante y post.',
    explanation: ['95 % detalles invitados; 15 % no-show.', 'Puntos contacto: RSVP, llegada, seating, regalo, despedida.'],
    libroBlancoRefs: ['72 % comparte redes · trato en prueba menú > producto'],
    activities: [{ title: 'Customer journey map', duration: '1,5 h', format: 'Mapa', steps: ['3 fases: pre, día D, post.', 'Acción, emoción, touchpoint, responsable, fricción.', 'Solución 3 fricciones.', 'Momento sorpresa opcional.'] }],
    deliverables: ['Journey map visual', 'Protocolo acogida 1 pág.'],
    dataTables: [{ caption: 'Journey invitado', headers: ['Fase', 'Momento', 'Emoción', 'Touchpoint'], rows: [['Pre', 'Save the date', 'Ilusión', 'Postal/email'], ['Pre', 'RSVP', 'Compromiso', 'Web'], ['Día D', 'Llegada', 'Bienvenida', 'Cóctel'], ['Post', 'Gracias', 'Recuerdo', 'Tarjeta/redes']] }],
    remember: ['Planificar seating con 15 % margen no-show.'],
    summary: ['Fase 8: experiencia integral del invitado.'],
  }),

  entry('fase-9-comunicacion-y-redes', {
    phaseNumber: 9,
    phaseTitle: 'Comunicación y redes sociales',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Estrategia' },
      { id: 'datos-libro-blanco', title: 'Libro Blanco' },
      { id: 'actividades', title: 'Canva' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Estrategia pre, durante y post alineada con comportamiento digital.',
    explanation: ['72 % comparte fotos; hashtag unifica UGC.'],
    libroBlancoRefs: ['81 % Facebook/YouTube · 71 % Instagram'],
    activities: [{ title: 'Pack Canva RRSS', duration: '2 h', format: 'Canva', steps: ['Hashtag personalizado.', 'Post 1:1 countdown.', 'Story 9:16 encuesta.', 'Cartel digital venue.', 'Portada álbum horizontal.'], canvaHint: 'Post 1080×1080, Story 1080×1920, Portada 2048×1365.' }],
    deliverables: ['Calendario 4 semanas pre + post', '4 piezas Canva'],
    remember: ['Coherencia visual con Fase 7.'],
    summary: ['Fase 9: comunicación y redes del evento.'],
  }),

  entry('fase-10-plan-de-contingencia', {
    phaseNumber: 10,
    phaseTitle: 'Plan de contingencia',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Riesgos' },
      { id: 'ejemplos', title: 'Escenarios' },
      { id: 'actividades', title: 'Actividades' },
      { id: 'entregables', title: 'Entregables' },
    ],
    introduction: 'Anticipar clima, retrasos, cancelaciones, fallos técnicos y no-shows.',
    explanation: ['60 % nervios clima; coordinación = 25 % conflictos sector.', 'Plan B obligatorio exteriores.'],
    libroBlancoRefs: ['22 % extras factura · 19 % cancelaciones'],
    examples: [{ title: 'Escenarios', items: ['Lluvia → interior + carpas 30 min', 'DJ falla → playlist backup', 'Retraso → MC retiene 20 min', 'Catering -10 pax → confirmar 48h', 'Proveedor ausente → backup Fase 6'] }],
    activities: [{ title: 'Documento contingencia', duration: '1 h', format: 'Dossier', steps: ['8 riesgos por probabilidad × impacto.', 'Señal, acción, responsable, teléfono.', 'Kit emergencia.', 'Plan B clima con venue.'] }],
    deliverables: ['Plan 2-3 pág.', 'Contactos emergencia 24h'],
    remember: ['Profesional = imprevisto anticipado.'],
    summary: ['Fase 10: gestión de riesgos operativos.'],
  }),

  entry('fase-11-memoria-final', {
    phaseNumber: 11,
    phaseTitle: 'Memoria final del proyecto',
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'explicacion', title: 'Estructura' },
      { id: 'actividades', title: 'Montaje' },
      { id: 'entregables', title: 'Entregables' },
      { id: 'plantillas', title: 'Evaluación' },
    ],
    introduction: 'Integrar todo en dossier profesional de entrega portfolio.',
    explanation: ['Estructura consultoría: ejecutivo, fases, anexos, reflexión.', 'Demuestra competencia integral WP/organizador.'],
    activities: [{ title: 'Dossier portfolio PDF', duration: '2-3 h', format: 'PDF', steps: ['Portada + índice + resumen 1 pág.', 'Briefing a contingencias.', 'Anexos Canva.', 'Conclusiones + autoevaluación.', 'Exportar <25 MB.'] }],
    deliverables: ['Memoria PDF 20+ pág.', 'Evaluación completada', 'Portfolio 10 slides Canva (opcional)'],
    templates: [ALL_PROYECTO_TEMPLATES[5]],
    remember: ['Este dossier puede presentarse en entrevistas profesionales.'],
    summary: ['Fase 11: memoria final y cierre del proyecto.'],
  }),
];

export const proyectoFinalContent: Record<string, ProyectoFinalPhaseContent> = Object.fromEntries(phases);

export function getProyectoFinalContent(path: string): ProyectoFinalPhaseContent | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  if (proyectoFinalContent[normalized]) return proyectoFinalContent[normalized];
  const slug = normalized.split('/').pop();
  if (!slug) return undefined;
  for (const [key, value] of Object.entries(proyectoFinalContent)) {
    if (key.endsWith(`/${slug}`)) return value;
  }
  return undefined;
}

export function isProyectoFinalPath(path: string): boolean {
  return path.replace(/^\/|\/$/g, '').includes('proyecto-final');
}
