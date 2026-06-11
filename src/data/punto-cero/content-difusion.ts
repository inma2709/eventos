import type { LibroBlancoSectionContent } from '../../types/libro-blanco-content';

const BASE = 'manual-complementario/punto-cero/leccion';

export const difusionContent: Record<string, LibroBlancoSectionContent> = {
  [`${BASE}/difusion-de-un-evento`]: {
    toc: [
      { id: 'bloque-1', title: '¿Por qué fracasan muchos eventos?' },
      { id: 'bloque-2', title: 'La difusión como parte de la organización' },
      { id: 'bloque-3', title: 'Definir el público objetivo' },
      { id: 'bloque-4', title: 'Creación de la identidad del evento' },
      { id: 'bloque-5', title: 'Instagram como herramienta de promoción' },
      { id: 'bloque-6', title: 'Facebook para eventos' },
      { id: 'bloque-7', title: 'WhatsApp y WhatsApp Business' },
      { id: 'bloque-8', title: 'Grupos y comunidades de WhatsApp' },
      { id: 'bloque-9', title: 'Otras redes y canales de difusión' },
      { id: 'bloque-10', title: 'Plan de comunicación de un evento' },
      { id: 'bloque-11', title: 'Caso práctico: carrera solidaria' },
      { id: 'bloque-12', title: 'Actividad práctica principal' },
      { id: 'proyecto-final', title: 'Proyecto final del tema' },
      { id: 'cierre', title: 'Los 10 principios del organizador' },
    ],
    introduction:
      'Bienvenidos a una de las competencias que más diferencia a un organizador amateur de un profesional: la capacidad de hacer que la gente se entere de que su evento existe, de que le interese y de que decida asistir. Soy consciente de que muchos de ustedes llegan a este apartado sin haber tocado nunca una campaña de marketing digital, y eso no es un problema; de hecho, es la situación más habitual en el sector de los eventos. Lo que sí sería un problema es pensar que la promoción es un adorno que se añade cuando ya está todo montado, o que basta con publicar un cartel en Instagram tres días antes para llenar un auditorio. En los próximos bloques les voy a explicar, con el mismo rigor con que un director de marketing explicaría una campaña a un cliente, cómo diseñar y ejecutar una estrategia real de difusión para cualquier tipo de evento: un congreso universitario, un festival musical, una boda temática, una carrera solidaria o un acto corporativo. Al terminar este apartado, serán capaces de promocionar un evento real por sí mismos.',
    development: [
      // BLOQUE 1
      'Empecemos por una verdad incómoda que pocos organizadores quieren admitir en voz alta: la mayoría de los eventos no fracasan porque sean malos, sino porque nadie se entera de que existen. He visto congresos con ponentes excelentes celebrarse en salas medio vacías; festivales con cartel excepcional que no venden ni la mitad de las entradas previstas; carreras solidarias con una causa magnífica que no llegan al mínimo de inscripciones; bodas temáticas impecablemente decoradas cuyos novios descubren demasiado tarde que muchos invitados no han entendido el dress code ni la logística porque la comunicación fue ambigua o tardía. En todos esos casos, el problema no era la calidad del contenido, la música, la causa o la ceremonia: era la ausencia de una estrategia de difusión coherente, sostenida y bien dirigida.',
      'La falta de comunicación es el primer gran asesino de eventos. No se trata solo de «no haber hecho publicidad», sino de no haber comunicado con intención. Hay organizadores que confunden difusión con improvisación: publican un post genérico, envían un correo a última hora y esperan que el público adecuado aparezca por arte de magia. La comunicación de un evento requiere mensaje, canal, frecuencia y segmentación. Si no sabe a quién le habla, con qué tono y en qué momento, su evento permanecerá invisible aunque usted esté convencido de haberlo «anunciado».',
      'La publicación demasiado tarde es otro error clásico. Imaginen un festival que anuncia su cartel completo cuatro días antes de la fecha: los asistentes potenciales ya tienen planes para ese fin de semana, los hoteles están llenos, los grupos de amigos ya han decidido ir a otro sitio. La difusión no es un trámite final; es un proceso que debe acompañar al evento desde su concepción. Un congreso universitario que abre inscripciones dos meses antes pero no comunica el programa hasta quince días antes pierde oportunidades de captar ponentes, patrocinadores y asistentes comprometidos. El tiempo importa tanto como el mensaje.',
      'La mala segmentación convierte campañas costosas en ruido. He visto anuncios de un evento infantil dirigidos a público general sin filtros de edad, o promociones de un congreso técnico difundidas en grupos de ocio local donde nadie tiene interés profesional en el tema. Segmentar no es excluir por elitismo; es respetar el tiempo de las personas y dirigir el mensaje a quien realmente puede convertirse en asistente. Un evento deportivo debe hablar diferente a corredores habituales que a personas que nunca han participado en una carrera; una boda temática debe comunicar a invitados con un tono cercano y claro, no con un lenguaje corporativo.',
      'La difusión insuficiente es la suma de publicar poco, en pocos canales y sin constancia. Un solo post en Instagram no es una campaña. Una página de Facebook sin actualizar no es presencia digital. Un grupo de WhatsApp donde solo el organizador habla no es comunidad. La difusión profesional se construye con volumen razonable de contenidos, variedad de formatos y presencia en los canales donde está su público. No hace falta estar en todas las redes; hace falta estar bien en las que importan para su evento concreto.',
      'La dependencia exclusiva del boca a boca es el último gran mito que debemos desmontar. El boca a boca es valiosísimo —de hecho, es uno de los objetivos de una buena campaña: que la gente hable de su evento—, pero no es una estrategia de lanzamiento. Si nadie conoce su evento, nadie puede recomendarlo. El boca a boca amplifica una difusión que ya existe; no la sustituye. Piensen en la carrera solidaria de su ciudad que todo el mundo menciona: antes de que fuera un referente, alguien invirtió semanas en comunicar la causa, el recorrido, las inscripciones y las historias de quienes participaban.',
      'Un ejemplo real que resume varios de estos errores: una asociación vecinal organizó una feria de artesanía local con productos excelentes y precios razonables. Confió en que el ayuntamiento la incluiría en la agenda cultural y en que los artesanos avisarían a sus clientes. No creó redes sociales específicas, no diseñó cartelería coherente, no envió nota de prensa a medios locales y publicó un único post en Facebook tres días antes. El resultado: una feria digna, bien montada y casi vacía. Los artesanos perdieron dinero, la asociación perdió credibilidad y la conclusión errónea fue «la gente ya no sale». No: la gente no se enteró.',

      // BLOQUE 2
      'Si hemos entendido por qué fracasan tantos eventos en difusión, el siguiente paso es integrar la promoción dentro de la organización desde el primer día. La comunicación no es el capítulo final del manual; es un hilo que atraviesa el briefing, la planificación, la producción y la evaluación. Cuando un cliente me contrata para organizar un evento, una de mis primeras preguntas no es «¿qué catering quieres?», sino «¿a quién quieres que asista y cómo piensas que se van a enterar?». Sin esa respuesta, todo lo demás es decoración.',
      'La comunicación es parte estratégica del evento porque condiciona objetivos, presupuesto y calendario. Si su objetivo es reunir a trescientos profesionales de un sector, la estrategia de difusión será distinta que si busca trescientas familias en un evento infantil. Si dispone de quinientos euros para promoción, tendrá que priorizar canales orgánicos y colaboraciones frente a publicidad de pago. Si su evento es dentro de ocho semanas, el calendario de comunicación debe empezar hoy, no la semana que viene. La difusión no cuelga del evento: forma parte de su arquitectura.',
      'Los objetivos de difusión deben ser tan concretos como los objetivos del evento. No basta con «que se sepa»; hay que definir qué queremos medir: número de inscripciones, entradas vendidas, solicitudes de información, descargas del programa, interacciones en redes, menciones en medios locales o confirmaciones de asistencia. Un festival puede fijar como meta vender el setenta por ciento de entradas un mes antes; un congreso, cerrar inscripciones anticipadas con descuento; una carrera solidaria, alcanzar quinientas plazas para cubrir costes. Sin objetivos de difusión, no sabrá si su campaña funciona.',
      'El público objetivo —que desarrollaremos en el siguiente bloque— y el mensaje principal son los dos pilares sobre los que se construye toda acción comunicativa. El mensaje principal es la frase o idea que debe quedar en la cabeza de alguien que vea su contenido por primera vez: «El congreso de referencia en sostenibilidad urbana», «El festival gratuito de música en el parque», «La carrera donde cada kilómetro financia una beca». Ese mensaje debe repetirse con coherencia en carteles, biografía de Instagram, descripción del evento en Facebook y mensajes de WhatsApp. La incoherencia —un tono en redes, otro en el cartel, otro en el correo— genera desconfianza.',
      'El calendario de comunicación es la herramienta que transforma buenas intenciones en acción real. Un evento profesional debe empezar a comunicarse semanas o meses antes, según su escala. Una boda con invitados internacionales puede requerir save the date con seis meses de antelación; un congreso, convocatoria de ponentes y apertura de inscripciones con cuatro o cinco meses; un festival, anuncio de fechas y venta anticipada con tres o cuatro meses; un evento corporativo interno, comunicación estructurada con seis u ocho semanas. El calendario distribuye contenidos en fases: teaser, presentación, convocatoria, recordatorios, cuenta atrás, día del evento y post-evento. Sin calendario, la comunicación es reactiva y siempre llega tarde.',

      // BLOQUE 3
      'Hablemos ahora del público objetivo, porque toda estrategia de difusión falla cuando se dirige a «todo el mundo». El público objetivo es el colectivo de personas que tienen más probabilidad de interesarse por su evento, asistir y vivir la experiencia como usted la ha diseñado. No es una etiqueta demográfica fría; es una comprensión profunda de quién necesita lo que su evento ofrece. Cuando defino el público objetivo de un proyecto, me hago preguntas muy concretas: ¿qué edad tienen? ¿Dónde viven? ¿Qué les preocupa? ¿Qué redes usan? ¿Qué les motiva a salir de casa un sábado por la mañana?',
      'Identificar el público objetivo empieza por el propósito del evento. Si organiza un congreso universitario sobre inteligencia artificial, su público no es «la gente interesada en tecnología», sino investigadores, doctorandos, profesionales del sector y estudiantes avanzados que buscan actualización y networking. Si organiza un festival musical indie, su público probablemente son jóvenes y adultos de dieciocho a treinta y cinco años que consumen música en vivo, siguen playlists en streaming y descubren artistas en redes. Si organiza una boda temática de los años veinte, su público son sus invitados concretos, con edades y relaciones distintas, a quienes debe comunicar código de vestimenta, horarios y logística con claridad.',
      'Un evento solidario —por ejemplo, una cena benéfica o una carrera por una causa— tiene un público doble: personas comprometidas con la causa que participan por valores, y personas que buscan una experiencia social o deportiva y se suman si la comunicación emocional les conecta. Un evento deportivo como una maratón ciudadana atrae a corredores con experiencia que buscan marcas personales y a principiantes que necesitan mensajes de «tú también puedes». La estrategia de difusión cambia para cada perfil: al corredor experto le interesan tiempos, recorrido y dificultad; al principiante, acompañamiento, ambiente y causa.',
      'Cómo afecta el público objetivo a la estrategia es algo que vemos cada día en campañas reales. El mismo evento no se promociona igual en Instagram que en LinkedIn, ni con el mismo horario de publicación, ni con el mismo tono. Un congreso profesional puede priorizar LinkedIn y correo electrónico con mensajes técnicos; un festival, Instagram y TikTok con vídeos de artistas; una boda, WhatsApp e invitaciones personalizadas; una carrera solidaria, Instagram, Facebook y grupos de running locales. El público objetivo determina el canal, el formato, el lenguaje y hasta la estética visual.',
      'Caso práctico integrador: imaginen que organizan una jornada de empleo universitaria. Su público objetivo son estudiantes de último curso y recién titulados de veintiuno a veintiocho años que buscan primer empleo o prácticas, y empresas locales que quieren reclutar talento. La estrategia no es un cartel genérico en la entrada del campus, sino una campaña en Instagram con reels de empresas participantes, historias con testimonios de antiguos asistentes que encontraron trabajo, un evento en Facebook con inscripción directa, difusión en grupos de WhatsApp de delegados de clase y coordinación con el servicio de empleabilidad de la universidad. Cada pieza habla al mismo público con mensajes adaptados al canal.',

      // BLOQUE 4
      'Antes de publicar el primer post, su evento necesita identidad. No me refiero solo a un logo bonito; me refiero a un sistema reconocible que haga que alguien que pase por cuatro contenidos distintos en dos semanas piense «ah, sí, es ese evento». La identidad del evento incluye el nombre, la imagen visual, los colores, la cartelería, el mensaje principal y el eslogan. Piensen en festivales que usted reconoce solo por la tipografía del cartel o en carreras solidarias cuyo color corporativo identifica la causa al instante: eso no es casualidad, es construcción de marca.',
      'El nombre del evento debe ser memorable, pronunciable y coherente con el propósito. «Noches de Jazz en el Jardín» comunica género, atmósfera y espacio; «Corre por la Investigación» vincula deporte y causa; «Congreso Iberoamericano de Urbanismo Sostenible» posiciona ámbito geográfico y temática. Evite nombres tan genéricos que se pierdan en Google —«Fiesta Grande 2026»— o tan crípticos que nadie entienda de qué se trata sin contexto adicional. Si la edición es recurrente, incluya el año o la edición para diferenciar contenidos en redes.',
      'La imagen visual y los colores deben mantenerse consistentes en carteles, redes sociales, fondos de stories y materiales impresos. Elija dos o tres colores principales y una tipografía legible. Un evento infantil puede usar colores vivos y formas redondeadas; un congreso académico, paleta sobria y tipografía sans serif limpia; una boda temática de los años veinte, dorados, negros y tipografías art déco. La coherencia visual genera confianza: si su Instagram parece de un festival y su cartel parece de un acto institucional, el público no sabrá qué esperar.',
      'La cartelería sigue siendo fundamental aunque vivamos en la era digital. Un cartel bien diseñado funciona en la calle, en el campus, en el tablón del gimnasio, en la ventana de un comercio colaborador y como imagen principal de sus redes. Debe incluir nombre del evento, fecha, lugar, información clave —inscripción, precio, causa— y un código QR que lleve a la web, al evento de Facebook o al formulario de inscripción. Hoy cualquier organizador puede crear cartelería profesional sin ser diseñador gráfico.',
      'Canva y Adobe Express son las dos herramientas que recomiendo sin reservas a quien empieza desde cero. Canva ofrece plantillas de carteles de eventos, stories, posts y reels con dimensiones correctas; permite subir logos, cambiar colores corporativos y exportar en alta calidad. Adobe Express tiene funcionalidades similares con integración en el ecosistema Adobe. El flujo práctico es sencillo: elija una plantilla cercana a su estilo, adapte textos con la información del evento, aplique sus colores, inserte una imagen representativa —un artista, el recorrido de la carrera, el venue— y exporte versiones para impresión (A3 o A2), Instagram (1080×1080), stories (1080×1920) y portada de Facebook.',
      'Ejemplo práctico de identidad: una carrera solidaria llamada «Cinco Kilómetros por la Infancia» podría usar color corporativo naranja cálido —energía, solidaridad—, tipografía sans serif moderna, eslogan «Cada paso cuenta» y mensaje principal «Corre, inscríbete y financia becas escolares». Esa identidad se replica en el cartel A3 del ayuntamiento, en la foto de perfil de Instagram, en la portada del evento de Facebook y en la imagen de bienvenida de WhatsApp Business. Cuando un corredor potencial vea cualquiera de esos elementos, reconocerá que pertenecen al mismo evento.',

      // BLOQUE 5 — INSTAGRAM (la parte más extensa)
      'Llegamos al corazón de este apartado: Instagram. Si su evento se dirige a un público de menos de cincuenta y cinco años —y cada vez más también por encima de esa edad—, Instagram es probablemente su canal principal de descubrimiento y conversión. No porque sea la única red, sino porque combina imagen, vídeo corto, interacción directa y herramientas específicas para eventos. Voy a explicárselo desde cero, como si nunca hubiera abierto la aplicación con intención profesional.',
      'Instagram es una red social centrada en contenido visual —fotos y vídeos— propiedad de Meta, accesible desde móvil y, con limitaciones, desde ordenador. Su lógica no es la de un tablón de anuncios donde usted publica y la gente lo ve cronológicamente; es la de un algoritmo que decide qué contenidos mostrar a cada usuario según su historial de interacciones, el tipo de contenido, la relación con quien publica y la calidad percibida del post. Esto significa que publicar no garantiza visibilidad: hay que publicar contenido que el algoritmo considere relevante y que la gente quiera ver, guardar, compartir o comentar.',
      'Las publicaciones del feed —las fotos o carruseles clásicos— siguen siendo la columna vertebral de la identidad del evento. Son ideales para carteles definitivos, programas completos, presentación de ponentes o artistas, resúmenes de ediciones anteriores y mensajes institucionales. Los reels —vídeos verticales de hasta noventa segundos— son actualmente el formato con mayor alcance orgánico: el algoritmo los prioriza para competir con TikTok. Para eventos, los reels funcionan espectacularmente: avances de ensayos, testimonios de treinta segundos, recorridos del venue, cuenta atrás con música, detrás de cámaras del montaje. Las historias —contenido vertical que desaparece en veinticuatro horas— son perfectas para urgencia, encuestas, preguntas, recordatorios del día y cuenta atrás diaria. Los destacados —highlights— son historias archivadas en la biografía que permanecen: «Edición 2025», «Cómo llegar», «Ponentes», «FAQ».',
      'Crear una cuenta profesional es el primer paso técnico. Descargue la aplicación, regístrese con un correo del evento —no su cuenta personal— y, en ajustes, convierta la cuenta a profesional o de creador. Esto le dará acceso a estadísticas: alcance, impresiones, interacciones, datos demográficos de seguidores. Elija la categoría «Producto o servicio» o la más cercana a su evento. El nombre de usuario debe ser corto y reconocible: @cincokmxinfancia, @festivaljardinjazz, @congresourbanismo2026.',
      'La biografía de Instagram es su carta de presentación en ciento cincuenta caracteres. Debe responder en segundos: qué es el evento, cuándo es y qué debe hacer el usuario. Estructura que funciona: primera línea con nombre y propuesta («🏃 Carrera solidaria · 12 de octubre»), segunda línea con beneficio o causa («Cada inscripción financia becas»), tercera línea con llamada a la acción («Inscríbete 👇»). El enlace único de la biografía es oro: use Linktree, Beacons o la web del evento con anclas a inscripción, programa y contacto. Actualice ese enlace según la fase de la campaña: dos meses antes, formulario de inscripción; una semana antes, guía del asistente.',
      'Los hashtags son etiquetas que agrupan contenido. No son magia, pero ayudan a la descubribilidad. Combine tres capas: hashtags de evento propio —#CincoKmxInfancia2026—, hashtags de ciudad o barrio —#CarrerasMadrid— y hashtags de sector —#CarreraSolidaria #Running—. En un post, use entre cinco y quince hashtags relevantes; evite los genéricos con millones de publicaciones donde su contenido se perderá —#love, #instagood—. Cree un hashtag oficial del evento y pídale a asistentes y colaboradores que lo usen.',
      'Las etiquetas —menciones con @— conectan su contenido con otras cuentas y notifican a sus titulares. Etiquete a ponentes, artistas, patrocinadores, sedes, medios locales y colaboradores. Cuando etiqueta a una cuenta con buen alcance que comparte su contenido, su evento llega a una audiencia nueva y cualificada. La geolocalización —etiqueta de ubicación— sitúa su publicación en el mapa de un lugar: el parque donde es el festival, el palacio de congresos, el ayuntamiento. Muchos usuarios siguen ubicaciones; su evento aparece cuando alguien explora esa zona.',
      'Cómo promocionar un evento con reels, paso a paso. Paso uno: defina el objetivo del reel —¿presentar artista? ¿mostrar ubicación? ¿abrir inscripciones? Paso dos: grabe en vertical con buena luz, máximo noventa segundos, primeros tres segundos impactantes —si no engancha ahí, el usuario desliza. Paso tres: añada texto en pantalla para quien ve sin sonido. Paso cuatro: use música trending o sonido original claro. Paso cinco: incluya llamada a la acción verbal y escrita —«Inscripciones abiertas, enlace en bio». Para un festival, un reel de treinta segundos con fragmentos de tres artistas del cartel genera más expectación que un cartel estático.',
      'Las stories son su herramienta diaria de proximidad. Use la cuenta atrás —sticker de cuenta regresiva— vinculada a la fecha del evento: cada vez que alguien la active, recibirá recordatorio. Las encuestas —«¿Vienes este año? Sí / Todavía no lo sé»— generan interacción y datos informales. Las preguntas —«¿Qué artista no puede faltar?»— convierten al público en copartícipe. Los sorteos —«Comparte esta story, etiqueta a un amigo y participa en dos entradas»— amplifican alcance si cumplen normas de Instagram y legislación local. Publique stories a diario en fase activa de campaña: detrás de cámaras, ensayos, confirmaciones, recordatorios.',
      'Las colaboraciones y los influencers locales son aceleradores de credibilidad. Un influencer local no tiene que ser famoso a nivel nacional; puede ser un corredor popular de su ciudad, un profesor universitario con comunidad, un comercio querido del barrio o un creador de contenido de ocio regional. La colaboración puede ser una story conjunta, un reel presentando el evento, una mención a cambio de entradas o visibilidad. Para un congreso, invite a ponentes a publicar que participarán; para un evento solidario, pida a embajadores de la causa que compartan su historia personal vinculada al evento.',
      'Profundicemos en cómo funciona el algoritmo, porque entenderlo le ahorrará frustración. Instagram no muestra su contenido a todos sus seguidores: selecciona según señales de interés. Las señales más potentes en 2026 son las comparticiones por mensaje directo —cuando alguien envía su reel a un amigo—, los guardados —el usuario quiere conservar la información—, los comentarios y el tiempo de visualización en reels —si lo ven entero, el algoritmo lo interpreta como contenido valioso—. Las publicaciones estáticas con poca interacción tienen alcance limitado; los reels bien construidos pueden llegar a personas que nunca han oído hablar de su evento. Por eso mi recomendación es clara: un evento en campaña activa debería publicar al menos un reel semanal y stories casi diarias en la última quincena.',
      'El mejor horario de publicación no es un misterio universal: depende de su público. Para un evento universitario, pruebe publicar entre las diecisiete y las veintiuna horas, cuando el alumnado ha terminado clase. Para un evento familiar de fin de semana, los jueves por la tarde funcionan bien —la gente planifica el sábado—. Para un festival nocturno, el mediodía del viernes captura la planificación del fin de semana. No busque la hora perfecta en un artículo genérico: mire sus estadísticas de Instagram en la cuenta profesional y ajuste según cuándo su audiencia realmente interactúa.',
      'Tutorial paso a paso para un festival musical. Día 1: cree la cuenta @nombreFestival, suba logo como foto de perfil, redacte biografía con fechas y enlace a venta de entradas. Día 2: publique carrusel de tres imágenes —cartel principal, foto del recinto, lista parcial de artistas— con hashtag oficial. Día 3: publique primer reel de quince segundos con el sonido de un artista confirmado y texto «Primer confirmado». Semana 2: lance cuenta atrás en stories a sesenta días. Semana 4: reel con mapa del recinto señalando escenarios y barras. Semana 6: colaboración con un local de comida del barrio que etiqueta al festival a cambio de visibilidad en el evento. Semana 8: sorteo de dos entradas en stories —compartir y etiquetar—. Última semana: un reel diario con artista diferente y stories con información práctica —aparcamiento, horarios de apertura de puertas, política de menores—. El día del festival: cobertura en stories cada dos horas y reel de cierre al día siguiente.',
      'Tutorial paso a paso para un congreso universitario. Semana 1: cuenta @congresoNombre2026, biografía con fecha, sede y enlace a inscripción early bird. Semana 2: carrusel de diez diapositivas, una por ponente, con foto, nombre, institución y título de ponencia. Semana 3: reel de treinta segundos con testimonio grabado en móvil de un asistente de la edición anterior: «El año pasado conocí a mi equipo de investigación aquí». Semana 4: stories con encuesta «¿Qué temática te interesa más?» para generar participación y afinar comunicación. Semana 6: publicación del programa completo en feed con enlace en bio actualizado. Semana 7: menciones cruzadas con cuentas de ponentes —pídales que compartan—. Últimos tres días: stories con cuenta atrás, recordatorio de acreditación online y guía «Cómo llegar al campus». Durante el congreso: stories desde salas —con permiso— y carrusel final con agradecimiento.',
      'Tutorial paso a paso para un evento solidario. Semana 1: reel emocional de cuarenta y cinco segundos con historia real de alguien beneficiado por la causa —con autorización firmada—. Semana 2: feed con cifra concreta: «Cada inscripción de 15 € financia una semana de comedor escolar». Semana 3: stories con barra de progreso casera —«Llevamos 120 de 500 inscripciones»— actualizada cada lunes. Semana 4: colaboración con asociación aliada que comparte el reel en su cuenta. Semana 5: carrusel «Cinco razones para participar aunque nunca hayas corrido». Semana 6: reel con el recorrido caminado a cámara lenta mostrando señalética y zona de meta. Última semana: cuenta atrás, testimonios de inscritos en stories con sticker de mención y recordatorio de hora de recogida de dorsal. Post-evento: reel con cifra final recaudada y agradecimiento a patrocinadores etiquetados.',
      'Tutorial paso a paso para una boda temática —por ejemplo, años veinte—. Cree una cuenta solo si los novios desean comunicación digital ampliada; si no, use la cuenta personal con privacidad controlada. Semana 12 antes: story con moodboard de decoración art déco y paleta de colores. Semana 8: carrusel con dress code explicado con ejemplos visuales —«black tie opcional, dorado bienvenido»—. Semana 4: reel con playlist de jazz de los años veinte y texto «La banda sonora de nuestra boda». Semana 2: destacado «Logística» con stories archivadas sobre hoteles, parking y transporte. Semana 1: story con encuesta «¿Te animas con el tocado?» para generar complicidad. Importante: nunca publique ubicación exacta ni horarios sensibles en público si hay preocupación por privacidad; use mensajes directos o grupo de invitados en WhatsApp para detalles operativos. La boda demuestra que Instagram también sirve para eventos privados cuando la comunicación es segmentada y consciente.',
      'Ejemplos concretos por tipología —síntesis operativa. Festival: reel con highlights de la edición anterior, stories con cuenta atrás desde sesenta días, colaboración con locales de comida del recinto, hashtag oficial en todas las publicaciones, destacado «Info práctica» con mapa y horarios. Congreso: carrusel presentando ponentes uno a uno, reel con testimonio de asistente de edición anterior, stories con encuesta sobre temáticas, enlace en bio a inscripción con precio early bird. Evento solidario: reel emocional con beneficiarios de la causa, stories con progreso de inscripciones —«¡Ya vamos por 300!»—, colaboración con asociaciones aliadas. Boda temática: stories con moodboard de decoración, reel con playlist y dress code, destacado «Logística» con hoteles y transporte —siempre respetando privacidad de invitados—.',

      // BLOQUE 6 — FACEBOOK
      'Facebook no es la red más joven, pero sigue siendo una herramienta formidable para eventos, especialmente cuando su público supera los treinta y cinco años, cuando el evento tiene componente comunitario o local, o cuando necesita funcionalidades que Instagram no ofrece con la misma profundidad: eventos con invitación, grupos de discusión y difusión en marketplace comunitario. En 2026, Facebook es la red de las comunidades locales, las asociaciones, los grupos de padres, los vecindarios y los eventos municipales.',
      'El público que utiliza Facebook con regularidad suele buscar información práctica, eventos cercanos, noticias del barrio y conexión con grupos de interés. Si organiza una feria artesanal, una charla vecinal, una carrera benéfica o un congreso profesional con asistentes de mediana edad, Facebook probablemente será más eficaz que TikTok. No se deje llevar por la narrativa de que «Facebook está muerto»: está maduro, y para ciertos eventos, eso es una ventaja.',
      'Crear una página —no un perfil personal— es el primer paso. La página permite seguidores ilimitados, estadísticas, publicidad y, crucialmente, la creación de eventos. Configure nombre, categoría, descripción, foto de perfil y portada con la identidad visual que ya diseñó. Complete la sección de información con web, correo, teléfono y horario de atención si usa WhatsApp Business vinculado.',
      'La creación de eventos en Facebook es una de las funcionalidades más potentes del marketing de eventos. Un evento de Facebook tiene fecha, hora, ubicación —con mapa—, descripción, imagen de portada, botón de interés o asistencia y la posibilidad de que los usuarios compartan en su red. Cuando alguien marca «Asistiré», sus amigos lo ven; eso es difusión orgánica con credibilidad social. Complete el evento con toda la información: programa, precios, enlace de inscripción, política de cancelación. Actualice el evento cuando haya novedades —nuevo ponente, cambio de horario—; cada actualización notifica a los interesados.',
      'Las invitaciones en Facebook permiten enviar el evento directamente a seguidores de la página o a contactos seleccionados. No abuse: invitar masivamente sin segmentar genera rechazo. Use invitaciones para seguidores de la página, colaboradores y aliados que puedan reenviar a sus comunidades. Las publicaciones en la página mantienen el engagement entre anuncios: comparta noticias del evento, fotos de preparación, recordatorios, enlaces a inscripción. Alterne formatos: texto con imagen, vídeo nativo, enlaces con vista previa.',
      'Los grupos de Facebook son comunidades donde la difusión tiene reglas propias. Busque grupos locales relevantes —running, emprendimiento, padres, cultura— y participe antes de promocionar. Muchos grupos tienen días específicos para eventos o requieren permiso de administradores. No publique el mismo mensaje en veinte grupos el mismo día: es spam y le hará daño. Personalice el mensaje para cada comunidad: en un grupo de corredores, destaque el recorrido y los tiempos; en un grupo de voluntariado, destaque la causa.',
      'Ejemplo real: una biblioteca municipal organizó un ciclo de tertulias literarias gratuitas. Creó página de Facebook, evento individual para cada tertulia con ponente y enlace de reserva de aforo limitado, publicó en grupos de lectura de la ciudad con mensaje personalizado y envió invitación a seguidores de la biblioteca. Asistencia completa en las cuatro sesiones. Sin página de evento y sin grupos, solo habría llegado a quien ya seguía la biblioteca de forma pasiva.',

      // BLOQUE 7 — WHATSAPP
      'WhatsApp es la aplicación de mensajería más usada en España y en buena parte de Latinoamérica. Para eventos, es el canal de conversión final: donde alguien que ya ha visto su cartel o su reel pregunta «¿cómo me inscribo?», «¿hay aparcamiento?», «¿puedo llevar niños?». WhatsApp cierra la distancia entre el interés y la acción. Pero hay dos herramientas distintas que no debe confundir: WhatsApp personal y WhatsApp Business.',
      'WhatsApp personal es la aplicación que todos conocemos: mensajes, grupos, llamadas. Sirve para eventos muy pequeños —una cena entre amigos, una reunión familiar— pero resulta poco profesional para eventos con decenas o cientos de asistentes. No ofrece catálogo, respuestas automáticas ni estadísticas. Si usa su número personal para un festival, mezclará conversaciones privadas con consultas de desconocidos y perderá control.',
      'WhatsApp Business es la versión diseñada para organizaciones, gratuita, que instala en un teléfono —o usa vinculada con WhatsApp Business Platform para volúmenes mayores—. Ofrece perfil empresarial con descripción, horario, ubicación y web; catálogo de productos o servicios —útil para mostrar tipos de inscripción o packs—; mensajes de bienvenida automáticos cuando alguien escribe por primera vez; mensaje de ausencia fuera de horario; y respuestas rápidas con atajos para preguntas frecuentes —«/inscripcion», «/horario», «/ubicacion»—.',
      'Configure su perfil empresarial el primer día: foto con el logo del evento, nombre reconocible, descripción con fecha y llamada a la acción, horario de atención realista —si responde solo por las tardes, indíquelo—, dirección del punto de encuentro o enlace a mapa, y enlace a la web o formulario de inscripción. El mensaje de bienvenida puede ser: «¡Hola! Gracias por contactar con [Nombre del evento]. Inscripciones abiertas hasta el 5 de octubre. Escribe INSCRIPCIÓN para el enlace o INFO para detalles del evento.»',
      'Para eventos, WhatsApp Business funciona como atención al asistente y como canal de difusión controlada —a través de listas de difusión y grupos, que veremos en el siguiente bloque—. Responda rápido las primeras veinticuatro horas: el interés se enfría. Use respuestas rápidas para no reescribir lo mismo cien veces. Si el volumen crece, designe una persona responsable de WhatsApp con guion de respuestas y horario definido.',

      // BLOQUE 8 — GRUPOS WHATSAPP
      'Los grupos de WhatsApp son espacios de conversación con hasta mil participantes —en comunidades, hasta varios grupos vinculados—. Para eventos, permiten crear comunidad previa, resolver dudas en tiempo real y generar pertenencia. Una carrera solidaria con grupo de participantes activo durante dos semanas antes del evento tiene más probabilidades de retener inscripciones y generar ambiente que una carrera que solo envía un correo de confirmación.',
      'Las listas de difusión permiten enviar un mensaje a muchos contactos sin que vean quién más lo recibió; cada respuesta llega en chat individual. Son ideales para recordatorios masivos personalizados: «Mañana es la carrera, recuerda traer tu dorsal». A diferencia de los grupos, no generan conversación cruzada; son unidireccionales con posibilidad de respuesta privada.',
      'Las comunidades de WhatsApp agrupan varios grupos bajo un mismo paraguas —por ejemplo, «Comunidad Festival Jardín» con grupos de Voluntarios, Prensa y Asistentes VIP—. Son útiles en eventos grandes con audiencias distintas que no deben mezclarse.',
      'Ventajas: inmediatez, alta tasa de lectura —casi todos leen WhatsApp—, sensación de cercanía, capacidad de compartir ubicación en tiempo real el día del evento. Riesgos: spam, rumores, conflictos en grupos grandes, fatiga si se envían demasiados mensajes. Normas de uso que recomiendo publicar al crear el grupo: horarios de publicación —«solo comunicaciones entre 9:00 y 20:00»—, prohibición de publicidad ajena, canal para dudas logísticas, respeto y tono constructivo.',
      'Buenas prácticas: el organizador modera pero no monopoliza; fomente que los participantes se presenten; comparta contenido exclusivo —foto del dorsal, playlist del evento—; use el grupo para recordatorios útiles, no para mensajes vacíos cada dos horas. Errores frecuentes: crear el grupo demasiado pronto y que se enfríe; añadir personas sin consentimiento; enviar audios largos con información que debería ser texto; no designar administradores el día del evento. Para evitar spam, limite mensajes a uno o dos diarios en fase de cuenta atrás y reserve los urgentes para el día previo y el día del evento.',
      'Cómo generar participación: lance preguntas concretas —«¿Vienes en solitario o en equipo?»—, comparta encuestas nativas de WhatsApp, pida a veteranos que den consejos a nuevos, celebre hitos —«¡500 inscritos!»—. El grupo no es solo megáfono del organizador; es comunidad.',

      // BLOQUE 9 — OTRAS REDES
      'Instagram, Facebook y WhatsApp cubren la mayoría de eventos locales y comunitarios, pero un organizador profesional conoce cuándo activar otros canales. TikTok es la red de vídeo corto con mayor crecimiento entre públicos de dieciséis a treinta y cuatro años. Si su evento es un festival, un evento universitario o una activación juvenil, TikTok puede amplificar reels adaptados con tendencias de sonido y formatos nativos. No requiere producción cara; requiere autenticidad y ritmo.',
      'YouTube sirve para contenido más largo y permanente: aftermovies de ediciones anteriores, entrevistas completas a ponentes, tutoriales de «cómo llegar al venue», streaming de ruedas de prensa. Es especialmente útil para congresos, festivales recurrentes y eventos que quieren dejar huella documental. Un asistente que ve un aftermovie de tres minutos de la edición anterior llega al evento con expectativas y confianza.',
      'LinkedIn es el canal por excelencia para eventos corporativos, académicos y profesionales. Publicaciones de ponentes, artículos sobre temáticas del congreso, anuncios de inscripción con tono profesional y mensajes directos a contactos del sector. Si su público objetivo lleva traje o bata de laboratorio, LinkedIn probablemente supera a TikTok.',
      'Telegram ofrece grupos y canales con capacidades distintas a WhatsApp: canales unidireccionales para anuncios masivos sin límite práctico de suscriptores, útiles para festivales y eventos con audiencia tecnológica. Correo electrónico sigue siendo insustituible para congresos, convocatorias institucionales y comunicación formal: confirmaciones de inscripción, programas en PDF, cambios de última hora con trazabilidad.',
      'Los blogs —propios o de colaboradores— aportan profundidad y posicionamiento en buscadores. Una entrada «Por qué asistir al Congreso X en 2026» con testimonios y programa detallado captura búsquedas orgánicas. La prensa local —periódicos digitales, radios comunitarias, revistas del sector— amplifica credibilidad. Envíe nota de prensa con titular claro, datos clave, cita del organizador y fotografía en alta resolución. Las radios locales aceptan entrevistas de dos minutos sobre eventos con interés ciudadano; prepare un guion con gancho: causa, novedad, dato sorprendente.',
      'Cuándo usar cada uno: TikTok y Reels para descubrimiento y emoción; Instagram para identidad y comunidad visual; Facebook para eventos locales y público adulto; LinkedIn para profesionales; WhatsApp para conversión y atención; email para formalidad y documentación; prensa y radio para alcance territorial y legitimidad; YouTube para contenido duradero.',

      // BLOQUE 10 — PLAN DE COMUNICACIÓN
      'Un plan de comunicación es el calendario que convierte estrategia en acciones concretas con fecha y responsable. No necesita ser un documento de cincuenta páginas; necesita ser claro, realista y seguible. Le presento el cronograma que utilizo como plantilla para la mayoría de eventos, adaptable según escala.',
      'Dos meses antes: fase de presentación. Publique el save the date o anuncio de fechas, presente la identidad visual del evento, abra inscripciones o venta anticipada con precio early bird, active página de Facebook y evento en Facebook, publique primer reel de presentación en Instagram, envíe nota de prensa a medios locales y correo a base de datos existente si la tiene. El mensaje es «existe, marca fecha, ventaja por apuntarte pronto».',
      'Un mes antes: fase de convocatoria activa. Presente ponentes, artistas o detalles del programa; lance campaña de reels y stories con cuenta atrás; active colaboraciones con influencers locales; publique en grupos de Facebook y comunidades relevantes; envíe primera newsletter con programa parcial; coloque cartelería física en puntos estratégicos. El mensaje es «esto es especial, aquí están las razones para venir».',
      'Quince días antes: fase de consolidación. Comparta testimonios de ediciones anteriores o de inscritos actuales; lance sorteo en Instagram si es coherente con el evento; active grupo de WhatsApp de participantes; publique información práctica —cómo llegar, qué llevar, horarios—; intensifique stories diarias. El mensaje es «quedan pocas plazas, no te quedes fuera».',
      'Una semana antes: fase de cuenta atrás. Cuenta atrás diaria en stories, recordatorio en Facebook event, mensaje en listas de difusión de WhatsApp, email de confirmación con instrucciones finales, reel con «todo lo que necesitas saber en 60 segundos». El mensaje es «ya casi estamos, prepárate».',
      'Día del evento: fase en directo. Stories en tiempo real —montaje, primeros asistentes, ambiente—; publicación de bienvenida en feed; grupo de WhatsApp activo con coordinación y ubicación; posible directo en Instagram o Facebook para quien no asiste. El mensaje es «está pasando, qué ganas de la próxima» o «únete a lo que queda».',
      'Después del evento: fase de legado. Agradezca públicamente en Instagram y Facebook; publique reel de resumen con mejores momentos; envíe email de agradecimiento con encuesta de satisfacción; comparta resultados —fondos recaudados, asistentes, hitos—; archive highlights en Instagram. El mensaje es «gracias, esto hemos conseguido juntos, esto viene». La post-comunicación alimenta la siguiente edición.',

      // BLOQUE 11 — CASO PRÁCTICO
      'Vamos a diseñar paso a paso la estrategia de difusión completa para «Cinco Kilómetros por la Infancia», una carrera solidaria que se celebrará un domingo de octubre en un parque urbano, con objetivo de quinientas inscripciones a quince euros que financian becas escolares. El equipo organizador son tres personas sin departamento de marketing. El presupuesto de difusión es casi cero; dependemos de herramientas gratuitas y trabajo constante.',
      'Público objetivo: corredores habituales de la ciudad entre veinticinco y cincuenta y cinco años; familias que buscan actividad solidaria en fin de semana; empresas locales que quieren patrocinar o inscribir equipos. Mensaje principal: «Corre cinco kilómetros, financia becas, celebra en familia». Eslogan: «Cada paso cuenta». Identidad: color naranja, tipografía moderna, logo con silueta de corredor y estrella.',
      'Instagram: cuenta @cincokmxinfancia. Biografía: «🏃 Carrera solidaria · Domingo 12 oct · Parque del Río · Cada inscripción = beca escolar · Inscríbete 👇 [enlace]». Destacados: Inscripción, Recorrido, Patrocinadores, Edición anterior. Calendario: dos meses antes, reel de presentación con testimonio de una becada; un mes antes, carrusel con mapa del recorrido y categorías; quince días antes, stories con cuenta atrás y encuesta «¿Primera carrera?»; una semana antes, reel «Qué llevar el día de la carrera»; día del evento, stories en directo; después, reel de resumen con cifra de recaudación. Hashtags: #CincoKmxInfancia #CarreraSolidaria #[Ciudad]Running.',
      'Facebook: página «Cinco Kilómetros por la Infancia» y evento de Facebook con fecha, mapa del parque, botón de interés, enlace de inscripción. Publicaciones quincenales con noticias; invitación a seguidores de la asociación organizadora; publicación personalizada en grupos de running y voluntariado de la ciudad. Un mes antes, evento de interés con programa del día —salida, avituallamiento, entrega de medallas—.',
      'WhatsApp: WhatsApp Business con mensaje de bienvenida e inscripción automática. Lista de difusión «Inscritos 2026» para recordatorios —no grupo masivo hasta quince días antes—. Grupo «Participantes CincoK 2026» abierto quince días antes con normas: solo info del evento, horario 9:00-20:00. Respuestas rápidas: /inscripcion, /horario, /aparcamiento, /dorsal.',
      'Cartelería: cartel A3 en Canva con QR a inscripción, colocado en comercios colaboradores, gimnasios, universidades y ayuntamiento. Versión digital 1080×1080 para feed y 1080×1920 para stories. Coherencia total con Instagram.',
      'Calendario resumido: octubre menos sesenta días, identidad y apertura de inscripciones; menos treinta, programa y colaboraciones; menos quince, grupo WhatsApp y cuenta atrás; menos siete, intensificación diaria; día D, cobertura en vivo; más uno, agradecimiento y resultados. Con este plan, tres personas pueden ejecutar una campaña profesional sin publicidad de pago.',

      // BLOQUE 12 — ACTIVIDAD
      'Llegamos a su actividad práctica principal: «Diseña la campaña de promoción de tu propio evento». Cada alumno elegirá un evento real —del campus, del barrio, de su familia— o ficticio con datos verosímiles, y diseñará una campaña completa aplicando todo lo aprendido. No es un ejercicio de imaginación abstracta; es el boceto de algo que podría ejecutarse la semana que viene.',
      'Deberá definir el nombre del evento y la identidad básica —colores, eslogan, mensaje principal—. Identificar y describir el público objetivo con precisión: no «jóvenes», sino «estudiantes de marketing de veinte a veinticinco años del campus sur que usan Instagram y TikTok a diario». Diseñar la estrategia de Instagram: nombre de usuario propuesto, biografía completa, tres ideas de reels con guion de treinta segundos, plan de stories para la semana previa, cinco hashtags propios y cinco de sector.',
      'Para Facebook, describa el contenido de la página, la información del evento de Facebook y al menos tres publicaciones con fecha y contenido. Para WhatsApp, redacte el mensaje de bienvenida de Business, tres respuestas rápidas y la estrategia de grupo o lista de difusión —cuándo se crea, qué normas tiene, qué mensajes se envían—. Para cartelería, indique qué herramienta usará —Canva o Adobe Express—, qué elementos incluirá y dónde colocará el cartel físicamente.',
      'El calendario de publicaciones debe cubrir al menos cuatro fases: presentación, convocatoria, cuenta atrás y día del evento, con acciones concretas por canal y por semana. Presente el trabajo en formato narrativo profesional, no en viñetas telegráficas: explique por qué eligió cada decisión.',

      // PROYECTO FINAL
      'El proyecto final del tema se titula «Lanzamiento de una campaña real de difusión» y es el entregable integrador. Si puede, ejecútelo sobre un evento real de su entorno —la feria del instituto, la carrera del ayuntamiento, la fiesta de su asociación—; si no, simúlelo con máximo realismo pero documente todo como si fuera a publicarse mañana.',
      'Deberá crear un perfil de Instagram real o de demostración —puede ser privado para evaluación— con biografía optimizada, foto de perfil, al menos una publicación de feed, un reel —puede ser sencillo, grabado con el móvil— y un destacado con información práctica. Crear un evento en Facebook con portada, descripción completa y al menos dos actualizaciones. Diseñar un cartel en Canva exportado en formato digital y, si es posible, impreso o mockup fotográfico.',
      'Elaborar un calendario de contenidos de cuatro semanas con columnas: fecha, canal, formato, contenido, objetivo. Diseñar un plan de difusión por WhatsApp: captura o simulación del perfil Business, mensaje de bienvenida, respuestas rápidas y cronograma de mensajes. Todo documentado en un informe profesional con portada, índice, estrategia, público objetivo, identidad visual, desarrollo por canales, calendario, presupuesto estimado —aunque sea cero— y conclusiones.',
      'Criterios de evaluación que un profesional aplicaría: coherencia de identidad entre canales; claridad del público objetivo; realismo del calendario; calidad narrativa del informe; viabilidad de ejecución con recursos declarados. Este proyecto es su primera campaña documentada: guárdela en su portafolio.',

      // CIERRE
      'Antes de cerrar, quiero dejarles diez principios que todo organizador debe grabarse a fuego. No son slogans vacíos; son la síntesis de años de eventos bien y mal comunicados.',
    ],
    keyConcepts: [
      {
        term: 'Público objetivo',
        definition:
          'Colectivo de personas con mayor probabilidad de interesarse y asistir a su evento; determina canales, mensaje, tono y formatos de toda la campaña de difusión.',
      },
      {
        term: 'Identidad del evento',
        definition:
          'Sistema reconocible compuesto por nombre, colores, tipografía, eslogan y mensaje principal que se replica con coherencia en todos los puntos de contacto.',
      },
      {
        term: 'Calendario de comunicación',
        definition:
          'Planificación temporal de acciones de difusión distribuidas en fases —presentación, convocatoria, cuenta atrás, día del evento y post-evento— con fechas y responsables.',
      },
      {
        term: 'Alcance orgánico',
        definition:
          'Número de personas que ven su contenido sin pagar publicidad; en Instagram depende críticamente de reels, interacción y calidad del contenido.',
      },
      {
        term: 'Conversión',
        definition:
          'Momento en que un interesado pasa a la acción —inscripción, compra de entrada, confirmación de asistencia—; WhatsApp y enlaces en bio son canales clave de conversión.',
      },
    ],
    dataTables: [
      {
        caption: 'Cronograma tipo de comunicación de un evento',
        headers: ['Fase', 'Momento', 'Acciones principales', 'Canales prioritarios'],
        rows: [
          ['Presentación', '2 meses antes', 'Save the date, identidad visual, inscripción early bird', 'Instagram, Facebook, email'],
          ['Convocatoria', '1 mes antes', 'Programa, colaboraciones, cartelería física', 'Instagram Reels, Facebook, grupos'],
          ['Consolidación', '15 días antes', 'Testimonios, info práctica, grupo WhatsApp', 'Stories, WhatsApp, email'],
          ['Cuenta atrás', '1 semana antes', 'Recordatorios diarios, últimas plazas', 'Stories, WhatsApp, Facebook evento'],
          ['En directo', 'Día del evento', 'Stories en tiempo real, bienvenida, coordinación', 'Instagram, WhatsApp grupo'],
          ['Legado', 'Después', 'Agradecimiento, resultados, aftermovie', 'Instagram, Facebook, email, prensa'],
        ],
      },
    ],
    keyIdeas: [
      'La mayoría de los eventos fracasan en asistencia por falta de difusión, no por falta de calidad.',
      'La promoción es parte estratégica de la organización desde el primer día, no un apéndice final.',
      'El público objetivo determina canales, mensaje, tono y formatos: no existe campaña para «todos».',
      'La identidad visual coherente genera reconocimiento y confianza antes del primer contacto.',
      'Instagram combina feed, reels, stories y destacados; los reels tienen mayor alcance orgánico.',
      'Facebook sigue siendo decisivo para eventos locales, comunitarios y públicos adultos.',
      'WhatsApp Business cierra la conversión; grupos y listas de difusión requieren normas anti-spam.',
      'El calendario de comunicación distribuye acciones en seis fases desde dos meses antes hasta el post-evento.',
      'Canva y Adobe Express permiten crear cartelería profesional sin ser diseñador gráfico.',
      'El boca a boca amplifica una difusión existente; nunca la sustituye como estrategia de lanzamiento.',
    ],
    practicalTips: [
      'Convierta su cuenta de Instagram a profesional el primer día para acceder a estadísticas.',
      'Coloque el enlace de inscripción en la biografía de Instagram y actualícelo según la fase de campaña.',
      'Cree el evento de Facebook el mismo día que abra inscripciones: el botón «Asistiré» genera difusión social.',
      'Configure al menos tres respuestas rápidas en WhatsApp Business: inscripción, horario y ubicación.',
      'Diseñe en Canva cuatro versiones del cartel: A3 impresión, post cuadrado, story y portada Facebook.',
      'Publique un reel por semana en fase activa; mantenga stories diarias en la última quincena.',
      'Antes de publicar en un grupo de Facebook, lea las normas del grupo y personalice el mensaje.',
      'Envíe nota de prensa a medios locales con titular, datos, cita y foto en alta resolución.',
      'Documente su campaña en un calendario con fecha, canal, formato y objetivo por acción.',
      'Mida resultados: inscripciones, alcance, interacciones y asistencia final para mejorar la próxima edición.',
    ],
    warnings: [
      'Publicar tres días antes no es una campaña: es una despedida anticipada del éxito.',
      'Etiquetar a cuentas sin permiso o enviar el mismo mensaje a veinte grupos es percibido como spam.',
      'Mezclar su WhatsApp personal con consultas de un evento masivo genera caos y mala imagen.',
      'Usar hashtags genéricos con millones de posts —#love, #party— no aumenta la visibilidad de su evento.',
      'Crear un grupo de WhatsApp dos meses antes sin actividad planificada lo convierte en un espacio muerto.',
    ],
    remember: [
      '☐ 1. Comunicar desde el primer día: la difusión empieza cuando nace la idea del evento, no cuando está todo listo.',
      '☐ 2. Definir público objetivo antes de elegir canales: cada red tiene un perfil de usuario distinto.',
      '☐ 3. Construir identidad coherente: nombre, colores, eslogan y mensaje principal en todos los soportes.',
      '☐ 4. Usar Instagram con estrategia: reels para alcance, stories para urgencia, feed para información estable.',
      '☐ 5. Crear evento en Facebook con información completa y botón de asistencia activo.',
      '☐ 6. Configurar WhatsApp Business con perfil profesional, bienvenida automática y respuestas rápidas.',
      '☐ 7. Respetar normas anti-spam en grupos y listas: menos mensajes, más utilidad.',
      '☐ 8. Seguir un calendario de seis fases: presentación, convocatoria, consolidación, cuenta atrás, día D y post-evento.',
      '☐ 9. Medir resultados para aprender: inscripciones, alcance, interacciones y asistencia real.',
      '☐ 10. El boca a boca se gana con una campaña que primero informa, emociona y facilita la inscripción.',
    ],
    summary: [
      'Lección completa sobre promoción y difusión de eventos con enfoque narrativo y herramientas reales.',
      'Doce bloques que cubren desde el diagnóstico de errores hasta Instagram, Facebook, WhatsApp y otros canales.',
      'Caso práctico integral de carrera solidaria con estrategia paso a paso por canal.',
      'Actividad principal y proyecto final para diseñar y documentar una campaña real de difusión.',
      'Checklist de diez principios que todo organizador debe conocer para conseguir asistentes.',
    ],
  },

  [`${BASE}/difusion-caso-practico-carrera-solidaria`]: {
    toc: [
      { id: 'introduccion', title: 'El caso: Cinco Kilómetros por la Infancia' },
      { id: 'publico', title: 'Público objetivo e identidad' },
      { id: 'instagram', title: 'Estrategia en Instagram' },
      { id: 'facebook', title: 'Estrategia en Facebook' },
      { id: 'whatsapp', title: 'Estrategia en WhatsApp' },
      { id: 'carteleria', title: 'Cartelería y coherencia visual' },
      { id: 'calendario', title: 'Calendario resumido' },
    ],
    introduction:
      'En este caso práctico diseñamos paso a paso la estrategia de difusión completa para «Cinco Kilómetros por la Infancia», una carrera solidaria que se celebrará un domingo de octubre en un parque urbano, con objetivo de quinientas inscripciones a quince euros que financian becas escolares. El equipo organizador son tres personas sin departamento de marketing. El presupuesto de difusión es casi cero; dependemos de herramientas gratuitas y trabajo constante.',
    development: [
      'Público objetivo: corredores habituales de la ciudad entre veinticinco y cincuenta y cinco años; familias que buscan actividad solidaria en fin de semana; empresas locales que quieren patrocinar o inscribir equipos. Mensaje principal: «Corre cinco kilómetros, financia becas, celebra en familia». Eslogan: «Cada paso cuenta». Identidad: color naranja, tipografía moderna, logo con silueta de corredor y estrella.',
      'Instagram: cuenta @cincokmxinfancia. Biografía: «🏃 Carrera solidaria · Domingo 12 oct · Parque del Río · Cada inscripción = beca escolar · Inscríbete 👇 [enlace]». Destacados: Inscripción, Recorrido, Patrocinadores, Edición anterior. Calendario: dos meses antes, reel de presentación con testimonio de una becada; un mes antes, carrusel con mapa del recorrido y categorías; quince días antes, stories con cuenta atrás y encuesta «¿Primera carrera?»; una semana antes, reel «Qué llevar el día de la carrera»; día del evento, stories en directo; después, reel de resumen con cifra de recaudación. Hashtags: #CincoKmxInfancia #CarreraSolidaria #[Ciudad]Running.',
      'Facebook: página «Cinco Kilómetros por la Infancia» y evento de Facebook con fecha, mapa del parque, botón de interés, enlace de inscripción. Publicaciones quincenales con noticias; invitación a seguidores de la asociación organizadora; publicación personalizada en grupos de running y voluntariado de la ciudad. Un mes antes, evento de interés con programa del día —salida, avituallamiento, entrega de medallas—.',
      'WhatsApp: WhatsApp Business con mensaje de bienvenida e inscripción automática. Lista de difusión «Inscritos 2026» para recordatorios —no grupo masivo hasta quince días antes—. Grupo «Participantes CincoK 2026» abierto quince días antes con normas: solo info del evento, horario 9:00-20:00. Respuestas rápidas: /inscripcion, /horario, /aparcamiento, /dorsal.',
      'Cartelería: cartel A3 en Canva con QR a inscripción, colocado en comercios colaboradores, gimnasios, universidades y ayuntamiento. Versión digital 1080×1080 para feed y 1080×1920 para stories. Coherencia total con Instagram.',
      'Calendario resumido: octubre menos sesenta días, identidad y apertura de inscripciones; menos treinta, programa y colaboraciones; menos quince, grupo WhatsApp y cuenta atrás; menos siete, intensificación diaria; día D, cobertura en vivo; más uno, agradecimiento y resultados. Con este plan, tres personas pueden ejecutar una campaña profesional sin publicidad de pago.',
    ],
    practicalTips: [
      'Use este caso como plantilla: sustituya datos por los de su evento y mantenga la misma estructura por canal.',
      'Revise que identidad, mensaje y calendario sean coherentes en Instagram, Facebook, WhatsApp y cartelería.',
    ],
    remember: [
      'Este caso demuestra que una campaña profesional no requiere presupuesto publicitario, sino constancia y coherencia.',
    ],
    summary: [
      'Caso práctico integral de carrera solidaria con estrategia de difusión por Instagram, Facebook, WhatsApp y cartelería.',
      'Demuestra cómo tres personas sin presupuesto pueden ejecutar una campaña profesional con herramientas gratuitas.',
    ],
  },

  [`${BASE}/difusion-actividad-practica-campana`]: {
    toc: [
      { id: 'introduccion', title: 'Diseña la campaña de promoción de tu propio evento' },
      { id: 'identidad', title: 'Nombre, identidad y público objetivo' },
      { id: 'instagram', title: 'Estrategia de Instagram' },
      { id: 'facebook', title: 'Estrategia de Facebook' },
      { id: 'whatsapp', title: 'Estrategia de WhatsApp' },
      { id: 'carteleria', title: 'Cartelería' },
      { id: 'calendario', title: 'Calendario de publicaciones' },
      { id: 'entrega', title: 'Formato de entrega' },
    ],
    introduction:
      'Esta es la actividad práctica principal del apartado de difusión. Cada alumno elegirá un evento real —del campus, del barrio, de su familia— o ficticio con datos verosímiles, y diseñará una campaña completa aplicando todo lo aprendido. No es un ejercicio de imaginación abstracta; es el boceto de algo que podría ejecutarse la semana que viene.',
    development: [
      'Deberá definir el nombre del evento y la identidad básica —colores, eslogan, mensaje principal—. Identificar y describir el público objetivo con precisión: no «jóvenes», sino «estudiantes de marketing de veinte a veinticinco años del campus sur que usan Instagram y TikTok a diario».',
      'Diseñe la estrategia de Instagram: nombre de usuario propuesto, biografía completa, tres ideas de reels con guion de treinta segundos, plan de stories para la semana previa, cinco hashtags propios y cinco de sector.',
      'Para Facebook, describa el contenido de la página, la información del evento de Facebook y al menos tres publicaciones con fecha y contenido.',
      'Para WhatsApp, redacte el mensaje de bienvenida de Business, tres respuestas rápidas y la estrategia de grupo o lista de difusión —cuándo se crea, qué normas tiene, qué mensajes se envían—.',
      'Para cartelería, indique qué herramienta usará —Canva o Adobe Express—, qué elementos incluirá y dónde colocará el cartel físicamente.',
      'El calendario de publicaciones debe cubrir al menos cuatro fases: presentación, convocatoria, cuenta atrás y día del evento, con acciones concretas por canal y por semana. Presente el trabajo en formato narrativo profesional, no en viñetas telegráficas: explique por qué eligió cada decisión.',
    ],
    practicalTips: [
      'Elija un evento que pueda investigar en redes: la calidad del análisis depende de datos reales.',
      'Justifique cada decisión de canal con el perfil de su público objetivo.',
      'Revise coherencia visual entre cartel, biografía de Instagram y portada del evento de Facebook.',
    ],
    remember: [
      'La actividad evalúa capacidad de diseño estratégico, no solo creatividad gráfica.',
      'Un calendario realista con acciones semanales concretas es tan importante como el cartel.',
    ],
    summary: [
      'Actividad práctica principal: diseñar una campaña de promoción completa para un evento real o ficticio verosímil.',
      'Incluye identidad, Instagram, Facebook, WhatsApp, cartelería y calendario de cuatro fases.',
    ],
  },

  [`${BASE}/difusion-proyecto-final`]: {
    toc: [
      { id: 'introduccion', title: 'Lanzamiento de una campaña real de difusión' },
      { id: 'instagram', title: 'Perfil de Instagram' },
      { id: 'facebook', title: 'Evento en Facebook' },
      { id: 'carteleria', title: 'Cartel en Canva' },
      { id: 'calendario', title: 'Calendario de contenidos' },
      { id: 'whatsapp', title: 'Plan de difusión por WhatsApp' },
      { id: 'informe', title: 'Informe profesional' },
      { id: 'evaluacion', title: 'Criterios de evaluación' },
    ],
    introduction:
      'El proyecto final del tema se titula «Lanzamiento de una campaña real de difusión» y es el entregable integrador del apartado de difusión. Si puede, ejecútelo sobre un evento real de su entorno —la feria del instituto, la carrera del ayuntamiento, la fiesta de su asociación—; si no, simúlelo con máximo realismo pero documente todo como si fuera a publicarse mañana.',
    development: [
      'Deberá crear un perfil de Instagram real o de demostración —puede ser privado para evaluación— con biografía optimizada, foto de perfil, al menos una publicación de feed, un reel —puede ser sencillo, grabado con el móvil— y un destacado con información práctica.',
      'Cree un evento en Facebook con portada, descripción completa y al menos dos actualizaciones.',
      'Diseñe un cartel en Canva exportado en formato digital y, si es posible, impreso o mockup fotográfico.',
      'Elabore un calendario de contenidos de cuatro semanas con columnas: fecha, canal, formato, contenido, objetivo.',
      'Diseñe un plan de difusión por WhatsApp: captura o simulación del perfil Business, mensaje de bienvenida, respuestas rápidas y cronograma de mensajes.',
      'Documente todo en un informe profesional con portada, índice, estrategia, público objetivo, identidad visual, desarrollo por canales, calendario, presupuesto estimado —aunque sea cero— y conclusiones.',
      'Criterios de evaluación que un profesional aplicaría: coherencia de identidad entre canales; claridad del público objetivo; realismo del calendario; calidad narrativa del informe; viabilidad de ejecución con recursos declarados. Este proyecto es su primera campaña documentada: guárdela en su portafolio.',
    ],
    practicalTips: [
      'Priorice coherencia entre canales sobre volumen de piezas gráficas.',
      'Incluya capturas de pantalla o mockups en el informe para demostrar ejecución real.',
      'Declare presupuesto cero si usa solo herramientas gratuitas; la viabilidad también se evalúa.',
    ],
    remember: [
      'El proyecto final integra teoría, herramientas y documentación profesional.',
      'Un informe bien narrado vale tanto como las piezas gráficas adjuntas.',
    ],
    summary: [
      'Proyecto final integrador: crear y documentar una campaña real de difusión con Instagram, Facebook, Canva y WhatsApp.',
      'Entregable: informe profesional con estrategia, calendario, piezas creadas y criterios de evaluación aplicados.',
    ],
  },
};
