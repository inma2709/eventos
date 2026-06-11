import type { LibroBlancoSectionContent } from '../../types/libro-blanco-content';
import { difusionContent } from './content-difusion';

const BASE = 'manual-complementario/punto-cero/leccion';

export const leccionContent: Record<string, LibroBlancoSectionContent> = {
  [BASE]: {
    toc: [
      { id: 'introduccion', title: 'Presentación de la lección' },
      { id: 'objetivos', title: 'Objetivos de aprendizaje' },
      { id: 'recorrido', title: 'Recorrido del tema' },
    ],
    introduction:
      'Esta lección constituye el núcleo del Punto Cero y recorre, en diez apartados progresivos, todo lo que un profesional en ciernes necesita saber para comprender qué es un evento, cómo se clasifica, de qué elementos se compone, cómo difundirlo y cómo analizarlo con criterio. El título —«¿Qué es un evento? Tipologías, características y análisis profesional de eventos reales»— resume nuestra intención: formar observadores críticos del sector, no meros espectadores pasivos.',
    development: [
      'La lección comienza situando el evento en la vida cotidiana y en el tejido económico del sector (apartado 1), profundiza en su definición profesional (apartado 2) y despliega sus características fundamentales con ejemplos reales (apartado 3). A continuación, recorre la clasificación tipológica más habitual en el sector (apartado 4), identifica los elementos que encontramos en cualquier evento (apartado 5) y presenta las tres fases de su ciclo de vida (apartado 6).',
      'El apartado 7 introduce una competencia esencial que muchos manuales dejan para el final: la difusión de un evento mediante redes sociales y herramientas digitales. Después de comprender las fases del ciclo de vida, el alumnado aprende a diseñar y ejecutar una campaña real de promoción con Instagram, Facebook, WhatsApp y otros canales, incluso sin conocimientos previos de marketing digital.',
      'Los tres últimos bloques son eminentemente prácticos: casos comentados de boda, festival y congreso (apartado 8), una actividad guiada para aprender a observar eventos como un profesional (apartado 9) y la práctica principal de investigación y análisis de eventos reales (apartado 10), que incluye el entregable final, la reflexión crítica y el cierre del tema.',
      'Se recomienda avanzar en orden secuencial. Cada apartado incorpora explicaciones desarrolladas, ejemplos integrados en el discurso y bloques visuales que refuerzan los conceptos sin sustituir la lectura narrativa. Al terminar el apartado 10, el alumnado habrá completado su primera experiencia de análisis profesional de eventos.',
    ],
    keyIdeas: [
      'Objetivo 1: Comprender qué es un evento desde una perspectiva profesional.',
      'Objetivo 2: Diferenciar un evento de otras actividades sociales o empresariales.',
      'Objetivo 3: Identificar las principales tipologías de eventos.',
      'Objetivo 4: Reconocer los elementos que forman parte de cualquier evento.',
      'Objetivo 5: Analizar eventos reales utilizando criterios profesionales.',
      'Objetivo 6: Desarrollar capacidad crítica para estudiar la organización de eventos existentes.',
    ],
    remember: [
      'Utiliza la navegación «Anterior / Siguiente» para recorrer los diez apartados en orden.',
      'La práctica principal del apartado 10 es obligatoria para consolidar el aprendizaje del Punto Cero.',
    ],
    summary: [
      'Lección completa de introducción al mundo de los eventos con diez apartados progresivos.',
      'Combina teoría narrativa, ejemplos reales, casos prácticos y actividad de investigación.',
    ],
  },

  [`${BASE}/1-introduccion`]: {
    toc: [
      { id: 'introduccion', title: 'Apertura de la lección' },
      { id: 'contexto', title: 'El evento en la vida cotidiana' },
      { id: 'comunicacion', title: 'Eventos como herramienta de comunicación' },
      { id: 'sector', title: 'Importancia y crecimiento del sector' },
      { id: 'ejemplos', title: 'Seis ejemplos para empezar a mirar' },
    ],
    introduction:
      'Antes de abrir un manual de organización, antes de diseñar un cronograma o negociar con un proveedor, conviene detenernos un momento y preguntarnos qué estamos organizando realmente. Los eventos forman parte de nuestra vida desde siempre, aunque no siempre los hayamos mirado con ojos profesionales. Una boda, un congreso, un festival, una feria comercial, una carrera solidaria o una inauguración oficial parecen experiencias muy distintas entre sí; sin embargo, cuando las observamos con atención, descubrimos que comparten una lógica común que merece ser estudiada con rigor.',
    development: [
      'Cuando hablamos de evento en el ámbito profesional, no nos referimos simplemente a «algo que ocurre» o a un encuentro casual entre personas. Nos referimos a una acción planificada que reúne a un colectivo concreto en un lugar y momento determinados para generar una experiencia con un propósito definido. Esa precisión importa porque, en el sector de los eventos, la diferencia entre una celebración improvisada y un evento profesionalmente organizado no reside solo en el presupuesto o en la decoración, sino en la claridad de los objetivos, en la coherencia de la comunicación y en la capacidad de convertir la reunión física en un resultado medible: emocional, comercial, institucional o social.',
      'Los eventos son, ante todo, una herramienta de comunicación. Las empresas los utilizan para presentar productos, reforzar su marca o fidelizar a clientes y empleados. Las instituciones públicas los emplean para informar, legitimar decisiones o celebrar hitos relevantes. Las asociaciones los convocan para movilizar a sus comunidades, captar fondos o visibilizar causas. Incluso en el ámbito privado —piense en una boda o en un aniversario familiar—, el evento comunica valores, relaciones y significados que trascienden el momento festivo. Comprender esta dimensión comunicacional es esencial: organizar un evento no es solo «montar algo bonito», sino diseñar un mensaje que se transmite a través de la experiencia vivida.',
      'La importancia de los eventos en la sociedad contemporánea es difícil de exagerar. En las últimas dos décadas, el sector ha experimentado un crecimiento sostenido impulsado por varios factores convergentes: la necesidad de las marcas de diferenciarse en un entorno digital saturado, el valor que las personas otorgan a las experiencias en vivo frente a los contenidos virtuales, la profesionalización de sectores como el turismo de reuniones (MICE), la cultura o el deporte, y la creciente demanda de espacios de encuentro presencial tras periodos de restricción a la movilidad. Ferias, congresos, festivales y actos corporativos generan empleo directo e indirecto, movilizan cadenas de suministro complejas y contribuyen a la imagen y al desarrollo económico de ciudades y territorios enteros.',
      'Para ilustrar esta realidad, piense en seis ejemplos cotidianos que probablemente conozca. Una boda no es solo una ceremonia sentimental: es un evento social con invitados definidos, protocolo, proveedores coordinados, comunicación previa (invitaciones, web, redes) y una experiencia cuidada en cada detalle. Un congreso universitario convoca a investigadores y profesionales con una agenda estructurada, objetivos de transferencia de conocimiento y una logística que incluye acreditaciones, ponencias y espacios de networking. Un festival musical moviliza a miles de asistentes, requiere permisos, seguridad, escenarios, sonido, comunicación masiva y una planificación que puede tardar meses o incluso años.',
      'Una feria comercial concentra a empresas expositoras y visitantes profesionales con fines de negocio: generar contactos, cerrar acuerdos y posicionar marcas en un sector concreto. Una carrera solidaria combina deporte, causa social y participación ciudadana: sus objetivos incluyen recaudar fondos, sensibilizar y crear comunidad. Una inauguración oficial —de un edificio, un servicio público o una infraestructura— articula discursos, presencias institucionales, cobertura mediática y simbolismo que refuerza la legitimidad del acto. En todos estos casos, aunque las escalas, los públicos y los presupuestos varíen enormemente, encontramos la misma estructura subyacente: alguien decide reunir a personas con un fin, en un lugar y en un momento, y diseña la experiencia para que ese fin se cumpla.',
      'Esta lección le invita a pasar de la experiencia de asistente a la mirada de analista. A lo largo de los siguientes apartados aprenderá a identificar qué hace que algo sea un evento y no otra cosa, cómo se clasifican los distintos tipos, qué elementos los componen y cómo evaluar su organización con criterios profesionales. El objetivo no es que memorice una lista de definiciones, sino que desarrolle una forma de pensar que le permita observar cualquier evento real —el que tenga delante— y comprenderlo en profundidad.',
    ],
    keyData: [
      'El sector global de eventos genera cientos de miles de millones de euros anuales y emplea a millones de profesionales en todo el mundo.',
      'El turismo de reuniones (MICE: Meetings, Incentives, Conferences, Exhibitions) es uno de los segmentos de mayor crecimiento dentro del turismo internacional.',
      'Más del 80 % de los profesionales de marketing consideran los eventos en vivo como una herramienta estratégica insustituible para construir relaciones y generar impacto de marca.',
      'Las ciudades compiten activamente por atraer congresos y ferias internacionales por su impacto económico directo y su efecto de imagen territorial.',
    ],
    trends: [
      'Hibridación presencial-digital: cada vez más eventos combinan asistencia en vivo con transmisión en streaming y participación remota.',
      'Experiencialidad: el asistente espera vivir algo memorable, no solo recibir información o presenciar una ceremonia.',
      'Sostenibilidad: creciente exigencia de reducir el impacto ambiental de eventos masivos (residuos, desplazamientos, energía).',
      'Personalización: tecnología y datos permiten adaptar la experiencia a perfiles de asistentes cada vez más segmentados.',
      'Profesionalización del sector: la demanda de titulaciones y perfiles especializados en organización de eventos sigue en aumento.',
    ],
    keyConcepts: [
      {
        term: 'Herramienta de comunicación',
        definition:
          'El evento transmite mensajes a través de la experiencia vivida: no solo informa, sino que hace sentir, vincula y moviliza al público de forma directa.',
      },
      {
        term: 'Sector de los eventos',
        definition:
          'Conjunto de actividades económicas y profesionales vinculadas a la planificación, producción y gestión de encuentros presenciales con finalidad definida.',
      },
    ],
    remember: [
      'Un evento no es un hecho casual: es una acción planificada con propósito, público y experiencia diseñada.',
      'Empresas, instituciones, asociaciones y la sociedad civil utilizan los eventos para comunicar, relacionarse y generar impacto.',
      'Los seis ejemplos iniciales (boda, congreso, festival, feria, carrera solidaria, inauguración) nos servirán de referencia a lo largo de toda la lección.',
    ],
    summary: [
      'Los eventos son acciones planificadas con propósito que forman parte de nuestra vida cotidiana y del tejido económico global.',
      'Funcionan como herramientas de comunicación para empresas, instituciones, asociaciones y la sociedad.',
      'El sector ha crecido de forma sostenida y demanda profesionales con mirada analítica y capacidad de planificación.',
    ],
  },

  [`${BASE}/2-que-es-un-evento`]: {
    toc: [
      { id: 'introduccion', title: 'Más allá de la definición coloquial' },
      { id: 'definicion', title: 'Definición profesional' },
      { id: 'proposito', title: 'Todo evento tiene un propósito' },
      { id: 'diferenciacion', title: 'Evento frente a otras actividades' },
    ],
    introduction:
      'En el apartado anterior situamos el evento en su contexto y vimos ejemplos que todos reconocemos. Ahora debemos ir un paso más allá y construir una definición que nos sirva en el ejercicio profesional. Porque en el día a día escuchamos la palabra «evento» aplicada a casi cualquier cosa —«fue un evento importante», «un evento meteorológico», «un evento en la agenda»— y esa ambigüedad dificulta el trabajo de quien necesita planificar, presupuestar y evaluar encuentros con rigor.',
    development: [
      'Desde la perspectiva de la organización profesional de eventos, podemos definir el evento como una acción planificada que persigue objetivos concretos, se dirige a un público definido, se desarrolla en un espacio y tiempo determinados y está diseñada para generar una experiencia. Cada elemento de esta definición es imprescindible y, si falta alguno, probablemente no estemos ante un evento en sentido profesional, sino ante otra forma de actividad.',
      'La planificación es la primera señal distintiva. Un evento no surge por azar ni se improvisa completamente en el momento. Existe alguien —un organizador, una empresa, una institución, una familia, una asociación— que ha tomado la decisión de convocar, ha establecido unos objetivos, ha elegido cuándo y dónde tendrá lugar y ha coordinado los recursos necesarios para que todo ocurra. Esa intencionalidad previa es lo que separa un evento de una simple reunión casual de amigos en un bar o de una aglomeración espontánea.',
      'Los objetivos concretos constituyen el eje del que depende todo lo demás. Sin objetivos claros, no hay criterio para decidir el formato, el presupuesto, el público ni la comunicación. Un congreso científico busca transferir conocimiento y generar redes profesionales; una presentación de producto busca visibilizar una novedad y captar clientes; una gala benéfica busca recaudar fondos y sensibilizar sobre una causa. Los objetivos pueden ser explícitos —figuran en un documento de proyecto— o implícitos —están en la mente del organizador—, pero siempre existen, aunque a veces no hayan sido formulados con la precisión que requiere la profesionalidad.',
      'El público definido es otro pilar esencial. Todo evento se organiza pensando en alguien: invitados a una boda, compradores potenciales en una feria, socios de una asociación, ciudadanos en un acto institucional, fans en un concierto. Conocer a ese público —sus expectativas, sus necesidades, su comportamiento— condiciona la elección del espacio, el tono de la comunicación, el tipo de actividades y hasta la gastronomía o la música. Un evento que intenta ser «para todo el mundo» suele terminar siendo memorable para nadie.',
      'El espacio y el tiempo determinados otorgan al evento su carácter de acontecimiento único e irrepetible. Un congreso que se celebra del 12 al 14 de marzo en el Palacio de Congresos de una ciudad concreta no es intercambiable con otro congreso en otra fecha y otro lugar: cada combinación de tiempo y espacio genera condiciones logísticas, climáticas, de disponibilidad y de contexto social que influyen en el resultado. La temporalidad del evento —su carácter puntual, con inicio y fin— es una de sus características más distintivas y la abordaremos con detalle en el apartado 3.',
      'Finalmente, el evento está diseñado para generar una experiencia. No basta con que las personas estén presentes: deben vivir algo que les deje una impresión, un aprendizaje, una emoción o una relación. La experiencia del asistente es el producto final del evento, el resultado intangible que justifica todo el esfuerzo organizativo. Un organizador profesional piensa en el recorrido del asistente desde que recibe la invitación hasta que abandona el recinto: ¿qué ve, qué siente, qué aprende, qué recuerda?',
      'Para fijar estas ideas, conviene detenernos en un principio que debe acompañarle durante todo su aprendizaje: todo evento tiene un propósito. Ese propósito puede articularse en torno a seis dimensiones interrelacionadas. El objetivo responde al para qué: ¿qué queremos conseguir? El público responde al para quién: ¿a quién nos dirigimos? El lugar responde al dónde: ¿en qué espacio tiene sentido que ocurra? La fecha responde al cuándo: ¿en qué momento resulta pertinente? La experiencia responde al cómo se vivirá: ¿qué sentirá y recordará el asistente? Y la comunicación responde al cómo se transmitirá: ¿cómo sabrá el público que el evento existe y por qué debería asistir? Cuando estas seis dimensiones están alineadas, el evento funciona con coherencia; cuando alguna falla, aparecen los problemas que todos hemos visto alguna vez: eventos con público equivocado, espacios inadecuados, fechas que coinciden con competidores o mensajes que no conectan con nadie.',
      'Es importante también diferenciar el evento de otras actividades que pueden parecerse pero no lo son. Una campaña publicitaria en medios digitales comunica, pero no genera un encuentro presencial planificado. Una reunión de trabajo interna puede ser un evento si tiene escala, formato y objetivos comunicacionales definidos, pero no lo es si es simplemente una conversación operativa entre tres personas en una sala. Una manifestación espontánea reúne a personas en un espacio y tiempo, pero carece de la planificación y el diseño de experiencia que caracterizan al evento profesional. La frontera no siempre es nítida, y precisamente por eso el analista profesional necesita criterios claros para clasificar lo que observa.',
    ],
    keyConcepts: [
      {
        term: 'Objetivo',
        definition:
          'Resultado que el organizador persigue con el evento: informar, vender, celebrar, movilizar, formar, posicionar una marca o legitimar una decisión, entre otros.',
      },
      {
        term: 'Público objetivo',
        definition:
          'Colectivo al que se dirige el evento, cuyas características, expectativas y comportamiento condicionan todas las decisiones de diseño y comunicación.',
      },
      {
        term: 'Experiencia del asistente',
        definition:
          'Conjunto de sensaciones, aprendizajes, emociones y recuerdos que el participante construye durante todo el ciclo del evento, desde la invitación hasta el cierre.',
      },
      {
        term: 'Comunicación del evento',
        definition:
          'Estrategia y acciones para informar, convocar, generar expectativa y prolongar el impacto del evento antes, durante y después de su celebración.',
      },
    ],
    keyIdeas: [
      'Todo evento tiene un propósito: objetivo, público, lugar, fecha, experiencia y comunicación deben estar alineados.',
      'Un evento es una acción planificada, no un encuentro casual ni una aglomeración espontánea.',
      'La experiencia del asistente es el producto final intangible que justifica todo el esfuerzo organizativo.',
      'Diferenciar un evento de otras actividades requiere criterio profesional, no solo intuición.',
    ],
    remember: [
      'Memorice la definición profesional: acción planificada + objetivos + público + espacio y tiempo + experiencia diseñada.',
      'Ante cualquier evento que observe, pregúntese: ¿cuál es su objetivo? ¿Quién es su público? ¿Qué experiencia ofrece?',
      'Si alguna de las seis dimensiones del propósito falla, el evento pierde coherencia y eficacia.',
    ],
    summary: [
      'Definición profesional del evento como acción planificada con objetivos, público, espacio, tiempo y experiencia.',
      'El principio «Todo evento tiene un propósito» articula objetivo, público, lugar, fecha, experiencia y comunicación.',
      'El evento se diferencia de otras actividades por su intencionalidad, planificación y diseño de experiencia.',
    ],
  },

  [`${BASE}/3-caracteristicas-fundamentales`]: {
    toc: [
      { id: 'introduccion', title: 'Las ocho características esenciales' },
      { id: 'temporalidad', title: 'Temporalidad y planificación' },
      { id: 'organizacion', title: 'Organización y comunicación' },
      { id: 'experiencia', title: 'Experiencia y recursos' },
      { id: 'ejemplos', title: 'Tres eventos, ocho características' },
    ],
    introduction:
      'Una vez que disponemos de una definición sólida, el siguiente paso es comprender las características que comparten todos los eventos, independientemente de su tipología, escala o presupuesto. Estas características no son elementos opcionales que algunos eventos tienen y otros no: son condiciones estructurales que determinan si un encuentro funciona profesionalmente o se desmorona bajo su propio peso. Para ilustrarlas, utilizaremos tres referentes que reaparecerán a lo largo de la lección: una boda, un festival musical y un congreso universitario.',
    development: [
      'La temporalidad es quizá la característica más evidente. Todo evento ocurre en un momento concreto, con un inicio y un fin, y esa finitud es parte de su naturaleza. Un festival que dura tres días, una boda que se celebra en un sábado por la tarde o un congreso que abarca una semana completa comparten esta condición: el tiempo está delimitado y, por tanto, cada minuto cuenta. La temporalidad impone urgencia a la planificación —hay una fecha inamovible hacia la que todo debe converger— y también otorga valor a la experiencia: lo efímero se vive con intensidad diferente a lo permanente.',
      'La planificación es la respuesta profesional a esa temporalidad. Ningún evento de cierta envergadura puede improvisarse íntegramente. La planificación abarca desde la definición de objetivos y la elección de fecha y espacio hasta la contratación de proveedores, la elaboración del presupuesto, el diseño de la comunicación y la preparación de planes de contingencia. En una boda, la planificación puede comenzar doce o dieciocho meses antes; en un festival, dos o tres años; en un congreso universitario, entre seis y doce meses. El plazo varía, pero la necesidad de planificar no.',
      'La organización es el conjunto de decisiones y acciones que transforman el plan en realidad. Implica estructurar equipos de trabajo, asignar responsabilidades, coordinar proveedores, gestionar permisos y licencias, supervisar montajes y desmontajes, y resolver incidencias en tiempo real. La organización es visible en los detalles: si los invitados de una boda encuentran su mesa sin confusiones, si los asistentes a un festival localizan los escenarios con señalética clara, si los ponentes de un congreso acceden a su sala a tiempo, es porque alguien ha organizado con criterio.',
      'La comunicación atraviesa todo el ciclo del evento. No es un apéndice que se añade al final, sino un hilo conductor que conecta al organizador con el público en cada fase. La boda comunica a través de invitaciones físicas o digitales, de una web con información logística, de redes sociales si los novios desean compartir su celebración, y del propio ceremonial, que transmite valores y emociones. El festival comunica con carteles, programas, redes sociales, prensa, colaboraciones con influencers y la experiencia visual del recinto. El congreso comunica mediante su página web, el envío de convocatorias a universidades y centros de investigación, la publicación del programa científico y los materiales de acreditación. En los tres casos, la comunicación previa condiciona la asistencia y la comunicación durante el evento condiciona la experiencia.',
      'La experiencia del asistente es el resultado integrador de todas las características anteriores. En la boda, la experiencia incluye la ceremonia, la gastronomía, la música, el ambiente decorativo y la calidez de la acogida. En el festival, la experiencia abarca la calidad artística, la comodidad del recinto, la seguridad, la gastronomía, los tiempos de espera y la atmósfera colectiva. En el congreso, la experiencia comprende la calidad de las ponencias, las oportunidades de networking, la organización logística y el entorno del venue. Un organizador profesional diseña la experiencia de forma intencionada, no la deja al azar.',
      'Los recursos humanos son indispensables en cualquier evento. Desde el organizador principal hasta los técnicos de sonido, el personal de catering, los azafatos de acreditación, los responsables de seguridad o los voluntarios de una carrera solidaria, todo evento requiere personas que ejecuten tareas concretas. La gestión de equipos humanos —contratación, briefing, coordinación, motivación— es una competencia central del profesional de eventos. En una boda, el equipo puede incluir wedding planner, maestro de ceremonias, fotógrafo y equipo de catering; en un festival, se multiplica exponencialmente; en un congreso, se combinan equipos académicos y técnicos.',
      'Los recursos materiales comprenden todo lo físico que el evento necesita: el espacio, la infraestructura técnica (sonido, iluminación, escenarios), el mobiliario, la decoración, los materiales impresos, las acreditaciones, la señalética y los sistemas tecnológicos. La boda requiere flores, mantelería, iluminación ambiental y posiblemente una carpa; el festival necesita escenarios, barras, vallas, generadores y sistemas de megafonía; el congreso demanda salas equipadas, proyectores, sistemas de traducción simultánea y espacios de coffee break.',
      'El presupuesto es la herramienta que articula todos los recursos anteriores en términos económicos. Todo evento tiene un coste —a veces asumido por un cliente, otras por una institución, un presupuesto público o los propios asistentes a través de entradas o inscripciones— y la capacidad de distribuir esos recursos con criterio determina la calidad del resultado. Una boda con presupuesto limitado priorizará ciertos elementos sobre otros; un festival depende críticamente de patrocinios y venta de entradas; un congreso equilibra cuotas de inscripción, subvenciones y patrocinios académicos. El presupuesto no es solo una cuestión contable: es una declaración de prioridades.',
    ],
    keyIdeas: [
      'Las ocho características —temporalidad, planificación, organización, comunicación, experiencia, recursos humanos, recursos materiales y presupuesto— son comunes a todo evento.',
      'En una boda, un festival y un congreso las mismas características se manifiestan con intensidades y formatos distintos.',
      'La experiencia del asistente es el resultado integrador de todas las demás características.',
      'El presupuesto no es solo contabilidad: es una declaración de prioridades organizativas.',
    ],
    practicalTips: [
      'Cuando analice un evento real, compruebe sistemáticamente las ocho características: ¿están presentes? ¿Cuáles están mejor resueltas?',
      'Compare siempre la misma característica entre eventos distintos para entrenar su mirada comparativa.',
    ],
    remember: [
      'Ninguna característica es prescindible: la ausencia de una de ellas compromete el resultado global.',
      'La escala cambia, las características permanecen: una boda íntima y un festival masivo comparten la misma estructura.',
    ],
    summary: [
      'Ocho características fundamentales definen a todo evento: temporalidad, planificación, organización, comunicación, experiencia, recursos humanos, recursos materiales y presupuesto.',
      'Boda, festival y congreso ilustran cómo esas características se manifiestan con formatos distintos.',
      'La experiencia del asistente integra el resultado de todas las demás características.',
    ],
  },

  [`${BASE}/4-clasificacion-de-los-eventos`]: {
    toc: [
      { id: 'introduccion', title: 'Por qué clasificar' },
      { id: 'tipologias', title: 'Las siete grandes familias' },
      { id: 'tabla', title: 'Tabla comparativa' },
      { id: 'matices', title: 'Matices y solapamientos' },
    ],
    introduction:
      'El mundo de los eventos es extraordinariamente diverso. Intentar estudiarlo sin una clasificación sería como intentar cartografiar un continente sin distinguir entre montañas, ríos y ciudades. Clasificar los eventos no es un ejercicio académico superfluo: es una herramienta profesional que nos permite anticipar necesidades, identificar públicos, seleccionar formatos y aplicar buenas prácticas probadas en cada ámbito. A continuación recorreremos las siete grandes familias tipológicas que estructuran el sector, con sus objetivos, características y ejemplos representativos.',
    development: [
      'Los eventos sociales son aquellos vinculados a hitos personales o familiares. Bodas, bautizos, comuniones, aniversarios y cumpleaños significativos comparten un objetivo primordial: celebrar un momento vital y compartirlo con un círculo cercano de personas. Sus características incluyen un alto componente emocional, una planificación que a menudo mezcla tradición y personalización, un público definido por vínculos afectivos y una atención obsesiva al detalle estético y experiencial. El protocolo puede ser más o menos formal, pero siempre existe una lógica de ceremonial que estructura el encuentro.',
      'Los eventos corporativos responden a la lógica de negocio. Convenciones, presentaciones de producto, jornadas empresariales y sesiones de networking persiguen objetivos como fidelizar empleados, lanzar novedades al mercado, generar contactos comerciales o reforzar la cultura de empresa. Se caracterizan por un enfoque estratégico, la alineación con la identidad de marca, la medición de resultados en términos de retorno (económico o de imagen) y un público profesional con expectativas claras. La formalidad, la tecnología y la logística suelen ser más complejas que en el ámbito social.',
      'Los eventos institucionales son convocados por administraciones públicas, organismos oficiales o entidades con representatividad social. Actos oficiales, entregas de premios, inauguraciones y ceremonias protocolarias buscan legitimar, informar, reconocer o conmemorar. Su rasgo distintivo es el peso del protocolo: precedencias, discursos institucionales, presencia de autoridades y cobertura mediática. La imagen pública y la corrección formal condicionan cada decisión, desde la disposición del escenario hasta la selección de invitados.',
      'Los eventos culturales ponen el foco en la creación, la difusión y el disfrute artístico. Exposiciones, festivales, conciertos y representaciones teatrales tienen como objetivo principal ofrecer una experiencia estética e intelectual al público. Se caracterizan por la centralidad del contenido artístico, la gestión de derechos de autor, la necesidad de infraestructura técnica especializada (acústica, iluminación, escenografía) y un público que puede variar desde el espectador ocasional hasta el aficionado experto.',
      'Los eventos deportivos congregan a participantes y espectadores en torno a la competición o la actividad física. Carreras populares, torneos y competiciones profesionales persiguen objetivos que van desde la promoción de la salud y la cohesión social hasta el entretenimiento de masas y la generación de ingresos por derechos de retransmisión. Requieren protocolos de seguridad exigentes, gestión de aforos, servicios médicos, cronometraje, clasificaciones y, en muchos casos, coordinación con federaciones y organismos reguladores.',
      'Los eventos solidarios articulan su lógica en torno a una causa social, medioambiental o humanitaria. Galas benéficas, mercadillos solidarios, jornadas de adopción animal y campañas de sensibilización buscan movilizar recursos —económicos, materiales o de voluntariado— y generar conciencia. Se caracterizan por un componente emocional y persuasivo, la colaboración de voluntarios, la transparencia en el destino de los fondos y una comunicación orientada a la empatía y la acción.',
      'Los eventos académicos y científicos convocan a la comunidad investigadora y profesional para el intercambio de conocimiento. Congresos, seminarios, jornadas y simposios persiguen la transferencia de saber, el debate especializado, la publicación de resultados y la creación de redes de colaboración. Su público es altamente cualificado, el contenido programático es el núcleo del evento y la logística debe facilitar la participación activa: ponencias, pósters, mesas redondas, publicaciones de actas.',
      'Es fundamental advertir que estas categorías no son compartimentos estancos. Un festival cultural puede tener patrocinio corporativo y componente solidario; un congreso académico puede incluir un acto institucional de inauguración; una carrera deportiva puede ser a la vez solidaria y corporativa si una empresa la patrocina. El profesional de eventos debe ser capaz de identificar la tipología dominante y reconocer los elementos secundarios que enriquecen o complican la organización.',
    ],
    dataTables: [
      {
        caption: 'Tabla comparativa de tipologías de eventos',
        headers: ['Tipo de evento', 'Objetivo principal', 'Público habitual', 'Ejemplos representativos'],
        rows: [
          ['Social', 'Celebrar hitos vitales y compartir emociones', 'Familia, amigos, círculo cercano', 'Bodas, bautizos, comuniones, aniversarios'],
          ['Corporativo', 'Impulsar negocio, marca o cultura de empresa', 'Empleados, clientes, socios, prensa sectorial', 'Convenciones, presentaciones de producto, networking'],
          ['Institucional', 'Legitimar, informar, reconocer o conmemorar', 'Ciudadanía, autoridades, medios de comunicación', 'Actos oficiales, entregas de premios, inauguraciones'],
          ['Cultural', 'Ofrecer experiencia artística e intelectual', 'Público general, aficionados, críticos', 'Exposiciones, festivales, conciertos, teatro'],
          ['Deportivo', 'Competir, promover deporte o generar espectáculo', 'Deportistas, aficionados, patrocinadores', 'Carreras populares, torneos, ligas profesionales'],
          ['Solidario', 'Movilizar recursos y sensibilizar sobre una causa', 'Voluntarios, donantes, sociedad civil', 'Galas benéficas, mercadillos solidarios, campañas'],
          ['Académico / científico', 'Transferir conocimiento y generar redes', 'Investigadores, profesionales, estudiantes', 'Congresos, seminarios, simposios, jornadas'],
        ],
      },
    ],
    keyConcepts: [
      {
        term: 'Tipología dominante',
        definition:
          'Clasificación principal que determina el enfoque organizativo del evento, aunque puedan coexistir elementos de otras tipologías.',
      },
      {
        term: 'Evento híbrido',
        definition:
          'Evento que combina características de dos o más tipologías —por ejemplo, un festival cultural con patrocinio corporativo y componente solidario—.',
      },
    ],
    remember: [
      'Las siete familias tipológicas cubren la práctica totalidad de los eventos que encontrará en su trayectoria profesional.',
      'Identifique siempre la tipología dominante antes de analizar los elementos secundarios.',
      'Consulte la tabla comparativa como referencia rápida, pero profundice en las explicaciones narrativas para comprender los matices.',
    ],
    summary: [
      'Siete grandes familias tipológicas: sociales, corporativos, institucionales, culturales, deportivos, solidarios y académicos/científicos.',
      'Cada tipología tiene objetivos, públicos y características distintivas, aunque pueden solaparse.',
      'La tabla comparativa resume tipo, objetivo, público y ejemplos para consulta rápida.',
    ],
  },

  [`${BASE}/5-elementos-de-cualquier-evento`]: {
    toc: [
      { id: 'introduccion', title: 'El mapa de todo evento' },
      { id: 'elementos', title: 'Los diez elementos esenciales' },
      { id: 'esquema', title: 'Esquema de relaciones' },
      { id: 'integracion', title: 'Integración y coherencia' },
    ],
    introduction:
      'Si las características nos dicen cómo es un evento en su funcionamiento, los elementos nos dicen de qué piezas se compone. Piense en ellos como el mapa que todo organizador debe tener presente desde el primer momento: si falta una pieza, el puzzle no se completa. A diferencia de las características —que describen cualidades—, los elementos son componentes concretos que todo profesional debe identificar, planificar y coordinar.',
    development: [
      'El organizador es el primer elemento y, en cierto modo, el que articula todos los demás. Puede ser una persona —un wedding planner, un director de eventos—, un equipo interno de una empresa o institución, o una agencia especializada externalizada. El organizador toma decisiones, asume responsabilidades, coordina recursos y responde ante el cliente o el promotor. Sin un organizador claro —aunque sea el propio promotor asumiendo ese rol—, el evento carece de dirección.',
      'Los objetivos constituyen el norte de la brújula. Todo lo que sigue —público, programa, espacio, presupuesto— debe alinearse con lo que se quiere conseguir. Un error frecuente entre principiantes es comenzar por el formato («quiero un festival») sin haber definido el objetivo («¿para qué?»). El profesional invierte tiempo en formular objetivos SMART —específicos, medibles, alcanzables, relevantes y temporales— porque sabe que esa claridad ahorra problemas en todas las fases posteriores.',
      'El público objetivo determina el lenguaje, el canal, el formato y la experiencia del evento. No es lo mismo organizar para mil jóvenes amantes de la música electrónica que para cincuenta investigadores senior de un área científica concreta. El público condiciona la elección del espacio, el horario, la gastronomía, el tono de la comunicación y hasta la tecnología necesaria. Conocer al público no es una fase opcional: es una condición de viabilidad.',
      'El programa o agenda es la secuencia de actividades que estructura el tiempo del evento. En una boda, el programa incluye la ceremonia, el cóctel, el banquete, los bailes y posibles sorpresas; en un congreso, las ponencias, los coffee breaks, las mesas redondas y las actividades de networking; en un festival, los horarios de cada artista en cada escenario. Un programa bien diseñado equilibra ritmo, variedad y tiempos de descanso; un programa mal diseñado genera aburrimiento, agotamiento o confusiones.',
      'El espacio es el escenario físico donde ocurre el evento. Puede ser un salón de banquetes, un recinto ferial, un auditorio universitario, un parque público o un espacio urbano habilitado temporalmente. La elección del espacio debe responder a las necesidades del programa, la capacidad esperada, la accesibilidad, los servicios disponibles y la coherencia con la imagen que se desea proyectar. Un espacio inadecuado puede arruinar un evento perfectamente planificado en todos los demás aspectos.',
      'Los recursos humanos comprenden a todas las personas que intervienen en la ejecución: equipo organizativo, proveedores con su personal, voluntarios, seguridad, técnicos, azafatos. La gestión de personas —contratación, formación, briefing, coordinación— es una de las competencias más valoradas en el sector. Un evento con excelentes materiales pero un equipo desmotivado o mal coordinado fracasará en la experiencia del asistente.',
      'Los proveedores son las empresas o profesionales externos que aportan servicios especializados: catering, sonido, iluminación, decoración, fotografía, transporte, impresión, tecnología. La selección, negociación y supervisión de proveedores es una tarea crítica que el organizador debe dominar. Un buen proveedor aporta calidad y fiabilidad; un mal proveedor introduce riesgos que pueden comprometer todo el evento.',
      'La comunicación conecta al organizador con el público y con los demás stakeholders —patrocinadores, medios, instituciones— en todas las fases. Incluye la estrategia de convocatoria, los materiales gráficos, la presencia en redes sociales, las notas de prensa, la señalética del recinto y la comunicación post-evento. La comunicación no es un gasto accesorio: es una inversión en asistencia, imagen y legado del evento.',
      'El presupuesto articula todos los elementos anteriores en términos económicos. Recoge ingresos previstos —inscripciones, entradas, patrocinios, subvenciones— y gastos estimados —espacio, proveedores, comunicación, personal—. Un presupuesto realista, con partidas detalladas y margen de contingencia, es la herramienta financiera que permite tomar decisiones informadas y evitar sorpresas desagradables.',
      'La evaluación final cierra el ciclo y alimenta el aprendizaje para futuros eventos. Implica medir el cumplimiento de objetivos, recoger feedback de asistentes y stakeholders, analizar desviaciones presupuestarias y documentar lecciones aprendidas. Sin evaluación, el organizador repite errores; con evaluación, cada evento es una oportunidad de mejora profesional.',
      'La relación entre estos diez elementos puede representarse como un sistema integrado en el que el organizador ocupa el centro y conecta con todos los demás. Los objetivos orientan al público y al programa; el programa requiere un espacio adecuado; el espacio demanda recursos humanos y proveedores; todo ello se financia a través del presupuesto y se comunica al exterior; y la evaluación final retroalimenta el sistema para el siguiente ciclo. Cuando un elemento falla, el efecto se propaga: un programa ambicioso sin presupuesto suficiente, un espacio amplio sin recursos humanos para atenderlo, una comunicación brillante con un programa decepcionante.',
    ],
    keyIdeas: [
      'Organizador → conecta con todos los demás elementos desde el centro del sistema.',
      'Objetivos → orientan público, programa, espacio y presupuesto.',
      'Público objetivo → condiciona formato, comunicación y experiencia.',
      'Programa / agenda → estructura el tiempo y las actividades del evento.',
      'Espacio → escenario físico que debe responder al programa y al público.',
      'Recursos humanos + Proveedores → ejecutan y materializan el plan.',
      'Comunicación → conecta el evento con su público y stakeholders.',
      'Presupuesto → articula recursos económicos con prioridades.',
      'Evaluación final → cierra el ciclo y alimenta la mejora continua.',
    ],
    remember: [
      'Los diez elementos están presentes en cualquier evento, aunque su complejidad varíe con la escala.',
      'El organizador es el eje que articula todos los demás elementos.',
      'La coherencia entre elementos es tan importante como la calidad de cada uno por separado.',
    ],
    summary: [
      'Diez elementos esenciales: organizador, objetivos, público, programa, espacio, recursos humanos, proveedores, comunicación, presupuesto y evaluación.',
      'Forman un sistema integrado en el que cada pieza condiciona y depende de las demás.',
      'La coherencia entre elementos determina el éxito o fracaso del evento.',
    ],
  },

  [`${BASE}/6-fases-de-un-evento`]: {
    toc: [
      { id: 'introduccion', title: 'El ciclo de vida del evento' },
      { id: 'antes', title: 'Antes del evento: planificación' },
      { id: 'durante', title: 'Durante el evento: ejecución' },
      { id: 'despues', title: 'Después del evento: evaluación y cierre' },
    ],
    introduction:
      'Todo evento atraviesa un ciclo de vida que puede sintetizarse en tres grandes fases: antes, durante y después. Esta división no es una convención académica, sino una herramienta operativa que todo organizador utiliza —consciente o inconscientemente— para estructurar su trabajo. Comprender qué ocurre en cada fase le permitirá anticipar tareas, asignar recursos y evitar la sensación de caos que acompaña a quien intenta improvisar sin un marco temporal claro.',
    development: [
      'La fase previa al evento —la planificación— es la más extensa en tiempo y, paradójicamente, la menos visible para el público final. Es el periodo en el que el organizador define objetivos, identifica al público, selecciona fecha y espacio, elabora el presupuesto, diseña el programa, contrata proveedores, prepara la comunicación de convocatoria y anticipa riesgos. En una boda, esta fase puede durar más de un año; en un congreso, entre seis y doce meses; en un acto corporativo puntual, entre cuatro y ocho semanas. Durante la planificación se toman las decisiones que condicionarán todo lo demás, y corregir errores en esta fase es infinitamente más barato que hacerlo el día del evento.',
      'La planificación incluye la elaboración de documentos de trabajo que el manual abordará en profundidad en capítulos posteriores: el briefing, el cronograma, el presupuesto detallado, los contratos con proveedores y el plan de comunicación. También comprende la obtención de permisos y licencias —especialmente crítica en eventos al aire libre o con aforos elevados—, la reserva de espacios y la definición del equipo humano. Un indicador de madurez profesional es la existencia de un calendario de planificación con hitos claros: si todo se deja para la última semana, el resultado será proporcional a esa improvisación.',
      'La fase de ejecución —durante el evento— es la que el público experimenta directamente. Es el momento en el que el plan se confronta con la realidad y el organizador debe coordinar equipos, resolver incidencias, supervisar proveedores, garantizar la seguridad y asegurar que la experiencia del asistente cumple las expectativas. La ejecución requiere capacidad de liderazgo bajo presión, comunicación fluida entre equipos y flexibilidad para adaptarse a imprevistos sin perder el control. El día de la boda, el wedding planner coordina ceremonia, catering y música; el día del festival, el director de producción supervisa escenarios, seguridad y barras; el día del congreso, el coordinador académico gestiona ponencias, acreditaciones y tiempos.',
      'Durante la ejecución, la comunicación adquiere una dimensión inmediata: señalética para orientar a los asistentes, anuncios por megafonía, actualizaciones en redes sociales en tiempo real, atención a incidencias que afectan la percepción del público. El organizador profesional no desaparece tras el montaje: está presente, vigilante, disponible para resolver y capaz de tomar decisiones rápidas con criterio.',
      'La fase posterior al evento —evaluación y cierre— es la que con mayor frecuencia se descuida, y sin embargo es la que más contribuye al crecimiento profesional. Incluye el desmontaje y la liquidación de cuentas con proveedores, la recogida de feedback de asistentes —encuestas, valoraciones, comentarios en redes—, el análisis del cumplimiento de objetivos, la elaboración de un informe de resultados y la documentación de aprendizajes para futuros proyectos. En eventos corporativos y académicos, esta fase puede incluir el envío de certificados, la publicación de actas o un informe de retorno de inversión para el cliente o patrocinador.',
      'La evaluación no es un juicio retrospectivo para buscar culpables, sino un ejercicio de mejora continua. ¿Se alcanzaron los objetivos? ¿El presupuesto se respetó? ¿Qué dijo el público? ¿Qué incidencias ocurrieron y cómo se resolvieron? ¿Qué haríamos diferente la próxima vez? Estas preguntas transforman cada evento en una fuente de aprendizaje y convierten al organizador en un profesional que mejora con cada proyecto.',
    ],
    keyConcepts: [
      {
        term: 'Fase de planificación',
        definition:
          'Periodo previo al evento en el que se definen objetivos, se diseña el proyecto, se contratan recursos y se prepara la comunicación de convocatoria.',
      },
      {
        term: 'Fase de ejecución',
        definition:
          'Momento del evento en el que el plan se materializa, los equipos coordinan la operativa y el organizador gestiona incidencias en tiempo real.',
      },
      {
        term: 'Fase de evaluación y cierre',
        definition:
          'Periodo posterior al evento dedicado al desmontaje, la liquidación financiera, la recogida de feedback y el análisis de resultados.',
      },
    ],
    remember: [
      'Las tres fases —antes, durante, después— estructuran todo el ciclo de vida del evento.',
      'La planificación es la fase más extensa y la que más condiciona el resultado.',
      'La evaluación posterior es la fase más descuidada y la más valiosa para la mejora profesional.',
    ],
    summary: [
      'Tres fases: planificación (antes), ejecución (durante) y evaluación/cierre (después).',
      'Cada fase tiene tareas, actores y entregables específicos.',
      'La evaluación posterior transforma cada evento en aprendizaje para el futuro.',
    ],
  },

  [`${BASE}/7-casos-practicos-comentados`]: {
    toc: [
      { id: 'introduccion', title: 'Del concepto al caso real' },
      { id: 'boda', title: 'Caso 1: Boda' },
      { id: 'festival', title: 'Caso 2: Festival musical' },
      { id: 'congreso', title: 'Caso 3: Congreso universitario' },
      { id: 'comparativa', title: 'Lectura comparativa' },
    ],
    introduction:
      'La teoría cobra vida cuando la contrastamos con la realidad. En este apartado analizaremos tres eventos de tipologías, escalas y complejidades distintas aplicando los criterios profesionales que hemos desarrollado. No se trata de casos ficticios idealizados, sino de situaciones verosímiles que podría encontrar en cualquier ciudad: una boda de carácter social, un festival musical de verano y un congreso universitario de carácter académico. Para cada uno examinaremos objetivo, público, lugar, recursos, comunicación y riesgos.',
    development: [
      'Caso 1: Boda. Imaginemos una boda para ciento veinte invitados en una finca rústica a las afueras de una ciudad mediana, celebrada un sábado de primavera. El objetivo principal es ceremonial y afectivo: los novios desean celebrar su unión ante familiares y amigos en un ambiente elegante pero cercano. El público objetivo son invitados seleccionados por vínculo afectivo —familia, amigos, compañeros de trabajo cercanos— con edades y preferencias diversas que el organizador debe equilibrar. El lugar —una finca con jardín y salón interior— condiciona la logística: ceremonia al aire libre con plan B en caso de lluvia, cóctel en el jardín, banquete en el salón. Los recursos incluyen wedding planner, catering, florista, DJ, fotógrafo, equipo de decoración y personal de apoyo. La comunicación se articula mediante invitaciones enviadas tres meses antes, web con información logística y coordinación de alojamiento para invitados foráneos. Los riesgos principales son meteorológicos (lluvia), logísticos (retrasos en proveedores), emocionales (imprevistos familiares) y de coordinación (descoordinación entre ceremonia, cóctel y banquete). Un organizador profesional anticipa cada uno de estos riesgos con planes de contingencia.',
      'Caso 2: Festival musical. Consideremos un festival de dos días con capacidad para ocho mil personas en un recinto abierto municipal, con tres escenarios y una quincena de artistas de géneros variados. El objetivo combina cultural y económico: ofrecer una experiencia musical memorable y generar retorno para promotores, patrocinadores y comercio local. El público objetivo son jóvenes y adultos entre dieciocho y cuarenta y cinco años, amantes de la música en vivo, que aceptan pagar entre cuarenta y sesenta euros por abono. El lugar —un parque periurbano habilitado temporalmente— exige permisos municipales, plan de seguridad, servicios sanitarios, vallas perimetrales, accesos controlados y gestión de residuos. Los recursos son masivos: dirección de producción, equipo técnico de sonido e iluminación por escenario, seguridad privada, servicios médicos, barras de alimentación, equipo de limpieza, voluntarios y personal de acreditaciones. La comunicación incluye campaña en redes sociales durante meses, colaboraciones con medios musicales, programa publicado con antelación y actualizaciones en tiempo real durante el festival. Los riesgos son de seguridad (aforo, incidentes), meteorológicos (calor extremo, tormentas), técnicos (fallos de sonido), reputacionales (cancelaciones de artistas) y financieros (venta de entradas inferior a la prevista). La complejidad logística de un festival lo convierte en uno de los eventos más exigentes del sector.',
      'Caso 3: Congreso universitario. Supongamos un congreso internacional de tres días sobre sostenibilidad urbana, organizado por un departamento universitario, con trescientos participantes esperados y ponentes de diez países. El objetivo es académico: transferir conocimiento, presentar investigaciones, generar debate y crear redes de colaboración internacional. El público objetivo son investigadores, doctorandos, profesionales del urbanismo y responsables políticos interesados en la materia. El lugar —el campus universitario con auditorio principal, salas paralelas y espacios de pósters— ofrece infraestructura adecuada pero requiere adaptación para acreditaciones, coffee breaks y networking. Los recursos incluyen comité organizador y científico, coordinadores de sala, técnicos audiovisuales, intérpretes de traducción simultánea, personal de registro y servicio de catering para pausas. La comunicación se despliega mediante web del congreso con programa y bios de ponentes, convocatoria a universidades y centros de investigación, publicación de libro de resúmenes y cobertura en redes académicas. Los riesgos incluyen baja inscripción, cancelaciones de ponentes clave, problemas técnicos en presentaciones, barreras idiomáticas y desajustes entre sesiones paralelas. La profesionalidad se mide en la fluidez académica y la calidad del intercambio intelectual.',
      'Si comparamos los tres casos, emergen patrones comunes y diferencias reveladoras. Los tres tienen objetivos claros, público definido, lugar seleccionado, recursos coordinados, comunicación planificada y riesgos anticipables. Sin embargo, la escala de recursos, la complejidad logística, el peso del protocolo y la forma de medir el éxito varían enormemente. La boda mide su éxito en emoción y satisfacción de los novios; el festival, en asistencia, seguridad y retorno económico; el congreso, en calidad científica y generación de redes. El analista profesional no aplica el mismo criterio de evaluación a los tres, pero sí utiliza la misma estructura de análisis.',
    ],
    keyIdeas: [
      'Boda: objetivo afectivo, público cercano, riesgos emocionales y meteorológicos, escala media.',
      'Festival: objetivo cultural-económico, público masivo, riesgos de seguridad y logística, escala alta.',
      'Congreso: objetivo académico, público especializado, riesgos de contenido y coordinación, escala media-alta.',
      'Los tres comparten estructura de análisis pero difieren en escala, riesgos y criterios de éxito.',
    ],
    practicalTips: [
      'Al analizar un evento real, utilice la misma estructura: objetivo, público, lugar, recursos, comunicación, riesgos.',
      'No juzgue todos los eventos con el mismo criterio de éxito: cada tipología tiene sus propias métricas.',
    ],
    remember: [
      'Los tres casos demuestran que la estructura profesional es universal, aunque la escala y los matices varíen.',
      'Identificar riesgos es tan importante como identificar recursos: todo evento tiene puntos vulnerables.',
    ],
    summary: [
      'Tres casos comentados: boda (social), festival musical (cultural) y congreso universitario (académico).',
      'Cada caso analizado con objetivo, público, lugar, recursos, comunicación y riesgos.',
      'La estructura de análisis es común; los criterios de éxito varían según la tipología.',
    ],
  },

  [`${BASE}/8-actividad-guiada`]: {
    toc: [
      { id: 'introduccion', title: 'Aprendiendo a observar' },
      { id: 'metodo', title: 'Método de análisis paso a paso' },
      { id: 'ficha', title: 'Ficha de observación profesional' },
      { id: 'consejos', title: 'Consejos para la observación' },
    ],
    introduction:
      'Hemos recorrido la teoría, las características, las tipologías, los elementos y las fases. Ahora es el momento de entrenar la mirada. Esta actividad guiada le enseñará a observar eventos como lo haría un profesional del sector: no como espectador pasivo que solo disfruta o sufre la experiencia, sino como analista que identifica decisiones organizativas, detecta coherencias e incoherencias y formula juicios fundamentados. El título de la actividad —«Aprendiendo a observar eventos como un profesional»— resume nuestra intención.',
    development: [
      'El primer paso para analizar un evento es elegir bien qué evento observar. Idealmente, debería tratarse de un evento al que pueda asistir presencialmente o del que disponga de información suficiente a través de su web oficial, redes sociales, programas de mano, cobertura mediática o testimonios de asistentes. Evite quedarse en la superficie: un cartel atractivo no dice nada sobre la calidad de la organización; un evento discreto en su comunicación puede estar impecablemente planificado.',
      'El segundo paso es preparar su ficha de observación antes de asistir o comenzar la investigación. La ficha es su herramienta de trabajo: un documento con preguntas concretas que le obliga a mirar sistemáticamente y no dejarse llevar solo por impresiones subjetivas. Sin ficha, tendemos a recordar lo emocionalmente impactante —la música, un discurso, un fallo visible— y olvidamos aspectos igualmente reveladores —la señalética, la gestión de colas, la coherencia entre comunicación previa y experiencia real.',
      'El tercer paso es observar durante el evento —o reconstruir la observación a partir de fuentes— con atención distribuida. No se concentre solo en el escenario principal: mire los márgenes, los espacios de servicio, la interacción del personal con los asistentes, la señalética, los tiempos de espera, la limpieza, la accesibilidad. Los detalles marginales suelen ser los que revelan la calidad organizativa real.',
      'El cuarto paso es registrar sus observaciones con inmediatez. Apunte datos concretos: horas, números aproximados de asistentes, nombres de patrocinadores visibles, incidencias observadas, aspectos positivos destacables. Las impresiones generales —«estuvo bien» o «fue un desastre»— no son análisis profesionales; los datos y las observaciones específicas sí lo son.',
      'El quinto paso es formular juicios fundamentados. Una vez recogida la información, responda a las preguntas de la ficha con argumentos basados en lo observado, no en prejuicios. Si considera que la comunicación fue deficiente, indique por qué: ¿faltaba información? ¿era contradictoria? ¿no llegó al público adecuado? Si valora positivamente la organización, señale evidencias concretas: puntualidad, amabilidad del personal, coherencia estética, fluidez logística.',
      'A continuación encontrará la ficha de observación profesional que deberá completar. Puede copiarla en su cuaderno, en un documento digital o utilizarla como plantilla para la práctica principal del apartado 10.',
    ],
    keyIdeas: [
      'Nombre del evento: identificación completa con fecha y edición si aplica.',
      'Tipo de evento: clasificación según las siete familias tipológicas estudiadas.',
      'Lugar: espacio físico, ciudad, características del venue.',
      'Fecha: día y horario de celebración.',
      'Público objetivo: ¿a quién se dirige? ¿Quién asiste realmente?',
      'Organizadores: promotor, empresa, institución o asociación responsable.',
      'Objetivos aparentes: ¿qué parece querer conseguir el evento?',
      'Actividades desarrolladas: programa, formato, contenidos principales.',
      'Recursos utilizados: humanos, materiales, tecnológicos, proveedores visibles.',
      'Elementos de comunicación detectados: invitaciones, redes, señalética, merchandising.',
      'Patrocinadores: marcas o instituciones que apoyan el evento.',
      'Aspectos positivos: tres evidencias concretas de buena organización.',
      'Aspectos mejorables: tres puntos débiles o errores detectados con argumentación.',
    ],
    practicalTips: [
      'Paso 1: Elija un evento con información accesible (web, redes, prensa o asistencia directa).',
      'Paso 2: Prepare la ficha de observación antes de comenzar.',
      'Paso 3: Observe con atención distribuida —no solo el foco principal—.',
      'Paso 4: Registre datos concretos con inmediatez, no solo impresiones.',
      'Paso 5: Formule juicios fundamentados con evidencias de lo observado.',
    ],
    remember: [
      'La ficha de observación transforma impresiones subjetivas en análisis profesional.',
      'Los detalles marginales —señalética, colas, personal— revelan la calidad organizativa real.',
      'Esta actividad prepara directamente la práctica principal del apartado 10.',
    ],
    summary: [
      'Actividad guiada en cinco pasos para observar eventos con mirada profesional.',
      'Ficha de observación con trece campos de análisis sistemático.',
      'Preparación directa para la práctica de investigación del apartado 10.',
    ],
  },

  [`${BASE}/9-practica-principal`]: {
    toc: [
      { id: 'introduccion', title: 'Convertirse en analista de eventos' },
      { id: 'practica', title: 'Investigación de cuatro eventos' },
      { id: 'entregable', title: 'Entregable final' },
      { id: 'reflexion', title: 'Reflexión final' },
      { id: 'cierre', title: 'Lo que debe recordar un profesional' },
    ],
    introduction:
      'Hemos llegado al ejercicio integrador del Punto Cero. Si los apartados anteriores le han proporcionado el marco conceptual, esta práctica principal le convertirá en analista de eventos. No basta con comprender la teoría: la organización de eventos es una disciplina aplicada que se aprende investigando, observando y formulando juicios sobre eventos reales. La actividad que le proponemos —«Investigación y análisis de eventos reales»— es exigente, pero es también la que más valor aportará a su formación.',
    development: [
      'Su tarea consiste en localizar y estudiar cuatro eventos reales, uno de cada tipología indicada: un evento social, un evento cultural, un evento corporativo y un evento deportivo. Pueden ser eventos a los que haya asistido personalmente o eventos que investigue a través de fuentes fiables: webs oficiales, redes sociales del organizador, páginas de ayuntamientos, universidades, ferias, festivales, congresos o asociaciones. La única condición es que sean eventos reales y verificables, no inventados ni hipotéticos.',
      'Para cada uno de los cuatro eventos deberá completar una ficha profesional de análisis que incluya: nombre completo del evento, tipología, público objetivo y público real si es posible determinarlo, objetivos aparentes, lugar de celebración, estrategia de comunicación observada, actividades o programa desarrollado, recursos visibles (humanos, materiales, patrocinadores), patrocinadores o entidades colaboradoras identificadas y, fundamentalmente, posibles mejoras que usted propondría como organizador profesional. No se limite a describir: analice, compare, critique con fundamento y proponga.',
      'Las fuentes de investigación son variadas y combinarlas enriquece el análisis. La web oficial le proporcionará información institucional: objetivos declarados, programa, patrocinadores, datos logísticos. Las redes sociales —Instagram, Facebook, LinkedIn, X/Twitter— revelan la estrategia de comunicación, el tono, la interacción con el público y la valoración espontánea de asistentes. Los sitios de ayuntamientos y universidades documentan eventos institucionales y académicos. Las páginas de ferias y festivales ofrecen datos sobre escala, programa y patrocinadores. Las asociaciones publican eventos solidarios y comunitarios. Cuanto más diversas sean sus fuentes, más completo y matizado será su análisis.',
      'El entregable final debe presentarse como un informe profesional estructurado que incluya cinco secciones. Primera: portada con su nombre, la asignatura o módulo, la fecha de entrega y el título «Investigación y análisis de eventos reales — Punto Cero». Segunda: introducción en la que explique el objetivo de la investigación, el método utilizado y los criterios de análisis aplicados (los estudiados en esta lección). Tercera: análisis individual de cada uno de los cuatro eventos con la ficha profesional completada y un comentario narrativo que vaya más allá de rellenar casillas. Cuarta: comparativa final en la que contraste los cuatro eventos según criterios comunes —objetivos, público, comunicación, recursos, organización aparente—. Quinta: conclusiones personales en las que sintetice sus aprendizajes y reflexione críticamente sobre el sector.',
      'Para facilitarle la elaboración del informe, ponemos a su disposición una plantilla descargable en formato profesional. Puede acceder a ella en la sección de recursos de esta página, abrirla en su navegador, completarla y exportarla a PDF mediante la función de impresión. La plantilla incluye la estructura completa del informe con espacios para cada sección y cada ficha de evento.',
    ],
    keyIdeas: [
      '¿Qué tienen en común todos los eventos analizados? Busque patrones: objetivos, público, planificación, comunicación, recursos.',
      '¿Qué diferencias ha encontrado? Analice cómo la tipología condiciona las decisiones organizativas.',
      '¿Cuál le pareció mejor organizado? Justifique su respuesta con evidencias concretas, no con preferencias personales.',
      '¿Qué elementos son imprescindibles en cualquier evento? Reflexione sobre los diez elementos estudiados en el apartado 5.',
      '¿Qué errores detectó? Identifique fallos de comunicación, logística, coherencia o experiencia del asistente.',
      '¿Qué aprendizajes aplicaría en su propio evento? Traslace los hallazgos a un hipotético proyecto propio.',
    ],
    practicalTips: [
      'Descargue la plantilla del informe: /templates/punto-cero/informe-analisis-eventos.html — ábrala, complétela y exporte a PDF con Ctrl+P.',
      'Dedique al menos 2-3 horas a cada evento: la investigación superficial produce análisis superficiales.',
      'Contraste siempre al menos dos fuentes de información para cada evento.',
      'En la comparativa final, utilice una tabla o un texto narrativo que contraste los cuatro eventos según los mismos criterios.',
      'En las conclusiones personales, vaya más allá del resumen: reflexione sobre qué tipo de organizador quiere ser.',
    ],
    remember: [
      'Un evento es una acción planificada con objetivos, público, espacio, tiempo y experiencia diseñada.',
      'Todo evento tiene un propósito que articula objetivo, público, lugar, fecha, experiencia y comunicación.',
      'Las ocho características —temporalidad, planificación, organización, comunicación, experiencia, recursos humanos, recursos materiales y presupuesto— están siempre presentes.',
      'Las siete tipologías —social, corporativo, institucional, cultural, deportivo, solidario, académico— ayudan a clasificar y anticipar necesidades.',
      'Los diez elementos —organizador, objetivos, público, programa, espacio, recursos humanos, proveedores, comunicación, presupuesto y evaluación— forman un sistema integrado.',
      'Todo evento atraviesa tres fases: planificación, ejecución y evaluación/cierre.',
      'Analizar eventos reales con ficha profesional es la mejor forma de aprender organización.',
      'La mirada del organizador ve lo que el asistente no ve: coherencias, incoherencias, riesgos y oportunidades.',
      'La evaluación y la reflexión crítica transforman cada evento observado en aprendizaje profesional.',
      'Este Punto Cero es la base sobre la que se construirá todo su recorrido en el manual de Organización de Eventos.',
    ],
    summary: [
      'Práctica principal: investigar y analizar cuatro eventos reales (social, cultural, corporativo, deportivo).',
      'Entregable: informe profesional con portada, introducción, análisis, comparativa y conclusiones.',
      'Plantilla descargable disponible en /templates/punto-cero/informe-analisis-eventos.html.',
      'Reflexión final y checklist de diez ideas clave para cerrar el Punto Cero.',
    ],
  },

  ...difusionContent,
};
