import type { ContentBlock, ManualPageContent } from '../../types/manual-content';

const M3 = 'modulo-3';
const S31 = `${M3}/3-1-definicion-y-desarrollo-de-los-principales-eventos`;
const S32 = `${M3}/3-2-identidad-grafica-de-los-eventos`;

function page(toc: { id: string; title: string }[], blocks: ContentBlock[]): ManualPageContent {
  return { toc, blocks };
}

export const modulo3Content: Record<string, ManualPageContent> = {
  [M3]: page(
    [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'mapa-conceptual', title: 'Mapa conceptual' },
      { id: 'puntos-clave', title: 'Puntos clave' },
    ],
    [
      {
        type: 'callout',
        variant: 'intro',
        title: 'Introducción',
        blocks: [
          {
            type: 'paragraph',
            text: 'Los principales eventos de una empresa se pueden diferenciar en eventos internos o externos. Los eventos internos están destinados a público directamente relacionado con el funcionamiento de la empresa. Su objetivo es la comunicación de valores, informar sobre cambios o motivar a sus trabajadores.',
          },
          {
            type: 'paragraph',
            text: 'Por otro lado, los eventos externos están destinados a clientes, proveedores y medios de comunicación entre otros. Su objetivo puede ser darse a conocer, premiar y fidelizar clientes potenciales o comunicar imagen.',
          },
          { type: 'heading', level: 3, id: 'formatos-eventos', text: 'Los principales formatos de eventos son:' },
          {
            type: 'paragraph',
            text: 'Las reuniones: consiste en grupos de trabajo donde intervienen dos o más personas y sirven para transmitir información o tratar los desafíos y las oportunidades a los que se enfrenta la compañía. En función de los asistentes las reuniones pueden considerarse como eventos internos o externos. Lo más conveniente es desarrollar una agenda de temas que se trataran a lo largo de la reunión.',
          },
          {
            type: 'paragraph',
            text: 'Team building: Se consideran como eventos internos, ya que su objetivo es motivar o formar grupos de trabajo dentro de una empresa. Generalmente son actividades a las que asisten grupos reducidos de personas para que cada asistente tenga atención personalizada. Las iniciativas de team building son muy variadas y pueden consistir en actividades deportivas, gastronómicas, lúdicas y, en general, todas aquellas que fomenten la participación.',
          },
          {
            type: 'paragraph',
            text: 'La tendencia actual en este tipo de eventos corporativos es apostar por actividades encaminadas a concienciar sobre la importancia de la sostenibilidad y el cuidado del medio ambiente.',
          },
          {
            type: 'paragraph',
            text: 'Juntas generales de accionistas: Su objetivo es comunicar asuntos relevantes a los accionistas de la empresa y elegir al Consejo de Administración. Son eventos internos y pueden desarrollarse con un tono alegre o más sobrio, en función de la cultura corporativa.',
          },
          {
            type: 'paragraph',
            text: 'Reuniones directivas: Donde se reúne el Consejo de Administración de una firma y en ellas se discuten la visión de la empresa, sus objetivos y sus estrategias.',
          },
          {
            type: 'paragraph',
            text: 'Seminarios: Eventos externos que tienen una función principalmente educativa y normalmente están enfocados a grupos reducidos de personas. Uno de los aspectos más importantes es la interacción, por lo que los asistentes suelen tener la oportunidad de lanzar preguntas a los oradores.',
          },
        ],
      },
      {
        type: 'image',
        alt: 'Mapa conceptual del Capítulo 3',
        description:
          'Mapa conceptual de la unidad de aprendizaje «Capítulo 3: Definición y desarrollo de los principales eventos de una organización e identidad gráfica de los eventos». Rama principal 1: Definición y desarrollo de los principales eventos de una organización (desayunos, comidas y cenas de empresa; visitas a instalaciones: clientes, VIPs y autoridades; reuniones de alto nivel; inauguraciones; presentación de clientes; actos homenaje; aniversarios; juntas generales y juntas accionistas; viajes de incentivo; convenciones internas; participación en ferias; organización y participación en congresos; patrocinio; road show; premios; otros actos relevantes: primera piedra, libro de honor, firmas de acuerdos y convenios, cócteles y receptores). Rama principal 2: Identidad gráfica de los eventos (introducción a la identidad corporativa: cultura corporativa, imagen corporativa e identidad gráfica; uso de los elementos de identidad gráfica en los distintos tipos de eventos).',
      },
      {
        type: 'callout',
        variant: 'key-points',
        title: 'Puntos clave',
        blocks: [
          {
            type: 'list',
            items: [
              'En este capítulo se verá la definición y desarrollo de los principales eventos de una organización e identidad gráfica de los eventos, se verá los principales formatos de eventos.',
              'Los desayunos, comidas y cenas de empresas, se realizan cuando una empresa quiere ofrecer algún tipo de reunión informal, son una buena oportunidad para estrechar lazos entre compañeros de trabajos.',
              'Las visitas institucionales se entienden como aquellas que realicen distintas autoridades que acuden a una empresa para conocer la entidad o para asistir a algún tipo de acto, por ello se debe tener en cuenta algunos aspectos para que la visita sea un éxito, como es el protocolo de actuación, invitados y confirmaciones.',
              'Las reuniones de alto nivel constituyen un punto de encuentro entre los cargos más alto de una empresa la inauguración es un evento que realiza con frecuencia en muchas culturas y que tiene como objetivo celebrar el inicio o la apertura de algo en especial.',
              'Las presentaciones a cliente son el resultado de un gran trabajo previo y es el momento de que todo ese trabajo se traduzca en un beneficio, una venta, el cierre de un proyecto, respondiendo una serie de preguntas: objetivo de la presentación, el público y el enfoque.',
              'Los actos de homenaje son eventos o unas acciones que se lleva a cabo en honor de un acontecimiento o de un apersona. Los homenajes pueden tener múltiples motivaciones y desarrollarse de distintas maneras.',
              'Las juntas generales y juntas de accionistas son conocidas como asamblea general de socios o asamblea de accionistas, es un órgano de administración y fiscalización. La distinción más importante entre junta ordinaria y junta extraordinaria.',
              'Viajes de incentivo son viajes que consisten en ofrecer a los trabajadores una gratificación en forma de recompensa por haber conseguido determinados objetivos se verá los beneficios de estos.',
              'Se verá distintos actos que tienen gran importancia dentro de la sociedad y que seguramente se desconocía de sus existencias, como, por ejemplo, las convenciones internas participación en ferias, organización y participación en congresos y road show, por otro lado, se verá la importancia que tiene el patrocinio y la entrega de premios en estos.',
              'Se explicará otros tipos de actos como son los actos de primera piedra, libros de honor, firmas de acuerdos, convenios, cocteles y receptores.',
              'Identidad gráfica de los eventos trata la imagen a la hora de lanzar o hacer crecer un proyecto. La identidad es un conjunto de parámetros que define el aspecto visual de una marca.',
              'La identidad corporativa es la forma en la que una organización se comunica y se proyecta con su propósito y propuesta. La cultura corporativa es una clave de la organización y sus estrategias, esta se puede definir en cinco puntos, que se verán detalladamente. La imagen corporativa, es el conjunto de actitudes creencias y percepciones que tienen los públicos sobre una empresa o marca. La identidad gráfica es un conjunto de parámetros que define el aspecto visual de una marca.',
              'Se abordará los elementos básicos de comunicación a través de la imagen: color, forma, tipología, composición, se verá cada uno detalladamente para conocer cuáles son sus funciones dentro de la elaboración de los eventos.',
              'Los elementos básicos de la imagen de marca: símbolo (logosimbolo), logotipo, marca, se verá cada uno detalladamente para conocer más sobre sus funciones.',
              'Uso de los elementos de identidad grafica en los distintos tipos de eventos, se tendrá en cuenta la imagen de la empresa y del evento, papelería, merchandising y regalos de empresa, señalética y presentaciones y videos interactivos.',
            ],
          },
        ],
      },
    ]
  ),

  [S31]: page(
    [
      { id: 'definicion-desarrollo', title: 'Definición y desarrollo de los principales eventos de una organización' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'definicion-desarrollo',
        text: '1. Definición y desarrollo de los principales eventos de una organización',
      },
      {
        type: 'paragraph',
        text: 'Precisamente, para fomentar la interacción de los asistentes, puedes incluir actividades que ayuden a romper el hielo durante las cuales los participantes se presenten.',
      },
      {
        type: 'paragraph',
        text: 'Dentro de estas reuniones pueden organizarse workshops en los que los asistentes puedan aclarar las dudas que les vayan surgiendo',
      },
      {
        type: 'paragraph',
        text: 'Las conferencias: Son, probablemente, unos de los eventos externos a los que acuden un mayor número de personas. En líneas generales, son reuniones de profesionales de un sector determinado o de personas con un interés común. Una buena táctica es promocionar la conferencia y a los asistentes a través de las redes sociales. Además, los invitados pueden responder preguntas que hayan quedado pendientes a través de Twitter.',
      },
      {
        type: 'paragraph',
        text: 'Convenciones: Vienen a ser como las conferencias, pero suelen durar más tiempo. Se celebran en salas pequeñas, generalmente situadas en hoteles.',
      },
      {
        type: 'paragraph',
        text: 'Ruedas de prensa: Son uno de los eventos externos más populares, porque están específicamente dirigidos a los medios de comunicación. Sus objetivos son muy diversos, como, por ejemplo, dar a conocer los resultados y los objetivos de una compañía, presentar un informe o anunciar nuevos productos o servicios.',
      },
      {
        type: 'paragraph',
        text: 'Durante las ruedas de prensa, uno o varios representantes de la lideran la conferencia de prensa y responden a las preguntas de los medios de comunicación. En función de los objetivos, también pueden acudir expertos o autoridades en la materia, que no pertenezcan a la compañía. Es conveniente entregar a los asistentes un press kit o carpeta que contiene una nota de prensa e información de apoyo, fotos y vídeos.',
      },
      {
        type: 'paragraph',
        text: 'Lanzamientos: Son actos de presentación de un nuevo producto o una nueva empresa en los que se dan cita medios de comunicación y personalidades invitadas.',
      },
      {
        type: 'paragraph',
        text: 'Dentro de estos eventos se pueden incluir las inauguraciones, en las que se hace un recorrido por las instalaciones de la empresa y se aprovecha la ocasión para hacerse autobombo.',
      },
      {
        type: 'paragraph',
        text: 'Desayunos de trabajo, almuerzos de trabajo, cenas de gala, jornadas divulgativas y entregas de premios son otros de los tipos de eventos de empresa más comunes.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre los desayunos de trabajos y como organizarlos: https://www.protocolo.org/miscelaneo/videos/desayuno-de-trabajo.html',
          },
        ],
      },
    ]
  ),

  [`${S31}/3-1-1-desayunos-comidas-y-cenas-de-empresa`]: page(
    [{ id: 'desayunos-comidas-cenas', title: 'Desayunos, comidas y cenas de empresa' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'desayunos-comidas-cenas',
        text: '1.1 Desayunos, comidas y cenas de empresa',
      },
      {
        type: 'paragraph',
        text: 'El desayuno de trabajo es un acto cada vez más habitual. Cuando una empresa quiere ofrecer algún tipo de reunión informal con medios de comunicación o con algún otro tipo de asistentes empresarios, empleados, estudiantes organiza un desayuno de trabajo en sus instalaciones o fuera de ellas en un salón de hotel, por ejemplo.',
      },
      {
        type: 'paragraph',
        text: 'La duración de un desayuno de este tipo no debería superar los cuarenta o cincuenta minutos.',
      },
      {
        type: 'paragraph',
        text: 'Las comidas y cenas de empresas son una buena oportunidad para estrechar lazos entre compañeros de trabajo. Esto es algo que se lleva haciendo durante mucho tiempo, son muchos los motivos por los cual se pueden celebrar comidas y cenas de empresas, celebraciones, aniversarios, navidades, incentivos, fechas señaladas.',
      },
      {
        type: 'paragraph',
        text: 'Algunos de sus beneficios son, aumento de motivación, reconocimiento para los empleados, aumento de productividad, aumento de pertenencia al equipo…',
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question: '¿Cuánto debe durar un desayuno informal de empresa?',
        options: ['a. De 40 a 50 minutos', 'b. De 30 a 40 minutos', 'c. De 40 a 60 minutos'],
        answer: 'a. De 40 a 50 minutos',
      },
    ]
  ),

  [`${S31}/3-1-2-visitas-a-las-instalaciones-de-la-organizacion`]: page(
    [
      { id: 'visitas-instalaciones', title: 'Visitas a las instalaciones de la organización' },
      { id: 'aspectos-visita', title: 'Aspectos a tener en cuenta' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'visitas-instalaciones',
        text: '1.2 Visitas a las instalaciones de la organización: clientes, VIP\'S y autoridades',
      },
      {
        type: 'paragraph',
        text: 'En cualquier empresa se producen visitas, ya sean de negocios, institucionales o visitas de promotores.',
      },
      {
        type: 'paragraph',
        text: 'Las visitas institucionales se entienden como aquellas que realicen distintas autoridades que acuden a una empresa para conocer la entidad o para asistir a algún tipo de acto. Fuera de este ámbito el resto de visitas se considerarán de trabajo.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'aspectos-visita',
        text: 'Los aspectos a tener en cuenta en las visitas:',
      },
      {
        type: 'list',
        items: [
          'Protocolo de actuación: Tipo de visita, motivo, número de asistentes y duración',
          'Invitados: Elaborar una lista de invitados y enviar una invitación en la que se indique la fecha, duración y el motivo de la visita.',
          'Confirmaciones: Los invitados deben confirmar días antes su asistencia y así se podrá realizar un listado definitivo.',
        ],
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          { type: 'heading', level: 4, id: 'aspectos-recuerde', text: 'Aspectos a tener en cuenta en cuanto a las visitas' },
          {
            type: 'list',
            items: ['Protocolo de actuación', 'Invitados', 'Confirmaciones'],
          },
        ],
      },
    ]
  ),

  [`${S31}/3-1-3-reuniones-de-alto-nivel`]: page(
    [{ id: 'reuniones-alto-nivel', title: 'Reuniones de alto nivel' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'reuniones-alto-nivel',
        text: '1.3 Reuniones de alto nivel',
      },
      {
        type: 'paragraph',
        text: 'En las reuniones de alto nivel se constituyen un punto de encuentro entre los cargos más altos de una empresa ya sea para tomar decisiones, solucionar conflictos o llegar a acuerdos o como medio de relación y de intercambio de ideas entre ellos.',
      },
      {
        type: 'paragraph',
        text: 'Las reuniones facilitan la consecución de objetivos dentro de la empresa al coordinar objetivos. También la prevención y el control de todo lo referente con la empresa, prestando atención a los problemas de desarrollo, repercusiones sociales y económicas.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, encontrará un enlace en el cual podrá ampliar información sobre los tipos de reuniones: https://spanish-presidency.consilium.europa.eu/es/noticias/reuniones-formales-informales-ue/',
          },
        ],
      },
    ]
  ),

  [`${S31}/3-1-4-inauguraciones`]: page(
    [{ id: 'inauguraciones', title: 'Inauguraciones' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'inauguraciones',
        text: '1.4 Inauguraciones',
      },
      {
        type: 'paragraph',
        text: 'El término inauguración es un evento que se realiza con frecuencia en muchas culturas y que tiene como objeto celebrar el inicio o la apertura de algo en especial, puede ser, por ejemplo, la apertura de un edificio, de un local comercial, un monumento, de un hospital, escuela.',
      },
      {
        type: 'paragraph',
        text: 'En relación a la organización, una inauguración se debe afrontar como un evento que convoca la empresa. Lo importante en este tipo de actos es que todo el público se entere de lo que se va a inaugurar y de lo que ello supone tanto para la organización como para sus públicos objetivos, clientes, persona.',
      },
      {
        type: 'image',
        alt: 'Imagen de una inauguración',
        description: 'Imagen de una inauguración.',
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'El término inauguración es un evento que se realiza con frecuencia en muchas culturas y que tiene como objeto celebrar el inicio o la apertura de algo en especial, puede ser, por ejemplo, la apertura de un edificio, de un local comercial, un monumento, de un hospital, escuela.',
        options: ['a. Verdadero', 'b. Falso'],
        answer: 'a. Verdadero',
      },
    ]
  ),

  [`${S31}/3-1-5-presentacion-a-clientes`]: page(
    [
      { id: 'presentacion-clientes', title: 'Presentación a clientes' },
      { id: 'aspectos-presentacion', title: 'Aspectos a tener en cuenta' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'presentacion-clientes',
        text: '1.5 Presentación a clientes',
      },
      {
        type: 'paragraph',
        text: 'Las presentaciones a cliente son el resultado de un gran trabajo previo y es el momento de que todo ese trabajo se traduzca en un beneficio, una venta, el cierre de un proyecto.',
      },
      {
        type: 'paragraph',
        text: 'Por eso es importante tener una buena presentación y trabajarla también a nivel personal o de equipo para el momento de la reunión.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'aspectos-presentacion',
        text: 'Aspectos que hay que plantearse antes de la presentación.',
      },
      {
        type: 'paragraph',
        text: 'Antes de lanzarte a realizar una presentación hay que pararse a pensar y responder a una serie de preguntas:',
      },
      {
        type: 'list',
        items: [
          'Objetivo de la presentación: Es importante para empezar a trabajar la reunión. Dependerá mucho si el objetivo es vender un producto o servicio, en las que debe ir información concreta, o si es una reunión de presentación de empresa donde se tiene que mostrar hitos relevantes. En ambas es importante un buen diseño, extensión breve y dinamismo. Lo importante es transmitir profesionalidad, credibilidad y confianza.',
          'El público: Si es posible, se deberá conocer o saber quiénes van a estar presentes en la reunión. Es importante para poder adaptar la presentación, el lenguaje y la información. En función del perfil del público se sabrá si se puede ser más analíticos, creativos o tendremos que equilibrar la presentación para captar la atención de todos ellos.',
          'El enfoque: una vez se conozca los detalles de los dos puntos anteriores se tendrá una idea mucho más elaborada del tipo de presentación se debe hacer. Mejor una presentación en PowerPoint, se debe apoyar en diseños adicionales, llevar prueba de producto, representar una experiencia…',
        ],
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          { type: 'heading', level: 4, id: 'aspectos-presentacion-recuerde', text: 'Aspectos a tener en cuenta para realizar una presentación' },
          {
            type: 'list',
            items: ['Objetivo de la presentación', 'El público', 'El enfoque'],
          },
        ],
      },
    ]
  ),

  [`${S31}/3-1-6-actos-homenaje`]: page(
    [{ id: 'actos-homenaje', title: 'Actos homenaje' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'actos-homenaje',
        text: '1.6 Actos homenaje',
      },
      {
        type: 'paragraph',
        text: 'Un homenaje es un evento o una acción que se lleva a cabo en honor de un acontecimiento o de una persona. En este evento la persona homenajeada se lleva un premio.',
      },
      {
        type: 'paragraph',
        text: 'Los homenajes pueden tener múltiples motivaciones y desarrollarse de distintas maneras. En ocasiones son celebraciones que se dedican a algo o a alguien a modo de reconocimiento o de premiación.',
      },
      { type: 'heading', level: 3, id: 'sinonimos-homenaje', text: 'Los sinónimos de homenaje son:' },
      {
        type: 'list',
        items: [
          'Reconocimiento: Reconocer o agradecer un favor o una acción recibida.',
          'Distinción: Acción y efecto de distinguir o distinguirse. Diferencia por la cual una cosa no es otra, o no es semejante a otra.',
          'Exaltación: Realzar el mérito o circunstancias de alguien.',
          'Honores: Manifestación pública de respeto, admiración y estima que, siguiendo unas pautas, se ofrece a una persona en razón de su cargo, su dignidad.',
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question: '¿Cuáles son los sinónimos de homenaje?',
        options: ['a. Ceremonia', 'b. Evento', 'c. Acto', 'd. Reconocimiento', 'e. Exaltación', 'f. Honores'],
        answer: 'd. Reconocimiento, e. Exaltación, f. Honores',
      },
    ]
  ),

  [`${S31}/3-1-7-aniversarios`]: page(
    [{ id: 'aniversarios', title: 'Aniversarios' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'aniversarios',
        text: '1.7 Aniversarios',
      },
      {
        type: 'paragraph',
        text: 'El aniversario es el día del año en que se cumplen años de un acontecimiento y este es conmemorado.',
      },
      {
        type: 'paragraph',
        text: 'El aniversario de empresa es un buen momento para celebrar y aprovechar para crear un evento especial con los empleados. Se puede hacer reuniones a lo largo de todo el año, pero no es lo mismo hacer una reunión de trabajo que asignar una fecha para celebrar.',
      },
      {
        type: 'paragraph',
        text: 'Muchos países del mundo celebran aniversarios nacionales, que pueden referirse al Día de la Independencia de la nación o la adopción de una nueva constitución o forma de gobierno.',
      },
    ]
  ),

  [`${S31}/3-1-8-juntas-generales-y-juntas-de-accionistas`]: page(
    [
      { id: 'juntas-generales', title: 'Juntas generales y juntas de accionistas' },
      { id: 'junta-ordinaria', title: 'Junta ordinaria' },
      { id: 'junta-extraordinaria', title: 'Junta extraordinaria' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'juntas-generales',
        text: '1.8 Juntas generales y juntas de accionistas',
      },
      {
        type: 'paragraph',
        text: 'Estas juntas también son conocidas como asamblea general de socios o asambleas de accionistas, es un órgano de administración y fiscalización. Consiste en la reunión física de socios, generalmente convocada según las normas legales y estatutarias, para debatir y tomar acuerdos por mayoría sobre asuntos sociales propios de su competencia toman las decisiones claves sobre el funcionamiento de la sociedad.',
      },
      {
        type: 'paragraph',
        text: 'La distinción más importante entre juntas generales de socios es la junta ordinaria y la junta extraordinaria:',
      },
      {
        type: 'heading',
        level: 3,
        id: 'junta-ordinaria',
        text: 'Junta ordinaria',
      },
      {
        type: 'paragraph',
        text: 'La Junta Ordinaria es la Junta General de Socios donde se tienen que aprobar las cuentas anuales y la distribución del resultado. Además de lo anterior, se pueden tomar decisiones sobre otros acuerdos, siempre que se incluyan en los puntos del día. Es obligatoria y tiene que realizarse con carácter anual (es decir, una vez al año).',
      },
      {
        type: 'heading',
        level: 3,
        id: 'junta-extraordinaria',
        text: 'Junta extraordinaria',
      },
      {
        type: 'paragraph',
        text: 'la junta extraordinaria es toda aquella que no es ordinaria. Es decir, son Juntas extraordinarias todas aquellas donde se tomen decisiones distintas a la de la aprobación de las cuentas anuales y de la distribución de resultado. La celebración de juntas extraordinarias es voluntaria y pueden realizarse tantas como se desee a lo largo del año.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'En el siguiente enlace, podrá encontrar información detallada sobre las diferencias entre junta ordinaria y extraordinaria: https://vrpgestion.com/comunidades-de-propietarios-junta-ordinaria-vs-junta-extraordinaria-y-como-afectan-a-la-vida-comunitaria/',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          {
            type: 'paragraph',
            text: 'Los acuerdos tomados en la reunión serán incluidos en el acta de reuniones.',
          },
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Son juntas extraordinarias toda aquella donde se tomen decisiones distintas de la de la___________ de las____________ y de la___________.',
        options: [
          'a. Aprobación/ cuentas anuales/ distribución de resultado.',
          'b. Distribución de resultado/ aprobación/ cuentas anuales',
          'c. Cuentas anuales/ distribución de resultado/ aprobación',
        ],
        answer: 'a. Aprobación/ cuentas anuales/ distribución de resultado.',
      },
      {
        type: 'activity',
        title: 'Actividad de participación (FORO) «Investiga»',
        text: 'Realiza una búsqueda sobre las diferencias entre juntas ordinarias y juntas extraordinarias, y compártelas con tus compañeros/as en la actividad de foro.',
      },
    ]
  ),

  [`${S31}/3-1-9-viajes-de-incentivo`]: page(
    [{ id: 'viajes-incentivo', title: 'Viajes de incentivo' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'viajes-incentivo',
        text: '1.9 Viajes de incentivo',
      },
      {
        type: 'paragraph',
        text: 'Son viajes que consisten en ofrecer a los trabajadores una gratificación en forma de viaje como recompensa por haber conseguido determinados objetivos o por llevar a cabo un proyecto innovador.',
      },
      {
        type: 'paragraph',
        text: 'Este tipo de premio puede otorgarse de manera individual o colectiva. Cuando ocurre de forma grupal, generalmente se incluyen en el viaje actividades que, buscan fortalecer los vínculos de compañerismo y confianza entre los integrantes de un equipo.',
      },
      {
        type: 'paragraph',
        text: 'Por lo general, sobre todo cuando se trata de grupos grandes, lo usual es organizar los viajes de incentivos a destinos dentro del territorio nacional o a lugares no muy lejanos en el extranjero. La duración promedio de la travesía es de entre 3 y 5 días.',
      },
      { type: 'heading', level: 3, id: 'beneficios-viajes', text: 'Los beneficios de un viaje de incentivo son los siguientes:' },
      {
        type: 'list',
        items: [
          'Mejora y fortalece la relación entre colaboradores. Fomenta el trabajo en equipo y un clima laboral más participativo y cordial mediante el reforzamiento del compañerismo entre colegas.',
          'Genera mayor sentido de pertenencia a un grupo de trabajo en particular y a la empresa en general. La sensación de que la organización se preocupa por el individuo y lo reconoce genera un mayor vínculo del trabajador hacia la compañía.',
          'Ayuda a reducir el estrés al tiempo que cuida la felicidad de los empleados, ya que generalmente las vacaciones y el tiempo de descanso no son beneficios prioritarios que las empresas otorguen a sus colaboradores. Asimismo, el viaje de incentivos ayuda a recargar energías y mejorar la moral del equipo.',
          'Fomenta la igualdad laboral, ya que la convivencia puede establecerse sin tomar en cuenta los salarios o puestos en el trabajo.',
        ],
      },
      {
        type: 'paragraph',
        text: 'En definitiva, se trata de premiar a determinados empleados con un viaje como incentivo por el trabajo bien hecho.',
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          { type: 'heading', level: 4, id: 'beneficios-recuerde', text: 'Beneficios viajes de incentivo' },
          {
            type: 'list',
            items: [
              'Mejora y fortalece la relación entre colaboradores',
              'Genera mayor sentido de pertenencia a un grupo de trabajo en particular',
              'Fomenta la igualdad laboral',
            ],
          },
        ],
      },
      {
        type: 'activity',
        title: 'Actividad de participación (FORO) «Organización viajes de incentivos»',
        text: 'Busca información sobre cuál es el objetivo de un viaje de incentivos y como se organizan, y, compártelo con tus compañeros/as en el foro.',
      },
    ]
  ),

  [`${S31}/3-1-10-convenciones-internas`]: page(
    [{ id: 'convenciones-internas', title: 'Convenciones internas' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'convenciones-internas',
        text: '1.10 Convenciones internas',
      },
      {
        type: 'paragraph',
        text: 'Las convenciones son conjuntos de reglas, normas o criterios que son aceptados por un grupo social o empresa.',
      },
      {
        type: 'paragraph',
        text: 'Son personas que no solo se sienten identificadas con la marca, sino que han contribuido a posicionarla y a conducirla hacia donde está en ese momento determinado, por tanto, estas personas tienen interiorizadas la misión, visión y valores de la compañía. Los asistentes en este tipo de convenciones requieren de mensajes sobre el estado de la compañía, los objetivos alcanzados y futuros y el reconocimiento de aquellos trabajadores que han destacado ese año.',
      },
      {
        type: 'paragraph',
        text: 'Cierto tipo de convenciones pueden ser leyes. Las convenciones internas son estas leyes puestas por las empresas y el público de una convención son los trabajadores de esta.',
      },
    ]
  ),

  [`${S31}/3-1-11-participacion-en-ferias`]: page(
    [{ id: 'participacion-ferias', title: 'Participación en ferias' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'participacion-ferias',
        text: '1.11 Participación en ferias',
      },
      {
        type: 'paragraph',
        text: 'La participación en feria puede ser exponiendo algo o simplemente visitando, es una estrategia de marketing que ofrece diversos beneficios a la empresa. Esta participación supone una parte importante de recursos, por lo que hay que tener en cuenta que la participación sea rentable y exitosa.',
      },
      {
        type: 'paragraph',
        text: 'Exponer nuevos productos y servicios es el principal beneficio de asistir a las ferias para las empresas, el poder presentar sus productos en personas y poder venderlos.',
      },
      {
        type: 'image',
        alt: 'Imagen participación en ferias',
        description: 'Imagen participación en ferias.',
      },
    ]
  ),

  [`${S31}/3-1-12-organizacion-y-participacion-en-congresos`]: page(
    [{ id: 'congresos', title: 'Organización y participación en congresos' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'congresos',
        text: '1.12 Organización y participación en congresos',
      },
      {
        type: 'paragraph',
        text: 'Un congreso es una conferencia generalmente periódica en que los miembros de una asociación, cuerpo, organismos se reúnen para debatir cuestiones previamente fijadas.',
      },
      {
        type: 'paragraph',
        text: 'La organización de un congreso es una oportunidad comunicativa y requiere de una buena planificación, este tipo de evento reúnen un público muy exigente.',
      },
      {
        type: 'paragraph',
        text: 'La invitación para participar se extiende a todas las personas, empresas, organizaciones e instituciones que estén desarrollando ideas orientadas con el tema a tratar en el congreso.',
      },
      {
        type: 'paragraph',
        text: 'El congreso se ofrece como un espacio para dar a conocer esas elaboraciones, iniciativas, experiencias y propuestas para compartir reflexiones sobre ellas y analizar sus debilidades.',
      },
      {
        type: 'image',
        alt: 'Imagen de un congreso',
        description: 'Imagen de un congreso.',
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'En un congreso se exponen algo o simplemente se visita, es una estrategia de marketing que ofrece diversos beneficios a la empresa.',
        options: ['a. Verdadero', 'b. Falso'],
        answer: 'b. Falso',
      },
    ]
  ),

  [`${S31}/3-1-13-patrocinio`]: page(
    [{ id: 'patrocinio', title: 'Patrocinio' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'patrocinio',
        text: '1.13 Patrocinio',
      },
      {
        type: 'paragraph',
        text: 'Es un convenio entre una persona física o jurídica con el fin de que esté presente una marca o un producto que desea promover una empresa, la empresa patrocinadora. Por parte el patrocinado recibe una cantidad económica o en materiales la firma patrocinada.',
      },
      {
        type: 'paragraph',
        text: 'El patrocinio es una forma sutil de publicidad en donde la empresa busca que los clientes asocien su marca con alguna actividad o persona que represente valores o cualidades que atraigan a sus clientes. Estas actividades o personas suelen encontrarse fuera del ámbito de la actividad normal de la empresa. Por ejemplo, a algún evento de prestigio, un deportista admirado o la celebración de un acontecimiento relevante.',
      },
      {
        type: 'paragraph',
        text: 'La empresa patrocinadora ofrece a las personas u organizaciones relacionadas con la actividad de su interés entregarles una cierta cantidad de recursos siempre y cuando estas se comprometan a exponer y promover su marca. Así, por ejemplo, una empresa puede estar interesada en patrocinar a algún tenista famoso, pero a cambio le pide que en los partidos que juegue utilice ropa con el logotipo de su empresa. Otro ejemplo es cuando una empresa patrocina un evento deportivo siempre y cuando su marca se observe en las gradas, carteles, etc.',
      },
      {
        type: 'paragraph',
        text: 'El objetivo final del patrocinio es atraer clientes y aumentar las ventas.',
      },
    ]
  ),

  [`${S31}/3-1-14-road-show`]: page(
    [{ id: 'road-show', title: 'Road show' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'road-show',
        text: '1.14 Road show',
      },
      {
        type: 'paragraph',
        text: 'Es un evento itinerante que permite conseguir con mayor visibilidad las marcas a través de una acción de marketing. Que su fin es captar más clientes, una de las principales razones que las empresas están empleando estos eventos ambulantes es porque el público puede conocer la marca de forma cercana.',
      },
      {
        type: 'paragraph',
        text: 'El auge de este tipo de eventos es difícil de ignorar, ya que las ventajas que proporciona para una marca o un producto son increíbles. Conócelas a continuación:',
      },
      {
        type: 'list',
        items: [
          'Es una manera divertida de dar un mensaje al público.',
          'Crea la oportunidad de conectar con el público de forma directa.',
          'No se solicitan datos o acciones que las personas no quieran.',
          'La dinámica de acción es rápida, fluida y entretenida.',
          'Es una excelente forma de promocionar la marca en todas sus sedes.',
          'Se trata de una propuesta original y auténtica.',
          'Las personas que se acercan al evento realmente están interesadas en la marca.',
          'Ahorras dinero es costes de promoción.',
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'El roadshow es un convenio entre una persona física o jurídica con el fin de que esté presente una marca o un producto que desea promover una empresa, la empresa patrocinadora.',
        options: ['a. Verdadero', 'b. Falso'],
        answer: 'b. Falso',
      },
    ]
  ),

  [`${S31}/3-1-15-premios`]: page(
    [{ id: 'premios', title: 'Premios' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'premios',
        text: '1.15 Premios',
      },
      {
        type: 'paragraph',
        text: 'Los premios y distinciones en el ámbito empresarial sirven para dignificar la figura del empresario y destacar la labor que llevan a cabo las empresas, poniendo en valor su contribución al desarrollo social y económico de los territorios y sirviendo como referente para otros empresarios y para la sociedad en general. Los premios empresariales se han consolidado en toda una oportunidad para promocionarse como empresario, establecer una red de contactos y obtener un reconocimiento en el ecosistema económico.',
      },
      {
        type: 'paragraph',
        text: 'muchos de estos premios son galardones económicos que permiten al empresario o al emprendedor conseguir financiación para su empresa o idea. Este aporte económico puede ser determinante para materializar la idea o financiar una nueva línea de negocio, aunque en la mayor parte de los casos no se consigue más del 20 % de la financiación.',
      },
      {
        type: 'activity',
        title: 'Actividad de participación (FORO) «Diferencias»',
        text: 'Investiga las principales diferencias ente el roadshow y el patrocinio, y exponga las diferencias más relevantes en la actividad de foro con tus compañeros/as.',
      },
    ]
  ),

  [`${S31}/3-1-16-otros-actos-relevantes`]: page(
    [{ id: 'otros-actos', title: 'Otros actos relevantes' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'otros-actos',
        text: '1.16 Otros actos relevantes: actos de primera piedra, libro de honor, firmas de acuerdos y convenios, cócteles y receptores',
      },
      {
        type: 'paragraph',
        text: 'Otros tipos de actos son los actos de primera piedra, libros de honor, firmas de acuerdos, convenios, cocteles y receptores. A continuación, se explica un poco cada uno de ellos.',
      },
      {
        type: 'list',
        items: [
          'Acto de primera piedra: es un símbolo donde se escenifica el inicio de una nueva obra',
          'Libro de honor: es un libro donde se recoge la historia viva de una entidad o municipio, a través de personajes ilustres que lo visitan o de aquellas personas distinguidas con honores y distinciones reglamentadas.',
          'Firma de acuerdo: la firma de un convenio es el resultado final de una negociación previa que se ha conseguido acercar las posturas de las diferentes entidades.',
          'Convenio: es un acuerdo entre dos o más personas por el que se llegan a distintos pactos. Así, se firma un documento que recoge diversas medidas, de las cuales se han puesto de acuerdo las partes después de una negociación. Aunque el convenio pueda parecer un contrato existen ciertas diferencias.',
          'Coctel: el coctel empresarial se realiza con el fin de celebrar acontecimientos importantes inauguraciones, graduaciones o algún tipo de celebración Un coctel es un acto "de pie" en el que todos los invitados circulan libremente por las instalaciones. Este no dura más de dos horas.',
          'Receptores: es la persona a la que va dirigida la información, por lo que debe poseer la capacidad de interpretación de la misma, requiriéndole, para que la comunicación sea efectiva, participar de un mismo lenguaje que el emisor y le permita aprehender la información que le es transferida.',
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'El convenio es un acuerdo entro dos o más personas por el que se llegan a distintos pactos. Así, se firma un documento que recoge diversas medidas, de la cuales se han puesto de acuerdo las partes después de una negociación. Aunque el convenio pueda parecer un contrato existen ciertas diferencias.',
        options: ['a. Verdadero', 'b. Falso'],
        answer: 'a. Verdadero',
      },
    ]
  ),

  [S32]: page(
    [{ id: 'identidad-grafica', title: 'Identidad gráfica de los eventos' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'identidad-grafica',
        text: '2. Identidad gráfica de los eventos',
      },
      {
        type: 'paragraph',
        text: 'La imagen es importante a la hora de lanzar o hacer crecer un proyecto, pero no se sabe que existe una metodología para encontrar desarrollar este universo estético.',
      },
      {
        type: 'paragraph',
        text: 'La identidad es un conjunto de parámetros que define el aspecto visual de una marca. Cuando una empresa o un proyecto se pueden identificar fácilmente con logotipos, colores o tipografía es una identidad gratica.',
      },
    ]
  ),

  [`${S32}/3-2-1-introduccion-a-la-identidad-corporativa`]: page(
    [
      { id: 'identidad-corporativa', title: 'Introducción a la identidad corporativa' },
      { id: 'cultura-corporativa', title: 'Cultura corporativa' },
      { id: 'imagen-corporativa', title: 'Imagen corporativa' },
      { id: 'identidad-grafica-concepto', title: 'Identidad gráfica' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'identidad-corporativa',
        text: '2.1. Introducción a la identidad corporativa: conceptos de cultura corporativa, imagen corporativa e identidad gráfica',
      },
      {
        type: 'paragraph',
        text: 'La identidad corporativa es la forma en la que una organización se comunica y proyecta con su propósito y propuesta. Cuando se habla de identidad corporativa se refiere a la identidad visual de una empresa a la manifestación física de la marca corporativa. Ello incluye signos, cogido y logotipos que identifican a una empresa.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'cultura-corporativa',
        text: 'Cultura corporativa',
      },
      {
        type: 'paragraph',
        text: 'La cultura corporativa es una clave de la organización y sus estrategias. La cultura corporativa se puede definir en cinco puntos.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Asimilada: hay que hacerla tangible, esto implica definir, alinear y premiar comportamientos, proceso y prácticas.',
          'Duradera: Es un fruto de un proceso de transformación y de atracción de talento con actitud alineada a la organización.',
          'Global: Se debe aplicar a todos los miembros de la organización, desde el comité de dirección se debe estar vigente a las actitudes y comportamientos.',
          'Adaptada: Debe tenerse en cuenta de diversidad y definir los comportamientos adecuados de cada entorno.',
          'Compartida: el concepto implica la existencia del grupo, no pude ser una cultura individual, los valores comportamientos deben ser comunicados y experimentados por todos los miembros de la organización.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        id: 'imagen-corporativa',
        text: 'Imagen corporativa',
      },
      {
        type: 'paragraph',
        text: 'La imagen corporativa, es el conjunto de actitudes creencias y percepciones que tienen los públicos sobre una empresa o marca. Es la forma en que el público interpreta el conjunto de señales procedentes de los productos, comunicaciones o servicios emitidos por una marca.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'identidad-grafica-concepto',
        text: 'Identidad gráfica',
      },
      {
        type: 'paragraph',
        text: 'La identidad gráfica: Es un conjunto de parámetros que define el aspecto visual de una marca. Se dice que una empresa o un proyecto tiene identidad gráfica propia cuando podemos identificar fácilmente su presencia y relacionarla a un logotipo, unos colores y unas tipografías.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, se le facilitará un enlace en el cual podrá obtener más información sobre la identidad corporativa: https://www.leonardoartigas.com/imagen-corporativa-para-organizadores-de-eventos/',
          },
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question: '¿Cuál de las siguientes afirmaciones pertenece a la definición de cultura corporativa?',
        options: ['a. Imagen', 'b. Identidad', 'c. Global', 'd. Compartida'],
        answer: 'c. Global y d. Compartida',
      },
    ]
  ),

  [`${S32}/3-2-2-elementos-basicos-de-comunicacion-a-traves-de-la-i`]: page(
    [
      { id: 'elementos-comunicacion', title: 'Elementos básicos de comunicación a través de la imagen' },
      { id: 'color', title: 'Color' },
      { id: 'forma', title: 'Forma' },
      { id: 'composicion', title: 'Composición' },
      { id: 'tipologia', title: 'Tipología' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'elementos-comunicacion',
        text: 'Elementos básicos de comunicación a través de la imagen: color, forma, tipología, composición',
      },
      {
        type: 'paragraph',
        text: 'La sensibilidad ante una imagen es sobre todo cuestión de gusto personal. Los elementos de una fotografía combinados de una forma determinada hacen vibrar a una persona, mientras que para otra la imagen no significa nada. Sin embargo, algunas imágenes tienen cualidades que todos podemos reconocer y apreciar.',
      },
      {
        type: 'paragraph',
        text: 'Son fundamentales en una fotografía: la composición, la luz, el volumen, el equilibrio, la simetría, la forma y la textura. Estos conceptos son la esencia de la fotografía creativa.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'color',
        text: 'Color',
      },
      {
        type: 'paragraph',
        text: 'En la empresa y a nivel de marca el color es uno de los elementos influyentes en la identidad de la misma que responderá a la propia filosofía y actividad denotando uno de los rasgos esenciales de su personalidad para trasladar a su público.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'composicion',
        text: 'Composición',
      },
      {
        type: 'paragraph',
        text: 'Es decir la disposición de los objetos y personas que componen el encuadre, pueden determinar el que una fotografía sea buena o mala. La composición requiere flexibilidad de mente. Lo que parece un amasijo caótico desde cierto ángulo de toma puede transformarse, desplazándose algunos pasos, en una sorprendente composición geométrica. Estudie la posibilidad de subir o bajar la cámara, de acercarla al tema o alejarla de él. Contemple la escena desde todos los ángulos posibles. Encuadre desde arriba o desde abajo. De una vuelta alrededor del sujeto, para estudiarlo por todos sus lados. Luego escoja la posición más acertada para tomar la fotografía.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'tipologia',
        text: 'Tipología',
      },
      {
        type: 'paragraph',
        text: 'Es la ciencia que estudia los tipos o clases, la diferencia intuitiva y conceptual de las formas de modelo o de las formas básicas. La tipología se utiliza mucho en términos de estudios sistemáticos en diversos campos de estudio para definir diferentes categorías.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'forma',
        text: 'Forma',
      },
      {
        type: 'paragraph',
        text: 'La forma es uno de los elementos fundamentales en una fotografía, junto con la composición, la luz, el volumen, el equilibrio, la simetría y la textura. Estos conceptos son la esencia de la fotografía creativa.',
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Cuando se habla de la ciencia que estudia los tipos o clases, la diferencia intuitiva y conceptual de las formas de modelo o de las formas básicas, se hace referencia a:',
        options: ['a. Composición', 'b. Color', 'c. Tipología'],
        answer: 'c. Tipología',
      },
    ]
  ),

  [`${S32}/3-2-3-elementos-basicos-de-la-imagen-de-marca`]: page(
    [
      { id: 'imagen-marca', title: 'Elementos básicos de la imagen de marca' },
      { id: 'simbolo', title: 'Símbolo' },
      { id: 'logotipo', title: 'Logotipo' },
      { id: 'marca', title: 'Marca' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'imagen-marca',
        text: 'Elementos básicos de la imagen de marca: símbolo (logosímbolo), logotipo, marca',
      },
      {
        type: 'heading',
        level: 3,
        id: 'simbolo',
        text: 'Símbolo',
      },
      {
        type: 'paragraph',
        text: 'Indica una palabra o imagen que se relacione con la marca representada. Las marcas registradas usan el símbolo de marca registrada ®.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'logotipo',
        text: 'Logotipo',
      },
      {
        type: 'paragraph',
        text: 'se define como un símbolo formado por letras o imagen que sirve para identificar una empresa, marca, sociedad o institución y las cosas que tienen relación con ellas.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'marca',
        text: 'Marca',
      },
      {
        type: 'paragraph',
        text: 'Es una identificación comercial junto con varios identificadores con lo que se relaciona el producto ofertado en el mercado.',
      },
      {
        type: 'activity',
        title: 'Actividad de participación (FORO) «Imagen»',
        text: 'Busca en internet un logo que represente una marca que sea de su agrado y compártela con sus compañeros/as, en la actividad de participación foro.',
      },
    ]
  ),

  [`${S32}/3-2-4-manual-de-identidad-grafica`]: page(
    [{ id: 'manual-identidad', title: 'Manual de identidad gráfica' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'manual-identidad',
        text: 'El manual de identidad gráfica: cultura e imagen corporativa y su relación con la identidad gráfica: qué queremos transmitir, elementos básicos de un manual de identidad gráfica',
      },
      {
        type: 'paragraph',
        text: 'Un manual de identidad gráfica es un instrumento de consulta obligada por cualquier diseñador que trabaje para una editorial o empresa.',
      },
      {
        type: 'paragraph',
        text: 'La relación entre imagen corporativa e identidad gratica es que la imagen corporativa es la percepción que tiene el público de una empresa por eso una marca define con claridad lo que quiere transmitir, y la identidad corporativa hace referencia a los elementos visuales y los recursos gráficos que ayudan a definir a la empresa, pero abarca otros aspectos como la comunicación corporativa, la cultura y los valores que la empresa quiere transmitir.',
      },
      {
        type: 'paragraph',
        text: 'El manual de identidad corporativa es un documento que recoge los elementos que definen una marca. Debe incluir:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Definición de la marca: Todos los manuales de identidad corporativa comienzan con una introducción, en pocos párrafos se debe explicar de qué va la marca y cuál es su filosofía.',
          'Logotipo: es el corazón del manual, el logotipo define todas las ejecuciones graficas de la marca.',
          'Tipográfica: Se debe representar cada familia tipográfica, definiendo los tamaños que se utilizarían si se trata de una web, aplicaciones, etc.',
          'Usos audiovisuales y medios sociales: Es importante definir el tamaño.',
        ],
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre la identidad visual: que elementos la componen y como aplicarla: https://imborrable.com/blog/identidad-visual/',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          { type: 'heading', level: 4, id: 'manual-incluir', text: 'El manual de identidad corporativa debe incluir' },
          {
            type: 'list',
            items: ['Definición de la marca', 'Logotipo', 'Tipográfica', 'Usos audiovisuales y medios sociales'],
          },
        ],
      },
    ]
  ),

  [`${S32}/3-2-5-uso-de-los-elementos-de-identidad-grafica-en-los-d`]: page(
    [{ id: 'uso-identidad', title: 'Uso de los elementos de identidad gráfica en los distintos tipos de eventos' }],
    [
      {
        type: 'heading',
        level: 2,
        id: 'uso-identidad',
        text: '2.2. Uso de los elementos de identidad gráfica en los distintos tipos de eventos',
      },
      {
        type: 'paragraph',
        text: 'La identidad corporativa comienza en el logo y luego llega la tipografía, los colores elegidos, sus aplicaciones, cómo se usa en distintos materiales como papel, cartelería, packaging, merchandising, vídeos, contenido audiovisual. La identidad grafica da personalidad al evento a través de un logotipo, isotipo o isologotipo, y demás elementos.',
      },
      {
        type: 'paragraph',
        text: 'Se potencia al aplicarse esa identidad a los diversos soportes: las identificaciones de los encargados de la recepción de los asistentes, el material que se les entrega, lo que se ve en la app si el evento cuenta con una, la cartelería y la señalética, las pantallas del salón. Incluso, el color elegido podría ser el dominante en la indumentaria de los encargados de la organización.',
      },
      {
        type: 'paragraph',
        text: 'Eso predispone al público al ver la identidad visual aplicada con rigurosidad percibe que todo será de la máxima calidad.',
      },
    ]
  ),

  [`${S32}/3-2-6-aplicaciones-graficas-del-evento`]: page(
    [
      { id: 'aplicaciones-graficas', title: 'Aplicaciones gráficas del evento' },
      { id: 'imagen-empresa-evento', title: 'Imagen de la empresa y del evento' },
      { id: 'merchandising', title: 'Merchandising y regalos' },
      { id: 'presentaciones', title: 'Presentaciones' },
    ],
    [
      {
        type: 'heading',
        level: 2,
        id: 'aplicaciones-graficas',
        text: 'Imagen de la empresa y del evento, papelería, merchandising y regalos de empresa, señalética y presentaciones, vídeos interactivos',
      },
      {
        type: 'paragraph',
        text: 'el organizador del evento es el encargado de la imagen, papelería, merchandising y regalos.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'imagen-empresa-evento',
        text: 'Imagen de la empresa y del evento',
      },
      {
        type: 'paragraph',
        text: 'La imagen es la percepción del público sobre una empresa, el conjunto de creencias, actitudes, ideas, prejuicios y sentimientos de los consumidores sobre la entidad. Y la imagen del evento representa el evento y debería captar la experiencia que los asistentes deben esperar. Para estar seguro de que la imagen del evento se ve estupendamente bien, elige una foto de alta resolución, única, que motive y que capte la atención de los asistentes.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'merchandising',
        text: 'Merchandising y regalos de empresa',
      },
      {
        type: 'paragraph',
        text: 'El mechardandisng y regalos de empresa, es un conjunto de artículos promocionales que tienen la finalidad de dar a conocer a la empresa y ganar popularidad.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'presentaciones',
        text: 'Presentaciones',
      },
      {
        type: 'paragraph',
        text: 'Presentación, se trata de dar a conocer una empresa. Se puede utilizar de soporte de exposición ante un público y ayuda a conectar mejor con los visitantes ya que pueden ver y escuchar.',
      },
    ]
  ),
};

export function getModulo3Content(path: string): ManualPageContent | undefined {
  return modulo3Content[path];
}
