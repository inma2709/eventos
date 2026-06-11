import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../src/data/punto-extra-2');
const BASE = 'manual-complementario/punto-extra-2';
const r = (...parts) => [BASE, ...parts].join('/');

/** @param {Partial<import('../src/types/libro-blanco-content.ts').LibroBlancoSectionContent> & { introduction: string }} o */
function s(o) {
  return {
    toc: o.toc ?? [
      { id: 'introduccion', title: 'Introducción' },
      { id: 'desarrollo', title: 'Desarrollo' },
      ...(o.keyData?.length ? [{ id: 'datos-clave', title: 'Datos clave' }] : []),
      ...(o.trends?.length ? [{ id: 'tendencias', title: 'Tendencias' }] : []),
      ...(o.practicalTips?.length ? [{ id: 'aplicacion-profesional', title: 'Aplicación profesional' }] : []),
      { id: 'recordar', title: 'Qué debes recordar' },
      { id: 'resumen', title: 'Resumen final' },
    ],
    introduction: o.introduction,
    development: o.development ?? [],
    keyData: o.keyData,
    trends: o.trends,
    keyConcepts: o.keyConcepts,
    keyIdeas: o.keyIdeas,
    practicalTips: o.practicalTips,
    warnings: o.warnings,
    remember: o.remember ?? [],
    summary: o.summary ?? [],
    dataTables: o.dataTables,
  };
}

