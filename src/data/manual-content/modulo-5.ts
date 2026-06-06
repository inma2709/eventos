import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo 5 */
export const modulo5Content: Record<string, ManualPageContent> = {
  'modulo-5': {
    toc: [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    blocks: [
      { type: 'heading', level: 2, id: 'intro', text: 'Introducción' },
      { type: 'paragraph', text: 'PuntosclaveINTRODUCCIÓNLacomunicaciónesesencialencualquiertipodeactividadorganizada, siendounodelosfactoresimprescindiblesparaqueéstafuncioneysedesarrolleadecuadamente. Cualquieractividadhumanasedesarrollaatravésdelacomunicación. Laspropiasorganizaciones, amedidaquesehanhechomáscomplejasydiversificadosuradiodeactuación, hanentendidoquelacomunicaciónenlaempresaconstituyeunodeloselementosmásimportantesparasupropiodesarrollo. Enlaeradigital, enlaquenosencontramos, loscanalessocialespermiteninteraccionesaunavelocidaddesconocidaanteriormente, lacomunicacióncorporativaadquiereunaimportanciamuchomásrelevante. Enlasempresas, losefectospositivosdelacomunicaciónsonevidentes: mejoralacompetitividaddelaorganización, asícomolaformaenlaquepuedeadaptaraloscambiosqueseproduzcanensuentorno, conelfindeconseguirlosobjetivosquesehayanpropuestoinicialmente. Almismotiempo, laexistenciadeunacomunicaciónenlaempresaeficaz, fomentalamotivacióndelosempleados, asícomoelcompromisoylaimplicaciónenlastareascorporativas, creandounclimadetrabajointegrador. Dentrodelacomunicaciónenlaempresa, podemosdistinguirentre : internayexterna, enestecapítuloseverácadaunadeellasmásdetalladamente. Severácomolosmediosdecomunicaciónjueganunpapelfundamentalencuantoalacomunicación, yaque, esunintermedioquellegaatodos /as, desdediferentesmedios, yasea, porradio, televisión, periódicos, etc. Porelloelmensajequetransmitedebeestarclaroyconciso, paraque, todos /asseancapacesdedescifrarelcódigoemitido.' },
      { type: 'callout', variant: 'intro', title: 'Mapa conceptual de la unidad', blocks: [{ type: 'paragraph', text: 'Capítulo 5: La comunicación en las instituciones y las empresas y comunicación habitual con los medios de comunicación. La comunicación en las instituciones y las empresas: El gabinete de comunicación, Comunicación interna/comunicación externa, Los principales escritos, El protocolo al teléfono, La comunicación a través del correo electrónico. Comunicación habitual con los medios: La nota de prensa, La convocatoria de prensa, La rueda de prensa, El reportaje, La entrevista, La comunicación según los distintos medios.' }] },
      { type: 'callout', variant: 'key-points', title: 'Puntos clave', blocks: [{ type: 'paragraph', text: 'PUNTOSCLAVELacomunicacióninstitucionalbuscadefender, impulsaryelevarlaimagendelamarca, empresaoinstituciónyseralmismotiempounaaliadaincondicionalparaellogrodelosobjetivostrazadossinimportarenvergaduradelosmismos. Elgabinetedecomunicaciónesaqueldepartamentoque, dentrodeunaempresaprivadaounorganismopúblico, seencargadegestionarlosprocesoscomunicativosdelmismotantoanivelinternocomoexterno. Lacomunicaciónserealizadesdeeldepartamentodecomunicaciónqueeseldepartamentoqueseencargadelacomunicacióndelaempresayelentornosocialsiendoelvehículodetransmisióndelosmensajesquelaempresaquierellevaralexterior. Laorganizacióndearchivosesunpasobásicoparaelbuenfuncionamientodeunaoficina, dependiendodesutamañoyfunciones. Labuenaatencióntelefónicaaunclienteenelpuntodeventafísicoesmuyimportante. Cadavezesmásfrecuentequelasentidadesofrezcanunserviciodecustomerserviceatravésdecanalesnopresenciales, videochat. DesdetiemposinmemorialeselhumanohacomplejizadolasformasylasestrategiasdecomunicacióndeFísicosavirtuales, enmediosdecomunicacióninternacionalescomoelteléfono. Enlosprimerosmediosseproduceunintercambiodemensajesodeideas, mientrasqueenlossegundossoncapacesdetransmitirunainformaciónaunacolectividad. Lanotadeprensaesundocumentodenotienemásdedospáginasconelquesepresentalainformaciónimportanteounanovedadsobrelaempresaonegocioalosmediosdecomunicación. Severácómosellevaacaboylaimportanciaquetienenlaconvocatoriadeprensa, unaruedadeprensa, elreportajeylaentrevista. Laimportanciadelacomunicaciónsegúnlosdistintosmediosprensaescrita, mediosaudiovisuales, internet, etc.' }] }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa': {
    toc: [{ id: 'comunicacion-institucional', title: 'La comunicación en las instituciones y las empresas' }],
    blocks: [
      { type: 'heading', level: 2, id: 'comunicacion-institucional', text: '1. La comunicación en las instituciones y las empresas' },
      { type: 'paragraph', text: 'La comunicación es esencial en cualquier tipo de actividad organizada, siendo uno de los factores imprescindibles para que ésta funcione y se desarrolle adecuadamente. Cualquier actividad humana se desarrolla a través de la comunicación.' }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-1-la-comunicacion-institucional-y-empresarial': {
    toc: [{ id: 'institucional', title: 'La comunicación institucional y empresarial' }],
    blocks: [
      { type: 'heading', level: 2, id: 'institucional', text: '5.1.1 La comunicación institucional y empresarial' },
      { type: 'paragraph', text: '1. LAcomunicaciónENLASinstitucionesYLASEMPRESASLacomunicacióninstitucionalbuscadefender, impulsaryelevarlaimagendelamarca, empresaoinstituciónyseralmismotiempounaaliadaincondicionalparaellogrodelosobjetivostrazadossinimportarenvergaduradelosmismos. Laimportanciadelacomunicaciónenlasinstitucionesyempresasactualmenteescategóricaeindiscutible. Enestaépocamarcadaporlahipercomunicación, lasinstitucionesyempresasquenolautilicencorrectamentecorrenelriesgodequedarrezagadasporlacompetenciaabrumadora. Lacorrectautilizacióndelacomunicaciónenunaorganización, deformainternayexterna, garantizaelbuendesenvolvimientodelosprocesosalosqueseabocanlasinstitucionesoempresas, asícomolamejoríaexponencialdelacompetitividad, yaquetransmitirdeformaeficazlosobjetivosdelainstituciónatodossusestratospermiteunfuncionamientosincronizado. RepaseloaprendidoCompletaconlaopcióncorrectaLacorrectautilizacióndelacomunicaciónenunaorganización, deforma _______ y _ ______, garantizaelbuendesenvolvimientodelosprocesosalosqueseabocanlasinstitucionesoempresas. a. interna /externab. Correcta/internac. Regulada /externa' },
      { type: 'quiz', title: 'Repase lo aprendido', question: 'La correcta utilización de la comunicación en una organización, de forma _______ y _______, garantiza el buen desenvolvimiento de los procesos a los que se abocan las instituciones o empresas.', options: ['a. Interna/externa', 'b. Correcta/interna', 'c. Regulada/externa'], answer: 'a. Interna/externa' }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-2-el-gabinete-de-comunicacion': {
    toc: [{ id: 'gabinete', title: 'El gabinete de comunicación' }, { id: 'funciones', title: 'Funciones' }, { id: 'secretaria', title: 'Papel de la secretaría' }, { id: 'asistente', title: 'Papel del asistente de dirección' }],
    blocks: [
      { type: 'heading', level: 2, id: 'gabinete', text: '5.1.2 El gabinete de comunicación' },
      { type: 'paragraph', text: 'El gabinete de comunicación es aquel departamento que, dentro de una empresa privada o un organismo público, se encarga de gestionar los procesos comunicativos del mismo tanto a nivel interno como externo.' },
      { type: 'heading', level: 3, id: 'secretaria', text: 'Papel de la secretaría o asistente de dirección' },
      { type: 'paragraph', text: 'El secretario/a o asistente de dirección es el encargado de supervisar los asuntos de algún profesional como, por ejemplo, un director/a de una empresa, un presidente/a, monarcas o personas de cierto poder. Este rol se encargará de atender todas las cuestiones que requieran confidencialidad.' },
      { type: 'list', ordered: false, items: ['Entre sus funciones está recibir y revisar documentos; debe revisar todos los documentos y asegurarse que no contengan ningún error y que estén correctamente firmados.', 'Archivar documentos.'] },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre las funciones de un asistente de dirección:' }, { type: 'paragraph', text: 'https://universidadeuropea.com/blog/asistente-de-direccion-funciones/' }] }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-3-comunicacion-interna-y-comunicacion-externa': {
    toc: [{ id: 'interna-externa', title: 'Comunicación interna y externa' }, { id: 'interna', title: 'Comunicación interna' }, { id: 'externa', title: 'Comunicación externa' }],
    blocks: [
      { type: 'heading', level: 2, id: 'interna-externa', text: '5.1.3 Comunicación interna y comunicación externa' },
      { type: 'paragraph', text: 'La comunicación se realiza desde el departamento de comunicación que es el departamento que se encarga de la comunicación de la empresa y el entorno social siendo el vehículo de transmisión de los mensajes que la empresa quiere llevar al exterior.' },
      { type: 'paragraph', text: 'Muchas empresas además de tener un departamento de comunicación interno tienen subcontratados gabinetes de RRHH recursos o departamentos de comunicación mixtos que son gabinetes y empresas externas que aportan experiencia y conocimientos.' },
      { type: 'heading', level: 3, id: 'interna', text: 'Comunicación interna' },
      { type: 'paragraph', text: 'El departamento interno tiene dos funciones: presentar la personalidad de la empresa y su filosofía de forma positiva y controlar, analizar, ejecutar y difundir todas las acciones de comunicación.' },
      { type: 'heading', level: 3, id: 'externa', text: 'Comunicación externa' },
      { type: 'paragraph', text: 'El departamento de comunicación externa: crear una opinión favorable para la empresa, transmitiendo notoriedad y prestigio, informar a la opinión pública con claridad y transparencia en todo momento, confirmar y verificar que la información recibida.' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Departamento de comunicación: Interno / Externo.' }] },
      { type: 'quiz', title: 'Repase lo aprendido — Verdadero o falso', question: 'El departamento de comunicación externo presenta la personalidad de la empresa y su filosofía de forma positiva y controlar, analizar, ejecutar y difundir todas las acciones de comunicación.', options: ['a. Verdadero', 'b. Falso'], answer: 'b. Falso' }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-4-los-principales-escritos': {
    toc: [{ id: 'escritos', title: 'Los principales escritos' }, { id: 'contratos', title: 'Contratos' }, { id: 'fiscales', title: 'Documentos fiscales' }, { id: 'escrituras', title: 'Escrituras' }],
    blocks: [
      { type: 'heading', level: 2, id: 'escritos', text: '5.1.4 Los principales escritos' },
      { type: 'paragraph', text: 'La organización de archivos es un paso básico para el buen funcionamiento de una oficina, dependiendo de su tamaño y funciones. Estos son los documentos que siempre deben estar en una oficina.' },
      { type: 'heading', level: 3, id: 'contratos', text: 'Contratos' },
      { type: 'paragraph', text: 'Contratos realizados por o para la empresa, contrato de empleados, proveedores y clientes, alquiler o compra del negocio, suministros de luz, teléfono, agua e internet, contratos bancarios. Son documentos legales de referencia que pueden ser útiles en cualquier momento, para aclarar o resolver dudas o gestionar trámites en un futuro.' },
      { type: 'heading', level: 3, id: 'fiscales', text: 'Documentos fiscales' },
      { type: 'paragraph', text: 'Todos los documentos que den cuenta a la transacción económica, albaranes y facturas, modelos de hacienda, documentos de alta de la seguridad social, libros contables y cuentas anuales. Existe una obligación legal de conserva.' },
      { type: 'heading', level: 3, id: 'escrituras', text: 'Escrituras' },
      { type: 'paragraph', text: 'Estos documentos constituyen la entidad de tu compañía, por lo que pueden ser utilizados para cualquier trámite y negocio. Escrituras sociales, estatutos, modificaciones estatutarias, libros de acta y toda la documentación relacionada con los socios.' }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-5-el-protocolo-al-telefono': {
    toc: [{ id: 'telefono', title: 'El protocolo al teléfono' }],
    blocks: [
      { type: 'heading', level: 2, id: 'telefono', text: '5.1.5 El protocolo al teléfono' },
      { type: 'paragraph', text: 'La buena atención telefónica a un cliente en el punto de venta físico es muy importante. Cada vez es más frecuente que las entidades ofrezcan un servicio de customer service a través de canales no presenciales, videochat.' },
      { type: 'paragraph', text: 'Customer service: los representantes de atención al cliente tratan a las personas cuando interactúan con una marca. Esto incluye todas las experiencias antes y después de la compra.' },
      { type: 'paragraph', text: 'Las pautas más importantes a seguir son las siguientes:' },
      { type: 'list', ordered: false, items: ['Inmediatez: Responder a la llamada con rapidez, sin dejar que el teléfono suene más de cuatro veces.', 'Saludo: Siempre hay que identificarse cuando se coja una llamada para que el cliente sepa con quién está hablando.', 'Buen tono y claridad: Utilizar un tono de voz claro, pausado y neutro. Que la otra persona entienda perfectamente y comprenda las explicaciones o información que solicita.', 'Concisión: Devolución de producto, pérdida o defectos o una simple consulta de datos. Se proporcionará la información precisa y de forma directa.', 'Paciencia: Muchas ocasiones, el cliente o no tiene razón o no se puede ayudar. Si la llamada sube de tono, nunca perder las formas y utilizar un tono conciliador y tranquilo.', 'Desvío de llamadas: En el caso de que la situación no pueda ser reconducida, transferir la llamada a un supervisor.', 'Datos de contacto: En el caso de que no se pueda ayudar y la persona responsable del tema no pueda atenderle, se pedirá los datos de contacto y disponibilidad del cliente para devolverle la llamada. Este proceso no debe demorarse más allá de 24-48 horas.', 'Ficha de producto: El operador de atención al cliente siempre tendrá ante sí la ficha de producto o las especificaciones del servicio, lo más detalladas posibles, para poder resolver las dudas de los consumidores.', 'Guiones: El equipo de customer service creará en conjunto un guion con las preguntas, comentarios, incidencias y conflictos más comunes, así como las respuestas adecuadas para cada uno de ellos.', 'Amabilidad: Por último, siempre se despedirá amablemente del cliente, agradeciendo su llamada, esperando a que sea él quien cuelgue primero.'] },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, en el enlace hallará más información sobre el protocolo al teléfono:' }, { type: 'paragraph', text: 'https://blog.hubspot.es/service/etiqueta-telefonica' }] },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Pautas a seguir del protocolo al teléfono: Inmediatez, Saludo, Buen tono y claridad, Concisión, Paciencia, Desvíos de llamadas, Datos de contacto, Ficha de producto, Guiones, Amabilidad.' }] },
      { type: 'quiz', title: 'Repase lo aprendido — Verdadero o falso', question: 'La ficha del producto trata en que se dé el caso de que no se pueda ayudar y la persona responsable del tema no pueda atenderle, se pedirá los datos de contacto y disponibilidad del cliente para devolverle la llamada. Este proceso no debe demorarse más allá de 24-48 horas.', options: ['a. Verdadero', 'b. Falso'], answer: 'b. Falso' }
    ],
  },

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-6-la-comunicacion-a-traves-del-correo-electronico': {
    toc: [{ id: 'email', title: 'La comunicación a través del correo electrónico' }],
    blocks: [
      { type: 'heading', level: 2, id: 'email', text: '5.1.6 La comunicación a través del correo electrónico' },
      { type: 'paragraph', text: 'El correo electrónico es una forma de comunicación escrita entre personas por medio de herramientas digitales. También llamado email o e-mail por su significado en inglés electronic es uno de los medios más populares de comunicación digital y puede ser usado por cualquiera que tenga acceso a internet.' },
      { type: 'paragraph', text: 'Como las cartas escritas a mano, el correo electrónico es enviado a una dirección, compuesta de dos piezas de información: La primera parte identifica a la persona o grupo, y la segunda parte muestra el servicio específico que la persona usa para tener acceso a internet o a su correo electrónico. Ambas partes de la dirección están separadas por el símbolo @ arroba. Por ejemplo: una dirección de correo electrónico que dice 123@xyz.net indica que la persona escogió "123" como identificación, y el servidor de internet es la organización "xyz.net".' },
      { type: 'paragraph', text: 'Para cada mensaje, se deben seguir estos cinco pasos:' },
      { type: 'list', ordered: false, items: ['Abrir el servicio de correo electrónico: Existen varias aplicaciones o softwares para gestionar el correo electrónico. También a través de los browsers puede conectarse al webmail donde existe la dirección de correo.', 'Indicar la dirección electrónica del destinatario: Se debe indicar la dirección de correo electrónico a la que se envía el mensaje, de otra forma, no hay dirección a donde remitirlo. Aquí también se puede decidir enviar el mensaje con copia a otra persona.', 'Escribir el asunto del mensaje: En el asunto se indica al destinatario de qué se trata el correo que recibió. Debe ser como un título: específico, apropiado, relevante y con sentido.', 'Desarrollar el mensaje: Se debe escribir como si estuviéramos conversando con la persona a la que nos dirigimos. De tal manera, el mensaje debe tener un saludo, un cuerpo y un cierre o despedida, acorde con el asunto, el destinatario y el objetivo del mensaje.', 'Enviar el mensaje: Antes de enviar un mensaje, debemos asegurarnos que el mensaje es comprensible y amable, fácil de leer y si realmente es necesario.'] },
      { type: 'paragraph', text: 'El correo electrónico tiene ventajas como la oportunidad de revisión y corrección del mensaje a enviar, el mensaje recibido se puede leer, reenviar a otra persona, imprimir y archivar y llega de segundos a minutos; esto no significa, sin embargo, que el destinatario lo vaya a leer inmediatamente que llega a su buzón de correo.' },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Pasos a seguir para cada mensaje: Abrir el servicio de correo electrónico, Indicar la dirección electrónica del destinatario, Desarrollar el mensaje, Enviar el mensaje.' }] }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci': {
    toc: [{ id: 'medios', title: 'Comunicación habitual con los medios' }],
    blocks: [
      { type: 'heading', level: 2, id: 'medios', text: '2. Comunicación habitual con los medios de comunicación' },
      { type: 'paragraph', text: '2. comunicaciónHABITUALCONLOSMEDIOSDEcomunicaciónDesdetiemposinmemorialeselhumanohacomplejizadolasformasylasestrategiasdecomunicacióndeFísicosavirtuales, enmediosdecomunicacióninternacionalescomoelteléfono. Enlosprimerosmediosseproduceunintercambiodemensajesodeideas, mientrasqueenlossegundossoncapacesdetransmitirunainformaciónaunacolectividad. Losmediosdecomunicaciónmasivosdebencumplirconpautasespecíficasmantenerunlenguajerespetuoso, veracidaddeloshechos, aportarfuentescomplejasdeanálisis, mientrasquelacomunicacióninterpersonalesmuchomásinformal. PasosaseguirparacadamensajeAbrirelserviciodecorreoelectrónicoIndicarladirecciónelectrónicadeldestinatarioDesarrollarelmensajeEnviarelmensajeLaevolucióndelacomunicaciónenlosúltimos 20 añoshasidobuena. Algunosdelosmediosdecomunicaciónantiguosquesesiguenutilizandoenlaactualidadsonlaradio, elperiódico, loscarteles, latelevisiónyelteléfono. Peroestossistemasdecomunicaciónhanidoevolucionandoconeltiempohastallegaranuestrosdías. Losmediosdecomunicaciónmáshabitualesson: laradio, latelevisión, loscarteles, losteléfonos, losdispositivosdigitalesyelperiódico. RepaseloaprendidoCompletaconlaopcióncorrectaLosmediosdecomunicaciónmasivosdebencumplirconpautasespecíficas, mantenerun _________, __________, _________, mientrasquelacomunicacióninterpersonalesmuchomás __________. a. Lenguajerespetuoso / veracidaddeloshechos/ aportarfuentescomplejasdeanálisis / informal. b. Veracidaddeloshechos/ informal/ lenguajerespetuoso/ aportarfuentescomplejasdeanálisis. c. Aportarfuentescomplejasdeanálisis / veracidaddeloshechos/ informal/ lenguajerespetuoso.' },
      { type: 'paragraph', text: 'La evolución de la comunicación en los últimos 20 años ha sido buena. Algunos de los medios de comunicación antiguos que se siguen utilizando en la actualidad son la radio, el periódico, los carteles, la televisión y el teléfono. Pero estos sistemas de comunicación han ido evolucionando con el tiempo hasta llegar a nuestros días.' },
      { type: 'paragraph', text: 'Los medios de comunicación más habituales son: la radio, la televisión, los carteles, los teléfonos, los dispositivos digitales y el periódico.' },
      { type: 'quiz', title: 'Repase lo aprendido — Complete con la opción correcta', question: 'Los medios de comunicación masivos deben cumplir con pautas específicas, mantener un _________, __________, _________, mientras que la comunicación interpersonal es mucho más __________.', options: ['a. Lenguaje respetuoso / veracidad de los hechos/ aportar fuentes complejas de análisis / informal.', 'b. Veracidad de los hechos/ informal/ lenguaje respetuoso/ aportar fuentes complejas de análisis.', 'c. Aportar fuentes complejas de análisis / veracidad de los hechos/ informal/ lenguaje respetuoso.'], answer: 'a. Lenguaje respetuoso / veracidad de los hechos/ aportar fuentes complejas de análisis / informal.' }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-1-la-nota-de-prensa': {
    toc: [{ id: 'nota-prensa', title: 'La nota de prensa' }],
    blocks: [
      { type: 'heading', level: 2, id: 'nota-prensa', text: '5.2.1 La nota de prensa' },
      { type: 'paragraph', text: 'Es un documento de no tiene más de dos páginas con el que se presenta la información importante o una novedad sobre la empresa o negocio a los medios de comunicación. Se envía a periodistas para que la publiquen de forma gratuita en su periódico, radio, televisión o revista.' },
      { type: 'paragraph', text: 'El objetivo de una nota de prensa es conseguir que el nuevo proyecto o la nueva noticia salte a la prensa y se hable sobre él, en artículos o entrevistas. Aunque todas las notas de prensa son informativas existen varios tipos que se deben conocer y así poder elegir la adecuada en cada momento.' },
      { type: 'list', ordered: false, items: ['Nota de prensa de un producto: está indicada para cuando se tiene alguna marca y se elabora un producto, también sirve para publicar libros.', 'Nota de prensa de un evento: se utiliza para conferencias, ferias, celebraciones entrega de premios.', 'Nota de prensa de un servicio: Se utiliza para promocionar como especialista o referente a un sector.', 'Nota de prensa de una organización: Con ella se da a conocer el lanzamiento de un nuevo proyecto sea o no empresarial.'] },
      { type: 'callout', variant: 'remember', title: 'Recuerde', blocks: [{ type: 'paragraph', text: 'Tipos de notas de prensa: Nota de prensa de un producto, Nota de prensa de un evento, Nota de prensa de un servicio, Nota de prensa de una organización.' }] },
      { type: 'activity', title: 'Actividad de participación (FORO)', text: 'Busca información sobre los diferentes tipos de notas de prensa que existen, aparte de las ya vistas en el capítulo, y compártela en la actividad de foro con tus compañeros/as.' }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-2-la-convocatoria-de-prensa': {
    toc: [{ id: 'convocatoria', title: 'La convocatoria de prensa' }],
    blocks: [
      { type: 'heading', level: 2, id: 'convocatoria', text: '5.2.2 La convocatoria de prensa' },
      { type: 'paragraph', text: 'Hacer una convocatoria de prensa es una de las tareas más delicadas para cualquier responsable de comunicación de una empresa, agencia o institución. Si la convocatoria a los medios sale bien, vendrán muchos periodistas y serás noticia en medios de calidad.' },
      { type: 'paragraph', text: 'Una convocatoria de prensa es una invitación que se envía a los medios para informarles de una celebración de una rueda de prensa, una presentación o cualquier otro evento institucional o empresarial.' },
      { type: 'paragraph', text: 'Preparar una convocatoria de prensa es similar a redactar una nota de prensa, aunque con algunas diferencias. Principalmente, debe incluir los siguientes elementos.' },
      { type: 'list', ordered: false, items: ['Encabezado con los datos de la organización convocante y datos de contacto.', 'Título o asunto que indique claramente el motivo de la convocatoria.', 'Cuerpo del mensaje con la información esencial: qué se va a presentar o comunicar.', 'Lugar, fecha y hora en los que tendrá lugar el acto.', 'Petición de confirmación de asistencia por parte de los medios convocados.'] },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'Información sobre cómo redactar una convocatoria de prensa:' }, { type: 'paragraph', text: 'https://www.redaccionmedica.com/secciones/sanidad-hoy/comunicacion-institucional-como-hacer-una-convocatoria-de-prensa-3842' }] }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-3-la-rueda-de-prensa': {
    toc: [{ id: 'rueda', title: 'La rueda de prensa' }, { id: 'convocatoria', title: 'Convocatoria' }, { id: 'dossier', title: 'Dossier' }, { id: 'audiovisual', title: 'Audiovisual' }, { id: 'espacio', title: 'Espacio' }, { id: 'portavoz', title: 'Portavoz' }, { id: 'preguntas', title: 'Preguntas' }, { id: 'cierre', title: 'Cierre' }],
    blocks: [
      { type: 'heading', level: 2, id: 'rueda', text: '5.2.3 La rueda de prensa' },
      { type: 'paragraph', text: 'Una rueda de prensa es un acto en el que se convocan a diferentes medios de comunicación y agencias de noticias en un mismo espacio, para proporcionarles la misma información al mismo tiempo, sobre un tema en concreto. Luego, son ellos quienes se encargan de distribuir la información recibida a través de diferentes soportes para así llegar al siguiente eslabón de la cadena: la audiencia.' },
      { type: 'paragraph', text: 'De esta forma, se crea una relación cercana entre la organización y los medios en la que se aporta un servicio mutuo para ambos salir beneficiados de ella. Organizar una rueda de prensa lleva su tiempo, y mucho trabajo de trás. Para organizar una buena rueda de prensa se debe hacer falta una convocatoria, un dossier informativo, materiales audiovisuales, el espacio para realizarla, un portavoz y turno de preguntas.' },
      { type: 'heading', level: 3, id: 'convocatoria', text: 'La convocatoria' },
      { type: 'paragraph', text: 'Se convocan todos los medios posibles, con el principal objetivo de llegar a la mayor cantidad de público. Para asegurarlo, lo primero será elaborar un listado de medios, a los que posteriormente se enviará una convocatoria indicando motivo, día, hora y lugar en donde se realizará la rueda de prensa. La información debe ser concisa, solo debe incluir los datos donde tendrá lugar la rueda de prensa y con qué fin. No se debe adelantar ningún tipo de información mayores con el fin de crear expectativa para que acudan a la cita.' },
      { type: 'heading', level: 3, id: 'dossier', text: 'El dossier informativo' },
      { type: 'paragraph', text: 'El día de la rueda de prensa, según van llegando los medios, conviene entregarles un documento en donde se facilitará su labor; este documento incluirá los datos para que se difundan: las actuaciones, la programación al completo, el cartel, personas de contacto, y en general, todos los datos que se crean convenientes que los medios tengan para que puedan comunicar adecuadamente. Es incluso recomendable redactar una nota de prensa tipo con la información que gustaría que se publicara. Este dossier debe ser elaborado con bastante antelación y cuidando todos los detalles.' },
      { type: 'heading', level: 3, id: 'audiovisual', text: 'Material audiovisual' },
      { type: 'paragraph', text: 'Es conveniente emplear dispositivos en los que se puedan proyectar imágenes, vídeos, un tráiler o cualquier otro tipo de material gráfico que sirva como soporte al discurso: información de patrocinadores, fotos de los grupos que van a acudir, vídeos de los mismos o éxitos de otros años, por ejemplo. Este material debe estar perfectamente confeccionado antes del evento, y con un plan B por si algo falla.' },
      { type: 'heading', level: 3, id: 'espacio', text: 'El espacio' },
      { type: 'paragraph', text: 'La imagen que está proyectando la organización ese día es muy relevante, por lo que debe ser impecable y el lugar tiene que ser acorde a lo que se quiere reflejar. Se debe recordar que los periodistas necesitan hacer su trabajo, por lo que el lugar debe estar adecuado a ello, facilitando lugares donde puedan sentarse, tomar notas y estar cómodos. Se debe asegurar que se cuenta con los medios técnicos para proyectar el material audiovisual previamente preparado, así como micrófonos y altavoces.' },
      { type: 'heading', level: 3, id: 'portavoz', text: 'Elegir portavoz' },
      { type: 'paragraph', text: 'Va a ser la persona que dé la cara ante los medios de comunicación, independientemente de que haya varios presentadores durante la rueda de prensa. Es frecuente que sea alguien representativo dentro de la organización, pero es muy importante elegir a un portavoz que sepa actuar ante los medios.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'Información sobre la rueda de prensa y su organización:' }, { type: 'paragraph', text: 'https://comunicaciencia.unirioja.es/como_preparar_rueda_prensa' }] }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-4-el-reportaje': {
    toc: [{ id: 'reportaje', title: 'El reportaje' }],
    blocks: [
      { type: 'heading', level: 2, id: 'reportaje', text: '5.2.4 El reportaje' },
      { type: 'paragraph', text: 'Un reportaje es un trabajo documental planificado, y su propósito es informar. Por lo común el reportaje es dado por un periodista que se realiza acerca de un hecho o sobre cualquier tema el cual suele ir acompañado de imágenes y fotos, etc. Este se publica en la prensa o se emite por televisión o radio.' },
      { type: 'paragraph', text: 'El reportaje debe estar compuesto por un índice, párrafo de entrada, cuerpo de reportaje y cierre.' },
      { type: 'list', ordered: false, items: ['Índice sumario o titular: esta parte conjunta la información de forma rápida.', 'Párrafo de entrada: es en donde se capta la atención del lector. Brinda la información inmediata para situarse en el contexto de la investigación.', 'Cuerpo del reportaje: este contiene el grueso de la información.', 'Cierre: sacar sus propias conclusiones.'] },
      { type: 'paragraph', text: 'Siempre se espera que un reportaje agote todas las fuentes disponibles respecto al tema que aborda, o bien, que delimite previamente el marco informativo.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'A continuación, encontrará un enlace en el cual podrá obtener más información sobre el reportaje:' }, { type: 'paragraph', text: 'https://eolocomunicacion.com/que-es-un-reportaje/' }] },
      { type: 'quiz', title: 'Repase lo aprendido', question: 'Cuando se habla de que es donde se capta la atención del lector. Brinda la información inmediata para situarse en el contexto de la investigación, se hace referencia a:', options: ['a. Cuerpo del reportaje', 'b. Cierre', 'c. Párrafo de entrada'], answer: 'c. Párrafo de entrada' }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-5-la-entrevista': {
    toc: [{ id: 'entrevista', title: 'La entrevista' }],
    blocks: [
      { type: 'heading', level: 2, id: 'entrevista', text: '5.2.5 La entrevista' },
      { type: 'paragraph', text: 'La entrevista es una conversación que se propone con un fin determinado distinto al simple hecho de conversar. Es un instrumento técnico de gran utilidad en la investigación cualitativa, para recabar datos. La entrevista es eficaz porque obtiene información más completa y profunda, además presenta la posibilidad de aclarar dudas durante el proceso, asegurando respuestas más útiles.' },
      { type: 'paragraph', text: 'Existen tres tipos de entrevistas:' },
      { type: 'heading', level: 3, id: 'estructuradas', text: 'Entrevistas estructuradas o enfocadas' },
      { type: 'paragraph', text: 'Las preguntas se fijan de antemano, con un determinado orden y contiene un conjunto de categorías u opciones para que el sujeto elija. Se aplica en forma rígida a todos los sujetos del estudio. Tiene la ventaja de la sistematización, la cual facilita la clasificación y análisis, asimismo, presenta una alta objetividad y confiabilidad. Su desventaja es la falta de flexibilidad que conlleva la falta de adaptación al sujeto que se entrevista y una menor profundidad en el análisis.' },
      { type: 'heading', level: 3, id: 'semiestructuradas', text: 'Entrevistas semiestructuradas' },
      { type: 'paragraph', text: 'Presentan un grado mayor de flexibilidad que las estructuradas, debido a que parten de preguntas planeadas, que pueden ajustarse a los entrevistados. Su ventaja es la posibilidad de adaptarse a los sujetos con enormes posibilidades para motivar al interlocutor, aclarar términos, identificar ambigüedades y reducir formalismos.' },
      { type: 'heading', level: 3, id: 'no-estructuradas', text: 'Entrevistas no estructuradas' },
      { type: 'paragraph', text: 'Son más informales, más flexibles y se planean de manera tal, que pueden adaptarse a los sujetos y a las condiciones. Los sujetos tienen la libertad de ir más allá de las preguntas y pueden desviarse del plan original. Su desventaja es que puede presentar lagunas de la información necesaria en la investigación.' },
      { type: 'callout', variant: 'know-more', title: 'Para saber más', blocks: [{ type: 'paragraph', text: 'En el siguiente enlace, podrá encontrar más información sobre lo ¿Qué es una entrevista? Todo lo que debes saber al respecto:' }, { type: 'paragraph', text: 'https://www.questionpro.com/blog/es/tecnicas-de-recoleccion-de-datos-entrevista/' }] }
    ],
  },

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-6-la-comunicacion-segun-los-distintos-medios': {
    toc: [{ id: 'medios', title: 'La comunicación según los distintos medios' }, { id: 'prensa', title: 'Prensa escrita' }, { id: 'audiovisuales', title: 'Medios audiovisuales' }, { id: 'internet', title: 'Internet' }],
    blocks: [
      { type: 'heading', level: 2, id: 'medios', text: '5.2.6 La comunicación según los distintos medios' },
      { type: 'paragraph', text: 'La comunicación es un proceso que consiste en la transmisión e intercambio de mensajes entre un emisor y un receptor. En este proceso, además del emisor y receptor, participan diferentes elementos: el código, que es el lenguaje empleado, la retroalimentación o feedback, que supone la respuesta hacia el primer mensaje.' },
      { type: 'heading', level: 3, id: 'prensa', text: 'Prensa escrita' },
      { type: 'paragraph', text: 'La prensa escrita es el conjunto de publicaciones impresas a papel, destinada principalmente a difundir información o noticias, se diferencian en función de su periodicidad de salidas, tal y como define etimológicamente. La prensa escrita puede ser periódica o diaria.' },
      { type: 'heading', level: 3, id: 'audiovisuales', text: 'Medios audiovisuales' },
      { type: 'paragraph', text: 'Los medios audiovisuales son reconocidos como aquellos medios de comunicación social que tienen que ver directamente con la imagen, como el audio y la fotografía. Medios didácticos que con imágenes y grabaciones difunden mensajes específicos.' },
      { type: 'heading', level: 3, id: 'internet', text: 'Internet' },
      { type: 'paragraph', text: 'Internet es una red de conexión informática disponible a nivel global que sirve para compartir información entre personas. Internet como medio de comunicación digital tiene la utilidad de compartir información escrita, información televisiva, vídeos y audios en tiempo real. Mantener la conexión entre dos o más personas, aunque no se encuentren en el mismo país. Difundir noticias de utilidad y de último momento.' },
      { type: 'quiz', title: 'Repase lo aprendido — Verdadero o falso', question: 'Las entrevistas no estructuradas presentan un grado mayor de flexibilidad que las estructuradas, debido a que parten de preguntas planeadas, que pueden ajustarse a los entrevistados. Su ventaja es la posibilidad de adaptarse a los sujetos con enormes posibilidades para motivar al interlocutor, aclarar términos, identificar ambigüedades y reducir formalismos.', options: ['a. Verdadero', 'b. Falso'], answer: 'b. Falso' }
    ],
  }
};
