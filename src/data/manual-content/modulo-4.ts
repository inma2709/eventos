import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo 4 */
export const modulo4Content: Record<string, ManualPageContent> = {
  'modulo-4': {
    toc: [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    blocks: [
      { type: 'heading', level: 2, id: 'intro', text: 'Introducción' },
      { type: 'paragraph', text: 'El protocolo social es aquel que nos ayuda a saber cómo debemos comportarnos en sociedad, qué normas, reglas, procedimientos o códigos de vestimenta rigen en cada país en determinadas situaciones. Dicho de otra forma, el protocolo social engloba una serie de pautas de cortesía y de buena educación que nos ayudan a relacionarnos con los demás en público y a saber estar, conocernos y respetarnos. Saludarnos, despedirnos, presentarnos a gente nueva, etc. Todo ello forma parte del protocolo social, sin embargo, en la vida las situaciones pueden diferir mucho unas de otras, por lo que esos códigos que nos ayudan a saber cómo debemos comportarnos o movernos por un determinado lugar o evento también variarán, y por ello es importante conocerlos.' },
      { type: 'paragraph', text: 'El protocolo social nos permite algo tan importante como es el saber comportarnos en la vida, sea cual sea la circunstancia en la que nos encontremos o lugares que transitemos, y esto hace que la misma sea un poco más sencilla y que vayamos insertándonos en el, con el paso del tiempo, con mucho más éxito. Otro aspecto importante en cuanto al protocolo social, es la importancia que posee la comunicación dentro de este, es crucial establecer un buen mensaje, para que el receptor sea capaz de recibirlo adecuadamente, la comunicación es muy importante en este ámbito ya que, facilita la organización y planificación de los eventos, que sea de manera coordinada y organizada.' },
      { type: 'callout', variant: 'intro', title: 'Mapa conceptual de la unidad', blocks: [{ type: 'paragraph', text: 'Capítulo 4: El protocolo social e introducción a la comunicación. Protocolo social: Definiciones, Normas de cortesías esenciales, La imagen personal y la etiqueta, Organización de un comedor, Colocación de los comensales. Introducción a la comunicación: Definición y el proceso comunicativo, ¿Qué debe saber y cómo comunicarse?, Papel fundamental que desempeña la comunicación, Comunicación interpersonal/comunicación colectiva de masas, Habilidades comunicativas y profesionales del secretariado.' }] },
      { type: 'callout', variant: 'key-points', title: 'Puntos clave', blocks: [{ type: 'paragraph', text: 'El protocolo social nos permite algo tan importante como es el saber comportarnos en la vida, sea cual sea la circunstancia en la que nos encontremos o lugares que transitemos, y esto hace que la misma sea un poco más sencilla y que vayamos insertándonos en el, con el paso del tiempo, con mucho más éxito.' }, { type: 'paragraph', text: 'Las normas de cortesía nos permiten tener una mejor convivencia y una vida más agradable fundamentada en el respeto. El saber comportarse en la vida diaria al comunicarse con los demás es de vital importancia para lograr el desarrollo correcto de las comunidades.' }, { type: 'paragraph', text: 'La comunicación es el intercambio de información de un emisor a un receptor, debe estar en condiciones de comprenderla. Proporciona la información que los individuos y grupos necesitan para tomar decisiones al transmitir la información para identificar y evaluar las opciones alternativas.' }, { type: 'paragraph', text: 'La comunicación cumple con cuatro funciones: control, motivación, información y expresión emocional. La comunicación es eficaz para controlar la conducta de los miembros y fomentar la motivación.' }, { type: 'paragraph', text: 'Las habilidades comunicativas se pueden llamar también competencias comunicativas; son las capacidades de comunicación efectiva que se puede ir desarrollando a lo largo de la vida.' }] }
    ],
  },

  'modulo-4/4-1-protocolo-social': {
    toc: [{ id: 'protocolo-social', title: 'Protocolo social' }],
    blocks: [
      { type: 'heading', level: 2, id: 'protocolo-social', text: '1. Protocolo social' },
      { type: 'paragraph', text: 'El protocolo social es el comportamiento que una persona debería tener en distintas situaciones; este comportamiento adecuado está determinado por ciertas normas establecidas para cada momento. El conjunto de hábitos, conductas y comportamientos que no son de obligado cumplimiento, pero son aceptados por la mayoría de la sociedad. Este conjunto de normas sociales debe conocerse y respetarse para poder comportarse de forma correcta en público.' },
      { type: 'paragraph', text: 'El principal objetivo del protocolo social es el establecimiento de unas reglas de conducta generales, siempre y cuando, el suceso en cuestión no se rija por otro tipo de protocolo más formal y estandarizado.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'En el siguiente enlace, podrá ampliar más información sobre el protocolo social:' }, { type: 'paragraph', text: 'https://www.protocolo.com/articulos/que-es-el-protocolo-social/' }] },
      { type: 'quiz', title: 'Repase lo aprendido', question: '¿Qué es un protocolo social?', options: ['a. El comportamiento que una persona debería tener en distintas situaciones', 'b. El comportamiento que una persona debería tener en la sociedad', 'c. El comportamiento que tiene una persona ante las reglas.'], answer: 'a. El comportamiento que una persona debería tener en distintas situaciones' }
    ],
  },

  'modulo-4/4-1-protocolo-social/4-1-1-definiciones': {
    toc: [{ id: 'definiciones', title: 'Definiciones' }],
    blocks: [
      { type: 'heading', level: 2, id: 'definiciones', text: '1.1 Definiciones' },
      { type: 'paragraph', text: 'Estas normas, socialmente aceptadas, se enseñan a los individuos desde la infancia y junto a otras, constituyen los hábitos de una persona que trata de vivir en armonía con la sociedad.' },
      { type: 'heading', level: 3, id: 'presentacion', text: 'Presentación' },
      { type: 'paragraph', text: 'Generalmente se presenta la persona de menor jerarquía a la de mayor.' },
      { type: 'list', ordered: false, items: ['Si estás con alguien y se acerca a algún conocido, lo correcto es presentar a la persona que nos acompaña para que se integre en la conversación.', 'Si estás sentado y te presentan una persona se debe levantar en señal de respeto.'] },
      { type: 'heading', level: 3, id: 'saludo', text: 'Saludo' },
      { type: 'paragraph', text: 'El tipo de saludo depende del grado de amistad, conocimiento, relación profesional o social.' },
      { type: 'list', ordered: false, items: ['Se debe guardar cierta formalidad.', 'Mostrar modales de cortesía y buena educación, afecto y amabilidad.', 'Expresar acercamiento de forma educada, correcta y respetuosa.', 'El apretón de mano debe ser breve y firme, sin guantes y sombreros puestos en caso de ser un hombre. Las mujeres están dispensadas. Además, se debe mirar a los ojos y sonreír.', 'El beso se utiliza normalmente entre familiares. De lo contrario, debe ser seco e imperceptible. Y si eres un hombre y acabas de conocer a una mujer, no trates de besarla en la mejilla. En cambio, entre dos mujeres lo correcto es besar en la mejilla.', 'Tocar el brazo se produce entre personas que llevan tiempo sin verse o también como muestra de afecto, felicitación o pésame.'] },
      { type: 'heading', level: 3, id: 'conversacion', text: 'Conversación' },
      { type: 'list', ordered: false, items: ['Saber escuchar y hablar en el momento oportuno.', 'No interrumpir a quien esté hablando.', 'Evitar los silencios largos y los monólogos.', 'No abusar de los chistes, de la ironía ni del pronombre «yo».'] },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Normas socialmente aceptadas: Presentación, Saludo, Conversación.' }] }
    ],
  },

  'modulo-4/4-1-protocolo-social/4-1-2-normas-de-cortesia-esenciales': {
    toc: [{ id: 'cortesia', title: 'Normas de cortesía esenciales' }],
    blocks: [
      { type: 'heading', level: 2, id: 'cortesia', text: '1.2 Normas de cortesías esenciales' },
      { type: 'paragraph', text: 'Las normas de cortesía nos permiten tener una mejor convivencia y una vida más agradable fundamentada en el respeto. El saber comportarse en la vida diaria al comunicarse con los demás es de vital importancia para lograr el desarrollo correcto de las comunidades. Esta comunicación no solo implica palabras sino también va comprendido el lenguaje corporal.' },
      { type: 'paragraph', text: 'Las normas de cortesía son el conjunto de medidas y acciones de carácter social que son establecidas para regular el comportamiento de los miembros de una comunidad y corregir el actuar de algunos que puede causar incomodidad u ofender a los demás.' },
      { type: 'paragraph', text: 'Entre las normas de cortesía más comunes que buscan la convivencia armónica están:' },
      { type: 'list', ordered: false, items: ['Puntualidad: llegar a tiempo y no dejar a alguien más esperándonos demuestra respeto hacia el tiempo de los demás.', 'Ser amable: es el trato que demuestra cortesía y afección hacia los demás y sus sentimientos. Se puede demostrar a través de palabras, gesto o acciones tomando en cuenta las formas correctas de dirigirnos a los demás con respeto.', 'Honestidad: la honestidad es rectitud, es no mentir, es no engañar a los demás. En la sociedad, la honestidad es un valor muy apreciado; una persona honesta no defrauda, es confiable, no roba, no miente, por eso se puede poner en ella toda la confianza.', 'Saludar: esta norma de cortesía implica dar los «buenos días» o «buenas tardes» en lugares con gran cantidad de personas demostrando afecto y amabilidad. Es un gesto de cordialidad y la personalización del saludo depende del grado de amistad o tipo de relación entre las personas.', 'Prestar atención: debemos comprender lo que la otra persona nos está diciendo. Aunque podemos participar activamente en la conversación, es importante no interrumpir constantemente. En la actualidad, no ver el teléfono es una forma de mostrar respeto ante lo que nos están diciendo.', 'Ser respetuoso: respetar, pensar y actuar positivamente sobre los demás y sobre nosotros mismos. Autorrespeto significa preocuparse por el impacto de nuestras acciones en los demás, ser inclusivos y aceptar a los demás por lo que son, incluso cuando son diferentes. El respeto comienza con la confianza y está vinculado a la empatía, la compasión, la integridad y la honestidad.', 'Pedir perdón: las disculpas pueden ayudar a construir y mantener buenas amistades. Al decirlo se puede reparar la confianza. Decir lo siento solo son palabras. Estás mostrando que respetas los sentimientos de otra persona. Que valoras su amistad.', 'Pedir permiso: la forma de pedir permiso puede decir mucho sobre nosotros. La importancia de pedir permiso y cómo hacerlo de forma adecuada, es la base para tener buenas relaciones laborales y personales.'] },
      { type: 'quiz', title: 'Repase lo aprendido', question: '¿Cuáles de las siguientes opciones pertenece a normas de cortesía esenciales?', options: ['a. Pedir permiso', 'b. Saludar', 'c. Ser ostentoso', 'd. Ser impuntual'], answer: 'a. Pedir permiso' }
    ],
  },

  'modulo-4/4-1-protocolo-social/4-1-3-la-imagen-personal-y-la-etiqueta': {
    toc: [{ id: 'imagen', title: 'La imagen personal y la etiqueta' }],
    blocks: [
      { type: 'heading', level: 2, id: 'imagen', text: '1.3 La imagen personal y la etiqueta' },
      { type: 'paragraph', text: 'La imagen en muchas ocasiones es una gran herramienta de marketing que contribuye en la valoración particular positiva o negativa tanto a nivel personal como profesional. Valorar la imagen y cuidar de ella ayuda a crear una predisposición favorable.' },
      { type: 'paragraph', text: 'La etiqueta: cómo hay que vestirse, comportarse y presentarse ante una situación. Enseñan todo lo referente a un buen comportamiento, incluyendo saludo, hábitos al comer.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre la imagen personal y la etiqueta:' }, { type: 'paragraph', text: 'https://extensionuniversitariaute.files.wordpress.com/2013/08/etiqueta-protocolo-standares-apariencia-2013.pdf' }] }
    ],
  },

  'modulo-4/4-1-protocolo-social/4-1-4-organizacion-de-un-comedor': {
    toc: [{ id: 'comedor', title: 'Organización de un comedor' }],
    blocks: [
      { type: 'heading', level: 2, id: 'comedor', text: '1.4 Organización de un comedor' },
      { type: 'paragraph', text: 'El comedor es un espacio donde los comensales se relajan y se acomodan para degustar, es un lugar donde van a pasar tiempo. Previamente debe estar diseñado para dar una buena imagen y transmitir bienestar y confort.' },
      { type: 'paragraph', text: 'La sala del comedor suele ser una sala grande donde se encuentran todas las mesas; todas las mesas en un amplio comedor favorecen la organización de los camareros. Las mesas pueden ser redondas, cuadradas o rectangulares; por lo general con colocar un mueble auxiliar para colocar cubiertos, platos y vasos es suficiente.' },
      { type: 'paragraph', text: 'La iluminación es un factor muy importante, es bueno que el comedor tenga ventanales grandes para que durante el día entre la máxima luz natural posible.' },
      { type: 'paragraph', text: 'Algunas ideas de cómo puede estar distribuido un comedor:' },
      { type: 'image', alt: 'Imágenes de diferentes tipos de distribución de un comedor', description: 'Ilustraciones del PDF con distintos tipos de distribución de un comedor.' },
      { type: 'activity', title: 'Actividad de participación (FORO)', text: 'Elabora una búsqueda más exhaustiva de los distintos tipos de organización de un comedor y comparte la información con tus compañeros/as en la actividad de foro.' }
    ],
  },

  'modulo-4/4-1-protocolo-social/4-1-5-colocacion-de-los-comensales': {
    toc: [{ id: 'colocacion', title: 'Colocación de los comensales' }],
    blocks: [
      { type: 'heading', level: 2, id: 'colocacion', text: '1.5 Colocación de los comensales' },
      { type: 'paragraph', text: 'Los matrimonios deben sentarse separados, la señora más importante se sienta a la derecha del anfitrión y la que le sigue en la categoría a la izquierda y con el mismo sistema para colocar a los caballeros. Hay dos formas de presidir una mesa: la inglesa, que las presidencias se colocan en la cabecera, y la francesa, que las presidencias se colocan en el centro de la mesa. Con las mesas redondas se eliminan los problemas de presidencia y además facilita la conversación. La mesa debe estar compuesta entre 1 o 2 y 8 y 12 comensales como máximo.' },
      { type: 'image', alt: 'Imágenes de diferentes tipos de colocación de los comensales', description: 'Esquemas del PDF: presidencia inglesa, presidencia francesa y mesas redondas.' }
    ],
  },

  'modulo-4/4-2-introduccion-a-la-comunicacion': {
    toc: [{ id: 'comunicacion', title: 'Introducción a la comunicación' }],
    blocks: [
      { type: 'heading', level: 2, id: 'comunicacion', text: '2. Introducción a la comunicación' },
      { type: 'paragraph', text: 'La comunicación es el intercambio de información de un emisor a un receptor, debe estar en condiciones de comprenderla. Proporciona la información que los individuos y grupos necesitan para tomar decisiones al transmitir la información para identificar y evaluar las opciones alternativas. Hay que aclarar que existe diferencia entre información y comunicación. Podemos decir que comunicar es también transmitir información. La transmisión de información se realiza a través de instrumentos y medios muy variados.' },
      { type: 'paragraph', text: 'Se entiende muchas veces por comunicación la que se hace a través de las palabras. Sin embargo, esta comunicación es parcial y hasta engañosa. La constelación de informaciones de ida y vuelta en la que el tono, el gesto, la postura, la situación, aspectos no verbales y quienes sean los que se comuniquen intervienen de manera decisiva. Las personas, aunque hablen la misma lengua, no tienen el mismo vocabulario y no dan la misma significación a las palabras.' },
      { type: 'paragraph', text: 'Por información debemos entender noticia o conjunto de conocimientos nuevos, de manera que un mensaje que no comunica novedad es la persona que lo recibe, podemos decir que carece de información, aunque sea significativo.' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'La comunicación es el proceso por el cual se produce un intercambio de información entre un emisor y un receptor que utilizan un código común.' }] }
    ],
  },

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-1-definicion-y-proceso-comunicativo': {
    toc: [{ id: 'definicion', title: 'Definición y proceso comunicativo' }, { id: 'que-debe-saber', title: '¿Qué debe saber y cómo comunicarse?' }],
    blocks: [
      { type: 'heading', level: 2, id: 'definicion', text: '2.1. Definición y el proceso comunicativo' },
      { type: 'heading', level: 3, id: 'que-debe-saber', text: '¿Qué debe saber y cómo comunicarse?' },
      { type: 'paragraph', text: 'La comunicación es la emisión y recepción de mensajes entre dos o más personas para aportar u obtener información. El proceso comunicativo es el conjunto de actividades vinculadas al intercambio de datos; este proceso tiene al menos un emisor y un receptor.' },
      { type: 'paragraph', text: 'El emisor envía señales: una carta, palabras, gestos para difundir un mensaje; cuantas estas señales llegan al receptor deben ser descodificadas para interpretar el mensaje; este proceso se completa con una devolución del mensaje en el que el receptor se convertirá en emisor.' },
      { type: 'paragraph', text: 'Emisor — Mensaje — Receptor' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá ampliar más información sobre la comunicación:' }, { type: 'paragraph', text: 'https://www.mheducation.es/bcv/guide/capitulo/8448180445.pdf' }] },
      { type: 'quiz', title: 'Repase lo aprendido', question: 'La comunicación es el proceso por el cual se produce un intercambio de información entre un emisor y un receptor utilizando un_________', options: ['a. Código', 'b. Signo', 'c. Ruido'], answer: 'a. Código' }
    ],
  },

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-2-papel-fundamental-que-desempena-la-comunicacion': {
    toc: [{ id: 'papel', title: 'Papel fundamental de la comunicación' }],
    blocks: [
      { type: 'heading', level: 2, id: 'papel', text: '2.2. Papel fundamental que desempeña la comunicación' },
      { type: 'paragraph', text: 'La comunicación cumple con cuatro funciones: control, motivación, información y expresión emocional. La comunicación es eficaz para controlar la conducta de los miembros y fomentar la motivación. La comunicación sirve para:' },
      { type: 'list', ordered: false, items: ['Expresar las emociones: Tan importante es comer para poder vivir como saber expresar las necesidades, tratando de ser lo más asertivos posible.', 'Informar: Comunicar datos que tengan interés y relevancia en el receptor.', 'Formar: Educar de algún modo con respectos a alguna materia del conocimiento.', 'Aprender y compartir diferentes puntos de vista: Intercambiar opiniones y dialogar con los demás es una de las mayores fuentes de información que podemos encontrar para enriquecernos, tanto como profesionales, pero sobre todo como personas.', 'Mostrar afecto: Como herramienta para expresar la admiración y afecto hacia alguien. Iniciar una conversación con uno de nuestros compañeros suele ser un signo de interés hacia su persona.', 'Motivar al equipo de trabajo: Las palabras de motivación hacia el equipo de trabajo es una de las habilidades que mejor debe desarrollar el buen líder para extraer lo mejor de cada colaborador.', 'Entretener: Simplemente para divertir y entretener al receptor.', 'Cooperar: La importancia de la comunicación también se refleja a la hora de solucionar problemas. Hay que dialogar para encontrar soluciones enriquecedoras, que recojan lo mejor de cada punto de vista.', 'Regular: Dentro de un equipo, por ejemplo, podemos regular conductas de actuación.', 'Persuadir: Al igual que la función de regular también podemos bajo un propósito definido.'] },
      { type: 'paragraph', text: 'Para una buena comunicación en el trabajo hay que tener en cuenta estas técnicas de comunicación oral:' },
      { type: 'list', ordered: false, items: ['Escuchar activamente', 'Ser paciente y tolerante', 'Aceptar las críticas de manera constructiva', 'Asumir respetabilidades', 'No dar la opinión de manera generalizada.'] },
      { type: 'image', alt: 'Imagen de adaptación de la comunicación', description: 'Diagrama del PDF sobre adaptación de la comunicación.' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'La comunicación cumple con 4 funciones: Control, Motivación, Información, Expresión emocional.' }] },
      { type: 'activity', title: 'Actividad de participación (FORO)', text: 'Busca información más detallada sobre el proceso de comunicación y lo importante que es para el individuo saber comunicarse adecuadamente, y comparte en el foro con tus compañeros/as.' }
    ],
  },

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-3-comunicacion-interpersonal-y-comunicacion-colectiv': {
    toc: [{ id: 'interpersonal', title: 'Comunicación interpersonal y colectiva' }],
    blocks: [
      { type: 'heading', level: 2, id: 'interpersonal', text: '2.3. Comunicación interpersonal / Comunicación colectiva de masas' },
      { type: 'paragraph', text: 'La comunicación interpersonal es el proceso por el cual los seres humanos cambian sentimientos e información mediante mensajes verbales y no verbales. El 80% de la comunicación es no verbal. Su característica principal es espontánea, variable con contenidos únicos y dinámica. Un ejemplo de comunicación interpersonal es cuando una persona piensa algo y toma la decisión.' },
      { type: 'paragraph', text: 'La comunicación de masas es el nombre que recibe la interacción entre un emisor único o comunicador y un receptor masivo o audiencia: un grupo numeroso de personas que cumpla simultáneamente con tres condiciones: ser relevante o sea no reducido, ser amplio y heterogéneo, y básicamente ser anónimo.' },
      { type: 'image', alt: 'Imagen comunicación', description: 'Ilustración del PDF sobre comunicación interpersonal y de masas.' }
    ],
  },

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-4-habilidades-comunicativas-y-profesionales-del-secr': {
    toc: [{ id: 'habilidades', title: 'Habilidades comunicativas del secretariado' }],
    blocks: [
      { type: 'heading', level: 2, id: 'habilidades', text: '2.4. Habilidades comunicativas y profesionales del secretariado' },
      { type: 'paragraph', text: 'Las habilidades comunicativas se pueden llamar también competencias comunicativas; son las capacidades de comunicación efectiva que se puede ir desarrollando a lo largo de la vida. Las habilidades comunicativas son la escucha activa, empatía, validación emocional y lenguaje no verbal.' },
      { type: 'heading', level: 3, id: 'profesionales', text: 'Profesionales del secretariado' },
      { type: 'paragraph', text: 'Persona encargada de escribir correspondencia, ordenar y guardar documentos y realizar trabajos administrativos. También es una persona que por oficio está al servicio de otra persona para llevarle la agenda y redactarle la correspondencia, ordenar y guardar los documentos.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá obtener información sobre 10 formas de mejorar las habilidades de comunicación verbal:' }, { type: 'paragraph', text: 'https://www.indeed.com/orientacion-profesional/desarrollo-profesional/mejorar-comunicacion-verbal' }] }
    ],
  }
};