/** @type {Record<string, import('../src/types/libro-blanco-content.ts').LibroBlancoSectionContent>} */
const data = {
  [BASE]: s({
    introduction:
      'El «Libro Imprescindible de las Bodas» (Carles Torrecilla, Bodas.net, ESADE y Google) es un estudio 360º del sector nupcial español. Esta guía web condensa sus hallazgos: metodología rigurosa, tendencias de mercado, perfil de contrayentes, fases de la boda y visión de las empresas.',
    development: [
      'Basado en 15.775 cuestionarios válidos (12.266 novios, 3.509 empresas), datos de Google y fuentes como INE y Registro Mercantil.',
      'Cada tema se presenta desde tres perspectivas del original: lo principal (dato central), lo interesante (hallazgo) y «sería buena idea» (recomendación).',
      'La estructura sigue el índice del libro: presentación, tendencia del mercado, seis capítulos temáticos y conclusiones.',
    ],
    keyData: [
      '15.775 cuestionarios válidos · 126 preguntas · filtrado previo con 250 participantes',
      'Coste medio de una boda en España: 20.500 €',
      'Media de invitados: 130 · no-show medio: 15 %',
      'Crecimiento interanual de búsquedas en Google: >20 % (picos >30 %)',
    ],
    trends: [
      'Sector en crecimiento y profesionalización progresiva.',
      'Cliente más informado, comparador y exigente.',
      'Internet y móvil dominan inspiración y contratación.',
    ],
    practicalTips: [
      'Estudia capítulo a capítulo con la navegación anterior/siguiente.',
      'Prioriza bloques «Datos clave» y «Tendencias» para el examen profesional.',
      'Contrasta siempre datos de parejas (demanda) con capítulo de empresas (oferta).',
    ],
    remember: [
      'No es transcripción del PDF: es síntesis didáctica con estadísticas conservadas.',
      'Independiente del manual principal y del Punto Extra 1.',
    ],
    summary: [
      'Guía premium del sector nupcial español con estructura íntegra del índice original.',
      'Incluye metodología, tendencias, perfil, antes/durante/después de la boda, visión empresarial y conclusiones.',
    ],
  }),

  [r('presentacion')]: s({
    introduction: 'Bloque introductorio del estudio: editorial corporativa, contexto investigador y diseño metodológico.',
    development: [
      'Bodas.net (desde 2008) colabora con ESADE y Google para radiografiar el sector con datos, no intuiciones.',
      'Segunda edición (2019) actualiza cifras y desmonta tópicos del imaginario nupcial.',
    ],
    remember: ['Tres bloques: editorial, introducción metodológica y metodología cuantitativa.'],
    summary: ['Puerta de entrada al estudio 360º del sector nupcial.'],
  }),

  [r('presentacion', 'editorial')]: s({
    introduction:
      'Nina Pérez (Bodas.net) presenta el libro como herramienta para profesionalizar el sector y aportar valor con datos actualizados.',
    development: [
      'Objetivo: mostrar una radiografía de las bodas actuales, poner cifras a las intuiciones y desmontar mitos.',
      'Dirigido a profesionales que quieren permanecer en el sector aprovechando oportunidades de negocio.',
    ],
    keyIdeas: ['Colaboración empresa-universidad-tecnología como modelo de estudio sectorial.'],
    practicalTips: ['Usar el libro para actualizar propuestas comerciales, no solo para curiosidad.'],
    remember: ['El sector merecía un estudio de «primera división».'],
    summary: ['Editorial de Bodas.net: crecer juntos con conocimiento de causa.'],
  }),

  [r('presentacion', 'introduccion')]: s({
    introduction:
      'Carles Torrecilla (ESADE) describe cómo la avalancha de respuestas (×10 lo esperado) convirtió un estudio sectorial en referencia imprescindible.',
    development: [
      'Equipo: Bodas.net + ESADE Executive Education + Google Marketing Solutions.',
      'Sector lleno de tópicos: muchas conclusiones contraintuitivas, validadas cruzando fuentes.',
      'Ejemplo de colaboración empresa-universidad con valor científico y docente.',
    ],
    keyData: ['Respuestas multiplicadas por 10 respecto a la muestra inicial prevista.'],
    remember: ['Las sorpresas del estudio superan con creces las 4-5 habituales en investigación de mercados.'],
    summary: ['Introducción del investigador principal: expectativas superadas.'],
  }),

  [r('presentacion', 'metodologia')]: s({
    introduction: 'Diseño metodológico riguroso con presentación amena de datos y conclusiones.',
    development: [
      'Fuentes: servidores Google (ad hoc), cuestionarios online a bases cualificadas, INE, informes Bodas.net, Registro Mercantil.',
      'Cada tema desde tres perspectivas: LO PRINCIPAL, LO INTERESANTE, SERÍA BUENA IDEA.',
    ],
    keyData: [
      '15.775 cuestionarios válidos',
      '12.266 novios/novias · 3.509 empresas',
      '126 preguntas · filtrado previo n=250',
    ],
    dataTables: [{
      caption: 'Distribución de la muestra',
      headers: ['Universo', 'Cuestionarios'],
      rows: [['Novios y novias', '12.266'], ['Empresas del sector', '3.509'], ['Total válidos', '15.775']],
    }],
    practicalTips: ['Interpretar porcentajes en contexto de multirrespuesta cuando el original lo indica.'],
    remember: ['Rigor estadístico + lectura accesible = objetivo del libro.'],
    summary: ['Metodología mixta cuantitativa con validación previa y fuentes secundarias.'],
  }),

  [r('tendencia-del-mercado')]: s({
    introduction: 'Panorama macro del sector nupcial: crecimiento sostenido, estacionalidad y digitalización de la búsqueda.',
    development: [
      'El sector crece por encima de la media económica, pero exige inversión en tecnología y talento.',
      'Profesionalización simultánea en oferta (empresas) y demanda (clientes informados).',
    ],
    keyData: ['Crecimiento interanual búsquedas Google: >20 % medio; >30 % sep.2016–sep.2017'],
    trends: ['Estacionalidad marcada (pico jul–oct; mínimo enero).', 'Móvil como canal dominante desde 2015.'],
    remember: ['No confundir ralentización estacional con fin del crecimiento estructural.'],
    summary: ['Sección previa al perfil: tendencia, crecimiento y dispositivos.'],
  }),

  [r('tendencia-del-mercado', 'tendencia')]: s({
    introduction: 'El sector nupcial está «en años buenos»: crecimiento sostenido pese a estacionalidad.',
    development: [
      'Las búsquedas en Google confirman tendencia alcista interanual superior al 20 %.',
      'Enero concentra el mínimo de interés; julio–octubre el máximo.',
      'Las empresas deberían aumentar inversión >30 % anual para capturar el crecimiento digital.',
    ],
    keyData: ['Crecimiento sostenido pese a ciclos estacionales euforia/ralentización.'],
    trends: ['Sector en proceso de profesionalización y mejora de calidad percibida.'],
    practicalTips: ['Planificar campañas comerciales en primer semestre (evaluación de opciones).'],
    remember: ['«A pesar de la estacionalidad, el crecimiento es sostenido».'],
    summary: ['Tendencia positiva del mercado nupcial español.'],
  }),

  [r('tendencia-del-mercado', 'crecimiento')]: s({
    introduction: 'El interés por bodas crece en todos los meses; los valles se estabilizan año a año.',
    development: [
      'Mayor crecimiento relativo en primer semestre, previo a temporada alta (may–oct).',
      'Correlación parcial con curva de bodas por mes: público más informado y estable.',
      'Oportunidad comercial en meses de «valle» para mantener visibilidad.',
    ],
    keyData: ['Picos de búsqueda en meses previos a temporada alta de celebraciones.'],
    trends: ['Desestacionalización progresiva del interés informativo.'],
    practicalTips: ['No descuidar visibilidad fuera de temporada según categoría de servicio.'],
    remember: ['Público cada vez más informado durante todo el año.'],
    summary: ['Crecimiento absoluto en búsquedas con dinámica estacional.'],
  }),

  [r('tendencia-del-mercado', 'dispositivos-de-busqueda')]: s({
    introduction: 'El móvil es el rey: desde junio 2015 supera al ordenador en volumen de búsquedas nupciales.',
    development: [
      'El móvil impulsa la desestacionalización (más búsquedas en verano desde smartphone).',
      'Tablet pierde fuelle; pantallas móviles ganan capacidad.',
      'Estrategia dual: móvil (inspiración, visual, inmediato) + web (información detallada, cierre).',
    ],
    keyData: ['Desde jun-2015: búsquedas móviles > búsquedas desktop.'],
    trends: ['Canal móvil define captación; desktop complementa decisión final.'],
    practicalTips: ['Optimizar web móvil y contenido visual para fase de inspiración.'],
    remember: ['«El móvil ya es el rey».'],
    summary: ['Dispositivos móviles impulsan el crecimiento de búsquedas.'],
  }),

  [r('capitulo-1-perfil-general')]: s({
    introduction: 'El perfil del contrayente cambia: más edad, más heterogeneidad vital, menos tópicos válidos.',
    development: [
      'Abandonar intuiciones de décadas pasadas; la investigación de mercados debe ser rutina.',
      'Edad media, hijos previos y años de noviazgo condicionan servicios y comunicación.',
    ],
    keyData: ['Edad media boda: 34 años · moda: 32 novias, 33 novios · 3,5 bodas/1000 hab.'],
    trends: ['Contrayentes más maduros, deciden ellos y priorizan amigos sobre invitados de padres.'],
    remember: ['Perfil heterogéneo = necesidad de segmentar, no estereotipar.'],
    summary: ['Capítulo 1: edad, hijos y duración del noviazgo.'],
  }),

  [r('capitulo-1-perfil-general', 'edad')]: s({
    introduction: 'La edad media de matrimonio sube gradualmente con implicaciones en decisión, pago e invitados.',
    development: [
      'Diferencia media de edad entre contrayentes: 2 años (moda: 1 año).',
      'Ellos pagan, tienen mayor madurez e invitan más amigos propios (reduce edad media de invitados).',
    ],
    keyData: ['Edad media: 34 años · 3,5 bodas por 1.000 habitantes.'],
    practicalTips: ['Adaptar propuesta a parejas adultas con agenda y criterio definidos.'],
    remember: ['No diseñar servicios solo para el estereotipo «joven novia».'],
    summary: ['Envejecimiento del matrimonio y sus efectos comerciales.'],
  }),

  [r('capitulo-1-perfil-general', 'hijos')]: s({
    introduction: 'Una de cada cinco parejas ya tiene hijos al casarse; en el 90 % es primer matrimonio para ambos.',
    development: [
      '2 de cada 3 hijos son de la pareja contrayente.',
      'Oportunidad en servicios para niños: ceremonia, guardería, animación.',
    ],
    keyData: ['20 % parejas con hijos previos · 90 % primer matrimonio mutuo.'],
    practicalTips: ['Incluir opciones familiares en paquetes (guardería, participación infantil).'],
    remember: ['Familias reconstituidas son segmento creciente.'],
    summary: ['Presencia de hijos previos al enlace.'],
  }),

  [r('capitulo-1-perfil-general', 'anos-de-noviazgo')]: s({
    introduction: 'No hay patrón cultural claro de «momento ideal»; previsión de demanda es compleja.',
    development: [
      '50 % se casa entre 4 y 9 años de relación.',
      'Casi todos antes de 15 años, pero sin regla fija (25 %: 4-6a; 24,9 %: 10-15a; 23,7 %: 7-9a).',
      'Sector debería trabajar «tempos orientativos» combinando edad, economía y familia.',
    ],
    keyData: ['50 %: entre 4 y 9 años de noviazgo antes del «sí, quiero».'],
    dataTables: [{
      caption: 'Años de pareja antes del matrimonio',
      headers: ['Tramo', '% parejas'],
      rows: [['4-6 años', '25,0 %'], ['10-15 años', '24,9 %'], ['7-9 años', '23,7 %'], ['1-3 años', '21,1 %'], ['>15 años', '5,3 %']],
    }],
    warnings: ['Prever demanda solo con medias es engañoso.'],
    remember: ['Alta dispersión = dificultad para previsión de inversión.'],
    summary: ['Duración del noviazgo sin patrón único.'],
  }),
};

