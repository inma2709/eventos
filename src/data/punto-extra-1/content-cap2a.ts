import type { PuntoExtraSectionContent } from '../../types/punto-extra-content';

const BASE =
  'manual-complementario/punto-extra-1/capitulo-2-fundamentos-practicos';

/** Contenido didáctico condensado — Capítulo 2, secciones 2.1 a 2.6 (El ABC en la Organización de Eventos). */
export const cap2aContent: Record<string, PuntoExtraSectionContent> = {
  [BASE]: {
    toc: [
      { id: 'introduccion', title: 'Introducción al capítulo' },
      { id: 'pci', title: 'PCI y cultura de los eventos' },
      { id: 'estructura', title: 'Estructura del capítulo' },
    ],
    introduction:
      'El Capítulo 2 traslada los fundamentos teóricos a la práctica profesional: sitúa los eventos dentro de la Política de Comunicación Integral (PCI), diferencia relaciones públicas y publicidad, define elementos y variables clave, recorre las fases de planificación y producción, y aborda el departamento de protocolo como pieza esencial de la organización.',
    development: [
      'El capítulo se abre con la idea de que la cultura de los eventos forma parte de la estrategia de la Política de Comunicación Integral de la empresa. Los eventos corporativos no son acciones aisladas, sino herramientas que transmiten mensajes, valores y experiencias de marca.',
      'El recorrido práctico abarca: experiencias de marca y comunicación (2.1), RR.PP. frente a publicidad (2.2), elementos clave del evento (2.3), variables condicionantes —fechas, invitados y presupuesto— (2.4), fases del evento con proyecto, briefing y producción (2.5), y el departamento de protocolo (2.6).',
      'La lógica del capítulo es secuencial: primero se define qué comunicamos y por qué; después con qué recursos y bajo qué condiciones; luego cómo se planifica y ejecuta; y finalmente cómo se ordenan personas, ceremonias y normas protocolarias.',
    ],
    keyConcepts: [
      {
        term: 'PCI',
        definition:
          'Política de Comunicación Integral: marco estratégico en el que los eventos actúan como herramienta de comunicación empresarial, junto a publicidad, relaciones públicas y otras acciones.',
      },
      {
        term: 'Briefing',
        definition:
          'Documento que condensa identidad, imagen, objetivos, sede, fechas y público objetivo; base para que el organizador traduzca la necesidad del cliente en un proyecto ejecutable.',
      },
      {
        term: 'Protocolo',
        definition:
          'Conjunto de normas que regulan presidencias, precedencias, invitaciones, regalos y desarrollo ceremonial de los actos.',
      },
    ],
    keyIdeas: [
      'Organizar un evento es, en esencia, comunicar con una finalidad definida.',
      'Los eventos integran sorpresa, novedad y originalidad, y deben medirse como inversión, no solo como gasto.',
      'Fechas, número de invitados y presupuesto condicionan toda la cadena de decisiones.',
      'La fase informativa (proyecto + briefing) y la fase de producción (compras, coordinación técnica, contingencias) son complementarias.',
      'El protocolo ordena la experiencia del asistente y protege la imagen institucional o corporativa.',
    ],
    practicalTips: [
      'Antes de diseñar el evento, alinea el encargo con la PCI de la empresa: ¿qué mensaje, a quién y con qué canal experiencial?',
      'Recorre el árbol del capítulo en orden: variables → fases → protocolo, para no planificar la sede antes de fijar fechas o público.',
      'Usa el briefing como contrato conceptual entre promotor y organizador antes de comprometer presupuesto.',
    ],
    remember: [
      'Informar no es lo mismo que comunicar: el evento busca relación e influencia mutua, no solo transmisión de datos.',
      'Las secciones 2.7 en adelante (tipología, actos oficiales, seguridad) se desarrollan en otras partes del manual.',
    ],
    summary: [
      'Capítulo práctico que enmarca los eventos en la PCI y en la comunicación de marca.',
      'Cubre elementos clave, variables, fases de organización y protocolo hasta 2.6.',
      'Prepara al organizador para pasar del concepto a la ejecución profesional.',
    ],
  },

  [`${BASE}/2-1-organizacion-de-eventos-y-experiencias-de-marca`]: {
    toc: [
      { id: 'objetivos', title: 'Evento al servicio de objetivos' },
      { id: 'comunicacion', title: 'Comunicar, no solo reunir' },
      { id: 'pci-marca', title: 'PCI y experiencia de marca' },
    ],
    introduction:
      'Para Eventoplus, un evento es un conjunto de ideas al servicio de objetivos. La sección 2.1 subraya que, al organizar, lo que hacemos fundamentalmente es comunicar y generar experiencias de marca dentro de la PCI.',
    development: [
      'Los objetivos son el eje: todas las acciones del evento deben supeditarse al logro de fines concretos. Sin objetivos claros, el formato, la sede o el catering carecen de sentido estratégico.',
      'Los eventos corporativos permiten transmitir, de forma subliminal, la calidad de productos y servicios. Son una herramienta potente de comunicación, en muchos casos más creíble que la publicidad convencional.',
      'El mercado saturado de mensajes publicitarios genera rechazo en el consumidor. Un anuncio de coche en prensa o radio puede fracasar; en cambio, una prueba de conducción con un periodista de referencia aporta credibilidad y acerca al cliente al concesionario.',
      'El modelo clásico PUBLICIDAD + INFORMACIÓN ha evolucionado hacia PUBLICIDAD + RELACIONES PÚBLICAS: la información se sustituye por la experiencia vivida, que dota al mensaje de credibilidad.',
    ],
    keyConcepts: [
      {
        term: 'Experiencia de marca',
        definition:
          'Vivencia que el asistente asocia a la empresa o producto; el evento materializa valores y cualidades más allá del mensaje publicitario.',
      },
      {
        term: 'Credibilidad comunicativa',
        definition:
          'Percepción de veracidad del mensaje; las RR.PP. y los eventos la refuerzan frente a la sospecha hacia la publicidad.',
      },
    ],
    keyIdeas: [
      'Al organizar un evento comunicamos con finalidad, no solo coordinamos logística.',
      'Los eventos enmarcan la estrategia de comunicación integral de la empresa.',
      'La experiencia vivida puede ser más persuasiva que el anuncio para ciertos públicos y productos.',
    ],
    practicalTips: [
      'Define primero el mensaje y la experiencia deseada; después el formato (cóctel, feria, jornada, etc.).',
      'Combina acciones publicitarias de posicionamiento con momentos experienciales que aporten credibilidad.',
      'Pregunta al cliente qué quiere que el asistente sienta, recuerde y asocie a la marca.',
    ],
    remember: [
      'Un evento sin objetivos comunicacionales claros se reduce a un gasto logístico sin retorno estratégico.',
      'La saturación publicitaria obliga a las marcas a buscar canales relacionales y experienciales.',
    ],
    summary: [
      'El evento es comunicación orientada a objetivos y experiencia de marca.',
      'Se sitúa dentro de la PCI como alternativa creíble a la publicidad.',
      'La experiencia vivida refuerza el mensaje corporativo.',
    ],
  },

  [`${BASE}/2-2-relaciones-publicas-versus-publicidad`]: {
    toc: [
      { id: 'publicidad', title: 'Rol actual de la publicidad' },
      { id: 'rrpp', title: 'Marketing relacional y RR.PP.' },
      { id: 'eventos', title: 'Eventos como canal relacional' },
    ],
    introduction:
      'La publicidad no ha desaparecido, pero su función ha cambiado. La sección 2.2 contrasta publicidad y relaciones públicas y explica por qué los eventos son un canal privilegiado del marketing relacional.',
    development: [
      'La publicidad sigue sirviendo para posicionar marcas, aunque cada vez menos marcas la usan para lanzar productos al mercado. Zara o The Body Shop crecieron sin campañas convencionales, apoyándose en estrategias virales y boca-oreja.',
      'La finalidad publicitaria se mantiene, pero las estrategias son distintas: mensajes más agresivos compiten con canales que invaden la intimidad del hogar y refuerzan el rechazo del consumidor.',
      'El marketing relacional profundiza y consolida las relaciones de la empresa con su entorno. Los eventos transmiten un mensaje concreto a través de experiencias de marca compartidas.',
      'Los eventos no sustituyen toda la publicidad, pero complementan el mix comunicacional cuando se busca relación, confianza y credibilidad más que simple notoriedad.',
    ],
    keyConcepts: [
      {
        term: 'Marketing relacional',
        definition:
          'Forma de relacionarse con el entorno para profundizar vínculos con clientes, medios, instituciones y otros públicos.',
      },
      {
        term: 'Posicionamiento de marca',
        definition:
          'Función principal que hoy cumple gran parte de la publicidad: asociar la marca a valores, estilo o estatus, no solo vender de inmediato.',
      },
    ],
    keyIdeas: [
      'La publicidad posiciona; las RR.PP. y los eventos relacionan y credibilizan.',
      'Menos marcas usan publicidad para lanzamiento directo; más apuestan por relación y viralidad.',
      'Los eventos son vehículo del mensaje concreto dentro de la estrategia relacional.',
    ],
    practicalTips: [
      'Distingue en el plan de medios qué acciones son de posicionamiento (publicidad) y cuáles de relación (eventos, prensa, influencers).',
      'No descartes la publicidad para notoriedad, pero apóyala con eventos que permitan probar, conversar y confiar.',
      'Mide el evento por calidad de relación y percepción de marca, no solo por impactos publicitarios.',
    ],
    remember: [
      'La publicidad no está en declive absoluto; ha cambiado de papel dentro del mix.',
      'El consumidor desconfía de lo que percibe como venta directa; valora la experiencia y la tercera opinión.',
    ],
    summary: [
      'Contraste entre publicidad (posicionamiento) y RR.PP. (relación).',
      'Los eventos integran el marketing relacional.',
      'Estrategias actuales combinan ambos canales con funciones diferenciadas.',
    ],
  },

  [`${BASE}/2-3-elementos-clave-de-un-evento`]: {
    toc: [
      { id: 'componentes', title: 'Sorpresa, novedad y originalidad' },
      { id: 'inversion', title: 'Inversión y retorno' },
      { id: 'medicion', title: 'Medición del impacto' },
    ],
    introduction:
      'Todo evento exitoso comparte tres componentes fundamentales: sorpresa, novedad y originalidad. Además, debe gestionarse como inversión comunicacional con retorno medible.',
    development: [
      'Sorpresa, novedad y originalidad diferencian el evento de la rutina corporativa y captan la atención del público objetivo. Sin ellas, el encuentro se parece a cualquier otra reunión o acción promocional.',
      'Los eventos no son un gasto corriente, sino una inversión. Hay que cuantificar el retorno y el entorno en el que se desarrolla la acción.',
      'Es tentador medir el impacto al finalizar el acto, pero conviene evaluarlo con cierto margen temporal para aislar factores como el efecto inmediato o el entusiasmo del momento.',
      'Estos elementos se articulan con las variables que condicionan la organización (fechas, invitados, presupuesto), tratadas en la sección 2.4.',
    ],
    keyConcepts: [
      {
        term: 'Sorpresa',
        definition: 'Elemento que rompe expectativas y genera memorabilidad en la experiencia del asistente.',
      },
      {
        term: 'Retorno del evento',
        definition:
          'Valor obtenido (imagen, relaciones, ventas, fidelización) en proporción al esfuerzo económico y organizativo invertido.',
      },
    ],
    keyIdeas: [
      'Sorpresa, novedad y originalidad son el ADN diferencial del evento.',
      'El evento es inversión comunicacional, no partida de gasto sin evaluación.',
      'La medición debe ser planificada y, cuando sea posible, diferida en el tiempo.',
    ],
    practicalTips: [
      'Incorpora al menos un momento memorable (sorpresa controlada) en el guion del evento.',
      'Define indicadores de retorno antes del acto: asistencia cualificada, cobertura mediática, leads, encuestas post-evento.',
      'Evita formatos copiados sin adaptación: la novedad debe ser coherente con la marca y el público.',
    ],
    remember: [
      'Originalidad sin objetivo comunicacional puede convertirse en espectáculo vacío.',
      'Medir solo al día siguiente puede inflar o deflactar artificialmente los resultados.',
    ],
    summary: [
      'Tres pilares creativos: sorpresa, novedad y originalidad.',
      'Enfoque de inversión y retorno.',
      'Puente hacia las variables organizativas del apartado 2.4.',
    ],
  },

  [`${BASE}/2-4-las-variables-que-condicionan-la-organizacion-de-un-evento`]: {
    toc: [
      { id: 'variables', title: 'Variables condicionantes' },
      { id: 'fechas', title: 'Fechas' },
      { id: 'invitados-presupuesto', title: 'Invitados y presupuesto' },
    ],
    introduction:
      'Independientemente de la tipología del evento, tres variables condicionan toda la organización: fechas, número de invitados y presupuesto. Sin ellas no puede avanzar la planificación.',
    development: [
      'Las fechas son el pistoletazo de salida: permiten reservar sede, contactar proveedores y enviar invitaciones. Lo primero que pregunta un proveedor es si puede cubrir el servicio en esas fechas.',
      'El número de invitados determina sede, servicios, catering, acreditaciones y costes. No es lo mismo organizar para 50 que para 1.500 personas.',
      'El presupuesto acota la ambición del proyecto. Conviene presentar varias propuestas con desglose por partidas para que el cliente entienda qué importe corresponde a cada concepto.',
      'Las subsecciones 2.4.1 a 2.4.3 desarrollan cada variable con criterios operativos.',
    ],
    keyConcepts: [
      {
        term: 'Variable condicionante',
        definition:
          'Factor que limita o define las decisiones de organización antes y durante el evento.',
      },
    ],
    keyIdeas: [
      'Fechas, invitados y presupuesto son el triángulo base de cualquier proyecto.',
      'Ninguna decisión logística es independiente de estas tres variables.',
      'La gestión profesional anticipa confirmaciones, desviaciones y opciones presupuestarias.',
    ],
    practicalTips: [
      'Bloquea fechas en calendario corporativo antes de comprometer sede o proveedores.',
      'Trabaja con rangos de asistentes (mínimo-máximo) para dimensionar servicios con margen.',
      'Entrega presupuestos detallados: transparencia evita conflictos en producción.',
    ],
    remember: [
      'Sin fecha confirmada no hay proyecto viable.',
      'El número real de asistentes rara vez coincide al 100 % con las confirmaciones.',
    ],
    summary: [
      'Tres variables universales: fechas, invitados y presupuesto.',
      'Condicionan sede, proveedores, servicios y alcance del evento.',
      'Base para las fases de planificación del apartado 2.5.',
    ],
  },

  [`${BASE}/2-4-1-fechas`]: {
    toc: [
      { id: 'importancia', title: 'Pistoletazo de salida' },
      { id: 'proveedores', title: 'Disponibilidad de proveedores' },
      { id: 'planificacion', title: 'Secuencia de gestión' },
    ],
    introduction:
      'Las fechas suponen el pistoletazo de salida del evento. Su establecimiento permite iniciar la gestión integral del proyecto.',
    development: [
      'Si no se han determinado las fechas, no puede reservarse la sede, contactarse con proveedores ni enviarse invitaciones.',
      'El proveedor necesita conocer las fechas para confirmar disponibilidad y cobertura del servicio.',
      'La fecha interactúa con calendario festivo local, agenda del público objetivo y otros eventos del sector (véase también 2.5.1.3.4).',
    ],
    keyConcepts: [
      {
        term: 'Fecha bloqueante',
        definition:
          'Día o periodo que habilita o impide el resto de decisiones logísticas y contractuales del evento.',
      },
    ],
    keyIdeas: [
      'La fecha es la primera variable que debe cerrarse.',
      'Todo el circuito proveedor-sede-invitación depende de ella.',
      'Cambiar fechas en fase avanzada encarece y multiplica riesgos.',
    ],
    practicalTips: [
      'Confirma fechas por escrito con el promotor antes de cualquier reserva con penalización.',
      'Cruza la fecha con festivos locales, vacaciones del sector y grandes eventos competidores.',
      'Reserva con antelación sedes y servicios críticos una vez fijada la fecha.',
    ],
    remember: [
      'Lo primero que pregunta un proveedor profesional son las fechas del evento.',
      'Una fecha mal elegida puede vaciar el evento aunque el presupuesto sea alto.',
    ],
    summary: [
      'Las fechas activan toda la cadena de organización.',
      'Sin ellas no hay reservas ni invitaciones.',
      'Deben elegirse con criterios de público, contexto y disponibilidad.',
    ],
  },

  [`${BASE}/2-4-2-numero-de-invitados`]: {
    toc: [
      { id: 'dimension', title: 'Escala del evento' },
      { id: 'confirmaciones', title: 'Gestión de confirmaciones' },
      { id: 'incidencias', title: 'Desviaciones y control de acceso' },
    ],
    introduction:
      'El número de invitados afecta directamente a la sede, los servicios contratados y el presupuesto. Conocer y gestionar las asistencias es crucial para el organizador.',
    development: [
      'Las invitaciones suelen enviarse con margen de entre 30 y 15 días. Se solicita confirmación en un plazo de 48 horas, aunque la experiencia muestra que no todos cumplen.',
      'Hay invitados que confirman y no acuden; otros que no confirman y aparecen; y casos de personas no invitadas que intentan acceder.',
      'El mensaje «imprescindible confirmar» reduce ambigüedades: sin confirmación, no se cuenta con el asistente ni se garantiza el acceso.',
      'Tras la confirmación, se envía la invitación propiamente dicha con notas protocolarias, croquis y permisos de parking si procede.',
      'Conviene un mostrador de incidencias para gestionar casos excepcionales sin interrumpir el flujo de entrada de quienes cumplen requisitos (invitación en mano).',
    ],
    keyConcepts: [
      {
        term: 'RSVP / Confirmación',
        definition:
          'Respuesta del invitado que permite dimensionar servicios y garantizar control de acceso.',
      },
      {
        term: 'Mostrador de incidencias',
        definition:
          'Punto de atención para resolver casos no previstos en acreditación sin bloquear la entrada general.',
      },
    ],
    keyIdeas: [
      'Todos los servicios se dimensionan por número de invitados esperado y real.',
      'Las confirmaciones son orientativas; hay que prever margen e incidencias.',
      'El control de acceso protege la exclusividad y la seguridad del evento.',
    ],
    practicalTips: [
      'Planifica catering, sillas y personal con un margen del 5-10 % sobre confirmados.',
      'Usa confirmación obligatoria y seguimiento telefónico o digital para perfiles clave.',
      'Prepara protocolo de incidencias: quién decide, qué documentación se exige, qué alternativas se ofrecen.',
    ],
    remember: [
      '50 y 1.500 invitados no son el mismo evento logístico ni económico.',
      'La invitación física o digital con datos protocolarios reduce errores el día del acto.',
    ],
    summary: [
      'El número de invitados define escala y costes.',
      'Confirmaciones e incidencias deben gestionarse con procedimiento.',
      'Control de acceso y mostrador de incidencias son buenas prácticas.',
    ],
  },

  [`${BASE}/2-4-3-presupuesto`]: {
    toc: [
      { id: 'planificacion', title: 'Presupuesto y alcance' },
      { id: 'propuestas', title: 'Varias opciones' },
      { id: 'desglose', title: 'Transparencia por partidas' },
    ],
    introduction:
      'En función del presupuesto asignado se puede planificar un proyecto más o menos ambicioso. La transparencia en el desglose es fundamental para la confianza con el cliente.',
    development: [
      'Los clientes no siempre facilitan el presupuesto con facilidad; a menudo hay que plantear varias propuestas con importes y alcances distintos.',
      'Es imprescindible que los presupuestos detallados indiquen qué concepto corresponde a cada partida: sede, catering, audiovisuales, protocolo, seguridad, etc.',
      'El presupuesto interactúa con número de invitados y nivel de producción; no debe cerrarse sin alinear expectativas creativas y logísticas.',
    ],
    keyConcepts: [
      {
        term: 'Desglose presupuestario',
        definition:
          'Detalle por partidas que permite al cliente comparar opciones y al organizador controlar costes.',
      },
    ],
    keyIdeas: [
      'El presupuesto delimita la ambición del evento.',
      'Varias propuestas facilitan la decisión del promotor.',
      'Transparencia por partidas evita malentendidos y sobrecostes.',
    ],
    practicalTips: [
      'Presenta al menos tres escenarios (básico, estándar, premium) cuando el cliente no fije techo económico.',
      'Incluye partida de contingencias (5-10 %) en presupuestos de producción.',
      'Vincula cada partida a un entregable verificable (metros, horas, unidades, personas).',
    ],
    remember: [
      'Un presupuesto opaco genera desconfianza y conflictos en la fase de producción.',
      'Recortar sin criterio puede eliminar elementos clave (seguridad, ensayo, protocolo).',
    ],
    summary: [
      'El presupuesto acota el proyecto.',
      'Varias propuestas y desglose detallado son estándar profesional.',
      'Debe alinearse con invitados, sede y objetivos comunicacionales.',
    ],
  },

  [`${BASE}/2-5-fases-de-un-evento`]: {
    toc: [
      { id: 'comunicacion', title: 'Evento como acto de comunicación' },
      { id: 'fases', title: 'Fase informativa y de producción' },
      { id: 'mensaje', title: 'Mensaje, objetivo, momento y forma' },
    ],
    introduction:
      'La organización de un evento es un acto de comunicación con finalidad definida. El capítulo distingue la fase de planificación o informativa y la fase de producción, sin confundir organización con finalidad del acto.',
    development: [
      'Los eventos han pasado de acciones informativas a acciones expresivas: informar es poner en contacto con hechos; comunicar implica relación e influencia mutua entre participantes.',
      'El modelo PUBLICIDAD + RELACIONES PÚBLICAS orienta el diseño del evento como experiencia comunicativa.',
      'No debemos confundir la organización del evento con la finalidad para la que fue proyectado. El mensaje que el promotor desea transmitir es el eje; el organizador lo ejecuta.',
      'Antes de planificar hay que responder: ¿qué mensaje? ¿a quién va dirigido? ¿cuándo se dice? ¿cómo se dice? El «cómo» abarca comercial, marco, decoración, arquitectura corporativa, presidencia y desarrollo del acto.',
      'La fase informativa (2.5.1) elabora proyecto y briefing; la fase de producción (2.5.2) ejecuta, contrata y prevé contingencias.',
    ],
    keyConcepts: [
      {
        term: 'Fase informativa',
        definition:
          'Etapa de planificación en la que se definen datos, proyecto, briefing y estrategia del evento.',
      },
      {
        term: 'Fase de producción',
        definition:
          'Etapa de ejecución: compras, coordinación técnica, montaje, ensayos y gestión de imprevistos.',
      },
    ],
    keyIdeas: [
      'Informar ≠ comunicar: el evento busca relación y experiencia.',
      'La finalidad del promotor es el eje; la organización es el medio.',
      'Proyecto + briefing (informativa) preceden a ejecución y compras (producción).',
    ],
    practicalTips: [
      'Documenta mensaje, objetivo, momento y forma antes de contratar proveedores.',
      'No aceptes encargos sin briefing mínimo: improvisar encarece y degrada la imagen.',
      'Separa equipos o responsables de planificación y de producción en eventos complejos.',
    ],
    remember: [
      'Algunos profesionales sitúan el briefing en producción; aquí se integra en la fase informativa por su función de definición.',
      'Datos incompletos del promotor obligan a improvisar en producción.',
    ],
    summary: [
      'El evento es comunicación con finalidad.',
      'Dos fases: informativa (planificar) y producción (ejecutar).',
      'Mensaje, objetivo, momento y forma guían toda la cadena.',
    ],
  },

  [`${BASE}/2-5-1-fase-de-planificacion-o-fase-informativa`]: {
    toc: [
      { id: 'objetivo', title: 'Objetivo de la fase' },
      { id: 'proyecto', title: 'El proyecto' },
      { id: 'briefing', title: 'El briefing' },
    ],
    introduction:
      'La fase de planificación o informativa concentra la definición estratégica del evento: proyecto, datos necesarios y briefing que traducen la necesidad del cliente en un plan ejecutable.',
    development: [
      'En esta fase se concretan ideas y se aportan datos precisos. El proyecto documenta estrategia, finalidad, fechas, sede, invitados y protocolo.',
      'El formulario de datos (2.5.1.2) recoge información de empresa, acto, asistentes, desplazamientos, medios y agasajos; es especialmente relevante en viajes de negocio.',
      'El briefing (2.5.1.3) resume las claves: identidad, imagen, objetivos, fechas, sede, tipología y público objetivo.',
      'Sin una fase informativa sólida, la producción se convierte en carrera de obstáculos.',
    ],
    keyConcepts: [
      {
        term: 'Proyecto de evento',
        definition:
          'Documento estructurado que describe estrategia, contenido, protocolo y necesidades logísticas del acto.',
      },
    ],
    keyIdeas: [
      'Planificar es convertir objetivos en datos y decisiones concretas.',
      'Proyecto, datos y briefing son las tres piezas de la fase informativa.',
      'La calidad de esta fase determina el éxito de la producción.',
    ],
    practicalTips: [
      'No pases a producción sin proyecto firmado y briefing validado por el promotor.',
      'Distribuye copias del proyecto solo a quienes necesitan conocer el detalle operativo.',
      'Revisa que identidad, imagen y objetivos del briefing sean coherentes entre sí.',
    ],
    remember: [
      'Improvisar algo siempre ocurre; improvisar todo es señal de mala planificación.',
      'La confidencialidad de los datos del formulario es obligatoria (LOPD/RGPD).',
    ],
    summary: [
      'Fase de definición estratégica y documental.',
      'Incluye proyecto, recopilación de datos y briefing.',
      'Base indispensable para la fase de producción.',
    ],
  },

  [`${BASE}/2-5-1-1-el-proyecto`]: {
    toc: [
      { id: 'documento', title: 'Estructura del proyecto' },
      { id: 'protocolo', title: 'Protocolo previo y presencial' },
      { id: 'distribucion', title: 'Distribución y subproyectos' },
    ],
    introduction:
      'El proyecto es un documento claro y preciso, con apartados y datos concretos, firmado por los autores y distribuido a las personas involucradas en la ejecución.',
    development: [
      'Debe abrirse con estrategia e intranet del acto, finalidad, fecha y lugar (lugar, local, fecha, hora), número de invitados y especiales de honor.',
      'El protocolo se distingue en dos momentos: previo (lista de invitados, personalidades, autoridades, invitado de honor, elementos de marketing) y presencial (recepción de personalidades, traslados y detalles del desarrollo).',
      'Se elabora un subproyecto de instrucciones con directrices para el personal bajo el director de proyecto (jefe de protocolo o RR.PP.).',
      'Copias del proyecto: anfitriones, primeras autoridades, seguridad, jefe de protocolo/RR.PP. y auxiliares. A los medios se les entrega programa, nunca el proyecto completo.',
    ],
    keyConcepts: [
      {
        term: 'Subproyecto de instrucciones',
        definition:
          'Desglose operativo de cometidos para personal de protocolo, azafatas, seguridad y recepción.',
      },
    ],
    keyIdeas: [
      'El proyecto es el mapa maestro del evento.',
      'Protocolo previo y presencial deben planificarse por separado.',
      'La información sensible no se entrega indiscriminadamente (medios ≠ equipo operativo).',
    ],
    practicalTips: [
      'Firma el proyecto con nombre completo y fecha para trazabilidad.',
      'Incluye cronograma protocolario junto al guion general del acto.',
      'Adapta el nivel de detalle de cada copia al rol del destinatario.',
    ],
    remember: [
      'Un proyecto vago genera interpretaciones distintas en cada proveedor.',
      'Los medios necesitan programa; el proyecto completo puede filtrar información estratégica.',
    ],
    summary: [
      'Documento estructurado, firmado y distribuido selectivamente.',
      'Integra estrategia, logística y protocolo en dos momentos.',
      'Los subproyectos operativizan las instrucciones al equipo.',
    ],
  },

  [`${BASE}/2-5-1-2-datos-para-desarrollar-un-proyecto`]: {
    toc: [
      { id: 'formulario', title: 'Formulario de datos' },
      { id: 'empresa-acto', title: 'Empresa y naturaleza del acto' },
      { id: 'agasajo', title: 'Datos personales y agasajo' },
    ],
    introduction:
      'Para confeccionar un proyecto se necesitan datos sin los cuales es imposible planificar. Cuanto más detalle se recopile, mayores posibilidades de éxito, aunque siempre habrá que improvisar algo.',
    development: [
      'El formulario cubre datos de la empresa (identificación, cargos, contactos), naturaleza del acto (institucional, corporativo, social), calendario, sede, lista de invitados con tratamientos y cargos, invitados especiales y autoridades.',
      'Incluye desplazamientos, cobertura mediática, agasajos, agenda personalizada, alojamiento, seguridad, ocio y, para viajes al extranjero, cuaderno de campo con requisitos legales, embajadas, costumbres e idioma.',
      'Todos los datos deben tratarse con estricta confidencialidad conforme a la normativa de protección de datos.',
      'Los datos personales (alergias, medicación, preferencias, estado civil) son fundamentales para el agasajo en negocios; deben obtenerse con consentimiento del interesado, normalmente vía secretarías o jefes directos.',
      'Cuidado con cónyuge/pareja: no son lo mismo; confundirlos puede generar situaciones delicadas en viajes de incentivo o agasajos.',
    ],
    keyConcepts: [
      {
        term: 'Cuaderno de campo',
        definition:
          'Ficha ampliada para viajes internacionales con datos logísticos, sanitarios, culturales y de seguridad del invitado.',
      },
      {
        term: 'Confidencialidad',
        definition:
          'Tratamiento restringido de datos personales y corporativos facilitados para la organización.',
      },
    ],
    keyIdeas: [
      'Sin datos no hay proyecto profesional.',
      'El detalle en agasajo y viajes evita incidentes y refuerza la imagen del organizador.',
      'Datos personales exigen consentimiento y confidencialidad.',
    ],
    practicalTips: [
      'Usa un formulario estándar adaptable a congresos, actos institucionales o viajes de negocio.',
      'Solicita solo datos necesarios y explica para qué se usarán.',
      'Verifica titulaciones y cargos de autoridades e invitados de honor con fuentes oficiales.',
    ],
    remember: [
      'Hasta el mejor proyecto requiere algún grado de improvisación el día del acto.',
      'Diferenciar cónyuge y pareja es una regla básica de agasajo ejecutivo.',
    ],
    summary: [
      'Formulario exhaustivo como base del proyecto.',
      'Cubre empresa, acto, invitados, medios, viajes y seguridad.',
      'Confidencialidad y precisión en datos personales son obligatorias.',
    ],
  },

  [`${BASE}/2-5-1-3-el-briefing`]: {
    toc: [
      { id: 'definicion', title: 'Qué es el briefing' },
      { id: 'aspectos', title: 'Aspectos que contempla' },
      { id: 'flujo', title: 'Del cliente al organizador' },
    ],
    introduction:
      'El briefing recoge la información necesaria para organizar cualquier evento. Resume las claves que el cliente persigue y obliga al promotor a clarificar objetivos antes de contratar al organizador.',
    development: [
      'Es el documento que la empresa o agencia contratante exige al organizador; recibido el briefing, la agencia elabora una propuesta adaptada a las necesidades transmitidas.',
      'Obliga al promotor a pensar qué quiere, planificar acciones y definir objetivos con precisión.',
      'Debe reflejar con claridad identidad corporativa, imagen corporativa, finalidad/objetivo, producto o servicio a presentar, fechas, sede y target.',
      'Las subsecciones 2.5.1.3.1 a 2.5.1.3.7 desarrollan cada bloque del briefing.',
    ],
    keyConcepts: [
      {
        term: 'Briefing',
        definition:
          'Documento sintético que define qué, para qué, cómo, cuándo, dónde y a quién va dirigido el evento.',
      },
    ],
    keyIdeas: [
      'El briefing alinea expectativas entre promotor y organizador.',
      'Sin briefing claro, el proveedor no puede aprovechar su experiencia.',
      'Es la pieza de traducción entre estrategia corporativa y proyecto ejecutable.',
    ],
    practicalTips: [
      'Valida el briefing con firma o correo del responsable del promotor.',
      'Devuelve propuesta por escrito citando cada apartado del briefing.',
      'Revisa coherencia entre objetivo declarado y tipología de evento elegida.',
    ],
    remember: [
      'Un briefing incompleto se paga en sobrecostes y rehacer trabajos en producción.',
      'El briefing no sustituye al proyecto, pero lo alimenta.',
    ],
    summary: [
      'Documento clave de la fase informativa.',
      'Siete bloques: identidad, imagen, objetivo, producto, fecha, sede, target.',
      'Base para la propuesta del organizador.',
    ],
  },

  [`${BASE}/2-5-1-3-1-la-identidad-corporativa`]: {
    toc: [
      { id: 'definicion', title: 'Personalidad de la empresa' },
      { id: 'expresion', title: 'Formas de expresión' },
      { id: 'empleados', title: 'Empleados como embajadores' },
    ],
    introduction:
      'La identidad corporativa sintetiza la esencia de la propia empresa: los valores que sustentan su personalidad y todas las formas en que se expresa.',
    development: [
      'No debe confundirse con la imagen corporativa. El objetivo de la dirección de comunicación no es solo una buena imagen externa, sino configurar una identidad coherente en la que todos los elementos vayan en la misma dirección.',
      'Las formas de expresión se clasifican en: Información (mensajes verbales y visuales), Simbolismo (lo que la empresa entiende y quiere representar) y Comportamiento (medio fundamental de la identidad).',
      'Información, simbolismo y comportamiento deben ser coherentes; las contradicciones malogran los objetivos.',
      'S.H. Kennedy: hay que vender primero la empresa al empleado para que este la venda al cliente. Hoy se habla de clientes internos y externos.',
      'Definición de Blauw: totalidad de medios visuales y no visuales que la empresa aplica para presentarse ante todos sus interlocutores.',
    ],
    keyConcepts: [
      {
        term: 'Identidad corporativa',
        definition:
          'Personalidad y valores de la empresa expresados en información, simbolismo y comportamiento.',
      },
      {
        term: 'Culturama',
        definition:
          'Mensajes culturales de conducta y estilo corporativo (Joan Costa); forma de ser que diferencia a la organización.',
      },
    ],
    keyIdeas: [
      'Identidad ≠ imagen: la primera es lo que la empresa es; la segunda, lo que se percibe.',
      'El comportamiento corporativo es el vehículo principal de la identidad.',
      'Los empleados son transmisores activos de identidad.',
    ],
    practicalTips: [
      'Audita coherencia entre discurso corporativo, comportamiento en el evento y materiales visuales.',
      'Briefing al personal de contacto (azafatas, recepción) sobre valores y tono de la marca.',
      'Evita acciones en el evento que contradigan el simbolismo corporativo.',
    ],
    remember: [
      'Sin identidad definida, la imagen exterior resulta confusa.',
      'Invertir solo en imagen sin identidad interna produce desajustes visibles.',
    ],
    summary: [
      'Identidad = personalidad y valores de la empresa.',
      'Tres expresiones: información, simbolismo, comportamiento.',
      'Empleados y coherencia interna son esenciales.',
    ],
  },

  [`${BASE}/2-5-1-3-2-la-imagen-corporativa`]: {
    toc: [
      { id: 'percepcion', title: 'Imagen deseada y percibida' },
      { id: 'elementos', title: 'Nombre, logotipo y color' },
      { id: 'arquitectura', title: 'Arquitectura y datos objetivos' },
    ],
    introduction:
      'La imagen corporativa es la percepción que clientes y públicos tienen de la empresa. Se construye con nombre, logotipo, colores, culturamas, arquitectura corporativa y datos objetivos difundidos.',
    development: [
      'La empresa emite numerosas señales (productos, establecimientos, personal, ideas). Cuanto más señales, más fuerte la imagen, basada en el conjunto de impresiones directas e indirectas.',
      'Imagen deseada (lo que la empresa quiere proyectar) e imagen percibida (lo que el público construye según su cultura y experiencia) no siempre coinciden.',
      'Nombre comercial: descriptivo, sugerente, atemporal; cuidado con modas, traducciones y registros internacionales (ejemplos: Seat en Grecia, Mitsubishi Pajero, nombres humorísticos por fonética).',
      'Logotipo (logos + tipos): grabar en la memoria visual; no cambiarlo gratuitamente. Isotipo y logotipo no son lo mismo.',
      'Colores corporativos: alta capacidad comunicativa (Banco Santander, ING, Coca-Cola). Estudio cromático relevante en decoración y señalética del evento.',
      'Arquitectura corporativa: edificios, stands, flota, puntos de venta. Datos objetivos (memorias, fichas, librillos) difunden hechos verificables ante públicos influyentes.',
    ],
    keyConcepts: [
      {
        term: 'Imagen corporativa',
        definition:
          'Percepción mental que el público forma de la empresa a partir de múltiples impresiones acumuladas.',
      },
      {
        term: 'Logotipo',
        definition:
          'Signo que combina palabra y diseño tipográfico/gráfico para identificar y memorizar la marca.',
      },
    ],
    keyIdeas: [
      'La imagen se construye con muchos puntos de contacto, no solo con publicidad.',
      'Nombre, color y logotipo condicionan la ambientación del evento.',
      'Datos objetivos refuerzan credibilidad ante decisores e instituciones.',
    ],
    practicalTips: [
      'Respeta manual de identidad visual en invitaciones, escenografía y regalos.',
      'Comprueba legibilidad del logotipo en soportes del evento (pantallas, photocall, merchandising).',
      'Si el evento es internacional, revisa connotaciones del naming en idioma local.',
    ],
    remember: [
      'Cambiar logotipo o nombre tiene coste de reconocimiento; debe estudiarse con rigor.',
      'La imagen percibida puede desmentir la identidad deseada si el evento es incoherente.',
    ],
    summary: [
      'Imagen = percepción pública de la empresa.',
      'Elementos clave: nombre, logotipo, color, culturama, arquitectura, datos objetivos.',
      'Coherencia visual en el evento refuerza la marca.',
    ],
  },

  [`${BASE}/2-5-1-3-3-la-finalidad-u-objetivo-del-evento`]: {
    toc: [
      { id: 'objetivos', title: 'Finalidades posibles' },
      { id: 'comercial', title: 'Objetivo comercial y otros' },
      { id: 'ejemplo', title: 'Caso Paramount / Viacom' },
    ],
    introduction:
      'La finalidad u objetivo es el eje central del evento. Siempre hay al menos un objetivo; las acciones deben orientarse a su logro.',
    development: [
      'Objetivo puramente comercial (generar deseo de compra): canal apropiado puede ser una feria.',
      'Otras finalidades frecuentes: afianzar relaciones con clientes; presentar cambio de imagen; posicionarse en el mercado; captar nuevos clientes; mostrarse como partner que ayuda a mejorar, no solo a vender; transmitir valores; fomentar orgullo de pertenencia entre empleados; declinar estrategias corporativas; incentivar mediante viajes de motivación.',
      'Ejemplo Viacom/Paramount (centenario): acaparar atención mundial, promocionar lanzamientos DVD/Blu-ray, reforzar orgullo interno y dar a conocer nueva imagen del presidente.',
      'Toda la estrategia del evento debe derivar del desglose de objetivos acordado con el promotor.',
    ],
    keyConcepts: [
      {
        term: 'Finalidad del evento',
        definition:
          'Razón estratégica por la que la empresa convoca el acto: comercial, relacional, institucional, interna, etc.',
      },
    ],
    keyIdeas: [
      'Sin objetivo claro, el evento carece de criterio de éxito.',
      'Cada finalidad exige canal y formato distintos (feria, convención, acto institucional…).',
      'Los objetivos pueden ser múltiples, pero deben priorizarse.',
    ],
    practicalTips: [
      'Pide al cliente objetivos medibles (asistencia, leads, cobertura, NPS interno).',
      'Desglosa objetivos primarios y secundarios antes de diseñar el guion.',
      'Evalúa post-evento si cada acción contribuyó a los objetivos declarados.',
    ],
    remember: [
      'No confundir finalidad del promotor con tareas logísticas del organizador.',
      'Varios objetivos sin jerarquía diluyen el mensaje.',
    ],
    summary: [
      'La finalidad es el eje del briefing y del proyecto.',
      'Amplio abanico: comercial, relacional, imagen, interno, institucional.',
      'Toda la producción debe alinearse con objetivos explícitos.',
    ],
  },

  [`${BASE}/2-5-1-3-4-la-fecha-del-evento`]: {
    toc: [
      { id: 'condicionantes', title: 'Condicionantes de calendario' },
      { id: 'dia-semana', title: 'Día de la semana' },
      { id: 'horario', title: 'Horarios recomendados' },
    ],
    introduction:
      'Al fijar fechas hay que considerar fiestas locales, perfil del público, calendario de eventos sociales y deportivos, y la conveniencia del día y horario.',
    development: [
      'Evitar coincidencias con fiestas locales, exámenes universitarios (ej. junio para estudiantes) o grandes eventos que compitan por la asistencia del target.',
      'No conviene celebrar eventos corporativos en domingos, festivos, lunes, viernes, ni el día anterior o posterior a un puente.',
      'Los mejores días suelen ser martes, miércoles y jueves.',
      'Horarios orientativos: mañana alrededor de las 12:00; tarde entre 19:00 y 21:00; noche hasta las 24:00 salvo actividades posteriores sin madrugón al día siguiente.',
    ],
    keyConcepts: [
      {
        term: 'Calendario conflictivo',
        definition:
          'Coincidencia con festividades, competidores sectoriales o indisponibilidad del público objetivo.',
      },
    ],
    keyIdeas: [
      'La fecha correcta maximiza asistencia cualificada.',
      'Día y hora comunican formalidad y estilo del evento.',
      'El calendario sectorial y local debe cruzarse siempre.',
    ],
    practicalTips: [
      'Consulta calendarios de ferias, premios del sector y festividades locales.',
      'Para ejecutivos internacionales, evita vísperas de viajes o cierres trimestrales.',
      'Documenta en el briefing los motivos de la fecha elegida.',
    ],
    remember: [
      'Una fecha popular para ocio puede ser mala para un evento B2B.',
      'El horario tarde-noche implica logística de catering y seguridad distinta.',
    ],
    summary: [
      'Fecha condicionada por contexto, público y competencia.',
      'Evitar puentes, lunes, viernes y festivos.',
      'Horarios tipo según mañana, tarde o noche.',
    ],
  },

  [`${BASE}/2-5-1-3-5-la-sede-del-evento`]: {
    toc: [
      { id: 'tradicion', title: 'Sedes convencionales' },
      { id: 'innovacion', title: 'Espacios singulares' },
      { id: 'visita-tecnica', title: 'Visita técnica y criterios' },
    ],
    introduction:
      'Tradicionalmente las empresas usan palacios de congresos y hoteles equipados; hoy también se buscan sedes singulares que impacten y ambienten la experiencia de marca.',
    development: [
      'Hoteles con encanto, palacios, teatros, carpas de circo, bodegas y otros espacios atípicos pueden convertirse en sede si la producción los acondiciona (luz, sonido, climatización).',
      'Directorios útiles: Eventoplus, Eventoclick, Zonaeventos, Spain Convention Bureau.',
      'La visita técnica es obligatoria: fotos de exterior e interiores, planos, metraje para proveedores, salas disponibles y compatibilidad con el guion.',
      'Criterios: almacén de material, catering cerca del servicio, guardarropa, electricidad y posibles generadores, parking (especialmente VIP), climatización, baños extra, permisos municipales, seguridad privada homologada y ambulancias en eventos multitudinarios.',
      'Registrar desperfectos preexistentes antes del montaje; negociar en temporada baja; verificar salas colindantes (ruido de bodas u otros eventos).',
    ],
    keyConcepts: [
      {
        term: 'Visita técnica',
        definition:
          'Inspección del espacio con planos, medidas y fotos para validar viabilidad logística y técnica.',
      },
    ],
    keyIdeas: [
      'La sede es parte del mensaje experiencial.',
      'Espacios no convencionales exigen más producción, pero mayor impacto.',
      'Detalles (parking, guardarropa, climatización) pueden arruinar un buen concepto.',
    ],
    practicalTips: [
      'Lleva checklist de visita: metraje, potencia eléctrica, accesos, ruidos, permisos.',
      'Para VIP, confirma parking y acceso directo; prevé acreditación y mostrador.',
      'En espacios públicos, anticipa trámites municipales con semanas de margen.',
    ],
    remember: [
      'Un espacio bonito sin plano ni potencia eléctrica suficiente es una trampa.',
      'Los organizadores pueden ambientar casi cualquier espacio con producción adecuada.',
    ],
    summary: [
      'Sede convencional o singular según objetivo de marca.',
      'Visita técnica y criterios logísticos son imprescindibles.',
      'Permisos, seguridad y servicios auxiliares cierran la decisión.',
    ],
  },

  [`${BASE}/2-5-1-3-6-la-tipologia-del-evento`]: {
    toc: [
      { id: 'canal', title: 'Canal comunicativo' },
      { id: 'modalidades', title: 'Modalidades' },
      { id: 'finalidad', title: 'Tipología y objetivo' },
    ],
    introduction:
      'La tipología del evento define el canal con el que transmitiremos el mensaje. Las posibilidades dependen de la finalidad para la que se convoca el acto.',
    development: [
      'Modalidades frecuentes: feria, congreso, jornadas, eventos educativos de formación, experiencia de marca, outdoor training, teambuilding, dinner&talk, evento partner, entre otras.',
      'La elección del formato no es estética solamente: condiciona duración, público, presupuesto, protocolo y medición de resultados.',
      'Debe coherir con el objetivo del briefing (comercial, relacional, formativo, interno, etc.).',
    ],
    keyConcepts: [
      {
        term: 'Tipología del evento',
        definition:
          'Formato o canal experiencial elegido para transmitir el mensaje (feria, congreso, incentivación, etc.).',
      },
    ],
    keyIdeas: [
      'El «cómo» es tan estratégico como el «para qué».',
      'Cada tipología implica logística y protocolo propios.',
      'Innovar en formato puede reforzar sorpresa y originalidad (2.3).',
    ],
    practicalTips: [
      'Justifica la tipología elegida en la propuesta vinculándola a cada objetivo.',
      'No uses congreso cuando buscas intimidad relacional; no uses cena cuando necesitas demostración técnica.',
      'Combina formatos solo si el guion lo sostiene sin fatiga del asistente.',
    ],
    remember: [
      'La moda formativa no sustituye al encaje con el público objetivo.',
      'Outdoor training y teambuilding exigen seguridad y seguros específicos.',
    ],
    summary: [
      'La tipología es el canal del mensaje.',
      'Amplio catálogo: ferias, congresos, formación, experiencias, incentivación…',
      'Debe alinearse con finalidad, sede y presupuesto.',
    ],
  },

  [`${BASE}/2-5-1-3-7-target-o-publico-objetivo`]: {
    toc: [
      { id: 'definicion', title: 'Más allá del número' },
      { id: 'datos', title: 'Datos del target' },
      { id: 'agasajo', title: 'Agasajo personalizado' },
    ],
    introduction:
      'El target es el colectivo al que dirigimos el mensaje. Conocer «quién» no basta con el número de invitados: hay que profundizar en perfiles, gustos y necesidades para agasajar correctamente.',
    development: [
      'La forma de transmitir el mensaje depende del target: formal o informal, procedencia, estatus, edad, idiomas, sector, cargos.',
      'Datos útiles: lista exacta con tratamientos; procedencia e idiomas; eventos previos y satisfacción; preferencias en comidas y habitaciones; alergias y restricciones; discapacidades; si los asistentes se conocen entre sí.',
      'El asistente es objeto de agasajo y quiere sentirse especial; cuanto más se conozca, mejor se personaliza la experiencia (analogía del regalo a un amigo frente a un conocido).',
      'El briefing de ejemplo Paramount/Viacom ilustra lista cerrada, perfiles del sector audiovisual y cobertura mediática acotada.',
    ],
    keyConcepts: [
      {
        term: 'Target / Público objetivo',
        definition:
          'Colectivo al que se dirige el mensaje del evento; define tono, agasajo, protocolo y medios.',
      },
    ],
    keyIdeas: [
      '250 invitados sin perfil no bastan para planificar agasajo ni guion.',
      'Personalización eleva satisfacción y coherencia del mensaje.',
      'Tratamientos, idioma y estatus condicionan protocolo y seating.',
    ],
    practicalTips: [
      'Segmenta el target: VIP, medios, clientes, empleados, autoridades.',
      'Adapta discursos, menús, regalos y seating a cada segmento.',
      'Registra preferencias y restricciones en base de datos para futuros eventos.',
    ],
    remember: [
      'Ignorar alergias, movilidad reducida o idioma puede convertir el agasajo en incidente.',
      'El target define si el evento es cerrado, abierto o mixto.',
    ],
    summary: [
      'Target = a quién va dirigido el mensaje.',
      'Requiere datos cualitativos, no solo aforo.',
      'Base del agasajo personalizado y del protocolo.',
    ],
  },

  [`${BASE}/2-5-2-fase-de-produccion`]: {
    toc: [
      { id: 'ejecucion', title: 'De la planificación a la acción' },
      { id: 'compras', title: 'Departamento de compras' },
      { id: 'contingencias', title: 'Contingencias' },
    ],
    introduction:
      'La fase de producción ejecuta lo planificado: pone en marcha la estrategia, gestiona compras y contratos, coordina técnicamente a proveedores y prevé contingencias.',
    development: [
      'Tras el briefing y el proyecto aprobados, comienza la materialización del evento con ejecución, contratación y supervisión.',
      'El departamento de compras articula área jurídica, financiera y coordinación técnica (2.5.2.2).',
      'La ejecución exige informe final que contraste proyecto inicial y resultado (2.5.2.1).',
      'Ensayos, seguros y planes de contingencia (2.5.2.3) cierran la fase con gestión de riesgo.',
    ],
    keyConcepts: [
      {
        term: 'Producción de eventos',
        definition:
          'Conjunto de procesos de contratación, montaje, coordinación técnica y control del día del acto.',
      },
    ],
    keyIdeas: [
      'Producción sin planificación previa multiplica costes y fallos.',
      'Compras, técnica y legal trabajan de forma integrada.',
      'El tiempo disponible reduce riesgos y permite ensayos.',
    ],
    practicalTips: [
      'Abre cronograma de producción inverso desde la fecha del evento.',
      'Designa un director de producción con autoridad sobre proveedores.',
      'Reserva franjas de montaje, ensayo y desmontaje en contratos de sede.',
    ],
    remember: [
      'Las nuevas tecnologías de ambientación amplían sedes posibles, pero no eliminan la necesidad de ensayo.',
      'La producción es donde se materializan errores del briefing o del presupuesto.',
    ],
    summary: [
      'Fase de ejecución del proyecto aprobado.',
      'Compras, coordinación técnica e informe final.',
      'Contingencias y ensayos como cierre de calidad.',
    ],
  },

  [`${BASE}/2-5-2-1-ejecucion-del-proyecto`]: {
    toc: [
      { id: 'arranque', title: 'Puesta en marcha' },
      { id: 'informe', title: 'Informe post-evento' },
      { id: 'aprendizaje', title: 'Mejora continua' },
    ],
    introduction:
      'Una vez programado, planificado y ejecutado el evento, es de rigor elaborar un informe detallado que documente lo ocurrido y permita evaluar el ajuste al proyecto inicial.',
    development: [
      'Tras la fase informativa, la producción activa proveedores, montajes, protocolo y comunicación según el proyecto.',
      'El informe post-evento recoge incidencias, asistencia real, desviaciones presupuestarias y cumplimiento de objetivos.',
      'Ese documento tiene gran valor para futuras ediciones o eventos similares.',
    ],
    keyConcepts: [
      {
        term: 'Informe post-evento',
        definition:
          'Memoria operativa y evaluativa que contrasta planificación y ejecución real del acto.',
      },
    ],
    keyIdeas: [
      'Ejecutar sin documentar impide aprender y mejorar.',
      'El informe alimenta la relación con el cliente y el histórico interno.',
      'Comparar proyecto inicial y resultado detecta desviaciones sistemáticas.',
    ],
    practicalTips: [
      'Designa a alguien para tomar notas e incidencias durante el evento.',
      'Incluye en el informe: asistencia, tiempos, fallos técnicos, feedback y ROI estimado.',
      'Revisa el informe con el cliente en reunión de cierre.',
    ],
    remember: [
      'El éxito aparente del día D puede ocultar fallos que el informe debe registrar con honestidad.',
      'Fotos y vídeos del montaje y del acto complementan el informe.',
    ],
    summary: [
      'La ejecución materializa el proyecto.',
      'Informe detallado como cierre profesional.',
      'Base para mejora y para futuros encargos.',
    ],
  },

  [`${BASE}/2-5-2-2-la-funcion-del-departamento-de-compras`]: {
    toc: [
      { id: 'funcion', title: 'Rol del departamento' },
      { id: 'areas', title: 'Jurídica, financiera y técnica' },
      { id: 'control', title: 'Control y transparencia' },
    ],
    introduction:
      'El departamento de compras formaliza responsabilidades con proveedores, controla costes y articula la coordinación técnica del evento.',
    development: [
      'Gestiona la carga administrativa: contratos, avales, seguros, permisos.',
      'Integra tres áreas: jurídica (contratos y seguros), financiera (costes y presupuestos) y coordinación técnica (proveedores y resultados).',
      'Su objetivo no es el regateo, sino el mejor servicio al mejor precio con transparencia y uso eficiente de recursos.',
    ],
    keyConcepts: [
      {
        term: 'Departamento de compras',
        definition:
          'Unidad que negocia, contrata y supervisa proveedores alineando coste, calidad y cumplimiento legal.',
      },
    ],
    keyIdeas: [
      'Compras protege a empresa y proveedor mediante contratos claros.',
      'Finanzas y jurídica evitan abusos y sobrecostes opacos.',
      'El coordinador técnico traduce objetivos creativos en servicios contratables.',
    ],
    practicalTips: [
      'Centraliza contratos y presupuestos en un único expediente del evento.',
      'Exige tres presupuestos comparables en partidas críticas (AV, catering, sede).',
      'Coordina jurídico y técnico antes de firmar cláusulas de penalización.',
    ],
    remember: [
      'Acuerdos verbales son frecuentes en el sector, pero el contrato escrito protege ante incidencias.',
      'El departamento no sustituye al director de proyecto, lo respalda.',
    ],
    summary: [
      'Compras = contratación, costes y soporte administrativo.',
      'Tres áreas: jurídica, financiera, coordinación técnica.',
      'Transparencia y calidad por encima del simple descuento.',
    ],
  },

  [`${BASE}/2-5-2-2-1-area-juridica`]: {
    toc: [
      { id: 'contratos', title: 'Contratos escritos' },
      { id: 'clausulas', title: 'Cláusulas clave' },
      { id: 'seguros', title: 'Seguros' },
    ],
    introduction:
      'El área jurídica formaliza acuerdos con proveedores mediante contratos que equilibran derechos y obligaciones de ambas partes.',
    development: [
      'Aunque persiste la costumbre de acuerdos verbales o aceptación de presupuestos, el contrato escrito ofrece seguridad jurídica ante incumplimientos.',
      'Debe detallar obligaciones, penalizaciones por retrasos (desalojo, montaje), forma de pago, plazos de entrega y seguros aplicables.',
      'Seguros relevantes: daños en instalaciones, responsabilidad civil en montaje, cancelación de congresos, asistencia al congresista, ausencia de ponentes, deterioro de equipos, retrasos en desalojo.',
    ],
    keyConcepts: [
      {
        term: 'Contrato de servicios evento',
        definition:
          'Documento que fija alcance, precio, plazos, penalizaciones y coberturas de seguro entre cliente y proveedor.',
      },
    ],
    keyIdeas: [
      'El contrato protege a cliente y proveedor por igual.',
      'Penalizaciones y seguros deben anticiparse, no improvisarse tras el siniestro.',
      'La lentitud judicial incentiva prevenir por escrito.',
    ],
    practicalTips: [
      'Incluye anexos técnicos (planos, equipos, horarios) como parte del contrato.',
      'Verifica coberturas al reservar espacios: qué seguro incluye la sede y qué debe aportar el organizador.',
      'Revisa cláusulas de fuerza mayor y cancelación antes de firmar.',
    ],
    remember: [
      'Un presupuesto aceptado puede servir de prueba, pero un contrato completo reduce ambigüedad.',
      'Seguros de cancelación y RC son especialmente críticos en congresos y montajes complejos.',
    ],
    summary: [
      'Formalización jurídica de la relación con proveedores.',
      'Cláusulas de cumplimiento, pago y penalizaciones.',
      'Seguros como parte integral del expediente.',
    ],
  },

  [`${BASE}/2-5-2-2-2-area-financiera`]: {
    toc: [
      { id: 'control', title: 'Control de costes' },
      { id: 'transparencia', title: 'Transparencia presupuestaria' },
      { id: 'objetivo', title: 'Mejor servicio al mejor precio' },
    ],
    introduction:
      'El área financiera negocia y controla costes con el objetivo de obtener el mejor servicio al mejor precio, gestionando recursos con transparencia.',
    development: [
      'Prioridades: adecuación del gasto, control de partidas y profesionalidad en solicitud y comparación de presupuestos.',
      'No persigue regateo vacío ni descuento a cualquier precio, sino relación calidad-precio y uso eficiente del presupuesto aprobado.',
      'La transparencia evita abusos y malas prácticas por parte de proveedores.',
    ],
    keyConcepts: [
      {
        term: 'Control financiero del evento',
        definition:
          'Seguimiento de partidas presupuestarias, pagos y desviaciones durante la producción.',
      },
    ],
    keyIdeas: [
      'Finanzas al servicio de la calidad del evento, no solo del ahorro.',
      'Comparar presupuestos equivalentes mejora la negociación.',
      'Transparencia con el cliente fortalece confianza.',
    ],
    practicalTips: [
      'Mantén hoja de control con presupuesto inicial, comprometido y real.',
      'Anticipa pagos fraccionados ligados a hitos verificables.',
      'Documenta extras antes de autorizarlos por escrito.',
    ],
    remember: [
      'El proveedor más barato no siempre es el más económico tras incidencias.',
      'Ocultar desviaciones al cliente destruye la relación a largo plazo.',
    ],
    summary: [
      'Gestión financiera orientada a valor, no solo a descuento.',
      'Control de partidas y comparación de ofertas.',
      'Transparencia interna y con el cliente.',
    ],
  },

  [`${BASE}/2-5-2-2-3-el-coordinador-tecnico`]: {
    toc: [
      { id: 'rol', title: 'Rol del coordinador' },
      { id: 'audiovisuales', title: 'Sonido, vídeo e iluminación' },
      { id: 'proveedores', title: 'Gestión de proveedores' },
    ],
    introduction:
      'El coordinador técnico recomienda, compara, sugiere y negocia con proveedores. Debe tener conocimientos de creatividad y dirección de arte, y traducir objetivos en servicios técnicos concretos.',
    development: [
      'No compra «focos» aislados, sino soluciones para iluminar un espacio según objetivos del cliente.',
      'Áreas críticas: sonido (la palabra es protagonista; ensayo imprescindible), vídeo (mostrar, producir, grabar), iluminación decorativa, teatral o arquitectural.',
      'Atriles con dos micrófonos; mesas presidenciales con micro por persona; prever ambiental u otro protagonista (DJ).',
      'Comunicar presupuesto por partida a proveedores, exigir costes adicionales por escrito, comparar varias ofertas, supervisar montaje y realizar ensayos in situ.',
      'Muchos fallos se imputan al proveedor cuando la causa es mala gestión o briefing técnico insuficiente del organizador.',
    ],
    keyConcepts: [
      {
        term: 'Coordinador técnico',
        definition:
          'Profesional que alinea necesidades creativas del evento con capacidades y contratos de proveedores AV e infraestructura.',
      },
    ],
    keyIdeas: [
      'El coordinador vende resultados, no solo equipos.',
      'Sonido e iluminación pueden arruinar un acto si no hay ensayo.',
      'Tiempo de montaje y prueba reduce riesgos técnicos.',
    ],
    practicalTips: [
      'Ensaya intervenciones con oradores no profesionales.',
      'En carpas y espacios atípicos, planifica iluminación y climatización con antelación.',
      'Verifica calidad de material de identidad corporativa impreso o digital.',
    ],
    remember: [
      'Nombrar coordinador tarde o sin autoridad genera descoordinación entre proveedores.',
      'Los costes ocultos aparecen si no se pide desglose de extras desde el inicio.',
    ],
    summary: [
      'Puente entre creatividad del proyecto y ejecución técnica.',
      'Sonido, vídeo, luz y supervisión de montaje.',
      'Ensayos y comunicación de presupuesto como buenas prácticas.',
    ],
  },

  [`${BASE}/2-5-2-3-prevision-de-contingencias`]: {
    toc: [
      { id: 'riesgos', title: 'Identificación de riesgos' },
      { id: 'ensayos', title: 'Ensayos y pruebas' },
      { id: 'planes', title: 'Planes de respuesta' },
    ],
    introduction:
      'La previsión de contingencias en producción complementa la gestión jurídica y técnica: ensayos, seguros y protocolos de respuesta ante imprevistos.',
    development: [
      'Los ensayos y pruebas in situ son cruciales para evitar fallos de sonido, vídeo, iluminación y protocolo.',
      'Deben anticiparse riesgos meteorológicos en exterior, fallos eléctricos, ausencia de ponentes, retrasos de autoridades y problemas de acceso.',
      'El tiempo de preparación permite minimizar riesgos y activar planes B (generadores, ponente sustituto, cambio de orden del día).',
      'Los seguros contratados en el área jurídica son parte del plan de contingencias financiera y legal.',
    ],
    keyConcepts: [
      {
        term: 'Plan de contingencias',
        definition:
          'Conjunto de medidas preventivas y de respuesta ante imprevistos técnicos, humanos o meteorológicos.',
      },
    ],
    keyIdeas: [
      'Improvisar todo el acto es inaceptable; improvisar un punto puede ser inevitable con plan de respuesta.',
      'Ensayo = reducción tangible de riesgo.',
      'Contingencias deben asignarse a responsables concretos.',
    ],
    practicalTips: [
      'Elabora lista de riesgos top 10 con probabilidad, impacto y responsable.',
      'Realiza run-through cronometrado 24-48 h antes en sede real.',
      'Ten kit de emergencia: extensiones, cinta, medicación básica, contactos de guardia.',
    ],
    remember: [
      'Sin tiempo no hay contingencia posible, solo reacción caótica.',
      'El clima, la electricidad y los humanos son las tres fuentes clásicas de imprevisto.',
    ],
    summary: [
      'Ensayos, seguros y planes B como cierre de producción.',
      'Riesgos técnicos, humanos y externos anticipados.',
      'Responsables y tiempo son condición de eficacia.',
    ],
  },

  [`${BASE}/2-6-el-departamento-de-protocolo`]: {
    toc: [
      { id: 'funciones', title: 'Funciones del departamento' },
      { id: 'invitaciones', title: 'Invitaciones y bases de datos' },
      { id: 'actos', title: 'Protocolo en los actos' },
    ],
    introduction:
      'El departamento de protocolo establece presidencias y precedencias, ordena intervenciones, gestiona invitaciones y bases de datos, selecciona regalos y coordina al personal de apoyo.',
    development: [
      'Define presidencias y precedencias según normativa en actos oficiales; ordena discursos y seating; protocoliza nacionalidades y asientos.',
      'La recepción de autoridades e invitados VIP corresponde al máximo representante de la empresa anfitriona, no solo al jefe de protocolo.',
      'Envía invitaciones, gestiona bases de datos y seguimiento de confirmaciones; asume agasajo y selección de regalos.',
      'Coordina azafatas, auxiliares, guardarropas y recepcionistas mediante subproyectos de instrucciones personalizados.',
      'Las secciones 2.6.1 a 2.6.3.5 desarrollan invitados, regalos y protocolo en actos públicos y privados.',
    ],
    keyConcepts: [
      {
        term: 'Departamento de protocolo',
        definition:
          'Unidad que ordena ceremonial, precedencias, invitaciones, agasajo y coordinación de personal de contacto.',
      },
    ],
    keyIdeas: [
      'Protocolo protege imagen institucional y respeto a los asistentes.',
      'Datos de invitados y ceremonial van ligados.',
      'Subproyectos operativos traducen protocolo en acciones de cada rol.',
    ],
    practicalTips: [
      'Integra protocolo desde la fase informativa, no solo el día del acto.',
      'Forma al personal de contacto con cronograma y plano del espacio.',
      'Designa responsable de incidencias protocolarias con margen de decisión.',
    ],
    remember: [
      'Un acto sin protocolo definido puede menoscabar años de imagen corporativa en minutos.',
      'Azafatas y recepción son la primera línea de percepción del evento.',
    ],
    summary: [
      'Protocolo = orden ceremonial, invitaciones, agasajo y coordinación.',
      'Presidencias, discursos y seating como ejes.',
      'Desglose en invitados, regalos y clasificación de actos.',
    ],
  },

  [`${BASE}/2-6-1-los-invitados-y-las-bases-de-datos`]: {
    toc: [
      { id: 'bases-datos', title: 'Bases de datos' },
      { id: 'software', title: 'Programa informático' },
      { id: 'seguimiento', title: 'Confirmaciones y coordinación' },
    ],
    introduction:
      'La elaboración y gestión de bases de datos de invitados corresponde al departamento de protocolo, apoyándose en programas informáticos de seguimiento.',
    development: [
      'Existe habitualmente una persona responsable de crear y mantener las bases de datos dentro del departamento.',
      'El programa informático permite seguimiento de confirmaciones y ubicación de invitados en el evento.',
      'Los datos pueden compartirse con el resto del equipo de organización para coordinar tareas (seating, agasajo, seguridad, medios).',
    ],
    keyConcepts: [
      {
        term: 'Base de datos de invitados',
        definition:
          'Registro estructurado de asistentes potenciales y confirmados con datos de contacto, cargo y preferencias.',
      },
    ],
    keyIdeas: [
      'Sin base de datos no hay seguimiento ni personalización.',
      'Confirmaciones y seating se apoyan en el mismo sistema.',
      'Compartir datos con equipo reduce errores de última hora.',
    ],
    practicalTips: [
      'Unifica criterios de campos: nombre, tratamiento, cargo, empresa, estado confirmación, mesa.',
      'Actualiza la base tras cada evento para histórico y preferencias.',
      'Protege datos personales con accesos restringidos.',
    ],
    remember: [
      'Listas en hojas de cálculo sin control de versiones generan caos.',
      'La base de datos alimenta invitaciones, acreditación y protocolo simultáneamente.',
    ],
    summary: [
      'Protocolo gestiona bases de datos de invitados.',
      'Software de seguimiento de confirmaciones y ubicación.',
      'Coordinación con el equipo global del evento.',
    ],
  },

  [`${BASE}/2-6-2-los-regalos`]: {
    toc: [
      { id: 'criterios', title: 'Criterios de selección' },
      { id: 'originalidad', title: 'Originalidad y unisex' },
      { id: 'momento', title: 'Momento de entrega' },
    ],
    introduction:
      'El regalo debe estar en consonancia con la naturaleza del evento y el sector, considerando el perfil del asistente y evitando agravios comparativos.',
    development: [
      'En eventos corporativos predominan regalos promocionales donde importa la originalidad más que el valor económico.',
      'Tendencia al regalo unisex para todos los asistentes, con independencia del sexo.',
      'La originalidad puede residir en el objeto o en el envoltorio.',
      'Se entregan al finalizar el evento para no estorbar durante el desarrollo del acto.',
    ],
    keyConcepts: [
      {
        term: 'Regalo corporativo',
        definition:
          'Detalle de agasajo alineado con marca, sector y perfil del asistente; refuerzo memorizable del evento.',
      },
    ],
    keyIdeas: [
      'Regalo coherente con naturaleza del acto y sector.',
      'Unisex y entrega final evitan inconvenientes protocolarios.',
      'Originalidad > valor monetario en muchos eventos.',
    ],
    practicalTips: [
      'Evita regalos que puedan interpretarse como desigualdad entre asistentes.',
      'Personaliza solo cuando no genere comparaciones negativas.',
      'Prepara logística de entrega (bolsas, etiquetado) sin interrumpir el cierre del acto.',
    ],
    remember: [
      'Un regalo inadecuado puede ofender más que la ausencia de regalo.',
      'Merchandising de baja calidad dañan la imagen de marca.',
    ],
    summary: [
      'Regalos alineados con evento, sector y perfil.',
      'Originalidad y criterio unisex.',
      'Entrega al final del acto.',
    ],
  },

  [`${BASE}/2-6-3-el-protocolo-en-los-actos`]: {
    toc: [
      { id: 'clasificacion', title: 'Clasificación de actos' },
      { id: 'oficiales', title: 'Actos oficiales y no oficiales' },
      { id: 'normativa', title: 'Normativa aplicable' },
    ],
    introduction:
      'El protocolo en los actos varía según lugar, asistencia y naturaleza del organizador. La sección desarrolla clasificación, presidencias, precedencias y normas jurídicas de referencia.',
    development: [
      'Criterios de clasificación: lugar (aire libre/cerrado), asistencia (internos/externos/mixtos), organizador (oficiales/no oficiales/privados).',
      'Los actos oficiales se subdividen en generales y especiales; los no oficiales y mixtos tienen reglas de deferencia y jerarquía interna.',
      'En sector privado con autoridades, el protocolo oficial sigue siendo relevante para proteger la imagen (2.6.3.4).',
      'Normas jurídicas de banderas y precedencias (2.6.3.5) aplican cuando concurren símbolos o autoridades del Estado.',
    ],
    keyConcepts: [
      {
        term: 'Acto mixto',
        definition:
          'Acto en el que concurren miembros de la entidad organizadora y autoridades u otras entidades externas.',
      },
    ],
    keyIdeas: [
      'Clasificar el acto determina qué protocolo aplicar.',
      'Oficial ≠ solo institucional: empresa privada puede requerir protocolo estatal.',
      'Presidencias y precedencias son el núcleo del ceremonial.',
    ],
    practicalTips: [
      'Identifica desde el briefing si habrá autoridades y de qué nivel.',
      'Consulta normativa interna de la entidad y, si procede, Ordenamiento de Precedencias.',
      'Ensaya entrada, seating y discursos con cronometraje.',
    ],
    remember: [
      'Ignorar protocolo en acto con autoridad puede tener repercusiones mediáticas graves.',
      'Acto privado con autoridad presente exige conocimientos de acto mixto.',
    ],
    summary: [
      'Clasificación multidimensional de los actos.',
      'Protocolo oficial, no oficial y aplicación en empresa privada.',
      'Desglose en subsecciones 2.6.3.1 a 2.6.3.5.',
    ],
  },

  [`${BASE}/2-6-3-1-la-clasificacion-de-los-actos`]: {
    toc: [
      { id: 'lugar', title: 'Por lugar' },
      { id: 'asistencia', title: 'Por asistencia' },
      { id: 'organizador', title: 'Por organizador' },
    ],
    introduction:
      'Los actos pueden clasificarse atendiendo al lugar de celebración, al tipo de asistencia y a quién los organiza, combinándose estas variables en la práctica.',
    development: [
      'Por lugar: al aire libre o en lugar cerrado.',
      'Por asistencia: internos (solo la entidad), externos (otras entidades o público) o mixtos.',
      'Por organizador: oficiales (Corona, Gobierno, administraciones, instituciones), no oficiales o privados.',
      'Actos oficiales generales: conmemoraciones de carácter estatal, autonómico, provincial o local. Especiales: propios de instituciones concretas según su normativa.',
    ],
    keyConcepts: [
      {
        term: 'Acto oficial general',
        definition:
          'Acto promovido por Corona, Gobierno o administraciones por acontecimiento de interés público territorial.',
      },
      {
        term: 'Acto privado',
        definition:
          'Acto organizado por empresa o entidad privada, con o sin presencia de autoridades.',
      },
    ],
    keyIdeas: [
      'La clasificación guía presidencia, precedencias y símbolos.',
      'Un acto puede ser privado en origen y mixto en asistencia.',
      'Oficiales generales y especiales tienen reglas distintas de presidencia.',
    ],
    practicalTips: [
      'Etiqueta cada acto en el proyecto con las tres dimensiones (lugar, asistencia, organizador).',
      'No asumas «privado» = sin protocolo si hay autoridades.',
      'Consulta al organismo promotor su normativa interna en actos especiales.',
    ],
    remember: [
      'La misma sede puede acoger actos de distinta naturaleza protocolaria.',
      'Clasificar mal el acto arrastra errores en seating y discursos.',
    ],
    summary: [
      'Tres ejes: lugar, asistencia, organizador.',
      'Oficiales (generales/especiales), no oficiales y privados.',
      'Clasificación previa a presidencias y precedencias.',
    ],
  },

  [`${BASE}/2-6-3-2-actos-publicos-no-oficiales`]: {
    toc: [
      { id: 'internos', title: 'Solo la entidad organizadora' },
      { id: 'similares', title: 'Otras entidades similares' },
      { id: 'autoridades', title: 'Presencia de autoridad' },
    ],
    introduction:
      'En actos públicos no oficiales las reglas de precedencia dependen de quién asiste además de la entidad organizadora.',
    development: [
      'Si solo asisten miembros de la entidad organizadora, la precedencia la marca su normativa interna y jerarquía directiva.',
      'Si concurren entidades similares a la promotora, como deferencia se sitúan invitados en puestos inmediatos a la presidencia, aunque esta no sea suya.',
      'Si asiste autoridad oficial, el acto adquiere naturaleza mixta; en caso de igualdad de rango se da preferencia al sector propio de la entidad organizadora.',
    ],
    keyConcepts: [
      {
        term: 'Deferencia protocolaria',
        definition:
          'Cortesía organizativa que ubica a invitados o autoridades en posiciones destacadas aunque no presidan.',
      },
    ],
    keyIdeas: [
      'No oficial no significa sin reglas: hay jerarquía interna y cortesía.',
      'Invitados de entidades afines se colocan junto a presidencia.',
      'Autoridad presente eleva exigencia protocolaria.',
    ],
    practicalTips: [
      'Solicita organigrama actualizado de la entidad para seating interno.',
      'Confirma cargo exacto de autoridades antes de imprimir seating.',
      'En mixtos, consulta con jefe de protocolo de la autoridad si es posible.',
    ],
    remember: [
      'La cortesía mal ejecutada puede interpretarse como descortesía.',
      'Sector propio prima en igualdad de rango en actos empresariales mixtos.',
    ],
    summary: [
      'Precedencia interna si solo la entidad organizadora.',
      'Deferencia a entidades similares invitadas.',
      'Autoridad convierte el acto en mixto con reglas específicas.',
    ],
  },

  [`${BASE}/2-6-3-3-actos-publicos-oficiales`]: {
    toc: [
      { id: 'naturaleza', title: 'Naturaleza del acto oficial' },
      { id: 'presidencia', title: 'Presidencia' },
      { id: 'normativa', title: 'Normativa de referencia' },
    ],
    introduction:
      'Los actos públicos oficiales siguen normativa estatal o institucional en presidencias, precedencias, símbolos y desarrollo ceremonial.',
    development: [
      'Actos generales: presididos según nivel territorial (Corona, Gobierno, CCAA, provincia, municipio).',
      'Actos especiales: presidencia y precedencia según normativa del organismo promotor, complementada por el Ordenamiento General de Precedencias del Estado.',
      'La presidencia recae en la autoridad que organiza el acto o, si no ostenta presidencia, en el puesto inmediato.',
      'Las secciones 2.6.3.3.1 y 2.6.3.5 detallan presidencias/precedencias y normas jurídicas (banderas, RD 2099/1983).',
    ],
    keyConcepts: [
      {
        term: 'Acto oficial',
        definition:
          'Acto promovido por autoridad pública o institución del Estado con ceremonial y normativa protocolaria propia.',
      },
    ],
    keyIdeas: [
      'Oficial implica normativa, no solo solemnidad estética.',
      'Presidencia y precedencia tienen reglas vinculantes.',
      'Empresa privada que acoge autoridad debe conocer mínimos oficiales.',
    ],
    practicalTips: [
      'Identifica quién preside y quién organiza antes de diseñar el escenario.',
      'Coordina con gabinete de protocolo institucional cuando exista.',
      'No improvises símbolos oficiales (banderas, himnos) sin asesoramiento.',
    ],
    remember: [
      'Un error en acto oficial tiene mayor visibilidad que en evento corporativo cerrado.',
      'La Jefatura de Protocolo del Estado aplica el Ordenamiento General de Precedencias.',
    ],
    summary: [
      'Actos oficiales con normativa estatal o institucional.',
      'Presidencia según autoridad promotora.',
      'Desarrollo en precedencias (2.6.3.3.1) y normas jurídicas (2.6.3.5).',
    ],
  },

  [`${BASE}/2-6-3-3-1-presidencias-y-precedencias`]: {
    toc: [
      { id: 'presidencia', title: 'Tipos de presidencia' },
      { id: 'autoridades', title: 'Primeras autoridades' },
      { id: 'precedencias', title: 'Criterios de precedencia' },
    ],
    introduction:
      'La presidencia sitúa a las personas de mayor rango en los primeros puestos. La precedencia es la colocación jerarquizada según cargo en actos con varias personalidades.',
    development: [
      'Tipos de presidencia: simple (fila de mayor a menor rango), intercalada (autoridad central, resto alternando derecha-izquierda), intercalada doble (autoridad en centro; a su derecha autoridades externas, a su izquierda junta de la entidad promotora).',
      'En actos de empresa privada, la presidencia recae en el máximo representante de la compañía.',
      'Primeras autoridades por nivel: nacional (Rey, Presidente Gobierno, ministros…), autonómico, provincial, insular, local (alcalde en municipio; presidente diputación en ámbito provincial).',
      'Precedencias: el cargo prima sobre la persona; representantes no ocupan el puesto del representado; en igualdad, sector propio, luego presidencia de copresidencia, luego ámbito territorial y ministerio; mayor rango a la derecha de quien preside; con cuatro autoridades, orden 3-1-2-4 en disposición tipo.',
    ],
    keyConcepts: [
      {
        term: 'Presidencia',
        definition:
          'Ubicación ceremonial de las personas de mayor rango, especialmente quien preside el acto.',
      },
      {
        term: 'Precedencia',
        definition:
          'Lugar que corresponde a cada cargo en la jerarquía del acto según rango y normativa.',
      },
    ],
    keyIdeas: [
      'Siempre de mayor a menor rango en presidencia y seating.',
      'Representación ≠ titular: no se ocupa el puesto del representado.',
      'A la derecha del presidente suele ir el mayor rango.',
    ],
    practicalTips: [
      'Dibuja plano de presidencia antes de confirmar mobiliario.',
      'Verifica titular vs. representante en autoridades.',
      'En actos con banderas, alinea presidencia con disposición de símbolos.',
    ],
    remember: [
      'Error de precedencia es uno de los fallos más visibles y criticados.',
      'En Madrid capital, existen listados específicos de precedencias en actos estatales.',
    ],
    summary: [
      'Presidencia simple, intercalada o intercalada doble.',
      'Primeras autoridades según nivel territorial.',
      'Precedencia por cargo, representación y criterios de igualdad.',
    ],
  },

  [`${BASE}/2-6-3-4-protocolo-oficial-en-el-sector-privado`]: {
    toc: [
      { id: 'relevancia', title: 'Por qué importa en empresa' },
      { id: 'actos-mixtos', title: 'Actos mixtos' },
      { id: 'normativa', title: 'Normas de aplicación' },
    ],
    introduction:
      'El protocolo oficial no es ajeno a eventos corporativos: en actos con autoridades, el desconocimiento del reglamento puede dañar gravemente la imagen de la empresa.',
    development: [
      'Basta un acto no oficial mixto con varias autoridades para comprobar que sin conocimientos protocolarios se arruina la percepción institucional.',
      'No toda la normativa estatal se aplica íntegramente en privado, pero las reglas de precedencia, presidencia y símbolos sí tienen utilidad práctica.',
      'Conviene conocer leyes y decretos relacionados con actos oficiales por si deben consultarse (desarrollado en 2.6.3.5).',
    ],
    keyConcepts: [
      {
        term: 'Protocolo en empresa privada',
        definition:
          'Aplicación adaptada de normas oficiales de ceremonial cuando la empresa convoca actos con autoridades o símbolos del Estado.',
      },
    ],
    keyIdeas: [
      'Privado con autoridad = exigencia protocolaria real.',
      'Imagen corporativa depende del ceremonial correcto.',
      'Asesoramiento protocolario evita errores irreparables en medios.',
    ],
    practicalTips: [
      'Contrata asesor de protocolo en inauguraciones, firmas con administraciones o entregas de premios.',
      'Ensaya recepción y seating con cargos reales o equivalentes.',
      'Prepara plan de medios solo tras validar aspectos protocolarios.',
    ],
    remember: [
      'Creer que «en empresa no hay protocolo» es un error frecuente y costoso.',
      'La deferencia institucional se aprende; no es improvisación.',
    ],
    summary: [
      'Protocolo oficial aplica a eventos privados con autoridades.',
      'Actos mixtos requieren conocimiento específico.',
      'Puente hacia normativa jurídica de referencia.',
    ],
  },

  [`${BASE}/2-6-3-5-normas-juridicas-actos-oficiales`]: {
    toc: [
      { id: 'normativa', title: 'Normativa de referencia' },
      { id: 'banderas', title: 'Banderas y disposición' },
      { id: 'precedencias-rd', title: 'RD 2099/1983 y precedencias' },
    ],
    introduction:
      'La organización de actos con componente oficial exige conocer normas jurídicas sobre banderas, precedencias y ceremonial del Estado, especialmente cuando concurren autoridades y símbolos nacionales.',
    development: [
      'Referencias principales: Ley 39/1981 de uso de la Bandera y otras banderas; RD 2099/1983, Ordenamiento General de Precedencias del Estado; decretos sobre Escudo, colores, Jefatura de Protocolo, honores militares y entidades locales.',
      'En actos de empresa: pueden izarse banderas corporativas; si asiste alta autoridad, banderas oficiales a la derecha de la presidencia, separadas de las corporativas (empresa a la izquierda de la presidencia según texto).',
      'Bandera de España: tres franjas roja-amarilla-roja, amarillo doble ancho; símbolo de unidad e integridad.',
      'Precedencia de banderas: número impar → honor en la central; par → de las dos centrales, honor a la derecha de quien preside. Medidas orientativas exterior/interior y sistemas de peanas.',
      'RD 2099/1983: clasifica actos en generales y especiales; define presidencia, rangos individual, departamental y colegiado; la persona que representa a superior no ocupa su precedencia salvo representación expresa de SM o Presidente del Gobierno.',
    ],
    keyConcepts: [
      {
        term: 'Ordenamiento General de Precedencias',
        definition:
          'Real Decreto 2099/1983 que fija orden de autoridades e instituciones en actos oficiales del Estado.',
      },
      {
        term: 'Ley 39/1981',
        definition:
          'Norma reguladora del uso de la bandera de España y otras banderas de uso oficial.',
      },
    ],
    keyIdeas: [
      'Símbolos y precedencias tienen base legal, no solo costumbre.',
      'Disposición incorrecta de banderas es error grave y visible.',
      'RD 2099/1983 es referencia obligada en actos con autoridades.',
    ],
    practicalTips: [
      'Consulta lista actualizada de precedencias (incluye cambios desde 1983).',
      'Encarga montaje de banderas a personal con formación protocolaria.',
      'En luto oficial, banderas a media asta según disposición competente (Consejo de Ministros, CCAA o pleno municipal según ámbito).',
    ],
    remember: [
      'No todas las normas citadas en el manual se desarrollan al detalle: prioriza las aplicables al acto concreto.',
      'Banderas de UE, CCAA y municipios tienen órdenes específicos en actos multilaterales.',
    ],
    summary: [
      'Marco jurídico: Ley 39/1981, RD 2099/1983 y normas complementarias.',
      'Reglas de banderas y precedencias en actos con autoridad.',
      'Aplicación pragmática en eventos corporativos con componente oficial.',
    ],
  },
};
