import type { PuntoExtraSectionContent } from '../../types/punto-extra-content';

const BASE =
  'manual-complementario/punto-extra-1/capitulo-1-fundamentos-teoricos';

/** Contenido didáctico condensado — Capítulo 1 (El ABC en la Organización de Eventos). */
export const cap1Content: Record<string, PuntoExtraSectionContent> = {
  [BASE]: {
    toc: [
      { id: 'introduccion', title: 'Introducción al capítulo' },
      { id: 'estructura', title: 'Estructura del capítulo' },
      { id: 'objetivos', title: 'Objetivos de aprendizaje' },
    ],
    introduction:
      'El Capítulo 1 establece los fundamentos teóricos del mercado de los eventos: define conceptos clave, sitúa el turismo de negocios en su contexto histórico y económico, diferencia términos como reunión, evento y acto, describe la tipología de eventos y perfila al profesional y a los organismos que intervienen en su gestión.',
    development: [
      'Antes de planificar un evento conviene dominar un vocabulario preciso. Las definiciones académicas tradicionales suelen quedarse cortas frente a la práctica empresarial del sector.',
      'El capítulo recorre tres bloques: el mercado y sus conceptos (1.1), el perfil del organizador (1.2) y los agentes profesionales que apoyan la organización —agencias de viajes, OPC y Convention Bureau— (1.3).',
      'La normalización conceptual del turismo de reuniones es un reto pendiente que afecta directamente a la formación profesional del sector.',
    ],
    keyConcepts: [
      {
        term: 'Reunión',
        definition:
          'Encuentro de dos o más personas con una finalidad definida; requisitos: presencia física y propósito común.',
      },
      {
        term: 'Turismo de negocios',
        definition:
          'Conjunto de actividades vinculadas al turismo cuyo desplazamiento responde a fines profesionales en entorno grupal (sector MICE).',
      },
      {
        term: 'Evento',
        definition:
          'Herramienta de comunicación dentro de la Política de Comunicación Integral (PCI), orientada a satisfacer necesidades concretas de forma única en el tiempo.',
      },
    ],
    keyIdeas: [
      'Un evento es, en esencia, una reunión con finalidad definida.',
      'El turismo de negocios genera un impacto económico superior al turismo convencional.',
      'Evento y acto no son sinónimos: difieren en formalidad, protocolo y enfoque comunicacional.',
      'Organizar eventos exige un perfil profesional con aptitudes genéricas, específicas e innatas.',
      'Existen tres vías de organización: interna, externalizada (OPC/agencias) o mixta con apoyo del Convention Bureau.',
    ],
    practicalTips: [
      'Antes de planificar, clarifica si el encargo es un evento (comunicación/marketing) o un acto (solemnidad/protocolo).',
      'Consulta definiciones consensuadas del sector (OMT, MICE) al redactar propuestas o informes.',
      'Valora desde el inicio si el proyecto requiere apoyo de OPC, agencia especializada o Convention Bureau.',
    ],
    remember: [
      'La falta de consenso terminológico dificulta la titulación oficial y la profesionalización del sector.',
      'El organizador puede reforzar o dañar la reputación de la empresa según cómo gestione la comunicación del evento.',
    ],
    summary: [
      'Capítulo introductorio que define el mercado de los eventos y sus conceptos básicos.',
      'Diferencia reunión, evento y acto, y presenta la tipología del sector.',
      'Describe el perfil del organizador y los organismos profesionales de apoyo.',
    ],
  },

  [`${BASE}/1-1-el-mercado-de-los-eventos-conceptos-basicos`]: {
    toc: [
      { id: 'contexto', title: 'Contexto del mercado' },
      { id: 'conceptos', title: 'Conceptos básicos' },
      { id: 'terminologia', title: 'Necesidad de precisión terminológica' },
    ],
    introduction:
      'La sección 1.1 introduce el mercado de los eventos a través de conceptos básicos que permiten comprender cómo evolucionaron las reuniones humanas hasta convertirse en un sector económico especializado.',
    development: [
      'El mercado de los eventos parte de un fenómeno antropologicamente arraigado: la necesidad humana de agruparse con fines compartidos, aunque hoy los objetivos y canales difieren radicalmente de los ritos primitivos.',
      'Las definiciones clásicas de «reunión» resultan imprecisas para el sector. Es necesario incorporar finalidad, orientación, objetivos y tipologías.',
      'Desde la reunión como unidad mínima se despliegan el mercado de las reuniones y el turismo de negocios, hasta llegar a las distinciones entre evento y acto y a las tipologías profesionales.',
    ],
    keyConcepts: [
      {
        term: 'Mercado de los eventos',
        definition:
          'Ámbito profesional que agrupa reuniones, congresos, convenciones y actividades MICE con impacto económico y comunicacional.',
      },
      {
        term: 'Finalidad',
        definition:
          'Objetivo común que convoca a las personas; sin ella, un simple agrupamiento no constituye una reunión en sentido profesional.',
      },
    ],
    keyIdeas: [
      'Los eventos tienen raíces en la socialización humana, pero su lógica actual es empresarial y comunicacional.',
      'Precisar el lenguaje es condición previa para planificar, medir y profesionalizar el sector.',
      'Las subsecciones 1.1.1 a 1.1.5 profundizan reunión, turismo de negocios, evento/acto, otras definiciones y tipología.',
    ],
    practicalTips: [
      'Utiliza siempre definiciones operativas (con finalidad y contexto) en briefings y documentación de proyecto.',
      'Evita mezclar términos coloquiales («acto», «evento», «reunión») sin explicitar qué tipo de ceremonia o comunicación se busca.',
    ],
    remember: [
      'Un conjunto de personas reunidas sin objetivo común no equivale a una reunión profesional.',
      'La sección prepara el terreno para distinguir evento y acto en la subsección 1.1.3.',
    ],
    summary: [
      'Introduce el mercado de los eventos y la necesidad de redefinir conceptos clásicos.',
      'Sitúa la reunión como núcleo del que derivan mercado, turismo de negocios y tipologías.',
      'Enfatiza la importancia de la terminología precisa en la organización profesional.',
    ],
  },

  [`${BASE}/1-1-1-reunion`]: {
    toc: [
      { id: 'origenes', title: 'Orígenes de la reunión' },
      { id: 'definiciones', title: 'Definiciones y precisiones' },
      { id: 'requisitos', title: 'Requisitos de una reunión' },
    ],
    introduction:
      'Un evento es una reunión de un determinado número de personas. Comprender qué es una reunión —más allá de la definición lexicográfica— es el primer paso para abordar la organización de eventos.',
    development: [
      'Los grupos humanos surgen cuando el individuo no alcanza sus objetivos en solitario. Desde la prehistoria, la agrupación facilitó la caza ritualizada y la protección colectiva; en ese ceremonial colectivo aparece el germen de las primeras concentraciones con finalidad compartida.',
      'Hoy persisten necesidades de integración, pero los fines, canales y tipologías de reunión son distintos. La RAE define reunión como «conjunto de personas reunidas», definición considerada poco precisa y sesgada.',
      'María Moliner añade un condicionante: «Conjunto de personas reunidas para tratar de un asunto». Esa finalidad acerca reunión y evento.',
      'Definición operativa del texto: un evento es una reunión de personas con finalidad definida. Según Seekings y Farrer (1999), basta con que dos individuos se encuentren; el tamaño varía desde dos personas hasta un número indeterminado. Encuentro físico y finalidad son requisitos indispensables.',
    ],
    keyConcepts: [
      {
        term: 'Reunión (RAE)',
        definition: 'Conjunto de personas reunidas; acción y efecto de reunir.',
      },
      {
        term: 'Reunión (María Moliner)',
        definition: 'Conjunto de personas reunidas para tratar de un asunto.',
      },
      {
        term: 'Reunión profesional',
        definition:
          'Encuentro físico de dos o más personas convocadas por un objetivo común definido.',
      },
    ],
    keyIdeas: [
      'La reunión exige propósito compartido, no solo proximidad física.',
      'El establecimiento de objetivos es clave en cualquier evento.',
      'Dos personas pueden constituir una reunión; no existe un mínimo elevado de asistentes.',
    ],
    practicalTips: [
      'Documenta la finalidad de la reunión antes de fijar formato, sede o servicios.',
      'Diferencia participantes convocados por un objetivo común de simples concurrentes sin propósito compartido.',
    ],
    remember: [
      'Encuentro físico + finalidad = reunión en sentido profesional.',
      'Las definiciones académicas clásicas deben complementarse con la visión del sector de eventos.',
    ],
    summary: [
      'Las reuniones tienen origen en la necesidad humana de cooperar con fines comunes.',
      'Las definiciones lexicográficas son insuficientes; la finalidad es el criterio decisivo.',
      'Seekings y Farrer exigen encuentro físico y propósito para hablar de reunión.',
    ],
  },

  [`${BASE}/1-1-2-el-mercado-de-las-reuniones-y-el-turismo-de-negocios`]: {
    toc: [
      { id: 'historia', title: 'Evolución histórica' },
      { id: 'turismo-negocios', title: 'Turismo de negocios' },
      { id: 'definiciones-oficiales', title: 'Definiciones OMT y MICE' },
    ],
    introduction:
      'La Revolución Industrial y el desarrollo de los transportes impulsaron el turismo y, posteriormente, el mercado de las reuniones y el turismo de negocios como segmento de alto valor económico.',
    development: [
      'La Revolución Industrial (siglos XVIII-XIX) creó una clase media con tiempo libre y originó la industria turística, favorecida por ferrocarril, barcos de vapor y, más tarde, aviación comercial. Tras la Segunda Guerra Mundial el turismo se masificó.',
      'El sector buscó diversificación: congresos y convenciones destacaron por volumen y aportación en divisas. En Europa surgieron Palacios de Congresos; en EE. UU., a finales del XIX, los Convention Bureau potenciaron el turismo urbano comercial.',
      'El mercado de las reuniones engloba actividades económicas generadas por encuentros profesionales. El turismo de negocios es una industria urbana que desplaza perfiles de alto poder adquisitivo: según Llambí (OMT, 2005), un turista de negocios gasta al menos tres veces más que uno convencional (algunas estimaciones hablan de hasta siete veces).',
      'Maure Agüero (2007) distingue turismo de negocios individual (viajero profesional) y grupal (congresos, convenciones, incentivos, exposiciones).',
      'La OMT (Iguazú, 2005) define el sector MICE (Meetings, Incentives, Congresses, Exhibitions) como actividades de organización, promoción, venta y distribución de reuniones y eventos gubernamentales, empresariales y asociativos.',
      'Manuel de Loera (2013) identifica nichos: congresos (fines académicos), convenciones (convivencia y recreación, hoy ampliadas con viajes de incentivo) y exposiciones (eventos comerciales sectoriales).',
    ],
    keyConcepts: [
      {
        term: 'Mercado de las reuniones',
        definition:
          'Conjunto de actividades económicas derivadas de la organización de encuentros en torno a temas profesionales.',
      },
      {
        term: 'Turismo de negocios',
        definition:
          'Actividades turísticas cuyo desplazamiento responde a fines profesionales en entorno grupal, con impacto local, nacional y global.',
      },
      {
        term: 'Sector MICE',
        definition:
          'Meetings, Incentives, Congresses, Exhibitions: reuniones, incentivos, congresos y exposiciones como industria especializada.',
      },
    ],
    keyIdeas: [
      'El turismo de negocios es urbano, cualitativo y altamente rentable para las ciudades anfitrionas.',
      'La diversificación turística convirtió congresos y convenciones en prioridad estratégica.',
      'Thomas Cook (1841) simboliza el origen moderno del intermediario turístico.',
      'El sector genera cerca de 300.000 millones de dólares anuales a nivel mundial (Llambí, 2005).',
    ],
    practicalTips: [
      'Al elegir destino, valora infraestructuras MICE, conectividad y atractivo cultural —factores decisivos para captar eventos.',
      'Segmenta el proyecto según modalidad: viaje individual de negocios o evento grupal (congreso, convención, feria, incentivo).',
      'Utiliza la terminología MICE/OMT en propuestas internacionales para alinear expectativas con el mercado global.',
    ],
    remember: [
      'El turismo de negocios no es masivo, pero su valor económico supera ampliamente al turismo vacacional.',
      'Los Convention Bureau nacieron en EE. UU. como motor del turismo urbano comercial.',
    ],
    summary: [
      'Historia del turismo desde la Revolución Industrial hasta el turismo de negocios.',
      'Definiciones de mercado de reuniones, turismo de negocios y sector MICE.',
      'Impacto económico superior del viajero de negocios y principales nichos del sector.',
    ],
  },

  [`${BASE}/1-1-3-evento-o-acto`]: {
    toc: [
      { id: 'definiciones-lexicas', title: 'Definiciones lexicográficas' },
      { id: 'diferencias', title: 'Evento versus acto' },
      { id: 'comunicacion', title: 'Evento como herramienta de comunicación' },
    ],
    introduction:
      '¿Existe diferencia entre evento y acto? Aunque coloquialmente se usan como sinónimos, el sector distingue matices importantes en formalidad, protocolo y enfoque comunicacional.',
    development: [
      'María Moliner define evento como «suceso, particularmente suceso posible»; la RAE lo vincula a acaecimiento o eventualidad. «Acto» remite a hecho público o solemne (RAE) o acto público con motivo cultural o político (Moliner).',
      'El sector empresarial acuñó «evento» antes que la academia. Getz y Goldblatt (2005) lo definen como acontecimientos especiales y únicos en el tiempo para satisfacer necesidades concretas más allá de lo rutinario.',
      'El acto presupone solemnidad, formalidad, ceremonial y protocolo; el evento se asocia a entretenimiento, creatividad y diversión. No es indistinto hablar de protocolo para eventos y actos.',
      'Maure (2007) define evento como reunión profesional de distintos ámbitos (científico, cultural, deportivo, comercial, etc.) que facilita intercambio de ideas y experiencias.',
      'Desde la PCI, el evento es herramienta de comunicación que transmite subliminalmente la calidad de productos y servicios. Las marcas ganan protagonismo frente a la exposición directa de productos, orientando el evento hacia marketing experiencial y relacional.',
    ],
    keyConcepts: [
      {
        term: 'Evento (Getz y Goldblatt)',
        definition:
          'Acontecimiento especial y único en el tiempo, diseñado para cubrir necesidades concretas fuera de la rutina.',
      },
      {
        term: 'Acto',
        definition:
          'Hecho público o solemne con ceremonial y protocolo; mayor formalidad que el evento empresarial.',
      },
      {
        term: 'PCI',
        definition:
          'Política de Comunicación Integral: marco estratégico en el que se inscriben los eventos como herramienta de comunicación empresarial.',
      },
    ],
    keyIdeas: [
      'Evento y acto no son intercambiables: difieren en tono, protocolo y objetivo comunicacional.',
      'El evento tiende a lo comercial, mercantil y privado; el acto, a lo público y formal.',
      'La comunicación de marca sustituye progresivamente la exhibición directa de productos en eventos.',
    ],
    practicalTips: [
      'Pregunta al cliente si busca solemnidad institucional (acto) o experiencia de marca (evento) antes de diseñar el guion.',
      'Adapta presencia de protocolo, ceremonial y creatividad según la naturaleza del encargo.',
      'Prioriza la coherencia con la PCI de la organización al definir mensajes y escenografía.',
    ],
    remember: [
      'La escasa conceptualización académica generó uso ambiguo de «evento» hasta los años noventa.',
      'El protocolo se vincula con mayor naturalidad al acto que al evento empresarial.',
    ],
    summary: [
      'Diferencias lexicográficas y sectoriales entre evento y acto.',
      'Getz y Goldblatt aportan definición académica aceptada del evento.',
      'El evento como instrumento de comunicación integrada y marketing relacional.',
    ],
  },

  [`${BASE}/1-1-4-otras-definiciones`]: {
    toc: [
      { id: 'meirelles', title: 'Definición de Meirelles' },
      { id: 'berridge', title: 'Definición de Berridge' },
      { id: 'participacion', title: 'Participación presencial y virtual' },
    ],
    introduction:
      'Autores como Meirelles y Berridge amplían la noción de evento más allá de la reunión física clásica, incorporando planificación, comunicación dirigida y tecnología.',
    development: [
      'Meirelles (1999) define el evento como instrumento institucional y promocional de comunicación dirigida, destinado a crear conceptos e imagen de organizaciones, productos, servicios, ideas o personas mediante un acontecimiento planificado en un espacio-tiempo único.',
      'Esta definición eleva el evento por encima de la mera reunión: no exige encuentro físico obligatorio, pues los participantes pueden conectarse mediante recursos tecnológicos. Obliga a distinguir participante y asistente.',
      'Berridge (2007) lo concibe como acontecimiento fuera de lo cotidiano, diseñado para responder a necesidades específicas en un momento concreto.',
    ],
    keyConcepts: [
      {
        term: 'Evento (Meirelles)',
        definition:
          'Instrumento promocional planificado en un espacio-tiempo único para construir imagen mediante comunicación dirigida.',
      },
      {
        term: 'Evento (Berridge)',
        definition:
          'Acontecimiento extraordinario, temporalmente delimitado, orientado a necesidades específicas.',
      },
      {
        term: 'Participante vs. asistente',
        definition:
          'Distinción relevante cuando la participación puede ser presencial o mediada tecnológicamente.',
      },
    ],
    keyIdeas: [
      'El evento combina planificación, comunicación e imagen institucional.',
      'La virtualidad amplía el concepto de reunión sin eliminar la necesidad de finalidad.',
      'Las definiciones convergen en lo planificado, extraordinario y orientado a objetivos.',
    ],
    practicalTips: [
      'Si el evento incluye componente híbrido o virtual, define qué implica ser participante activo frente a mero asistente.',
      'Recoge en el briefing objetivos de imagen y conceptos que la organización quiere transmitir, no solo la logística.',
    ],
    remember: [
      'Meirelles relativiza el encuentro físico; Seekings lo exigía para la reunión clásica.',
      'Toda definición del sector insiste en la planificación previa y el carácter no cotidiano del evento.',
    ],
    summary: [
      'Meirelles: evento como instrumento de comunicación e imagen, presencial o tecnológico.',
      'Berridge: evento como respuesta planificada a necesidades concretas.',
      'Importancia de distinguir participación activa y asistencia.',
    ],
  },

  [`${BASE}/1-1-5-tipologia-de-los-eventos`]: {
    toc: [
      { id: 'clasificaciones', title: 'Clasificaciones del sector' },
      { id: 'criterios-maure', title: 'Criterios de Maure Agüero' },
      { id: 'normalizacion', title: 'Normalización conceptual' },
    ],
    introduction:
      'No existe una única tipología universal de eventos. Diversos autores e instituciones proponen clasificaciones según área, formato, alcance geográfico, origen y convocante.',
    development: [
      'Meirelles (1999) clasifica por área de interés (artístico, científico, cultural, deportivo, empresarial, político, religioso, turístico, etc.) y por tipología (conferencia, congreso, convención, seminario, simposio, workshop, feria, mesa redonda, foro, etc.).',
      'Herrero Blanco (2000) incluye asambleas, congresos, convenciones, cursos, seminarios, simposios, ferias, exposiciones y viajes de incentivo.',
      'Seekings añade conferencia, convención, congreso, reunión, seminario, simposio, coloquio, taller, presentación, feria, acto itinerante, sesiones, asamblea, cumbre y cónclave.',
      'Maure Agüero propone clasificar según carácter/tipología (congresos, ferias, eventos virtuales, viajes de incentivo…), naturaleza (internacionales, nacionales con participación extranjera, nacionales), generación (diseño propio vs. sede captada) y convocante (gubernamentales, no gubernamentales, corporativos).',
      'El informe de la Consejería de Turismo y Comercio de Andalucía (2012) reclama normalización conceptual y metodologías comunes para favorecer titulaciones oficiales y profesionales especializados.',
    ],
    keyConcepts: [
      {
        term: 'Tipología por área',
        definition:
          'Clasificación según el ámbito temático: científico, empresarial, cultural, deportivo, político, etc.',
      },
      {
        term: 'Sede captada vs. diseño propio',
        definition:
          'Evento creado ad hoc frente a evento atraído o «captado» por un destino mediante candidatura.',
      },
      {
        term: 'Normalización conceptual',
        definition:
          'Consenso terminológico y metodológico que permita formación oficial y conocimiento sistemático del sector.',
      },
    ],
    keyIdeas: [
      'Las tipologías se superponen; conviene usar criterios explícitos al clasificar un proyecto.',
      'La diversidad terminológica refleja la complejidad del turismo de reuniones.',
      'Sin normalización, el sector pierde capacidad de formar profesionales titulados.',
    ],
    practicalTips: [
      'Identifica tu evento por al menos dos criterios: formato (congreso, feria…), alcance (nacional/internacional) y convocante (corporativo, gubernamental…).',
      'Consulta taxonomías reconocidas (Meirelles, Seekings, Maure) al redactar dossiers para administraciones o patrocinadores.',
    ],
    remember: [
      'Eventos multidestino, itinerantes y virtuales amplían la tipología clásica presencial.',
      'La normalización conceptual es una demanda institucional, no solo académica.',
    ],
    summary: [
      'Múltiples clasificaciones según área, formato, alcance y convocante.',
      'Maure Agüero integra criterios de carácter, naturaleza, generación y entidad convocante.',
      'Necesidad de consenso terminológico para profesionalizar el sector.',
    ],
  },

  [`${BASE}/1-2-el-perfil-del-organizador-de-eventos`]: {
    toc: [
      { id: 'necesidad-perfil', title: '¿Por qué importa el perfil?' },
      { id: 'cualidades-genericas', title: 'Cualidades genéricas' },
      { id: 'aptitudes-especificas', title: 'Aptitudes específicas e innatas' },
    ],
    introduction:
      'Organizar eventos exige un perfil profesional definido. El evento es herramienta de comunicación: bien gestionado refuerza la empresa; mal gestionado puede dañar su reputación y la del organizador.',
    development: [
      'No todo el mundo puede gestionar un acto. La organización es compleja, expuesta a imponderables y demanda temple, autocontrol y capacidad resolutiva.',
      'Cualidades genéricas (adquiridas con estudio y práctica): know-how o experiencia previa; educación y cultura; intuición para anticipar resultados; organización y coordinación de acciones simultáneas; imaginación e ingenio creativo para combinar herramientas y enfoques.',
      'Aptitudes específicas: habilidades comunicadoras (ritmo constante, audiencia expectante); autoridad e influencia; liderazgo; persuasión; empatía; autocontrol emocional.',
      'Cualidades innatas recomendables: buen gusto; paciencia ante contratiempos; discreción y mesura; tacto; diplomacia o «mano izquierda»; sentido común para juzgar situaciones con prudencia.',
    ],
    keyConcepts: [
      {
        term: 'Know-how',
        definition:
          'Experiencia y buen hacer adquiridos mediante estudio y práctica; requisito central del organizador.',
      },
      {
        term: 'Liderazgo',
        definition:
          'Capacidad de influir en un equipo para que trabaje con entusiasmo hacia metas comunes.',
      },
      {
        term: 'Autocontrol',
        definition:
          'Habilidad para gestionar emociones, comportamientos y deseos propios bajo presión.',
      },
    ],
    keyIdeas: [
      'El organizador combina formación, experiencia y rasgos personales difíciles de sustituir.',
      'La fase de producción exige especialmente método, gestión y creatividad.',
      'Comunicar el mensaje del evento requiere técnicas adaptadas y ritmo sostenido.',
    ],
    practicalTips: [
      'Evalúa honestamente tu know-how antes de asumir eventos de alta visibilidad o gran envergadura.',
      'Desarrolla un plan de coordinación para acciones simultáneas durante la producción.',
      'Practica comunicación clara con proveedores, cliente y equipo; el mensaje del evento depende también de tu conducción.',
    ],
    remember: [
      'La falta de experiencia equivale a «montarse en bicicleta sin haberlo hecho nunca».',
      'Autoridad no es imposición: implica dirigir respetando opiniones ajenas.',
    ],
    summary: [
      'El organizador necesita perfil profesional específico por el riesgo reputacional del evento.',
      'Cualidades genéricas: experiencia, cultura, intuición, organización y creatividad.',
      'Aptitudes específicas e innatas: comunicación, liderazgo, empatía, tacto y sentido común.',
    ],
  },

  [`${BASE}/1-3-organismos-y-empresas-asociadas`]: {
    toc: [
      { id: 'opciones', title: 'Opciones de organización' },
      { id: 'agencias-opc', title: 'Agencias de viajes y OPC' },
      { id: 'convention-bureau', title: 'Convention Bureau y Spain Convention Bureau' },
    ],
    introduction:
      'Al organizar un evento existen tres caminos válidos: gestión interna, externalización a operadores profesionales o fórmula mixta con apoyo de un Convention Bureau.',
    development: [
      'Organización propia con proveedores; delegación integral en operadores (si presupuesto y envergadura lo permiten); o fórmula mixta con asesoramiento del Convention Bureau («the last but not least»).',
      'Agencias de viaje especializadas disponen de departamento de eventos liderado por un coordinador. No todas las agencias ofrecen este servicio.',
      'Los Operadores Profesionales de Congresos (OPC) organizan eventos de forma integral pero no son agencias de viaje: solo estas pueden vender billetes directamente; un OPC debe recurrir a agencia para emitir transporte.',
      'Los OPC ofrecen asesoría al convocante (planificación, patrocinadores, financiación) y gestión integral en todas las fases: planificación, organización, producción, coordinación y ejecución. La Asociación Española de Agencias de Eventos es referencia de contacto.',
      'El Convention Bureau es un organismo sin ánimo de lucro promovido por ayuntamientos, cámaras de comercio, oficinas de turismo y empresas privadas, porque el turismo de negocios es más rentable que el turismo convencional.',
      'Apoyo técnico gratuito: candidaturas, visitas de inspección al destino, información de instalaciones, listados de proveedores y OPC acreditados, asesoría sobre locales, hoteles, catering, audiovisuales y montaje.',
      'Apoyo institucional: recepciones, bienvenida oficial, información turística a participantes, etc.',
      'Las ciudades con Convention Bureau crearon Spain Convention Bureau, entidad sin ánimo de lucro que agrupa 28 ciudades de congresos y facilita contacto con organizadores nacionales e internacionales.',
    ],
    keyConcepts: [
      {
        term: 'OPC',
        definition:
          'Operador Profesional de Congresos: empresa de gestión integral de eventos, distinta de agencia de viajes en la venta de billetes.',
      },
      {
        term: 'Convention Bureau',
        definition:
          'Organismo sin ánimo de lucro que promociona un destino y apoya gratuitamente la captación y organización de eventos.',
      },
      {
        term: 'Spain Convention Bureau',
        definition:
          'Red de 28 ciudades de congresos españolas que conecta Convention Bureaus municipales con organizadores de eventos.',
      },
    ],
    keyIdeas: [
      'Tres modelos válidos: interno, externalizado o mixto con apoyo institucional.',
      'OPC y agencias especializadas cubren necesidades distintas según transporte y alcance integral.',
      'El Convention Bureau financia apoyo porque el retorno económico del turismo de negocios compensa la inversión pública.',
    ],
    practicalTips: [
      'Contrata OPC o agencia especializada cuando la complejidad, el transporte o la escala superen capacidades internas.',
      'Contacta con el Convention Bureau del destino desde la fase de candidatura o planificación para optimizar recursos.',
      'Verifica que los OPC recomendados por el Bureau hayan superado procesos de calidad exigidos por la entidad.',
    ],
    remember: [
      'No toda agencia de viajes organiza eventos; busca departamento especializado.',
      'El apoyo del Convention Bureau es gratuito porque responde a una estrategia de desarrollo urbano.',
    ],
    summary: [
      'Opciones de organización: propia, externalizada o mixta.',
      'Diferencias entre agencias de viajes especializadas y OPC.',
      'Funciones del Convention Bureau y papel del Spain Convention Bureau.',
    ],
  },
};