// Capítulo 2 - Antes de la boda (batch)
const cap2sections = {
  'el-compromiso': {
    intro: 'La pedida rompe tópicos cinematográficos: la mayoría ocurre en casa, no en restaurante.',
    dev: ['72,8 % hubo pedida formal · 52 % mantiene anillo y reloj · más de la mitad se arrodilla.', 'Diciembre y agosto lideran compromisos; noviembre el mínimo. Desestacionalización creciente.'],
    data: ['40 % en casa · 22 % viaje · 12 % restaurante · 15 % aire libre', 'Iniciativa: 66 % del novio · 29 % de ella · 5 % de ambos', '80 % pedida a solas'],
    tips: ['Paquetes de viaje para pedidas (París, Islandia, destinos virales).', 'Promoción de compromiso todo el año.'],
  },
  motivaciones: {
    intro: 'El amor lidera motivaciones; aspectos legales son minoritarios pero crecientes.',
    dev: ['70,8 %: dar un paso más en la historia de amor.', '14,8 % firmaron contrato prematrimonial (correlación con renta).', '15,3 % relaciona boda con hijos (8,4 % formalizar por hijos; 6,9 % para tenerlos).'],
    data: ['70,8 % amor · 8,4 % formalizar por hijos · 6,9 % tener hijos · 5+ % legales'],
    tips: ['Paquetes de asesoramiento legal y tramitación administrativa.'],
  },
  preparacion: {
    intro: 'Plazo habitual: 12 meses; coexisten «bodas exprés» (<6 meses) y plazos largos.',
    dev: ['Mayoría inicia con 12 meses de antelación.', 'Black Friday y ofertas flash muestran buena respuesta del mercado.'],
    data: ['12 meses = tiempo modal de preparación', 'Bodas exprés relevantes (<6 meses)'],
    tips: ['Preparar oferta ágil para plazos cortos (wedding planner + packs).'],
  },
  'contratos-prematrimoniales': {
    intro: 'Diferencias regionales marcadas en régimen matrimonial.',
    dev: ['A más renta, más contratos prematrimoniales.', 'Comunidades con separación de bienes histórica: porcentajes más bajos.'],
    data: ['Asturias 28 % · Madrid 20 % · Cataluña 6 % · La Rioja 0 % (muestra)', 'Cantabria 6 % · Murcia 15 % · Baleares 13 %'],
    tips: ['Servicio WP avanzado con asesoría legal previa.'],
  },
  'busqueda-de-informacion': {
    intro: 'Internet lidera inspiración y contratación; ferias caen al cuarto lugar.',
    dev: ['91 % busca ideas online · 68 % localiza proveedores en red.', 'Reputación online decisiva en el mismo canal de búsqueda.'],
    data: ['91 % ideas online · 76,8 % internet (multirrespuesta) · 43,1 % redes · 39,5 % ferias', '65 % planifica toda la boda online · 25 % crea web del enlace'],
    trends: ['Ferias pierden peso frente a internet y RRSS en una década.'],
    tips: ['Cuidar opiniones y presencia en directorios especializados.'],
  },
  'busqueda-de-servicios': {
    intro: '76 % tuvo dificultades para encontrar algún elemento; detalles para invitados lidera.',
    dev: ['Excelencia en vestido, restaurante, foto: fases donde hay que estar presente.', 'Internet = canal de difusión y localización.'],
    data: ['76 % dificultades · 24,2 % detalles invitados · 15,5 % vestido · 15,2 % zapatos · 11,9 % peluquería · 7,9 % fotógrafo · 7,8 % restaurante', '>450.000 opiniones en Bodas.net (referencia sector)'],
    tips: ['SEO local + contenido inspiracional todo el año.'],
  },
  decisiones: {
    intro: '67 % decide en pareja; en decisiones unilaterales, la mujer lidera (97 %).',
    dev: ['Teoría confirmada: poder decisorio femenino en organización.', 'Padres/suegros: 0,4 % como decisores principales.'],
    data: ['67,2 % pareja · 32,4 % uno solo (97 % mujer) · 0,4 % padres/suegros'],
    tips: ['Herramientas digitales para decisiones conjuntas (listas, votaciones, presupuesto).'],
  },
  'estres-preboda': {
    intro: 'Día D: 84 % fabuloso, 8 % bien; estrés residual 6,5 %; clima preocupa al 60 %.',
    dev: ['Mayoría vive el día positivamente pese a nervios previos.', 'Meteorología = principal fuente de ansiedad no controlable.'],
    data: ['84,1 % fabuloso · 8,4 % bien · 6,5 % estresado · 60 % nervios por clima'],
    tips: ['Plan B climático y gestión de expectativas preboda.'],
  },
  'wedding-planner': {
    intro: '56 % lo ve interesante; 15 % lo contrata: tendencia con potencial, no moda pasajera.',
    dev: ['Demanda creciente vs años anteriores.', 'Oportunidad en bodas exprés (6 meses).', 'WP = maximizar presupuesto, no solo coste añadido.'],
    data: ['56 % interés positivo · 15 % contratación · 43,9 % imprescindible sin tiempo · 19 % útil si lo incluye el espacio · 9,1 % reduce gasto'],
    trends: ['Profesionalización de la planificación nupcial.'],
    tips: ['Comunicar ROI del servicio con casos reales y packs claros.'],
  },
  horario: {
    intro: '75 % bodas desde mediodía; solo 6,2 % diurnas puras; 16 % jornada completa.',
    dev: ['Banquete y fiesta nocturna dominan.', 'Bodas mult día (<5 % destino) aún minoritarias en España.'],
    data: ['75 % tarde/noche · 6,2 % diurnas · 16 % día completo', 'Bodas destino <5 %'],
    tips: ['Timing operativo para ceremonias tardías y fiesta extendida.'],
  },
  fechas: {
    intro: 'Concentración may–oct; agosto mantiene nivel (6.º mes) pese a vacaciones.',
    dev: ['Estacionalidad fuerte ligada a clima favorable.', 'Refuerzo de recursos en meses pico sin perder trato personalizado.'],
    data: ['Pico INE 2017: sep 27.576 · oct 24.057 · may 23.708 bodas/mes', 'Mínimos: ene–feb ~5.400–6.800'],
    tips: ['Pricing y staffing estacional; captación en valle informativo.'],
  },
  'el-lugar-de-la-boda': {
    intro: 'Mercado de valor, no de precio: «sitio bonito» (58,8 %) supera calidad/precio (16,9 % solo principal).',
    dev: ['60 % adapta fecha al sitio; 40 % cambia sitio si fecha no encaja.', '4 de 5 consiguen el día deseado.'],
    data: ['58,8 % lugar bonito · 52,8 % calidad comida · 39,3 % amabilidad · 27,1 % capacidad', '60/40 fecha vs sitio como prioridad'],
    trends: ['Valor percibido > precio en elección final.'],
    tips: ['Colaboración entre venues vecinos (hasta 40 % clientes perdidos por indisponibilidad).'],
  },
  'descubrimiento-del-lugar': {
    intro: '62 % descubre el venue en internet; 50 % no conocía el espacio previamente.',
    dev: ['Sorpresa del estudio: directorios online superan recomendación presencial.', 'Espacios singulares con demanda creciente.'],
    data: ['62 % internet/directorios · 33 % amigos/familia · 3 % otro proveedor', '50 % desconocían el lugar antes'],
    tips: ['Inversión en visibilidad digital del venue; vídeos emocionales.'],
  },
  'eleccion-de-la-ubicacion': {
    intro: '33 % ceremonia+banquete mismo sitio; 95 % a <30 min si son distintos.',
    dev: ['Ceremonia suele primar sobre banquete (instrumental).', '75 % a <30 min de residencia de algún contrayente.'],
    data: ['36,3 % mismo sitio · 34 % primero ceremonia · 13,7 % primero banquete · 16 % indistinto', '95 % distancia <30 min entre espacios'],
    tips: ['Ofrecer ceremonia en venue si no la tienen; partnerships con oficiantes.'],
  },
  'claves-del-lugar': {
    intro: 'Capacidad condiciona elección: 62,7 % elige venue según nº invitados.',
    dev: ['37 % reduciría lista si hay límite de plazas.', '>60 % solo considera sitios con capacidad deseada.'],
    data: ['62,7 % invitados → sitio · 37,3 % sitio → invitados', '6 de 10 bodas: número invitados condiciona venue'],
    tips: ['Monitorizar demanda de capacidad para inversiones de ampliación.'],
  },
  'criterios-de-descarte': {
    intro: 'Precio provoca descarte (39 %) aunque no sea motivo principal de elección.',
    dev: ['25,9 % presupuesto complicado · 19,2 % antipatía · 18,4 % comida/capacidad.', 'En prueba de menú: experiencia y trato > producto.'],
    data: ['39 % precio · 25,9 % presupuesto complejo · 19,2 % antipatía · 18,4 % comida · 18,4 % capacidad · 15,8 % proveedores impuestos'],
    warnings: ['Estar en rango de precio para entrar en shortlist; no competir solo en precio al cierre.'],
    tips: ['Transparencia en presupuesto y comunicación ágil.'],
  },
  'funcionamiento-del-sitio': {
    intro: '59 % venue especializado con cocina/catering propio; caterings externos 13 %.',
    dev: ['A mayor renta, más espacios especializados vs restaurante genérico.', 'Personalización impulsa espacios singulares.'],
    data: ['59 % especializado cocina propia · 26 % restaurante no especializado · 13 % catering a elegir · 2 % finca familiar'],
    trends: ['Gestión de espacios alternativos como nicho.'],
    tips: ['Empresas de gestión de venues no convencionales.'],
  },
  'los-invitados': {
    intro: 'Media 130 invitados (todas rentas); rentas altas: ~109 (contraintuitivo).',
    dev: ['Reducción vs años previos; converge con media europea.', '15 % no-show medio.'],
    data: ['130 invitados media · 15 % absentismo · 109 rentas altas'],
    trends: ['Bodas más íntimas en países desarrollados.'],
    tips: ['Espacios premium para bodas medianas (100-130 pax).'],
  },
  'invitados-por-zonas': {
    intro: 'Alta dispersión regional: Baleares 88 vs Murcia 183 invitados medios.',
    dev: ['Sur > norte en volumen; Galicia, Asturias, Navarra ~120.', '«Una boda trae otra boda»: potencial descuentos por volumen.'],
    data: ['Murcia 183 · CLM 179 · Andalucía 158 · Madrid 138 · Cataluña 100 · Baleares 88'],
    dataTables: [{
      caption: 'Media de invitados por CCAA (selección)',
      headers: ['Comunidad', 'Invitados medios'],
      rows: [['Murcia', '183'], ['Castilla-La Mancha', '179'], ['Madrid', '138'], ['Galicia', '121'], ['Cataluña', '100'], ['Baleares', '88']],
    }],
    tips: ['Adaptar propuesta comercial a perfil regional.'],
  },
  'coste-por-invitado': {
    intro: 'Coste por invitado varía más que nº invitados; Navarra 229 € vs Andalucía 108 €.',
    dev: ['Norte: coste/invitado alto pero no más invitados.', 'No asumir que menos invitados = menos facturación total.'],
    data: ['Navarra 229,1 €/inv · País Vasco 224,7 € · Andalucía 108,1 € · Canarias 111,5 €', 'Coste total medio boda: 17.000–33.000 € según CCAA'],
    tips: ['Estrategia por región, no solo por ticket medio nacional.'],
  },
  'eleccion-del-menu': {
    intro: 'Tres perfiles equiparables: invitados→menú, presupuesto→invitados, presupuesto ilimitado.',
    dev: ['33 % sin techo presupuestario.', 'A mayor renta: prioriza calidad comida sobre nº invitados.'],
    data: ['Rentas bajas: 48 % primero invitados · Rentas altas: 46 % presupuesto ilimitado'],
    tips: ['Discurso comercial distinto según perfil económico.'],
  },
  banquete: {
    intro: '33 % prueba varios menús; 12 % decide por opiniones en redes.',
    dev: ['Decisión no predefinida: captación en momento de comparación.', 'Degustaciones = canal promocional clave.'],
    data: ['41 % recomendación + prueba · 36 % varios menús · 12 % opiniones online · 9 % único disponible'],
    tips: ['Open doors y degustaciones con foco en experiencia.'],
  },
  invitaciones: {
    intro: '84 % impresas; 13,4 % digitales; save-the-date en alza.',
    dev: ['Invitación física sigue dominante; digital crece.', 'Oportunidad en interacción (RSVP, menús, parking).'],
    data: ['84,1 % impresas · 13,4 % digitales · 2,5 % comunicación personal'],
    trends: ['Híbrido físico+digital.'],
    tips: ['Invitaciones digitales con formularios de necesidades invitados.'],
  },
  regalos: {
    intro: 'Lista clásica cede a sobre (55 %), transferencia (52 %) y regalo libre (44 %).',
    dev: ['5,5 % invitados no regalan (~2 por boda).', '37 % percibe regalos generosos.'],
    data: ['55 % sobre efectivo · 52 % ingreso cuenta · 44 % libre elección', '5,5 % invitados sin regalo'],
    tips: ['Asesoría unificada de opciones de regalo para parejas.'],
  },
  'despedida-de-soltero': {
    intro: '45 % local · 44,5 % viaje · 86 % celebraciones separadas (2 eventos/boda).',
    dev: ['Viajes aumentan con renta.', '10,5 % no hubo despedida.'],
    data: ['44,5 % viaje · 45 % local · 86 % por separado'],
    tips: ['Paquetes integrales despedida en proceso de organización.'],
  },
};

