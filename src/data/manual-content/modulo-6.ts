import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo 6 */
export const modulo6Content: Record<string, ManualPageContent> = {
  'modulo-6': {
    toc: [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    blocks: [
      { type: 'heading', level: 2, id: 'intro', text: 'Introducción' },
      { type: 'paragraph', text: 'Seguridad y protocolo, binomio inseparable. Las razones para ello son las siguientes, las características de las autoridades y personalidades obligan a adoptar medidas de seguridad, el interés de determinadas personas y grupos por aprovechar para hacer rei funcional o estructural del acontecimiento, que obliga a prevenir contingencias que puedan ocurrir: funcionales, urgencias y accidentes.' },
      { type: 'paragraph', text: 'La planificación de las acciones de protección busca la seguridad integrada. Esta se logra formulando hipótesis peligrosas, para detectar y controlar riesgos y prevenirlos. En acontecimientos con presencia masiva de invitados son muy importantes controles de acceso suficientes para evitar las filas interminables de personas, que afectan de manera importante a la estética del acto, el desarrollo secuencial y al orden, creando múltiples protestas y quejas.' },
      { type: 'paragraph', text: 'Durante el desarrollo del acto, todos los servicios serán activados. El documento base, que nos facilita el conocimiento de la emisión y las responsabilidades de todo el personal de apoyo, será el cronograma. El cronograma determina la secuencia cronológica de todas las acciones a desarrollar y a quien compete la responsabilidad de su correcto desarrollo. Debe quedar muy claro que la seguridad consiste en no dejar que nada dependa de la buena o la mala suerte, y por ello la coordinación y la colaboración de todos los servicios es esencial.' },
      { type: 'paragraph', text: 'El protocolo, como elemento rector de los actos, debe buscar la eficacia expresiva, que haga realidad, desde el punto de vista de la comunicación, el orden y la estética. Por otro lado, las nuevas tecnologías están cambiando la forma de comunicarse de muchas personas. El encuentro cara a cara, de antaño está dejando paso a la comunicación por medio de software (programas) y hardware (teléfonos, tabletas, ordenadores). La acercan a los que están más lejos, pero nos alejan de quienes nos rodean. Pero en este caso se verá cómo funciona la ciberseguridad y sus aspectos más importantes.' },
      { type: 'callout', variant: 'intro', title: 'Mapa conceptual de la unidad', blocks: [{ type: 'paragraph', text: 'Capítulo 6: La seguridad y el protocolo y las nuevas tecnologías en el protocolo. La seguridad y el protocolo: La importancia del dispositivo de seguridad, Diferenciación entre prevención y emergencia, El personal cualificado para el dispositivo de seguridad, La prevención de riesgos laborales. Las nuevas tecnologías en el protocolo.' }] },
      { type: 'callout', variant: 'key-points', title: 'Puntos clave', blocks: [{ type: 'paragraph', text: 'Tanto la seguridad como el protocolo intentan contrarrestar cualquier inconveniente que lo perjudique. La diferencia entre seguridad y protocolo se verá más detalladamente en este capítulo.' }, { type: 'paragraph', text: 'La importancia del dispositivo de seguridad: a veces, cuando se diseña un evento y se prepara la pre-producción del mismo el gestor del evento debe tener en cuenta la seguridad.' }, { type: 'paragraph', text: 'Diferenciación entre prevención y emergencia: cualquier empresario debe contar con los recursos y la capacitación necesaria para hacer frente a una situación que pueda poner en riesgo a sus trabajadores. Es por esto que dentro de un Plan de Prevención de Riesgos Laborales hay que desarrollar un Plan de emergencia y evacuación para cumplir con la legislación al respecto y garantizar la salud y seguridad de los trabajadores en cada momento.' }, { type: 'paragraph', text: 'Organismos especializados en el ámbito de la ciberseguridad: Agencia española de protección de datos, Centro de criptología nacional, Grupo de delitos telemáticos de la guardia civil.' }] }
    ],
  },

  'modulo-6/6-1-la-seguridad-y-el-protocolo': {
    toc: [{ id: 'seguridad', title: 'La seguridad y el protocolo' }],
    blocks: [
      { type: 'heading', level: 2, id: 'seguridad', text: '1. La seguridad y el protocolo' },
      { type: 'paragraph', text: 'Tanto la seguridad como el protocolo intentan contrarrestar cualquier inconveniente que lo perjudique. La diferencia entre seguridad y protocolo es:' },
      { type: 'paragraph', text: 'El Protocolo presenta solucionar problemas de normalización y formalización de tal manera que permita la realización de un acto ordenadamente, y atribuyendo a cuantas personas y organizaciones tomen parte activa en él, los honores que les corresponden, con objeto de proyectar la imagen adecuada.' },
      { type: 'paragraph', text: 'La Seguridad presenta solucionar riesgos y evitar vulnerabilidades contra la estabilidad y el desarrollo del acto, las personas, los recursos e infraestructuras empleadas, y la información que se genera y utiliza; permitiendo obtener un buen grado de probabilidad de que el objeto primordial de la actividad a desarrollar, se consiga a pesar de las circunstancias que puedan interferirlo.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrarás en enlace en el cual podrás obtener más información sobre la seguridad y el protocolo:' }, { type: 'paragraph', text: 'https://cronicaseguridad.com/2019/10/01/protocolo-y-seguridad-convergencia-o-conflicto/' }] }
    ],
  },

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-1-la-importancia-del-dispositivo-de-seguridad': {
    toc: [{ id: 'dispositivo', title: 'La importancia del dispositivo de seguridad' }],
    blocks: [
      { type: 'heading', level: 2, id: 'dispositivo', text: '6.1.1 La importancia del dispositivo de seguridad' },
      { type: 'paragraph', text: 'A veces, cuando se diseña un evento y se prepara la pre-producción del mismo el gestor del evento debe tener en cuenta la seguridad. Aunque no se esté hablando del equipo de seguridad de grandes producciones o eventos que es, las previsiones que hay que hacer en cualquier acto salen de emergencia. Se hace referencia a otras facetas que se encomiendan a profesionales de la seguridad como acotación de espacios concretos, control de acceso en determinados actos, reserva de lugares para descenso de coches de autoridades e invitados especiales, control de circulación de vehículos dentro de un recinto privado o cerrado para ordenamiento de su estacionamiento, labores de custodia de premios u otros objetos de valor que está previsto se desarrolle con orden.' },
      { type: 'paragraph', text: 'En este sentido, la seguridad siempre es un factor relevante, de la misma manera que son los soportes gráficos y equipamientos audiovisuales, luminotécnicos, de ornato y decorativos, de logística y tramoya, del personal auxiliar.' }
    ],
  },

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-2-diferenciacion-entre-prevencion-y-emergencia': {
    toc: [{ id: 'prevencion-emergencia', title: 'Diferenciación entre prevención y emergencia' }, { id: 'plan-emergencia', title: 'Plan de emergencia' }, { id: 'plan-evacuacion', title: 'Plan de evacuación' }],
    blocks: [
      { type: 'heading', level: 2, id: 'prevencion-emergencia', text: '6.1.2 Diferenciación entre prevención y emergencia' },
      { type: 'paragraph', text: 'Cualquier empresario debe contar con los recursos y la capacitación necesaria para hacer frente a una situación que pueda poner en riesgo a sus trabajadores. Es por esto que dentro de un Plan de Prevención de Riesgos Laborales hay que desarrollar un Plan de emergencia y evacuación para cumplir con la legislación al respecto y garantizar la salud y seguridad de los trabajadores en cada momento.' },
      { type: 'paragraph', text: 'Un plan de emergencia es un documento en el que se recoge el conjunto de medidas de protección y prevención ya previstas que tienen la finalidad de evitar accidentes en el entorno laboral. En él se involucran todos los directivos y empleados de la empresa, ya que debe tratarse de una serie de acciones coordinadas para reducir costes humanos o materiales antes, durante y después de una emergencia.' },
      { type: 'paragraph', text: 'El plan de emergencia deriva del artículo 20 de la Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales. En este artículo de Medidas Urgentes se especifica que el empresario responsable analizará las situaciones de emergencia que puedan presentarse en su entorno laboral y adoptará las medidas necesarias en respecto a la lucha contra incendios, evacuación de los trabajadores y en materia de primeros auxilios.' },
      { type: 'paragraph', text: 'Para ello, los trabajadores deberán contar con la formación necesaria y disponer del material adecuado para actuar de manera organizada y eficaz ante estas situaciones. Asimismo, el empresario tendrá que comprobar periódicamente el correcto funcionamiento del plan de emergencia.' },
      { type: 'paragraph', text: 'Para actuar con eficacia, en cualquier plan de emergencias es conveniente concretar los siguientes apartados:' },
      { type: 'list', ordered: false, items: ['Identificar y analizar las amenazas y los tipos de situaciones graves que pueden afectar a la empresa.', 'Analizar la probabilidad de que una amenaza específica provoque una situación de emergencia.', 'Definir los recursos con los que debe contar la empresa para evitar y atender una emergencia.', 'Designar a las personas encargadas de actuar y organizar planes periódicos de formación de los trabajadores.', 'Grupos de apoyo para la coordinación de la evacuación, salvamento y rescate de personas.'] },
      { type: 'heading', level: 3, id: 'plan-evacuacion', text: 'Plan de evacuación' },
      { type: 'paragraph', text: 'En toda situación de emergencias se debe prever, a su vez, con un plan de evacuación, que debe pautar el procedimiento a seguir para que las personas protejan su vida ante una emergencia mediante su evacuación. Este plan también es un procedimiento que deben conocer todas las personas pertenecientes a la empresa, incluyendo a sus visitantes, quienes, mediante la adecuada señalización, deben distinguir claramente las entradas y salidas de emergencia.' },
      { type: 'paragraph', text: 'Prevención: Es el conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo. Se entiende como riesgo laboral la posibilidad de que un trabajador sufra un determinado daño derivado del trabajo.' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Apartados de plan de emergencia: Identificar y analizar las amenazas, Analizar probabilidad de amenazas, Definir recursos, Designar a las personas encargadas, Grupos de apoyo.' }] },
      { type: 'quiz', title: 'Repase lo aprendido — Verdadero o falso', question: 'La prevención es el conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo.', options: ['a. Verdadero', 'b. Falso'], answer: 'a. Verdadero' }
    ],
  },

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-3-el-personal-cualificado-para-el-dispositivo-de-seg': {
    toc: [{ id: 'personal', title: 'El personal cualificado' }, { id: 'identificacion', title: 'Identificación' }, { id: 'autorizacion', title: 'Autorización' }, { id: 'registro', title: 'Registro' }, { id: 'acreditacion', title: 'Acreditación' }],
    blocks: [
      { type: 'heading', level: 2, id: 'personal', text: '6.1.3 El personal cualificado para el dispositivo de seguridad' },
      { type: 'paragraph', text: '1.3 ELPERSONALCUALIFICADOPARAELDISPOSITIVODEseguridadLaformamáseficazparacontrolarelaccesoaunazonadondelaafluenciadepersonasescontinua, esconvigilanciaprivadayaquíelpapeldelvigilantedeseguridadesesencial. Posiblementeelcontroldeaccesossealafunciónmásdesempeñadaporlosvigilantesdeseguridadennuestropaís. Setratadeunserviciomuytransversalyque, sonescasosloslugaresquecontandoconunserviciodeseguridadofrecidoporunaempresaprofesionalnodispongandecontrolensusaccesos. Yaseancentrosoparquescomerciales, edificiospúblicosoprivados, residencialesocomunidadesdevecinos, eventos, etc. Contarconunvigilantedeseguridadprivadaparacontrolarlosaccesosgeneraunplusdeseguridadqueúnicamentecondispositivoselectrónicosnoseconsigue. Eselpilardelsistemaintegraldeseguridad, distinguiendoademáscontroldeaccesoapersonas, vehículos, mercancías, etc. ApartadosdeplandeemergenciaIdentificaryanalizarlasamenazasAnalizarprobalidadesdeamenzasDefinirrecursosDesignaralaspersonasencargadasGruposdeapoyoLasfuncionesallevaracaboporelvigilantedeseguridadparauncontroldeaccesosseestablecenencuatropasos: IdentificaciónAutorizaciónRegistroAcreditaciónLafunciónprincipaldelvigilantedeseguridadenelcontroldeaccesosesgarantizareldesarrollodelaactividadqueserealizaenelinteriordelazonaaprotegerdeformaadecuada, sinningúnelementoquepuedaalterarla. Ahíresidelaimportanciadecontarconprofesionalesdebidamenteformadosyespecializadosparaeldesarrollodesulabordemaneraeficaz. Laidentificacióndelapersonaquequiereaccedereselobjetivofundamental. Hayqueconocerquiénaccedeaunainstalaciónyenquécondicioneslohace. Estoconsisteencomprobarpormediosdocumentalesquelapersonaquevaaaccederesquiendiceser. Paraello, elpersonaldeseguridadprivadadebeconocerlosdocumentosválidosparalaidentificaciónysusmedidasdeseguridaddeformaque, siunapersonamalintencionadaenseñaundocumentofalso, porejemplo, diciendoqueesinspectordehaciendaotrabajo, elvigilantelodescubraenelcontroldeaccesoynolepermitalaentrada. Recuerde' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Funciones del vigilante de seguridad: Identificar, Autorizar, Registrar, Acreditar.' }] }
    ],
  },

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-4-la-prevencion-de-riesgos-laborales-para-el-persona': {
    toc: [{ id: 'prl', title: 'Prevención de riesgos laborales' }, { id: 'seguridad', title: 'Seguridad' }, { id: 'salud', title: 'Salud laboral' }, { id: 'ergonomia', title: 'Ergonomía' }, { id: 'psicosociologia', title: 'Psicología / psicosociología' }, { id: 'epi', title: 'Equipos de protección individual' }],
    blocks: [
      { type: 'heading', level: 2, id: 'prl', text: '6.1.4 La prevención de riesgos laborales para el personal de protocolo, comunicación y seguridad. Nociones básicas' },
      { type: 'paragraph', text: 'La prevención de riesgos en el trabajo constituye la línea de acción en un medio ambiente ocupacional adecuado, con condiciones justas, donde los trabajadores puedan desarrollar una actividad con dignidad y donde sea posible su participación para la mejora de las condiciones de seguridad y salud.' },
      { type: 'paragraph', text: 'La forma óptima de prevenir es usar una combinación de todas las medidas preventivas, no solo Equipos de Protección Individual (EPI). La aplicación de una combinación de medidas de control puede proporcionar un grado adicional de protección.' },
      { type: 'paragraph', text: 'La información sobre los EPI, elaborada con el Instituto Nacional de Seguridad y Salud en el Trabajo, se recoge en el Anexo II.' },
      { type: 'paragraph', text: 'Las nociones básicas de prevención de Riesgo Laboral consta de cuatro especialidades:' },
      { type: 'list', ordered: false, items: ['Seguridad.', 'Higiene Industrial.', 'Ergonomía y Psicosociología.', 'Plan de Vigilancia de la Salud.', 'Reconocimientos Médicos Específicos según los riesgos asociados al puesto de trabajo.'] },
      { type: 'paragraph', text: 'Evaluación de Riesgos: Es un informe, realizado por un Técnico de Prevención en el que se evalúa la probabilidad de que se materialice un daño laboral en cada puesto de trabajo. Incluirá informes sobre riesgos Ergonómicos Pantalla Visualización de Datos, tareas repetitivas, manipulación de cargas Seguridad.' },
      { type: 'paragraph', text: 'Se debe realizar una nueva evaluación de riesgos en los siguientes casos:' },
      { type: 'list', ordered: false, items: ['Cambio en las condiciones de trabajo nuevos equipos, reubicación de puesto de embarazo, periodo de lactancia, discapacitado físico, alergia.'] },
      { type: 'paragraph', text: 'Medidas de Emergencia: Es un Informe en el que se organiza un Plan de Evacuación de las instalaciones en caso de emergencia. Se designará a una serie de trabajadores responsables. Se realizará una simulación y te informarán de lo que tienes que hacer ante estas situaciones.' },
      { type: 'paragraph', text: 'Investigación de Accidentes: Los Técnicos de Prevención investigan todos los accidentes producidos con el objeto de averiguar las causas y evitar que se vuelvan a producir.' },
      { type: 'heading', level: 3, id: 'epi', text: 'Equipos de Protección Individual (EPI´s)' },
      { type: 'paragraph', text: 'EPI es cualquier equipo que cumpla los requisitos como tal, destinado a ser llevado por el trabajador para que le proteja de uno o varios riesgos que puedan amenazar su seguridad o su salud. Ejemplos de EPI´s: Gafas, Mascarillas, Guantes, Mandiles contra Rayos X, Botas, Cascos, Chaquetas, Etc...' },
      { type: 'paragraph', text: 'Como trabajador los utilizarás y cuidarás correctamente, siguiendo las instrucciones de uso del fabricante.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrarás un enlace en el cual podrás obtener más información sobre los EPI´s:' }, { type: 'paragraph', text: 'https://www.insst.es/materias/equipos/epi' }] },
      { type: 'quiz', title: 'Repase lo aprendido', question: '¿Cuáles son las nociones básicas del riesgo laboral?', options: ['a. Psicología, seguridad, salud laboral y ergonomía.', 'b. Ciberseguridad, conocimiento de la empresa, jerarquía de valores.', 'c. Cronograma, hoja de registro y prevención laboral.'], answer: 'a. Psicología, seguridad, salud laboral y ergonomía.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo': {
    toc: [{ id: 'tecnologias', title: 'Las nuevas tecnologías en el protocolo' }],
    blocks: [
      { type: 'heading', level: 2, id: 'tecnologias', text: '2. Las nuevas tecnologías en el protocolo' },
      { type: 'paragraph', text: 'Nos encontramos a comienzos del siglo XXI, vivimos en una era tecnológica llena de innovación, oportunidades, mejoras y peligros. Es cierto que la tecnología nos abre infinidad de caminos, caminos que tenemos que descubrir a base de ensayo y error, no hay mayor aprendizaje que aprender de los errores.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-1-tecnologia-aplicada-al-protocolo': {
    toc: [{ id: 'tecnologia', title: 'Tecnología aplicada al protocolo' }],
    blocks: [
      { type: 'heading', level: 2, id: 'tecnologia', text: '6.2.1 Tecnología aplicada al protocolo' },
      { type: 'paragraph', text: 'La tecnología forma parte de nuestras vidas. Desde el momento que nacemos y nuestros familiares mandan una foto de un bebé a través de un dispositivo ya estamos poniendo información personal a disposición del mundo.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-2-ciberseguridad-basica': {
    toc: [{ id: 'ciberseguridad', title: 'Ciberseguridad básica' }],
    blocks: [
      { type: 'heading', level: 2, id: 'ciberseguridad', text: '6.2.2 Ciberseguridad básica' },
      { type: 'paragraph', text: 'La ciberseguridad es la práctica de defender los ordenadores, los servidores, los dispositivos móviles, los sistemas electrónicos, las redes y los datos de ataques maliciosos.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-3-proteccion-de-datos-e-informacion': {
    toc: [{ id: 'proteccion-datos', title: 'Protección de datos e información' }],
    blocks: [
      { type: 'heading', level: 2, id: 'proteccion-datos', text: '6.2.3 Protección de datos e información' },
      { type: 'paragraph', text: 'La seguridad de la información protege la integridad y la privacidad de los datos, tanto en el almacenamiento como en el tránsito.' },
      { type: 'paragraph', text: 'Para evitar en la medida de lo posible la ciberdelincuencia solo es necesario seguir una serie de pautas muy básicas y sencillas pero efectivas para ponerse lo muy difícil a los ladrones de datos.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-4-riesgos-tecnologicos': {
    toc: [{ id: 'riesgos', title: 'Riesgos tecnológicos' }, { id: 'phishing', title: 'Phishing' }, { id: 'malware', title: 'Malware' }, { id: 'ransomware', title: 'Ransomware' }],
    blocks: [
      { type: 'heading', level: 2, id: 'riesgos', text: '6.2.4 Riesgos tecnológicos' },
      { type: 'paragraph', text: 'Dentro de las nuevas tecnologías se encuentra el protocolo de ciberseguridad. El aumento de los ataques se atribuye al incremento de los puntos de acceso de más riesgo y a la falta de atención a la seguridad y la protección de datos.' },
      { type: 'list', ordered: false, items: ['Phishing', 'Malware', 'Ransomware'] },
      { type: 'paragraph', text: 'Phishing, malware, ransomware son nuevos conceptos con los cuales, desgraciadamente, estamos cada vez más familiarizados. Ante esta situación, se lanza un proyecto para concienciar, formar y asesorar a las pymes y personas autónomas en el mundo de la Ciberseguridad.' }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-5-organismos-especializados': {
    toc: [{ id: 'organismos', title: 'Organismos especializados' }, { id: 'aepd', title: 'Agencia Española de Protección de Datos' }, { id: 'ccn', title: 'Centro de Criptología Nacional' }, { id: 'gdt', title: 'Grupo de Delitos Telemáticos de la Guardia Civil' }],
    blocks: [
      { type: 'heading', level: 2, id: 'organismos', text: '6.2.5 Organismos especializados' },
      { type: 'paragraph', text: 'En nuestro país tenemos organismos especializados en este ámbito.' },
      { type: 'list', ordered: false, items: ['La agencia española de protección de datos.', 'El centro de criptología nacional.', 'El grupo de delitos telemáticos de la guardia civil.'] }
    ],
  },

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-6-protocolo-de-ciberseguridad': {
    toc: [{ id: 'protocolo-ciber', title: 'Protocolo de ciberseguridad' }, { id: 'analisis', title: 'Análisis de herramientas' }, { id: 'diagnostico', title: 'Diagnóstico de seguridad' }, { id: 'formacion', title: 'Formación interna' }, { id: 'atencion', title: 'Servicio de atención continuada' }],
    blocks: [
      { type: 'heading', level: 2, id: 'protocolo-ciber', text: '6.2.6 Protocolo de ciberseguridad' },
      { type: 'paragraph', text: 'En qué consiste el servicio de Protocolo de Ciberseguridad:' },
      { type: 'list', ordered: true, items: ['Visita a la empresa, análisis de las herramientas y del uso de las tecnologías susceptibles de ataques.', 'Emisión de un informe de diagnóstico de seguridad en Internet, y propuestas con las soluciones más adecuadas.', 'Formación de los equipos internos de la empresa. Con una exposición clara, entendedora y entretenida, nos introduciremos en el mundo de la ciberseguridad y, a partir de casos prácticos, conoceremos las vulnerabilidades a las que están sometidas las empresas y, lo que es más importante, descubriremos cómo podemos y tenemos que protegernos. Entregable final con las conclusiones y acciones sugeridas.', 'Servicio de atención continuada para solucionar consultas.'] },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre las nuevas tecnologías en el protocolo:' }, { type: 'paragraph', text: 'https://telademoda.com/otras/protocolo/protocolo-el-correcto-uso-de-las-nuevas-tecnologias/' }] },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Organismos especializados en el ámbito de la ciberseguridad: Agencia española de protección de datos, Centro de criptología nacional, Grupo de delitos telemáticos de la guardia civil.' }] }
    ],
  }
};
