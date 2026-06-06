import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo 2 (Módulo 2). Rutas sin barra inicial. */
export const modulo2Content: Record<string, ManualPageContent> = {
  "modulo-2": {
    toc: [
      {
        id: "introduccion",
        title: "Introducción"
      },
      {
        id: "mapa-conceptual",
        title: "Mapa conceptual"
      },
      {
        id: "puntos-clave",
        title: "Puntos clave"
      }
    ],
    blocks: [
      {
        type: "callout",
        variant: "intro",
        title: "Introducción",
        blocks: [
          {
            type: "paragraph",
            text: "Organizar un acto puede ser una tarea abrumadora si no se cuenta con la organización y planificación necesaria. La planificación es primordial, con ella se dará comienzo al acto."
          },
          {
            type: "paragraph",
            text: "Se deberá tener la mayor información posible sobre el acto, no se puede organizar igual una boda que un acto benéfico. Se deberá tener en cuenta quién es el anfitrión y el tipo de invitados. Conocer bien el presupuesto con el que se cuenta y si se tienen los medios suficientes para que el acto salga bien."
          },
          {
            type: "paragraph",
            text: "La primera fase trata de no dejar ningún cabo suelto. Preparar un programa que será un documento que incluya paso a paso todo el acto: cronogramas, lista de invitados, itinerarios, zona de entrada y de salida, protocolo, seguridad, discursos, despedida... etc."
          },
          {
            type: "paragraph",
            text: "La fecha y la hora a la cual se producirá el acto; en muchas ocasiones el responsable de protocolo no puede elegir la fecha. Es conveniente buscar una hora de máxima audiencia ya sea día laborable o no. Si se invita a una autoridad es importante fijar la fecha con antelación y ponerse en contacto con su gabinete para comprobar previamente si podrá asistir."
          },
          {
            type: "paragraph",
            text: "Elección del lugar adecuado para su celebración dadas las características del acto. Puede ser al aire libre o en un sitio cerrado. La variedad es enorme: puede ser desde un edificio municipal, un campo de fútbol, una finca, un parque o un salón de bodas. En todos los casos se debe prever tanto el estacionamiento de los vehículos, como la seguridad, la recepción de los invitados, el lugar donde se celebrará propiamente el acto, iluminación y la temperatura."
          },
          {
            type: "paragraph",
            text: "Medios materiales. Todo aquello que se considere necesario para la consecución del evento con éxito; puede ser cintas y tijeras para la inauguración. A continuación, se enumera algunos de ellos: invitaciones, direcciones postales o e-mail, banderas, tarimas, megafonía, carteles, paneles, flores, iluminación, tarjetones, tarjetas, conexión a internet, wifi, mesas, sillas, folletos, repostero, hashtag del evento."
          },
          {
            type: "paragraph",
            text: "Prensa y redes sociales: desde protocolo se procurará que los medios de comunicación puedan desarrollar su labor con la mayor facilidad posible con una buena ubicación, especialmente para los medios gráficos. Con respecto a las Redes Sociales ocurre lo mismo; hoy día es muy importante para las empresas que cualquier actividad consiga una gran repercusión en RRSS. Es barato y llega a un público muy amplio, si bien debe tener en cuenta los posibles inconvenientes que puede generar: si los comentarios son positivos, será bueno para la imagen; de lo contrario se podría tener una crisis de reputación que deberíamos solucionar de inmediato. Invita a tus seguidores a comentar."
          },
          {
            type: "paragraph",
            text: "Seguridad: organizando un evento que requiera seguridad tanto pública como privada, lo mejor será que se escojan profesionales."
          },
          {
            type: "paragraph",
            text: "Ensayo: los días previos preparar todos los elementos que van a ser necesarios el día del evento. Por tanto, el equipo, prensa y seguridad comprobar in situ cómo se desarrollará todo: luces, mesas, sonido, etc. En este ensayo es importante requerir la asistencia del anfitrión."
          },
          {
            type: "paragraph",
            text: "Las variables que se podían presentar. Repaso rápido por si hay alguna incidencia de última hora y cuando empiezan a llegar los invitados."
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        id: "mapa-conceptual",
        text: "Mapa conceptual de la unidad de aprendizaje"
      },
      {
        type: "paragraph",
        text: "Capítulo 2: Técnicas para la organización de actos y planificación de eventos."
      },
      {
        type: "image",
        alt: "Mapa conceptual del Capítulo 2",
        description: "Diagrama del capítulo 2 con dos ramas principales: «Técnicas para la organización de actos» (fases del proyecto protocolario, elección del escenario del evento, invitados, programa del acto: secuencias, preparación del evento: los medios materiales) y «Planificación de eventos» (puntos clave para el éxito, organización y planificación de actos, metodología: pasos a seguir, cronograma de actividades, timing del evento y checklist, presupuesto del evento, eventos con impacto en la RSC, preparación y desarrollo del evento, actividades antes del evento, actividades posteriores, preguntas clave antes de afrontar cualquier tipo de acto)."
      },
      {
        type: "callout",
        variant: "key-points",
        title: "Puntos clave",
        blocks: [
          {
            type: "paragraph",
            text: "En este capítulo se verá las técnicas para la organización de actos y la planificación de eventos en el área de la comunicación social, ya que organizar y planear un evento requiere de mucha organización y planificación. Se abordarán distintos pasos que se debe seguir para conseguir un evento exitoso."
          },
          {
            type: "paragraph",
            text: "Las fases de un proyecto protocolario son fundamentales, ya que permiten realizar un estudio exhaustivo de la temática que se quiere llevar a cabo en el evento, cubriendo las necesidades del proyecto."
          },
          {
            type: "paragraph",
            text: "A la hora de elegir el escenario, se debe tener en cuenta varios factores para que este sea el más idóneo para el evento; aspectos como las dimensiones, la iluminación, el aforo y la ubicación son importantes para llevar a cabo un evento exitoso. Otro elemento fundamental en un evento son los invitados, ya que estos poseen un papel importante en el acto."
          },
          {
            type: "paragraph",
            text: "Para que el evento sea exitoso, se debe elaborar un programa del acto siguiendo unos pasos para su elaboración; por otro lado, se debe tener en cuenta los medios materiales y los recursos físicos del evento."
          },
          {
            type: "paragraph",
            text: "La planificación de eventos es el proceso mediante el cual se gestiona un proyecto; existen unos puntos clave que hacen que el evento sea un éxito, que se verán detalladamente dentro del capítulo."
          },
          {
            type: "paragraph",
            text: "La organización y planificación de actos implica un ciclo de actividades que comprende la programación del evento, entre otras; se verán detalladamente las tres etapas importantes de un evento."
          },
          {
            type: "paragraph",
            text: "Se abordará la responsabilidad social corporativa que posee cada organización con el medio ambiente a la hora de planificar y organizar un evento."
          },
          {
            type: "paragraph",
            text: "En la preparación y desarrollo del evento se debe tener en cuenta una serie de variables para tener un mayor control de este; se considera que hay cuatro puntos fundamentales: planificación, producción, desarrollo y feedback."
          },
          {
            type: "paragraph",
            text: "Se verán las actividades a realizar antes y posteriores del evento para obtener un análisis de los resultados y elaborar un informe."
          }
        ]
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos": {
    toc: [
      {
        id: "tecnicas-organizacion",
        title: "Técnicas para la organización de actos"
      },
      {
        id: "temas",
        title: "Temas de esta sección"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "tecnicas-organizacion",
        text: "2.1 Técnicas para la organización de actos"
      },
      {
        type: "paragraph",
        text: "Preparación del acto protocolario: cuando se hace referencia al protocolo del acto se refiere a dos apartados. Por un lado, la colocación de invitados, anfitriones, prensa o fotógrafos. Y por otro lado, el orden y tiempo en que se desarrolla cada paso del acto."
      },
      {
        type: "paragraph",
        text: "La colocación de la presidencia e invitados requerirá nuestra máxima atención. Nos puede ayudar realizar un croquis de los asientos o lugares y darles una numeración correlativa; de esta manera podremos visualizar exactamente la colocación, teniendo en cuenta que si se trata de un acto oficial se estará a lo que se dispone el Real Decreto 2099/83."
      },
      {
        type: "heading",
        level: 3,
        id: "temas",
        text: "Temas de esta sección"
      },
      {
        type: "list",
        items: [
          "2.1.1 Fases del proyecto protocolario",
          "2.1.2 Elección del escenario del evento",
          "2.1.3 Invitados",
          "2.1.4 Programa del acto: secuencias",
          "2.1.5 Preparación del evento: los medios materiales"
        ]
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos/2-1-1-fases-del-proyecto-protocolario": {
    toc: [
      {
        id: "fases",
        title: "Fases del proyecto protocolario"
      },
      {
        id: "revision-bibliografica",
        title: "Revisión bibliográfica"
      },
      {
        id: "planificacion",
        title: "Planificación del estudio y preparación del acto"
      },
      {
        id: "procesamiento",
        title: "Procesamiento y análisis de la información"
      },
      {
        id: "analisis-informe",
        title: "Análisis de resultado e informe final"
      },
      {
        id: "divulgacion",
        title: "Divulgación de los resultados e introducción"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "fases",
        text: "2.1.1 Fases del proyecto protocolario"
      },
      {
        type: "paragraph",
        text: "Las etapas que comúnmente se establecen son: revisión bibliográfica, planificación del estudio y preparación del acto, ejecución, procesamiento y análisis de la información, análisis de los resultados, redacción del informe final, divulgación de los resultados y su introducción."
      },
      {
        type: "heading",
        level: 3,
        id: "revision-bibliografica",
        text: "Revisión bibliográfica"
      },
      {
        type: "paragraph",
        text: "Es recopilar información de un tema específico para desarrollar un artículo."
      },
      {
        type: "heading",
        level: 3,
        id: "planificacion",
        text: "Planificación del estudio y preparación del acto"
      },
      {
        type: "paragraph",
        text: "La planificación de estudio permite hacer más llevadero la preparación del acto, evitando momentos de agobio y obteniendo mejores resultados."
      },
      {
        type: "heading",
        level: 3,
        id: "procesamiento",
        text: "Procesamiento y análisis de la información"
      },
      {
        type: "paragraph",
        text: "Consiste en recopilación de datos para transformarlos en información útil. Es decir, pasarlo a tablas, gráficas, documentos con el objetivo de obtener la información necesaria para llevar a cabo el acto."
      },
      {
        type: "heading",
        level: 3,
        id: "analisis-informe",
        text: "Análisis de resultado e informe final"
      },
      {
        type: "paragraph",
        text: "El análisis de resultado es procesar toda la información que ha sido recopilada y presentarla de manera ordenada y comprensible. El informe final es un documento formal que el responsable de un proyecto debe elaborar una vez que dicho proyecto concluye para presentar los resultados obtenidos."
      },
      {
        type: "heading",
        level: 3,
        id: "divulgacion",
        text: "Divulgación de los resultados e introducción"
      },
      {
        type: "paragraph",
        text: "Divulgación de resultados es la etapa de culminación de la información recopilada."
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "list",
            items: [
              "Revisión bibliográfica",
              "Planificación del estudio y preparación del acto",
              "Análisis de resultado e informe final",
              "Divulgación de los resultados e introducción"
            ]
          }
        ]
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "Consiste en recopilación de datos para transformarlos en información útil. Es decir, pasarlo a tablas, gráficas, documentos con el objetivo de obtener la información necesaria para llevar a cabo el acto, hace referencia a:",
        options: [
          "a. Revisión bibliografía",
          "b. Análisis de resultado e informe final",
          "c. Procesamiento y análisis de la información"
        ],
        answer: "c. Procesamiento y análisis de la información"
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos/2-1-2-eleccion-del-escenario-del-evento": {
    toc: [
      {
        id: "escenario",
        title: "Elección del escenario del evento"
      },
      {
        id: "dimensiones",
        title: "Las dimensiones"
      },
      {
        id: "iluminacion",
        title: "La iluminación"
      },
      {
        id: "aforo",
        title: "El aforo"
      },
      {
        id: "ubicacion",
        title: "La ubicación"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "escenario",
        text: "2.1.2 Elección del escenario del evento"
      },
      {
        type: "paragraph",
        text: "A la hora de realizar un evento para empresas, uno de los factores más importantes es el escenario dónde se realiza."
      },
      {
        type: "heading",
        level: 3,
        id: "dimensiones",
        text: "Las dimensiones"
      },
      {
        type: "paragraph",
        text: "Un gran escenario es aconsejable para aquellos eventos a los que asistan muchos invitados; aportan la importancia a los conferenciantes y sirven como punto focal del evento, hacia donde van a dirigirse todas las miradas y atención de los asistentes. Pero también es interesante plantear un escenario más pequeño; incluso algo tan sencillo como un atril puede servir. En este caso el evento se dota de un ambiente más íntimo y abierto a la participación de todos los invitados."
      },
      {
        type: "heading",
        level: 3,
        id: "iluminacion",
        text: "La iluminación"
      },
      {
        type: "paragraph",
        text: "Se encarga de crear sensaciones, percepciones y emociones en un evento. Es lo que produce que un entorno sea cálido, acogedor, sobrio e incluso agradable o frío. Además, es un factor que lleva implícito mucha subjetividad ya que afecta directamente al inconsciente. Dependiendo de cómo esté iluminado un espacio, su impresión y repercusión será distinta."
      },
      {
        type: "heading",
        level: 3,
        id: "aforo",
        text: "El aforo"
      },
      {
        type: "paragraph",
        text: "Es uno de los factores más importantes a la hora de escoger un espacio; es importante encontrar un lugar de dimensiones suficientes para que todos los invitados puedan estar cómodamente, sin aglomeraciones, pero evitando espacios sobredimensionados ya que eso puede transmitir una imagen negativa."
      },
      {
        type: "heading",
        level: 3,
        id: "ubicacion",
        text: "La ubicación"
      },
      {
        type: "paragraph",
        text: "Una buena elección en cuanto al lugar de celebración del evento puede convertirse en un buen recuerdo para los asistentes que favorezca el boca a boca, en noticia, consiguiendo una mayor difusión y lograr comunicar con ello quién es la empresa para rentabilizar el trabajo, la inversión y, por encima de todo, la imagen."
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "paragraph",
            text: "Factores importantes para la elección de un escenario:"
          },
          {
            type: "list",
            items: [
              "Las dimensiones",
              "La iluminación",
              "El aforo",
              "La ubicación"
            ]
          }
        ]
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos/2-1-3-invitados": {
    toc: [
      {
        id: "invitados",
        title: "Invitados"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "invitados",
        text: "2.1.3 Invitados"
      },
      {
        type: "paragraph",
        text: "Si los anfitriones son importantes en todo lo que tiene que ver con el protocolo y etiqueta, los invitados no son menos y además mucho más numerosos."
      },
      {
        type: "paragraph",
        text: "En la elección del vestuario, se debe tener presente que muestra nuestra manera de ser, pero en esta ocasión también refleja el respeto al acto y, sobre todo, a quien invita. No hay que perder el propio estilo, pero tampoco imponer con él las convicciones personales. Si se ha elegido acudir al acto, se han aceptado sus normas, y en la mayoría de las ocasiones se requiere cierta etiqueta."
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos/2-1-4-programa-del-acto-secuencias": {
    toc: [
      {
        id: "programa",
        title: "Programa del acto: secuencias"
      },
      {
        id: "partes-principales",
        title: "Partes principales del programa"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "programa",
        text: "2.1.4 Programa del acto: secuencias"
      },
      {
        type: "paragraph",
        text: "El programa es un documento completo en el que se incluye todo lo relativo con la ejecución del acto. Sus partes principales son las siguientes."
      },
      {
        type: "heading",
        level: 3,
        id: "partes-principales",
        text: "Partes principales del programa del acto: secuencias"
      },
      {
        type: "table",
        caption: "Componentes del programa del acto",
        headers: [
          "Elemento",
          "Descripción"
        ],
        rows: [
          [
            "Cronograma",
            "Establecimiento de horarios y paso a paso del acto."
          ],
          [
            "Anexos",
            "Ampliación de información adicional de algunos puntos del cronograma que detallan con profundidad."
          ],
          [
            "Libro de ruta",
            "Itinerario por donde se desarrollará el acto."
          ],
          [
            "Planos",
            "Conjunto de croquis de las instalaciones, recorridos, orden del acto, ordenación protocolaria de los asistentes."
          ],
          [
            "Grafismos",
            "Diseño para elaborar las invitaciones, miniaturas, carteles."
          ],
          [
            "Listados",
            "Lista relacionada con cada invitado al acto."
          ],
          [
            "Documentación",
            "Información por la cual se celebra el acto."
          ],
          [
            "Protocolo",
            "Notas dirigidas de forma personalizada o generalizada a todos los invitados."
          ]
        ]
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "list",
            items: [
              "Cronograma",
              "Anexos",
              "Libro de ruta",
              "Planos",
              "Grafismos",
              "Listados",
              "Documentación",
              "Protocolo"
            ]
          }
        ]
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "La ubicación es uno de los factores más importantes a la hora de escoger un espacio; es importante encontrar un lugar de dimensiones suficientes para que todos los invitados puedan estar cómodamente, sin aglomeraciones, pero evitando espacios sobredimensionados ya que eso puede transmitir una imagen negativa.",
        options: [
          "a. Verdadero",
          "b. Falso"
        ],
        answer: "a. Verdadero"
      }
    ]
  },
  "modulo-2/2-1-tecnicas-para-la-organizacion-de-actos/2-1-5-preparacion-del-evento-los-medios-materiales": {
    toc: [
      {
        id: "medios-materiales",
        title: "Preparación del evento: los medios materiales"
      },
      {
        id: "roles",
        title: "Roles del evento"
      },
      {
        id: "recursos-materiales",
        title: "Recursos materiales"
      },
      {
        id: "recursos-fisicos",
        title: "Recursos físicos"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "medios-materiales",
        text: "2.1.5 Preparación del evento: los medios materiales"
      },
      {
        type: "paragraph",
        text: "Los organizadores de los actos deben definir las distintas necesidades en cuanto a los recursos necesarios para que todo salga bien. Definir qué se necesita y quién es el responsable de cada tarea."
      },
      {
        type: "paragraph",
        text: "Para llevar a cabo un evento y que sea un éxito se debe contar con estos integrantes; cada uno de ellos tiene una función fundamental en el evento."
      },
      {
        type: "heading",
        level: 3,
        id: "roles",
        text: "Roles del evento"
      },
      {
        type: "list",
        items: [
          "Coordinador general de la actividad: es el encargado de coordinar, programar y ejecutar las actividades del acto, supervisar para que el acto llegue a su objetivo.",
          "Maestro de Ceremonia: conductor del acto.",
          "Presentador: se encarga de poner en contacto al participante del evento con el público.",
          "Invitados: persona que ha sido invitada a un evento o acto para que sea participe.",
          "Conferencistas: persona que se dedica a dar charlas delante de público con el objetivo de transmitir mensajes de manera clara.",
          "Sonidista: persona experta en transmisión, producción o emisión de sonido.",
          "Monitores: apoyar tareas asignadas, recibir, atender y despedir invitados.",
          "Seguridad: 1. Brigada de emergencia. 2. Vigilancia.",
          "Medios de comunicación: radio, prensa y televisión, difusión del evento, etc.",
          "Auditorios: encargados de la adecuación del auditorio: iluminación, proyección, equipos audiovisuales, cumplimiento de las normas de seguridad dentro del recinto, apoyo personal de evento en lo relacionado a ingreso de personas al auditorio, manejo de equipos, etcétera.",
          "Mantenimiento: traslado equipos, apoyo adecuación sitios asignados para el evento, etc.",
          "Servicios Generales: aseo sitios adecuados para el evento, baños públicos, manejo greca-café, etc.",
          "Conductores: traslado personal del evento, invitados, etc.",
          "Acto social: personal encargado del refrigerio, almuerzo, cóctel, etc."
        ]
      },
      {
        type: "heading",
        level: 3,
        id: "recursos-materiales",
        text: "Recursos materiales"
      },
      {
        type: "paragraph",
        text: "Alguno de los recursos materiales que se llevan a cabo en un evento son los siguientes: banderas, astas, atril, himno, escudo institucional, mesas honor, recepción, acto social, saludo protocolario máxima autoridad, reservados, bebidas y alimentos, equipos de apoyo audiovisual, tarjetas de invitación, formato listo de invitados, carpas, cámara fotográfica."
      },
      {
        type: "paragraph",
        text: "Dependiendo de qué tipo de evento sea se utilizarán objetos como por ejemplo las banderas, himno."
      },
      {
        type: "heading",
        level: 3,
        id: "recursos-fisicos",
        text: "Recursos físicos"
      },
      {
        type: "paragraph",
        text: "Se debe elegir el lugar según las necesidades del acto público y el número de personas invitadas. Tener muy claro que todo lo que esté ahí tenga una razón justificada."
      },
      {
        type: "list",
        items: [
          "Espacios para otras actividades dentro del evento: inscripción, acto social, reuniones conexas, etc.",
          "Sala VIP: sala con acceso restringido."
        ]
      },
      {
        type: "activity",
        title: "Actividad de participación (FORO)",
        text: "Realiza una búsqueda en internet sobre el papel y la función de un maestro de ceremonia, y compártelo con tus compañeros/as en el foro."
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "Algunos de los recursos materiales que podemos encontrar en un evento serían:",
        options: [
          "a. Himno",
          "b. Astas",
          "c. Escudo institucional",
          "d. Seguridad",
          "e. Organizadora de eventos"
        ],
        answer: "a, b y c (himno, astas, escudo institucional)"
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento": {
    toc: [
      {
        id: "planificacion-eventos",
        title: "Planificación del evento"
      },
      {
        id: "temas",
        title: "Temas de esta sección"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "planificacion-eventos",
        text: "2.2 Planificación del evento"
      },
      {
        type: "paragraph",
        text: "La planificación de eventos es el proceso mediante el cual se gestiona un proyecto, como una reunión, convención, feria comercial, ceremonia, fiesta, el lanzamiento de un nuevo producto, etc. Asimismo, incluye la elaboración de presupuestos, el establecimiento de cronogramas, la selección y reserva de los lugares del evento, la obtención de permisos, la planificación de alimentos, la coordinación de transporte, entre otras actividades."
      },
      {
        type: "paragraph",
        text: "Para poder llevar a cabo la elaboración exitosa de un evento se tendrá que tener en cuenta la planificación de esta, ya que la planificación de eventos en el área de la Comunicación Social es la habilidad de la organización de un convenio, una ceremonia o por ejemplo un evento político o una competencia deportiva. El experto en esta disciplina debe trabajar sobre el presupuesto, constituir las fechas del acontecimiento, elegir y reservar un lugar apropiado, la obtención de todas las autorizaciones necesarias con las jurisdicciones y la conexión de todos los involucrados de logística del evento. De este modo es mucho menos probable que algo salga mal o fuera de lo planeado."
      },
      {
        type: "heading",
        level: 3,
        id: "temas",
        text: "Temas de esta sección"
      },
      {
        type: "list",
        items: [
          "2.2.1 Puntos clave para el éxito en la organización de eventos",
          "2.2.2 Organización y planificación de actos",
          "2.2.3 Metodología: pasos a seguir",
          "2.2.4 Cronograma de actividades",
          "2.2.5 Timing del evento y checklist",
          "2.2.6 Presupuesto del evento",
          "2.2.7 Eventos con impacto en la responsabilidad social corporativa",
          "2.2.8 Preparación y desarrollo del evento",
          "2.2.9 Actividades a realizar antes del evento",
          "2.2.10 Actividades posteriores",
          "2.2.11 Preguntas clave antes de afrontar cualquier tipo de acto"
        ]
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-1-puntos-clave-para-el-exito-en-la-organizacion-de-e": {
    toc: [
      {
        id: "puntos-clave-exito",
        title: "Puntos clave para el éxito"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "puntos-clave-exito",
        text: "2.2.1 Puntos clave para el éxito en la organización de eventos"
      },
      {
        type: "paragraph",
        text: "Los puntos clave para que un evento sea un éxito se basa en la organización y la planificación de este."
      },
      {
        type: "paragraph",
        text: "El organizador de eventos debe crear un objetivo de la necesidad de su cliente; este podría ser un evento deportivo, lanzamiento de algo, un festejo o la celebración de una empresa. Es muy importante que el especialista trabaje en la ubicación, el contenido y la lista de invitados."
      },
      {
        type: "paragraph",
        text: "La planificación de evento la manejan mayormente profesionales de la comunicación social. Solo un adecuado servicio y clasificación de eventos logrará que sea un éxito y así satisfacer en la medida de lo posible a un cliente. Los especialistas en este tema tienen rapidez mental y flexibilidad, que puede impedir obstáculos más fáciles."
      },
      {
        type: "paragraph",
        text: "El éxito de un evento se evalúa en gran parte cuando este ha finalizado; por ello, las metas que estableces al principio del ciclo de planificación son importantes para estudiarlo."
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-2-organizacion-y-planificacion-de-actos": {
    toc: [
      {
        id: "organizacion-planificacion",
        title: "Organización y planificación de actos"
      },
      {
        id: "pre-evento",
        title: "Pre evento"
      },
      {
        id: "ejecucion",
        title: "Ejecución del evento"
      },
      {
        id: "post-evento",
        title: "Post evento"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "organizacion-planificacion",
        text: "2.2.2 Organización y planificación de actos"
      },
      {
        type: "paragraph",
        text: "La gestión de eventos implica un ciclo de actividades que comprende la programación, financiación, producción y comunicación de un evento que se desarrolla durante todo el proceso del diseño y planificación, organización, ejecución y evaluación."
      },
      {
        type: "paragraph",
        text: "Las fases de un evento se pueden distinguir en tres etapas importantes: pre evento, evento y después del evento."
      },
      {
        type: "heading",
        level: 3,
        id: "pre-evento",
        text: "1. Pre evento"
      },
      {
        type: "paragraph",
        text: "En esta fase se establecen los objetivos, estrategias, fines y tareas que se deben realizar durante todo el proceso, así como determinar las necesidades y expectativas de los posibles asistentes. Se establece un cronograma de actividades a realizar y el tiempo de ejecución de las mismas. Una vez definida toda la operatividad del evento, se decidirán los recursos necesarios para su ejecución."
      },
      {
        type: "paragraph",
        text: "Las tareas y actividades del pre evento son: elección del comité organizador, elección de la fecha, hora y duración de este, lugar del evento, diseño del programa del evento, planificación temporal y elaboración del presupuesto."
      },
      {
        type: "heading",
        level: 3,
        id: "ejecucion",
        text: "2. Ejecución del evento"
      },
      {
        type: "paragraph",
        text: "Esta fase comprende todos los trabajos concernientes con la producción del evento. En esta fase están implícitas las tareas que se planificaron en las etapas posteriores y requieren de su realización; coordinar el equipo técnico y el humano para que las actividades del evento se realicen de forma correcta. Contacto con proveedores del servicio, documentación y merchandising, montaje de stands, montaje de sala, señalización de la sede, reunión de comité, ensayos generales, control de desarrollo del evento y control de calidad."
      },
      {
        type: "heading",
        level: 3,
        id: "post-evento",
        text: "3. Post evento"
      },
      {
        type: "paragraph",
        text: "Una vez finalizado el evento se realiza una serie de actividades de cierre para evaluar el evento. Dentro de las actividades de cierre para analizar si el evento se ha desarrollado según lo previsto y comprobar si los resultados se ajustan a lo planeado: tareas y desmontaje post evento, recogida del material, reunión con el equipo de trabajo y agradecimiento a todos los que han contribuido a su desarrollo, evaluar los estándares de calidad, evaluación de cronogramas e informe final del evento."
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "paragraph",
            text: "Fases de un evento — 3 etapas:"
          },
          {
            type: "list",
            items: [
              "Pre evento",
              "Ejecución del evento",
              "Post evento"
            ]
          }
        ]
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "En la fase de ________ se establecen los objetivos, ______ y tareas que se deben realizar durante todo el proceso, así como determinar las ________ y expectativas de los posibles asistentes. Se establece un ________ de actividades a realizar y el tiempo de ejecución de las mismas.",
        options: [
          "a. Pre-evento / estrategias fines / necesidades / cronograma",
          "b. Necesidades / pre-evento / cronograma / estrategias fines",
          "c. Cronograma / estrategias fines / pre-evento / necesidades"
        ],
        answer: "a. Pre-evento / estrategias fines / necesidades / cronograma"
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-3-metodologia-pasos-a-seguir": {
    toc: [
      {
        id: "metodologia",
        title: "Metodología: pasos a seguir"
      },
      {
        id: "etapas",
        title: "Etapas metodológicas"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "metodologia",
        text: "2.2.3 Metodología: pasos a seguir"
      },
      {
        type: "paragraph",
        text: "La metodología son los métodos acerca del procedimiento destinado a la realización de tareas vinculadas con el trabajo, proyecto o investigación."
      },
      {
        type: "paragraph",
        text: "La gestión de un evento de promoción o captación sigue las siguientes etapas metodológicas:"
      },
      {
        type: "heading",
        level: 3,
        id: "etapas",
        text: "Etapas metodológicas"
      },
      {
        type: "list",
        items: [
          "Diseño del evento: con las personas técnicas encargadas se planifica el evento, determinando un objetivo, el formato y el contenido.",
          "Relevamiento de necesidades: a través de una reunión conocen las necesidades del evento y proponen los mejores formatos para este.",
          "Planificación del evento: una vez diseñado el evento se planifica y se realiza el cronograma y lista de verificación de actividades.",
          "Producción de materiales: cuando el evento esté aprobado se procede a diseñar y producir todos los elementos de soporte del evento.",
          "Ejecución del evento: llegada la fecha planificada se realiza el evento. Se monitorea con minuciosidad cada uno de los detalles del mismo.",
          "Evaluación y sistematización: terminado el evento se realiza un informe pormenorizado de la reacción de los participantes respecto al evento."
        ]
      },
      {
        type: "activity",
        title: "Actividad de participación (FORO)",
        text: "Investiga sobre el diseño del evento y la ejecución del evento, ampliando información de estas, y comparte en la actividad de foro con tus compañeros/as."
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-4-cronograma-de-actividades": {
    toc: [
      {
        id: "cronograma",
        title: "Cronograma de actividades"
      },
      {
        id: "importancia",
        title: "Importancia del cronograma"
      },
      {
        id: "elaboracion",
        title: "Proceso de elaboración"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "cronograma",
        text: "2.2.4 Cronograma de actividades. Importancia del cronograma. Proceso de elaboración"
      },
      {
        type: "paragraph",
        text: "El cronograma de actividades determina el tiempo de ejecución de cada una de las tareas a realizar asignando fecha de inicio, duración, final y la secuencia en que se llevará a cabo las tareas. Así mismo permitirá detectar factores externos o internos."
      },
      {
        type: "heading",
        level: 3,
        id: "importancia",
        text: "Importancia en la organización"
      },
      {
        type: "paragraph",
        text: "Este cronograma te permitirá organizar, ejecutar y monitorear todas las actividades o tareas relativas a la estrategia del plan de trabajo para el desarrollo de tu proyecto de negocio o también para cualquier procedimiento dentro de tu empresa de una forma muy ordenada."
      },
      {
        type: "heading",
        level: 3,
        id: "elaboracion",
        text: "Proceso de elaboración"
      },
      {
        type: "paragraph",
        text: "Los pasos para su adecuada elaboración serían:"
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Listar todas las actividades a realizar en una columna.",
          "Disponer el tiempo de ejecución de cada actividad listada.",
          "Indicar estos tiempos de forma gráfica en unidad de tiempo con barras laterales.",
          "Ordenar las actividades cronológica o secuencialmente.",
          "Asignar los recursos, materiales, servicios o productos necesarios para cada actividad listada.",
          "Ajustar el tiempo o secuencia de actividades de acuerdo a la duración total del proyecto.",
          "Actualizar y analizar cambios que pudieran darse durante la ejecución del proyecto."
        ]
      },
      {
        type: "activity",
        title: "Actividad de participación",
        text: "Haz una búsqueda exhaustiva sobre la importancia que poseen los cronogramas en un evento y comparte con tus compañeros/as por qué crees que es importante elaborar uno durante la organización de un evento."
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-5-timing-del-evento-y-checklist": {
    toc: [
      {
        id: "timing-checklist",
        title: "Timing del evento y checklist"
      },
      {
        id: "timing",
        title: "Timing"
      },
      {
        id: "checklist",
        title: "Checklist"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "timing-checklist",
        text: "2.2.5 Timing del evento y checklist: Importancia en la organización y proceso de elaboración"
      },
      {
        type: "heading",
        level: 3,
        id: "timing",
        text: "Timing del evento"
      },
      {
        type: "paragraph",
        text: "El timing, sincronización de un evento, es la forma de ordenar; se ordenará por segmento o bloque de horario lo que pasará desde el primer minuto del evento hasta su final. El timing es la herramienta operativa que permite estructurar el storyboard constituyendo un cronograma que facilitará la ejecución del evento para cumplir todo lo planeado."
      },
      {
        type: "paragraph",
        text: "Lo que el timing pretende es darnos un orden para disminuir el margen de error y evitar caer en la improvisación."
      },
      {
        type: "heading",
        level: 3,
        id: "checklist",
        text: "Checklist"
      },
      {
        type: "paragraph",
        text: "Por otro lado, el checklist, lista de verificación; este listado se suele utilizar para realizar las comprobaciones rutinarias y asegurar que al encargado de estas operaciones no se le pase nada. Es una herramienta de trabajo que ayuda a reducir los errores."
      },
      {
        type: "paragraph",
        text: "La organización y los procesos de elaboración permiten coordinar acciones y mostrar la manera de cómo lograr producir de manera controlada un servicio."
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "¿Qué es la herramienta operativa que permite estructurar el storyboard construyendo un cronograma?",
        options: [
          "a. Checklist",
          "b. Timing",
          "c. Checkout"
        ],
        answer: "b. Timing"
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-6-presupuesto-del-evento": {
    toc: [
      {
        id: "presupuesto",
        title: "Presupuesto del evento"
      },
      {
        id: "importancia",
        title: "Importancia del presupuesto"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "presupuesto",
        text: "2.2.6 Presupuesto del evento: Importancia del presupuesto para dimensionar el evento"
      },
      {
        type: "heading",
        level: 3,
        id: "importancia",
        text: "Importancia del presupuesto"
      },
      {
        type: "paragraph",
        text: "El presupuesto de un evento es un factor fundamental. Se deberá ajustar en todo momento al precio que el cliente va a pagar por la celebración o acto. Gracias a él se puede tener una visión más realista y clara de los recursos económicos de los que se va a disponer; sin él no se puede hacer una correcta admisión de gastos. Lo habitual es que el pago se haga en varias partes; así tendrás que negociar con los proveedores para ajustar los pagos a los momentos en los que ya hayas recibido parte del dinero."
      },
      {
        type: "callout",
        variant: "know-more",
        title: "Para saber más",
        blocks: [
          {
            type: "paragraph",
            text: "En el siguiente enlace se explica más detalladamente cómo hacer un presupuesto para un evento:"
          },
          {
            type: "paragraph",
            text: "https://www.youtube.com/watch?v=Es4lXvXmGFo"
          }
        ]
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-7-eventos-con-impacto-en-la-responsabilidad-social-c": {
    toc: [
      {
        id: "rsc",
        title: "Eventos con impacto en la RSC"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "rsc",
        text: "2.2.7 Eventos con impacto en la responsabilidad social corporativa de la compañía"
      },
      {
        type: "paragraph",
        text: "La Responsabilidad social corporativa (RSC) es la responsabilidad que cada organización tiene con el medio ambiente en que se desenvuelve y con la sociedad de la que hace parte. Se define como la contribución activa y voluntaria al mejoramiento social, económico y ambiental por parte de las empresas, generalmente con el objetivo de mejorar su situación competitiva, valorativa y su valor añadido. El sistema de evaluación de desempeño conjunto de la organización en estas áreas es conocido como el triple resultado."
      },
      {
        type: "callout",
        variant: "know-more",
        title: "Para saber más",
        blocks: [
          {
            type: "paragraph",
            text: "En el siguiente enlace podrá obtener más información sobre la responsabilidad social corporativa RSC en la organización de eventos:"
          },
          {
            type: "paragraph",
            text: "https://madrid.impacthub.net/2023/11/28/la-rsc-en-organizacion-de-eventos/"
          }
        ]
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "¿Qué significan las siglas RSC?",
        options: [
          "a. Recursos Sociales Comunes",
          "b. Responsabilidad Social Corporativa",
          "c. Reglas Sociales Comunitarias"
        ],
        answer: "b. Responsabilidad Social Corporativa"
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-8-preparacion-y-desarrollo-del-evento": {
    toc: [
      {
        id: "preparacion-desarrollo",
        title: "Preparación y desarrollo del evento"
      },
      {
        id: "planificacion",
        title: "Planificación"
      },
      {
        id: "produccion",
        title: "Producción"
      },
      {
        id: "desarrollo",
        title: "Desarrollo"
      },
      {
        id: "feedback",
        title: "Feedback"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "preparacion-desarrollo",
        text: "2.2.8 Preparación y desarrollo del evento"
      },
      {
        type: "paragraph",
        text: "Cuando se trata de organizar un evento se debe tener en cuenta una serie de variables para tener un mayor control sobre el desarrollo de este, coordinar mejor las tareas y tener un mayor seguimiento de todas las fases que lo componen. Desde que un cliente decide organizar un evento hasta la fase final de este siempre hay un largo proceso. Se considera que hay cuatro puntos fundamentales que se deben considerar."
      },
      {
        type: "heading",
        level: 3,
        id: "planificacion",
        text: "Planificación"
      },
      {
        type: "paragraph",
        text: "Es fundamental tener claro el objetivo que se quiere conseguir del evento. Bajo la dirección de un encargado se debe establecer un calendario y hacer todas las especificaciones necesarias para llevar a cabo el evento. También se debe tener en cuenta los medios que se disponen y cuál será la audiencia prevista. Una vez hecho todo esto hay que planificar el presupuesto."
      },
      {
        type: "heading",
        level: 3,
        id: "produccion",
        text: "Producción"
      },
      {
        type: "paragraph",
        text: "Se trata de las actividades previas al evento. En esas actividades se organizan los equipos de trabajo, se asignan tareas, se establecen guías de comunicación entre los equipos. En esta fase toman parte todos los departamentos aportando lo necesario para que el posterior desarrollo del evento sea un éxito."
      },
      {
        type: "heading",
        level: 3,
        id: "desarrollo",
        text: "Desarrollo"
      },
      {
        type: "paragraph",
        text: "Durante la celebración del evento se llevará a cabo todo lo que se ha planificado y producido. Cada punto debe realizarse tal y como está pensado ajustándose al calendario previsto. En caso de eventos importantes se aconseja hacer un ensayo general para que todo salga correctamente el día del evento."
      },
      {
        type: "heading",
        level: 3,
        id: "feedback",
        text: "Feedback"
      },
      {
        type: "paragraph",
        text: "Una vez finalizado el evento toca analizar cómo se ha desarrollado todo. En ella se evalúan las actividades realizadas durante el evento y se sacan conclusiones para mejorar las próximas organizaciones."
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "paragraph",
            text: "Preparación y desarrollo del evento — cuatro puntos fundamentales:"
          },
          {
            type: "list",
            items: [
              "Planificación",
              "Producción",
              "Desarrollo",
              "Feedback"
            ]
          }
        ]
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-9-actividades-a-realizar-antes-del-evento": {
    toc: [
      {
        id: "antes-evento",
        title: "Actividades a realizar antes del evento"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "antes-evento",
        text: "2.2.9 Actividades a realizar antes del evento"
      },
      {
        type: "paragraph",
        text: "En esta fase se establecen los objetivos, estrategias, fines y tareas que se deben realizar durante todo este proceso. En esta etapa de pre-evento se llevan a cabo las siguientes actividades: elección del comité de organización, elección de fecha y hora del evento, planificación y elaboración del presupuesto."
      },
      {
        type: "list",
        items: [
          "Elección del comité de organización: elegir quién se va a encargar de la organización del evento.",
          "Elección de fecha y hora: fijar una fecha y hora para el evento y avisar a los asistentes.",
          "Organización del evento: la persona elegida por el comité de organización será la que lleve a cabo toda la organización de este."
        ]
      },
      {
        type: "quiz",
        title: "Repase lo aprendido",
        question: "¿Cuáles son las actividades a realizar antes del evento?",
        options: [
          "a. Elección del comité de organización, elección de fecha y hora y organización del evento",
          "b. Organización de los invitados, elección del espacio, elaboración de un cronograma",
          "c. Visita guiada, elección de la temática y organización de los recursos"
        ],
        answer: "a. Elección del comité de organización, elección de fecha y hora y organización del evento"
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-10-actividades-posteriores": {
    toc: [
      {
        id: "actividades-posteriores",
        title: "Actividades posteriores"
      },
      {
        id: "estandares",
        title: "Estándares de calidad"
      },
      {
        id: "cronogramas",
        title: "Evolución de cronogramas, timings y checklist"
      },
      {
        id: "encuesta",
        title: "Encuesta de satisfacción"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "actividades-posteriores",
        text: "2.2.10 Actividades posteriores. Análisis de resultado. Elaboración del informe"
      },
      {
        type: "paragraph",
        text: "Una vez finalizado el evento se realiza una serie de actividades de cierre para evaluar el evento. Se evalúan los estándares de calidad, evolución de cronogramas, timings y checklist, encuestas de satisfacción y un informe final del evento en el que se analiza el impacto del evento, así como los resultados finales haciéndose pública las conclusiones."
      },
      {
        type: "heading",
        level: 3,
        id: "estandares",
        text: "Estándares de calidad"
      },
      {
        type: "paragraph",
        text: "Son niveles mínimos o máximos de calidad que se realizan al finalizar un evento; se realiza para mejorar en los próximos eventos."
      },
      {
        type: "heading",
        level: 3,
        id: "cronogramas",
        text: "Evolución de un cronograma, timings y checklist"
      },
      {
        type: "paragraph",
        text: "Llevar a cabo los pasos marcados en el cronograma para que el evento sea un éxito. Timings es un documento con las tareas a realizar meses previos o semanas previas al evento. Checklist: listas de tareas para realizar el evento."
      },
      {
        type: "heading",
        level: 3,
        id: "encuesta",
        text: "Encuesta de satisfacción"
      },
      {
        type: "paragraph",
        text: "Al finalizar el evento a los asistentes se les dará una encuesta para valorar el nivel de satisfacción en el evento y así poder mejorar en el caso que sea necesario."
      },
      {
        type: "callout",
        variant: "remember",
        title: "Recuerde",
        blocks: [
          {
            type: "list",
            items: [
              "Estándares de calidad",
              "Evolución de un cronograma, timings y checklist",
              "Encuesta de satisfacción"
            ]
          }
        ]
      }
    ]
  },
  "modulo-2/2-2-planificacion-del-evento/2-2-11-preguntas-clave-antes-de-afrontar-cualquier-tipo-d": {
    toc: [
      {
        id: "preguntas-clave",
        title: "Preguntas clave"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "preguntas-clave",
        text: "2.2.11 Las preguntas clave antes de afrontar cualquier tipo de acto"
      },
      {
        type: "paragraph",
        text: "Estas preguntas ayudan a aclarar el panorama frente a la realización de los eventos sin importar el tamaño."
      },
      {
        type: "list",
        items: [
          "¿Qué tipo de evento estás planeando?",
          "¿Cuál es el presupuesto del evento?",
          "¿Cuántos invitados o asistentes tiene el evento?",
          "¿A quién va dirigido el evento?",
          "¿En qué fecha se debe ejecutar el evento?"
        ]
      }
    ]
  }
};