for (const [slug, c] of Object.entries(cap2sections)) {
  data[r('capitulo-2-antes-de-la-boda', slug)] = s({
    introduction: c.intro,
    development: c.dev,
    keyData: c.data,
    trends: c.trends,
    practicalTips: c.tips,
    warnings: c.warnings,
    dataTables: c.dataTables,
    remember: c.remember ?? [`Apartado clave de la fase preboda: ${slug.replace(/-/g, ' ')}.`],
    summary: [c.intro.split('.')[0] + '.'],
  });
}

data[r('capitulo-2-antes-de-la-boda')] = s({
  introduction: 'La boda no es un día: es un proceso de decisiones previas (compromiso, proveedores, venue, invitados, menú…).',
  development: ['Capítulo más extenso del estudio: preparación, elección de servicios y logística pre-D.', 'Contraste sistemático entre tópico popular y dato empírico.'],
  keyData: ['91 % busca ideas online · 62 % descubre venue en internet · 12 meses preparación modal'],
  remember: ['Fase preboda = mayor oportunidad de captación para proveedores.'],
  summary: ['25 apartados sobre el camino hasta el día D.'],
});

// Capítulo 3 - Durante la boda
const cap3 = {
  ceremonia: { intro: '56 % civiles vs 44 % religiosas; católicas 97,8 % del religioso; 73,3 % misa completa.', data: ['56 % civil · 44 % religiosa · 73,3 % misa completa'], tips: ['Respetar ritos tradicionales en planificación operativa.'] },
  alianzas: { intro: 'Intercambio de alianzas mantiene tradición; oro amarillo 41,4 %.', data: ['41,4 % oro amarillo · 26,3 % oro blanco · 13,8 % combinado · 5,6 % plata'], tips: ['Reforzar metales preciosos y duraderos.'] },
  'traje-de-novio': { intro: '75,8 % corbata/pajarita; 57,8 % tienda especializada; chaqué crece con renta (5→30 %).', data: ['75,8 % formal corbata · 57,8 % tienda nupcial · 5,7 % alquiler'], tips: ['Chaques accesibles; alquiler con potencial.'] },
  'el-vestido-de-novia': { intro: '89 % blanco; 88 % acude a especialista; coste medio 1.750 € (firma) vs 700 € modista familia.', data: ['89 % blanco · 67,7 % marca especializada · 1.750 € coste medio firma'], tips: ['No guerra de precios: valor y especialización.'] },
  'estilo-del-vestido': { intro: '59,4 % estilo personal clave; elegante 40,3 %; favorecer 47,5 %.', data: ['59,4 % acorde estilo · 40,3 % elegante · 47,5 % favorecedor · 30,5 % sencillo'], tips: ['Filtros/encuestas de estilo al inicio de venta.'] },
  joyeria: { intro: '62 % joyas nuevas; 27 % familia/prestadas.', data: ['62,2 % compra específica · 26,8 % familia · 10,8 % propias'], tips: ['Servicio limpieza/pulido joyas no nuevas (37 % mercado).'] },
  'belleza-de-novia': { intro: 'Coste medio 320 € (peluquería+maquillaje); 45,5 % gasta 100-300 €.', data: ['320 € media · 45,5 % 100-300 € · 30,5 % 300-500 €'], tips: ['Colaboraciones con tiendas de novia.'] },
  fotografia: { intro: '89 % profesionales; 45 % encuentra fotógrafo en internet; imposición venue solo 4 %.', data: ['89 % profesional · 44,9 % búsqueda internet · 72 % estilo · 48,4 % precio · 37 % especialización bodas'], tips: ['Portfolio multiestilo; inversión digital.'] },
  video: { intro: '57,3 % contrata vídeo; drones 6,7 %; proyección pasado 45 %.', data: ['57 % vídeo · 6,7 % dron · 45 % proyección recuerdos'], trends: ['Innovación audiovisual como diferencial.'], tips: ['GoPro invitados, 360º, drones en paquetes.'] },
  musica: { intro: '73 % DJ; 56 % música proporcionada por sala; directo solo 26,2 %.', data: ['73 % DJ · 56,1 % servicio sala · 26,2 % directo · 60,8 % música ceremonia'], tips: ['Promoción online si sala no incluye música; aceptar peticiones (60,3 % valora).'] },
  espectaculos: { intro: '42 % con espectáculo; crece con renta (20 % baja → 71 % alta).', data: ['42 % con espectáculo · hasta 71 % renta alta'], tips: ['Catálogo accesible para rentas medias.'] },
  flores: { intro: '48 % decoración incluida en venue; media 600 €; 52 % contratación aparte.', data: ['600 € media · 48 % incluido venue · 30,5 % <250 €'], tips: ['Vincular precio a nº invitados; decoración personalizada.'] },
  detalles: { intro: '95 % entrega detalle a invitados; categoría difícil de encontrar (24 %) y cara en presupuesto.', data: ['95 % dan detalles · 24,2 % dificultad encontrar proveedor'], tips: ['Visibilidad en canales inspiracionales.'] },
  transporte: { intro: 'Novios: 40 % vehículo familiar; 31,8 % propio; 27,8 % alquiler. Transporte invitados crece con renta.', data: ['40,4 % coche familiar novios · 27,8 % alquiler'], tips: ['Ofertas transporte rentas medias-bajas.'] },
  dudas: { intro: '46,7 % dudas organización mesas; 9 % sin dudas; aumentan dudas administrativas/familiares.', data: ['46,7 % mesas · 25,7 % detalles · 22,9 % economía · 9,1 % sin dudas'], tips: ['Herramienta digital seating; asesoría trámites.'] },
};

