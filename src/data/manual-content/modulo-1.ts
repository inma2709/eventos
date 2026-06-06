import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo 1 (Módulo 1). Rutas sin barra inicial. */
export const modulo1Content: Record<string, ManualPageContent> = {
  'modulo-1': {
    toc: [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'mapa-conceptual', title: 'Mapa conceptual' },
      { id: 'puntos-clave', title: 'Puntos clave' },
    ],
    blocks: [
      {
        type: 'callout',
        variant: 'intro',
        title: 'Introducción',
        blocks: [
          {
            type: 'paragraph',
            text: 'El propósito de este bloque es explicar cómo organizar un evento y conocer los diferentes tipos de actos que existen.',
          },
          {
            type: 'paragraph',
            text: 'Para que un acontecimiento sea un éxito la organización de eventos se encarga de gestionar todos los aspectos, el alquiler de espacios, permisos, logísticas y seguridad.',
          },
          {
            type: 'paragraph',
            text: 'Además, cuenta con una normativa llamada protocolo en la que se establecen unas reglas ceremoniales.',
          },
          {
            type: 'paragraph',
            text: 'El protocolo es un conjunto de normas, procedimientos, maneras de actuar y vestir ante una serie de situaciones como ceremonias y actos formales u oficiales.',
          },
          {
            type: 'paragraph',
            text: 'Su función es guiar o regular determinadas acciones para evitar incidencias y facilitar respeto, integración y comunicación. Por otro lado, La organización de un evento es una de las herramientas de relaciones públicas más delicada que existe. Por ese motivo se debe cuidar la imagen que se transmite en durante éste.',
          },
          {
            type: 'paragraph',
            text: 'Lo más importante es que el evento se convierta en un buen recuerdo.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'mapa-conceptual',
        text: 'Mapa conceptual de la unidad de aprendizaje',
      },
      {
        type: 'paragraph',
        text: 'Capítulo 1: Introducción al protocolo y claves protocolarias de un evento.',
      },
      {
        type: 'image',
        alt: 'Mapa conceptual del Capítulo 1',
        description:
          'Diagrama del capítulo 1 con dos ramas principales: «Introducción al protocolo» (definiciones, funciones y necesidad del protocolo en la actualidad, clasificación de los distintos tipos de actos, legislación y normativa protocolaria, el gabinete del protocolo) y «Claves protocolarias de un evento» (objetivos y filosofía del acto, componentes principales: organizador, anfitrión, invitado de honor, patrocinador, promotor, la presencia del acto: tipos).',
      },
      {
        type: 'callout',
        variant: 'key-points',
        title: 'Puntos clave',
        blocks: [
          {
            type: 'paragraph',
            text: 'En este capítulo, se verá el protocolo y las claves protocolaria de un evento, se verá las definiciones de los distintos tipos de protocolo, sus funciones y necesidades en la actualidad.',
          },
          {
            type: 'paragraph',
            text: 'Se analizará las clasificaciones de los distintos tipos de actos y se explicará brevemente cada uno de ellos, se definirá tanto los actos oficiales como los actos privados.',
          },
          {
            type: 'paragraph',
            text: 'Se verá la legislación y la normativa protocolaria por la que se rigen los eventos en territorio español, por otro lado, se analizara el gabinete de protocolo y sus funciones.',
          },
          {
            type: 'paragraph',
            text: 'Se tendrá en cuenta los objetivos y filosofía del acto, ya que, el anfitrión debe establecer las metas y objetivos del evento, por otro lado, se tiene que tener en cuenta los componentes principales del mismo como son: organizador, invitado de honor, patrocinador, promotor y el mismo anfitrión.',
          },
          {
            type: 'paragraph',
            text: 'Al igual que existe diferentes tipos de eventos, se debe tener en cuenta que también hay distintos tipos de protocolos, en el capítulo se verán los siguientes: Protocolo industrial, protocolo empresarial, protocolo militar, protocolo eclesiástico, protocolo deportivo y protocolo social.',
          },
        ],
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo': {
    toc: [
      { id: 'introduccion-protocolo', title: 'Introducción al protocolo' },
      { id: 'temas', title: 'Temas de esta sección' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'introduccion-protocolo',
        text: '1. Introducción al protocolo',
      },
      {
        type: 'paragraph',
        text: 'El protocolo es una disciplina que regula el comportamiento humano, el orden, las jerarquías, las normas, los usos y las costumbres en determinados actos en sociedad. Lleva aparejado, por tanto, el ordenar tiempos, personas y espacios y lleva implícitos dos elementos fundamentales: el ceremonial y la etiqueta.',
      },
      {
        type: 'paragraph',
        text: 'Por un lado, el ceremonial entendido como el contenido y desarrollo de los actos, así como el conjunto de formalidades que se observan en los actos sociales, y que dotan de solemnidad. Por otro lado, la etiqueta define las pautas de comportamiento a seguir en determinadas circunstancias y el tipo de vestimenta que hay que utilizar en las mismas.',
      },
      {
        type: 'paragraph',
        text: 'El protocolo es la transcripción escrita o reglada de tradiciones, costumbres y usos que se materializan en el ceremonial que lleva aparejado el conjunto de formalidades para la organización de actos.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'temas',
        text: 'Temas de esta sección',
      },
      {
        type: 'list',
        items: [
          '1.1.1 Definiciones',
          '1.1.2 Funciones y necesidad del protocolo en la actualidad',
          '1.1.3 Clasificación de los distintos tipos de actos',
          '1.1.4 Legislación y normativa protocolaria',
          '1.1.5 Gabinete de protocolo',
        ],
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo/1-1-1-definiciones': {
    toc: [
      { id: 'definiciones', title: 'Definiciones' },
      { id: 'tipos-protocolo', title: 'Tipos de protocolo' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'definiciones',
        text: '1.1.1 Definiciones',
      },
      {
        type: 'paragraph',
        text: 'Cuando se habla de protocolo se está haciendo referencia a un concepto que tiene varias acepciones. En función de lo que haga referencia, existen diversos tipos de protocolo que deben aplicarse.',
      },
      {
        type: 'heading',
        level: 3,
        id: 'tipos-protocolo',
        text: 'Tipos de protocolo',
      },
      {
        type: 'paragraph',
        text: 'Entre los tipos de protocolo existentes se podrían destacar los siguientes:',
      },
      {
        type: 'list',
        items: [
          'Protocolo social: Es el conjunto de normas que por tradición se establece el comportamiento en acto social.',
          'Protocolo oficial: Se suele aplicar cuando en actos diplomáticos, con reyes, presidentes del gobierno, es el protocolo más común.',
          'Protocolo de empresa: Conjuntos de normas que establece la empresa para la estancia en ella.',
          'Protocolo diplomático: Muy similar al protocolo oficial. Hace referencia al conjunto de normas que deben aplicarse en actos diplomáticos',
        ],
      },
      {
        type: 'paragraph',
        text: 'Aun siendo estos los principales protocolos existen otros tipos.',
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Elija las opciones correctas. ¿Cuáles de los siguientes aspectos pertenecen a los tipos de protocolos?',
        options: [
          'a. Protocolo social',
          'b. Protocolo subjetivo',
          'c. Protocolo oficial',
          'd. Protocolo de gestiones',
        ],
        answer: 'a. Protocolo social; c. Protocolo oficial',
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo/1-1-2-funciones-y-necesidad-del-protocolo-en-la-actualid': {
    toc: [
      { id: 'funciones', title: 'Funciones y necesidad del protocolo en la actualidad' },
      { id: 'funciones-eventos', title: 'Funciones del protocolo en eventos' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'funciones',
        text: '1.1.2 Funciones y necesidad del protocolo en la actualidad',
      },
      {
        type: 'paragraph',
        text: 'El protocolo en eventos es una herramienta de comunicación esencial para lograr que el acto celebrado sea un éxito, se debe destacar diversas funciones que posee este dentro de los eventos, por lo que a continuación se detallará las funciones del protocolo en eventos:',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre ¿Por qué es importante el protocolo en eventos?',
          },
          {
            type: 'paragraph',
            text: 'https://www.escueladenegociosydireccion.com/revista/business/importante-protocolo-en-eventos/',
          },
        ],
      },
      {
        type: 'heading',
        level: 3,
        id: 'funciones-eventos',
        text: 'Funciones del protocolo en eventos',
      },
      {
        type: 'list',
        items: [
          'Conocer el día que se llevara a cabo el evento con la hora exacta a la que comenzara.',
          'Conocer todo sobre el lugar donde se desarrollará el evento y los servicios a prestar.',
          'Identificar claramente el tipo de evento en el que se prestará los servicios.',
          'Conocer la lista de autoridades que asistirán y saber el número de personas que asistirán al evento.',
          'Realizar la distribución de los sitios.',
          'Si el caso lo requiere realizar un mapa con la ubicación',
          'Tener listo todos los materiales que se servirán en el evento.',
          'Llegar como mínimo media hora antes de la hora señalada.',
        ],
      },
      {
        type: 'paragraph',
        text: 'El protocolo en la actualidad se emplea como una herramienta de mercadeo, donde las organizaciones manejan las buenas maneras con el fin de diferenciarse de la competencia.',
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tipos de protocolos',
          },
          {
            type: 'list',
            items: [
              'Protocolo social',
              'Protocolo oficial',
              'Protocolo de empresa',
              'Protocolo diplomático',
            ],
          },
        ],
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo/1-1-3-clasificacion-de-los-distintos-tipos-de-actos': {
    toc: [
      { id: 'clasificacion', title: 'Clasificación de los distintos tipos de actos' },
      { id: 'actos-oficiales', title: 'Actos oficiales' },
      { id: 'actos-privados', title: 'Actos privados' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'clasificacion',
        text: '1.1.3 Clasificación de los distintos tipos de actos',
      },
      {
        type: 'paragraph',
        text: 'A continuación, se dará una definición básica de los tipos de actos o eventos, obviando la parte técnica de organización, la mayoría de las veces bastante compleja, por ser labor del servicio de protocolo oficial-recepción, colocación de banderas, honores e himnos, cortejo, etc. Existen dos tipos de actos, actos oficiales y actos privados. A continuación, se detallarán mejor:',
      },
      {
        type: 'heading',
        level: 3,
        id: 'actos-oficiales',
        text: 'Actos oficiales',
      },
      {
        type: 'paragraph',
        text: 'Son los actos que acuden autoridades que ejercen la representación de los poderes y estructuras político-administrativas del Estado, estableciendo la tipología y carácter de los actos, las normas de presidencia, el orden de precedencias legal o incluso el ceremonial de aquellos actos que son fundamentales para la identidad e imagen pública de las instituciones.',
      },
      {
        type: 'paragraph',
        text: 'El protocolo oficial engloba las normas que recogen todo lo relativo al uso legal y protocolario de los símbolos oficiales; banderas, escudos, himnos y otros emblemas por parte de las diferentes instituciones, autoridades o corporaciones públicas. Los símbolos, ya sean estatales, nacionales, regionales, insulares o locales se han convertido en elementos unificadores de la sociedad actuando como elementos vertebradores de la concepción abstracta de pertenencia a un Estado, nación, región.',
      },
      {
        type: 'image',
        alt: 'Imagen jura día de la constitución',
        description: 'Imagen jura día de la constitución',
      },
      {
        type: 'heading',
        level: 3,
        id: 'actos-privados',
        text: 'Actos privados',
      },
      {
        type: 'paragraph',
        text: 'Los de carácter no oficial, organizados por las iglesias, las asociaciones tanto de interés general como interés privado y las organizadas por una persona física por motivos diversos (bodas, bautizos, comuniones…)',
      },
      {
        type: 'paragraph',
        text: 'En estos casos se deberá aplicar las reglas de protocolo social. Cuando en los actos privados asisten personalidades políticas, civiles o militares se deberá tener cierta consideración del llamado protocolo oficial y se mantendrá los tratamientos debidos a su cargo o categoría.',
      },
      {
        type: 'image',
        alt: 'Imagen de una boda',
        description: 'Imagen de una boda',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, encontrará un enlace en el cual podrá ampliar más información sobre los diferentes tipos de actos:',
          },
          {
            type: 'paragraph',
            text: 'https://www.protocolo.org/laboral/hosteleria/tipos-de-actos-oficiales-y-privados-esquema-basico-de-un-acto.html',
          },
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Complete con la opción correcta. Los actos oficiales son los actos que acuden _________ que ejercen la representación de los poderes y estructuras político-administrativas del _________, estableciendo la tipología y carácter de los actos, las normas de presidencia, el orden de precedencias legal o incluso el ceremonial de aquellos actos que son fundamentales para la identidad e imagen pública de las ___________.',
        options: [
          'a. Autoridades/ Estado/ Instituciones',
          'b. Estado/Instituciones/Autoridades',
          'c. Instituciones/ Autoridades/ Estado',
        ],
        answer: 'a. Autoridades/ Estado/ Instituciones',
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo/1-1-4-legislacion-y-normativa-protocolaria': {
    toc: [{ id: 'legislacion', title: 'Legislación y normativa protocolaria' }],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'legislacion',
        text: '1.1.4 Legislación y normativa protocolaria',
      },
      {
        type: 'paragraph',
        text: 'Las leyes que hacen referencias a tratamientos y precedencias. Junto con otro tipo de legislaciones como ordenes, decretos, reglamentos, estatutos y cualquier otro tipo de disposición que tenga relación con el protocolo ceremonial.',
      },
      {
        type: 'quote',
        text: 'En todo el territorio español, el protocolo de la vida oficial, a efectos de ordenación de autoridades se rige por el Real Decreto 2.099/83, de 4 de agosto. Es la norma básica a la que se atendrán todos los actos oficiales, ya sean de carácter general o especial.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'En el siguiente enlace, podrá encontrar más información sobre el código ceremonial y protocolo:',
          },
          {
            type: 'paragraph',
            text: 'https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=116&modo=2&nota=0&tab=2',
          },
        ],
      },
    ],
  },

  'modulo-1/1-1-introduccion-al-protocolo/1-1-5-gabinete-de-protocolo': {
    toc: [
      { id: 'gabinete', title: 'El gabinete de protocolo' },
      { id: 'funciones-gabinete', title: 'Funciones del gabinete de protocolo' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'gabinete',
        text: '1.1.5 El gabinete de protocolo',
      },
      {
        type: 'paragraph',
        text: 'El gabinete de protocolo asesora a los miembros del acto. Indicando como poner en marcha la infraestructura necesaria para que el acto se desarrolle con éxito. Entre las funciones del gabinete de protocolo se encuentra preparar, coordinar y poner en machar el acto, velar por la seguridad de los asistentes, asesorar sobre los distintos protocolos a los departamentos que componen el acto, formación y coordinación de auxiliares de protocolo y gestionar y mantener los datos de los invitados.',
      },
      {
        type: 'paragraph',
        text: 'Al ser este departamento el responsable de la organización de actos y de la recepción de autoridades, será necesario que cuente con una buena base de datos para conocer, en la medida de lo posible, todo aquello que influya o pueda llegar a influir en el correcto desarrollo de los actos.',
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Recuerde',
        blocks: [
          {
            type: 'paragraph',
            text: 'Funciones del gabinete de protocolo',
          },
          {
            type: 'list',
            items: [
              'Preparar',
              'Coordinar',
              'Poner en marcha el acto',
              'Velar por la seguridad',
              'Asesorar',
              'Formar y coordinar los auxiliares',
              'Gestionar y mantener datos de los invitados',
            ],
          },
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Verdadero o falso. Entre las funciones del gabinete de protocolo se encuentra preparar, coordinar y poner en machar el acto, velar por la seguridad de los asistentes, asesorar sobre los distintos protocolos a los departamentos que componen el acto, formación y coordinación de auxiliares de protocolo y gestionar y mantener los datos de los invitados.',
        options: ['a. Verdadero', 'b. Falso'],
        answer: 'a. Verdadero',
      },
    ],
  },

  'modulo-1/1-2-claves-protocolarias-de-un-evento': {
    toc: [
      { id: 'claves', title: 'Claves protocolarias de un evento' },
      { id: 'temas', title: 'Temas de esta sección' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'claves',
        text: '1.2 Claves protocolarias de un evento',
      },
      {
        type: 'paragraph',
        text: 'Las claves que se llevan a cabo para que un acto sea un éxito son las siguientes:',
      },
      {
        type: 'list',
        items: [
          'Tener una razón para hacerlo. Un evento solo tiene sentido si está justificado, debe ser necesario que el público se desplace para asistir al lugar convocado.',
          'Un concepto adecuado que envuelva el evento. El concepto elegido será la tarjeta de presentación de nuestra organización.',
          'Anfitrión. Todo el evento depende del anfitrión, la personificación es el concepto de quien tramite.',
          'Invitados. Del primero al último de los invitados son importantes y cuanto más se sepa de cada uno de ellos mejor se podrá ofrecer el trato.',
          'Espacio. Debe adecuarse al concepto elegido, una perfecta habilitación de la zona para que sea posible cubrir todas las necesidades de los invitados. Permitirle visibilidad al anfitrión y soluciones para todo lo que pueda salir mal.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        id: 'temas',
        text: 'Temas de esta sección',
      },
      {
        type: 'list',
        items: [
          '1.2.1 Objetivos y filosofía del acto',
          '1.2.2 Componentes principales: organizador, anfitrión, invitado de honor, patrocinador, promotor',
          '1.2.3 La presencia del acto: tipos',
        ],
      },
    ],
  },

  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-1-objetivos-y-filosofia-del-acto': {
    toc: [{ id: 'objetivos', title: 'Objetivos y filosofía del acto' }],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'objetivos',
        text: '1.2.1 Objetivos y filosofía del acto',
      },
      {
        type: 'paragraph',
        text: 'Antes de comenzar a planificar un acto lo primero que debe definirse son los objetivos y la filosofía de este. El anfitrión debe establecer las metas y objetivos del evento y esto hará que la organización sea más fácil. No se puede organizar ni crear un acto sin saber lo que se pretende conseguir.',
      },
      {
        type: 'paragraph',
        text: 'Un acto puede ser una celebración, un hecho nuevo, la consecución de un logro, una boda…',
      },
      {
        type: 'paragraph',
        text: 'El objetivo del acto puede ser dar a conocer un servicio nuevo, vender un producto, captación de votos. Se debe tener en cuenta a quien va dirigido y la filosofía, a quien va dirigido y que causas llevan a desarrollar el acto.',
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, se le facilitará un enlace, en el cual podrá obtener más información sobre los objetivos del acto:',
          },
          {
            type: 'paragraph',
            text: 'https://openaccess.uoc.edu/bitstream/10609/69705/2/Organizaci%C3%B3n%20de%20actos%20y%20protocolo_M%C3%B3dulo%204_%20La%20aplicaci%C3%B3n%20del%20protocolo.pdf',
          },
        ],
      },
    ],
  },

  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-2-componentes-principales': {
    toc: [{ id: 'componentes', title: 'Componentes principales' }],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'componentes',
        text: '1.2.2 Componentes principales: organizador, anfitrión, invitado de honor, patrocinador, promotor',
      },
      {
        type: 'paragraph',
        text: 'Se debe tener en cuenta que un evento está formado principalmente por diversos factores, a continuación, se detallará algunos de los componentes principales:',
      },
      {
        type: 'list',
        items: [
          'Organizador del evento: Es el que se encarga de negociar, promover y coordinar. Organizar el lugar donde se celebrará, el alojamiento y los servicios como hostelería. Dentro del presupuesto acordado se asegura que el evento se desarrolle sin problemas.',
          'Anfitrión: El anfitrión es la persona que tiene invitados a su cargo. Es decir, aquella persona que recibe y se encarga de atender a los mismos. Saber atender a nuestros invitados es la garantía del éxito en cualquier ámbito de nuestra vida (social, laboral e incluso familiar). Para un anfitrión, es importante saber dónde va a recibir a sus invitados. Dependiendo de dónde se recibe, las exigencias y necesidades, cambian.',
          'Invitado de honor: Es uno de los personajes esenciales junto al anfitrión. Es la persona que al margen de su rango, cargo o empleo es merecedora de este puesto destacado en la ordenación protocolaria de un acto ya sea presidiendo u ocupando un lugar en la mesa presidencial.',
          'Patrocinador: Los patrocinadores son una pieza fundamental para el desarrollo de eventos, congresos y convenciones. Un sponsor es el individuo o la compañía que aporta recursos para financiar un evento (o parte de éste) con el fin de hacer publicidad y, de esa manera, obtener un beneficio para su entidad.',
          'Promotor: Un promotor de eventos, comúnmente llamado "promotor de entretenimiento", es responsable de hacer marketing y crear interés en algunos eventos en vivo, como los conciertos, los festivales o los juegos deportivos. En resumen, un promotor de eventos es un profesional en ventas.',
        ],
      },
      {
        type: 'quiz',
        title: 'Repase lo aprendido',
        question:
          'Elija la opción correcta. Es uno de los personajes esenciales junto al anfitrión. Es la persona que al margen de su rango, cargo o empleo es merecedora de este puesto destacado en la ordenación protocolaria de un acto ya sea presidiendo u ocupando un lugar en la mesa presidencial.',
        options: ['a. Promotor', 'b. Anfitrión', 'c. Patrocinador'],
      },
    ],
  },

  'modulo-1/1-2-claves-protocolarias-de-un-evento/1-2-3-la-presencia-del-acto-tipos': {
    toc: [
      { id: 'presencia', title: 'La presencia del acto: tipos' },
      { id: 'tipos-protocolo', title: 'Tipos de protocolo' },
    ],
    blocks: [
      {
        type: 'heading',
        level: 2,
        id: 'presencia',
        text: '1.2.3 La presencia del acto: tipos',
      },
      {
        type: 'paragraph',
        text: 'Hasta hace poco el protocolo estaba estrictamente restringido a solo un número de personas, ya que solo se utilizaba en actos oficiales. Ahora existen diferentes tipos de protocolo y múltiples actos y relaciones sociales. Se podría resumir el protocolo que es evitar improvisación y conflictos de formas.',
      },
      {
        type: 'paragraph',
        text: 'Los tipos de protocolos que existen son:',
      },
      {
        type: 'heading',
        level: 3,
        id: 'tipos-protocolo',
        text: 'Tipos de protocolo',
      },
      {
        type: 'list',
        items: [
          'Protocolo industrial: Reúne un conjunto de normas administrativas que regulan el desarrollo de actos institucionales. Estos actos se tratan de aquellos que son organizados por el estado, corona, gobierno o administración del estado. Dentro de los tipos de protocolo este es el que regula con más ímpetu todos los actores que intervienen en el acto. Se regulan la simbología, el tratamiento protocolario según los honores o el título nobiliario, la celebración.',
          'Protocolo empresarial: Regula el buen comportamiento dentro de una empresa específica, tanto en su interior como hacia el exterior. Es a través de estas normas que se establecen los criterios de comunicación. De todos los tipos este protocolo es necesario para preparación, planificación, desarrollo y control de los actos organizados por una empresa privada.',
          'Protocolo militar: Uno de los protocolos más firmes y regulados, es una serie de normas que conforman el protocolo. Son necesarias para la jerarquización tan marcada que comporta un acto militar. Las tropas deben dar ejemplo de disciplina al público.',
          'Protocolo eclesiástico: Este protocolo se utiliza en actos religiosos, aquí se regula los símbolos, los tratamientos o indumentarias que se utilizan en cada acto. Estos actos católicos en los que se utiliza el protocolo son en las bendiciones, las santas misas y los sacramentos.',
          'Protocolo deportivo: Se utiliza en actos como por ejemplo unas olimpiadas que están regidas por un grupo de normas. Este tipo de normas sirve para que el conjunto deportivo este organizado y consiga su objetivo.',
          'Protocolo social: Como personas sociales que deben compartir diferentes sitios públicos con los demás, existen unas normas no escritas que nos dicen cómo debemos comportarnos debidamente en sociedad, como las normas de buena educación.',
        ],
      },
      {
        type: 'callout',
        variant: 'know-more',
        title: 'Para saber más',
        blocks: [
          {
            type: 'paragraph',
            text: 'A continuación, se le facilitará un enlace, en cual podrá ampliar información sobre cada tipo de protocolo:',
          },
          {
            type: 'paragraph',
            text: 'https://www.esneca.com/blog/tipos-de-protocolo/',
          },
        ],
      },
    ],
  },
};