for (const [slug, c] of Object.entries(cap3)) {
  data[r('capitulo-3-durante-la-boda', slug)] = s({
    introduction: c.intro,
    development: c.dev ?? [c.intro],
    keyData: c.data,
    trends: c.trends,
    practicalTips: c.tips,
    remember: [`Proveedor clave del día D: ${slug.replace(/-/g, ' ')}.`],
    summary: [c.intro.split('.')[0] + '.'],
  });
}

data[r('capitulo-3-durante-la-boda')] = s({
  introduction: 'Día D: ceremonia, imagen, música, flores, detalles, transporte — cada categoría con datos de contratación y preferencias.',
  keyData: ['56 % ceremonias civiles · 89 % foto profesional · 57 % vídeo · 130 invitados medios'],
  summary: ['15 categorías de proveedores el día de la boda.'],
  remember: ['Detalles para invitados: alta penetración (95 %) y alta fricción en búsqueda.'],
});

// Capítulo 4
const cap4 = {
  'luna-de-miel': { intro: '91 % realiza viaje; 77 % postboda inmediato; 62 % early moon previo; media 12 días (moda 15).', data: ['91 % viaje · 77 % días posteriores · 62 % escapada previa', '4.415 € coste medio · 1.200 € nacional · 5.000 € internacional', '15 % destino NYC · 16 % nacional península+islas'], tips: ['Sistemas regalo viaje rentas bajas (33 % no viaja en baja).'] },
  'difusion-en-redes': { intro: '72 % comparte fotos; Facebook 81 %, YouTube 81 %, Instagram 71 %.', data: ['72 % comparte · 81 % Facebook/YouTube · 71 % Instagram · 55 % Twitter'], trends: ['Bodas social-by-design.'], tips: ['Facilitar UGC y etiquetado de proveedores.'] },
  'el-coste-de-la-boda': { intro: '20.500 € media España; desviación <10 %; 81 % control exacto del gasto; 75 % coste moderado.', data: ['20.500 € media · 69 % moderada · 6 % low cost · 25 % «a lo grande»', '10 proveedores medios/pareja · desviación +6 % a +15 % según renta'], dataTables: [{ caption: 'Gasto medio por proveedor (selección)', headers: ['Concepto', 'Importe'], rows: [['Espacio+catering', '14.000 €'], ['Vestido novia', '1.750 €'], ['Fotógrafo', '1.500 €'], ['WP', '950 €'], ['Vídeo', '950 €'], ['Luna miel', '4.415 €']] }], tips: ['Presupuestador digital; upselling opcional rentas altas.'] },
  'gastos-imprevistos': { intro: '47,4 % sin imprevistos relevantes; decoración extras 33 %; detalles invitados 20 %.', data: ['47,4 % sin extras · 33 % decoración · 20 % detalles'], tips: ['Propuestas valor en decoración y detalles desde el inicio.'] },
  'percepcion-de-proveedores': { intro: '95 % flexibles; 72,6 % ayudan sin aprovecharse (vs tópico «todo es más caro si dices boda»).', data: ['95 % flexibles · 72,6 % percepción positiva · 19,5 % «solo dinero» (rentas altas algo más)'], remember: ['Tópico precio boda desmontado por percepción directa.'] },
  vivienda: { intro: '88,6 % ya cohabitaban; solo 7,3 % vivienda nueva conjunta.', data: ['88,6 % ya juntos · 7,3 % piso nuevo · 4,1 % vivienda previa uno'], tips: ['Noche nupcial especial como servicio (no vivienda nueva).'] },
};

for (const [slug, c] of Object.entries(cap4)) {
  data[r('capitulo-4-despues-de-la-boda', slug)] = s({
    introduction: c.intro,
    development: c.dev ?? [c.intro],
    keyData: c.data,
    dataTables: c.dataTables,
    practicalTips: c.tips,
    remember: c.remember ?? [`Postboda: ${slug.replace(/-/g, ' ')}.`],
    summary: [c.intro.split('.')[0] + '.'],
  });
}

data[r('capitulo-4-despues-de-la-boda')] = s({
  introduction: 'Cierra el círculo 360º: luna de miel, redes, economía, imprevistos, percepción sector y vivienda.',
  keyData: ['20.500 € coste medio · 91 % luna de miel · 72 % share redes'],
  summary: ['6 apartados post-celebración.'],
  remember: ['La boda la pagan contrayentes, no padres (tendencia estructural).'],
});

// Capítulo 5 - Empresas
const cap5 = {
  facturacion: { intro: 'Solo 7 % decrece; 36 % crece >10 %; sector en buen momento.', data: ['36 % >+10 % · 22 % >+5 % · 21 % >+20 % · 7 % decrece'], tips: ['Definir tamaño óptimo por especialidad.'] },
  calidad: { intro: '50 % ve calidad competencia al alza; 35 % estable — época dorada atípica vs otros sectores.', data: ['50 % calidad competencia sube · 35 % estable · 15 % baja'], tips: ['Invertir en valor, no solo cuota.'] },
  'cambio-de-perfil': { intro: '77,4 % nota clientes más informados con ideas concretas; 8,6 % casan más tarde.', data: ['77,4 % más informados · 14 % confían en profesional · 8,6 % mayor edad'], tips: ['Protocolizar información y comparación.'] },
  'satisfaccion-del-cliente': { intro: 'Solo 34 % mide sistemáticamente (nota 9,09); 65 % gestiona por intuición.', data: ['34 % medición sistemática · 9,09 satisfacción media · 65 % sin métrica'], tips: ['CRM + encuestas post-evento.'] },
  posicionamiento: { intro: '28 % trato personal; 27 % calidad/precio; mercado poco maduro en diferenciación.', data: ['28 % trato personal · 27 % calidad/precio · 18 % flexibilidad · 14 % exclusividad'], tips: ['Posicionamiento intangible único.'] },
  'percepcion-del-cliente': { intro: 'Cliente experto: comparador 7,8, exigente 7,7, informado 6,9; fácil 3,6.', data: ['Top valores: puntualidad pago, comparador, exigente (7,7-7,8/10)', 'Bajo: fácil 3,6 · excéntrico 4,2 · prisas 4,7'], remember: ['Abandonar mito del novio «emocional ingenuo».'] },
  'criterios-de-seleccion': { intro: 'Descuadre oferta-demanda: parejas piden disponibilidad 8,0, consejo 7,6, integralidad 7,5.', data: ['8,0 disponibilidad · 7,8 flexibilidad · 7,6 consejo · 7,5 integral · 7,4 completo'], tips: ['Escuchar demanda real vs posicionamiento declarado.'] },
  competitividad: { intro: '75 % percibe más competidores; sin presión bajista de precios (coherente con crecimiento).', data: ['75 % más competencia · 20 % estable · 5 % menos'], tips: ['Crecer capacidad > guerra competidores.'] },
  publicidad: { intro: '61 % invierte; media 2.024 €/año (~168 €/mes); micro 1.311 € vs mediana-grande 7.100 €.', data: ['61 % invierte · 2.024 € media anual', '81 % web · 80 % RRSS · 56,8 % portales · 37,4 % ferias'], tips: ['Medir ROI por canal; invertir por retorno en mercado en crecimiento.'] },
  'opiniones-sobre-internet': { intro: '1.600 empresas: internet clave para competir; 1.012 principal fuente clientes.', data: ['1.415 inversión continuada internet · 1.814 más visibilidad'], trends: ['Digitalización promocional en pocos años.'], tips: ['Inversión sostenida, no solo gratuito/puntual.'] },
  exclusivas: { intro: '35 % trabaja en exclusiva alguna vez; foto/vídeo ratios altos vs música/floristería.', data: ['35 % exclusivas · 64,8 % no · 30,3 % parcial'], tips: ['Proponer servicios vs imponer exclusivas.'] },
  'especializacion-en-bodas': { intro: '69 % bodas como actividad principal o importante; 49 % negocio principal.', data: ['49 % negocio principal · 31 % parte importante · 20 % complemento'], tips: ['Innovar desde otros eventos, no solo endogamia sectorial.'] },
  'precio-de-los-servicios': { intro: '59 % precios estables; 29 % al alza; 38 % descuentos cortesía sin presión competitiva.', data: ['59 % estables · 29 % al alza · 23 % nunca negocian · 10 % negocian a menudo'], tips: ['Cortesías no monetarias vs bajar precio.'] },
  'fuentes-de-conflicto': { intro: 'Coordinación proveedores 25 %; extras factura 22 %; calidad solo 6 %.', data: ['25 % coordinación · 22 % extras · 20 % desperfectos · 19 % cancelaciones · 6 % calidad'], tips: ['Transparencia en extras; coordinación inter-vendor.'] },
};

for (const [slug, c] of Object.entries(cap5)) {
  data[r('capitulo-5-las-empresas-responden', slug)] = s({
    introduction: c.intro,
    development: c.dev ?? [c.intro],
    keyData: c.data,
    trends: c.trends,
    practicalTips: c.tips,
    remember: c.remember ?? [`Visión empresarial: ${slug.replace(/-/g, ' ')}.`],
    summary: [c.intro.split('.')[0] + '.'],
  });
}

data[r('capitulo-5-las-empresas-responden')] = s({
  introduction: 'Radiografía del pensamiento de miles de empresas nupciales: facturación, cliente, marketing y conflictos.',
  keyData: ['7 % facturación decreciente · 77 % cliente más informado · 61 % invierte en publicidad'],
  summary: ['14 apartados con visión B2B del sector.'],
  remember: ['Contraste obligatorio con capítulos de parejas.'],
});

data[r('capitulo-6-conclusiones')] = s({
  introduction: 'Corolario del investigador: rotura de tópicos, cliente informado, mercado sano en transición hacia segmentación.',
  development: [
    'Proveedores percibidos como flexibles (95 %); gastos imprevistos minoritarios y no por «picaresca».',
    'Internet transformó inspiración y elección (62 % venue online); control económico alto (81 %).',
    'Boda reflexiva según renta, no dispendio emocional; 130 invitados media confirmado.',
    'Empresas: medir satisfacción (solo 34 %); adaptar difusión con métricas.',
    'Prospectiva marketing: mercado en crecimiento pre-segmentación → empresas «camaleónicas»; intangibles (romántica, exclusiva, divertida…) serán clave.',
  ],
  keyData: ['130 invitados · 15 % no-show · 20.500 € coste · 62 % venue por internet'],
  trends: [
    'Wedding planners como síntoma de sofisticación demográfica.',
    'De competir por tangibles (ubicación, capacidad) a intangibles (experiencia, estilo).',
    'Sector sano que debe reinventarse antes de la heterogeneización completa.',
  ],
  practicalTips: [
    'Usar datos para romper tópicos en propuestas comerciales.',
    'Invertir en medición, digital y adaptabilidad multisegmento.',
    'Preparar oferta para bodas personalizadas, no solo «tipo estándar».',
  ],
  remember: [
    '«El sector nupcial muestra tendencia positiva y sana; pronto deberá reinventarse».',
    'Estudio útil para parejas y profesionales sin volver al PDF.',
  ],
  summary: [
    'Conclusiones generales: tópicos desmontados, cliente experto, internet central, economía controlada.',
    'Diagnóstico: crecimiento pre-segmentación. Estrategia: adaptabilidad e intangibles.',
    'Herramienta para reinvención profesional del sector nupcial.',
  ],
});

function serialize(obj, indent = 0) {
  const sp = '  '.repeat(indent);
  if (obj === null || obj === undefined) return 'undefined';
  if (typeof obj === 'string') return JSON.stringify(obj);
  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]';
    return `[\n${obj.map((i) => sp + '  ' + serialize(i, indent + 1)).join(',\n')}\n${sp}]`;
  }
  if (typeof obj === 'object') {
    const entries = Object.entries(obj).filter(([, v]) => v !== undefined);
    if (entries.length === 0) return '{}';
    return `{\n${entries.map(([k, v]) => `${sp}  ${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${serialize(v, indent + 1)}`).join(',\n')}\n${sp}}`;
  }
  return String(obj);
}

const header = `import type { LibroBlancoSectionContent } from '../../types/libro-blanco-content';

/** Contenido didáctico condensado — Punto Extra 2 (Libro Blanco de las Bodas). Generado por scripts/gen-pe2-content.mjs */
export const libroBlancoContent: Record<string, LibroBlancoSectionContent> = `;

const body = serialize(data, 0) + ';\n';
fs.writeFileSync(path.join(outDir, 'content-generated.ts'), header + body, 'utf8');
console.log('Generated', Object.keys(data).length, 'sections → content-generated.ts');
