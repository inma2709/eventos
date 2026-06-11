import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const pdfPath = fs
  .readdirSync(root)
  .filter((f) => f.toLowerCase().includes('protocolo') && f.endsWith('.pdf'))
  .map((f) => path.join(root, f))[0];

function extractPdfText(filePath) {
  const buf = fs.readFileSync(filePath);
  const s = buf.toString('latin1');
  const streams = [...s.matchAll(/stream\r?\n([\s\S]*?)endstream/g)];
  const parts = [];
  for (const m of streams) {
    try {
      const raw = Buffer.from(m[1], 'latin1');
      let dec;
      try {
        dec = zlib.inflateSync(raw);
      } catch {
        dec = raw;
      }
      const t = dec.toString('latin1');
      const p = [...t.matchAll(/\(([^()\\]{1,500})\)/g)].map((x) => x[1]);
      if (p.length > 3) parts.push(...p);
    } catch {
      /* skip */
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

function norm(raw) {
  if (!raw) return '';
  let s = raw.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, ' ');
  // Unir letras partidas por extracción PDF (p. ej. "comunicaci ón" → "comunicación")
  s = s.replace(/([a-záéíóúüñA-ZÁÉÍÓÚÜÑ])\s+(?=[a-záéíóúüñA-ZÁÉÍÓÚÜÑ]{1,3}\b)/g, '$1');
  s = s.replace(/\s+/g, ' ').trim();
  const fixes = [
    [/organizaci\s*ón/gi, 'organización'],
    [/comunicaci\s*ón/gi, 'comunicación'],
    [/informaci\s*ón/gi, 'información'],
    [/institucion\s*es/gi, 'instituciones'],
    [/tecnolog\s*ías/gi, 'tecnologías'],
    [/prevenci\s*ón/gi, 'prevención'],
    [/emergenc\s*ia/gi, 'emergencia'],
    [/segurid\s*ad/gi, 'seguridad'],
    [/tel\s*éfono/gi, 'teléfono'],
    [/electr\s*ónico/gi, 'electrónico'],
    [/cortes\s*ías/gi, 'cortesías'],
    [/presentaci\s*ón/gi, 'presentación'],
    [/conversaci\s*ón/gi, 'conversación'],
    [/im\s*agen/gi, 'imagen'],
    [/etiqu\s*eta/gi, 'etiqueta'],
    [/comed\s*or/gi, 'comedor'],
    [/comensal\s*es/gi, 'comensales'],
    [/matrimon\s*ios/gi, 'matrimonios'],
    [/presidenc\s*ia/gi, 'presidencia'],
    [/frances\s*a/gi, 'francesa'],
    [/ingles\s*a/gi, 'inglesa'],
    [/motivaci\s*ón/gi, 'motivación'],
    [/expresi\s*ón/gi, 'expresión'],
    [/emocion\s*al/gi, 'emocional'],
    [/interperson\s*al/gi, 'interpersonal'],
    [/colectiv\s*a/gi, 'colectiva'],
    [/secretari\s*ado/gi, 'secretariado'],
    [/empres\s*arial/gi, 'empresarial'],
    [/institucion\s*al/gi, 'institucional'],
    [/intern\s*a/gi, 'interna'],
    [/extern\s*a/gi, 'externa'],
    [/convocator\s*ia/gi, 'convocatoria'],
    [/entrevist\s*a/gi, 'entrevista'],
    [/reportaj\s*e/gi, 'reportaje'],
    [/audiovisual\s*es/gi, 'audiovisuales'],
    [/cibersegurid\s*ad/gi, 'ciberseguridad'],
    [/ramsonw\s*are/gi, 'ransomware'],
    [/Phishi\s*ng/gi, 'Phishing'],
    [/malw\s*are/gi, 'malware'],
    [/protecci\s*ón/gi, 'protección'],
    [/criptolog\s*ía/gi, 'criptología'],
    [/telem\s*áticos/gi, 'telemáticos'],
    [/labor\s*ales/gi, 'laborales'],
    [/ergonom\s*ía/gi, 'ergonomía'],
    [/psicosociolog\s*ía/gi, 'psicosociología'],
    [/htt\s*ps:\/\//g, 'https://'],
    [/www\s*\./g, 'www.'],
    [/\s+\./g, '.'],
    [/\s+,/g, ','],
    [/\s+;/g, ';'],
  ];
  for (const [re, rep] of fixes) s = s.replace(re, rep);
  return s;
}

function slice(text, start, end) {
  return norm(text.slice(start, end));
}

function esc(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function p(text) {
  return `{ type: 'paragraph', text: '${esc(text)}' }`;
}

function h2(id, text) {
  return `{ type: 'heading', level: 2, id: '${id}', text: '${esc(text)}' }`;
}

function h3(id, text) {
  return `{ type: 'heading', level: 3, id: '${id}', text: '${esc(text)}' }`;
}

function h4(id, text) {
  return `{ type: 'heading', level: 4, id: '${id}', text: '${esc(text)}' }`;
}

function list(items, ordered = false) {
  const body = items.map((i) => `'${esc(i)}'`).join(', ');
  return `{ type: 'list', ordered: ${ordered}, items: [${body}] }`;
}

function callout(variant, title, inner) {
  return `{ type: 'callout', variant: '${variant}', title: '${esc(title)}', blocks: [${inner.join(', ')}] }`;
}

function activity(title, text) {
  return `{ type: 'activity', title: '${esc(title)}', text: '${esc(text)}' }`;
}

function quiz(title, question, options, answer) {
  const opts = options.map((o) => `'${esc(o)}'`).join(', ');
  return `{ type: 'quiz', title: '${esc(title)}', question: '${esc(question)}', options: [${opts}], answer: '${esc(answer)}' }`;
}

function image(alt, description) {
  return `{ type: 'image', alt: '${esc(alt)}', description: '${esc(description)}' }`;
}

function page(toc, blocks) {
  return `{
    toc: [${toc.map((t) => `{ id: '${t.id}', title: '${esc(t.title)}' }`).join(', ')}],
    blocks: [
      ${blocks.join(',\n      ')}
    ],
  }`;
}

function writeModulo(fileName, exportName, pages) {
  const entries = Object.entries(pages)
    .map(([key, content]) => `  '${key}': ${content}`)
    .join(',\n\n');
  const out = `import type { ManualPageContent } from '../../types/manual-content';

/** Contenido fiel al PDF — Capítulo ${fileName.match(/\d+/)[0]} */
export const ${exportName}: Record<string, ManualPageContent> = {
${entries}
};
`;
  fs.writeFileSync(path.join(root, 'src/data/manual-content', fileName), out, 'utf8');
}

const text = extractPdfText(pdfPath);

const B = {
  c4hub: 132355,
  c4intro: 133998,
  c4s1hub: 135767,
  c411: 137131,
  c412: 139133,
  c413: 142745,
  c414: 143635,
  c415: 144877,
  c415b: 148268,
  c42hub: 149002,
  c421: 159191,
  c422: 160484,
  c423: 163324,
  c424: 168933,
  c4pk: 170100,
  c5hub: 171673,
  c5intro: 173614,
  c51hub: 175751,
  c511: 175751,
  c512: 177343,
  c513: 178559,
  c514: 180193,
  c515: 181551,
  c516: 185220,
  c52hub: 188217,
  c521: 190526,
  c522: 192054,
  c523: 197488,
  c524: 203437,
  c525: 205166,
  c526: 207550,
  c5pk: 209694,
  c6hub: 211988,
  c6intro: 213500,
  c61hub: 215967,
  c611: 217363,
  c612: 218663,
  c613: 222633,
  c614: 225484,
  c62hub: 229516,
  c621e: 229700,
  c622: 230100,
  c623: 230350,
  c625: 230930,
  c624: 231200,
  c626: 231754,
  c6pk: 233169,
};

// --- MÓDULO 4 ---
const m4 = {
  'modulo-4': page(
    [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    [
      h2('intro', 'Introducción'),
      p(
        'El protocolo social es aquel que nos ayuda a saber cómo debemos comportarnos en sociedad, qué normas, reglas, procedimientos o códigos de vestimenta rigen en cada país en determinadas situaciones. Dicho de otra forma, el protocolo social engloba una serie de pautas de cortesía y de buena educación que nos ayudan a relacionarnos con los demás en público y a saber estar, conocernos y respetarnos. Saludarnos, despedirnos, presentarnos a gente nueva, etc. Todo ello forma parte del protocolo social, sin embargo, en la vida las situaciones pueden diferir mucho unas de otras, por lo que esos códigos que nos ayudan a saber cómo debemos comportarnos o movernos por un determinado lugar o evento también variarán, y por ello es importante conocerlos.'
      ),
      p(
        'El protocolo social nos permite algo tan importante como es el saber comportarnos en la vida, sea cual sea la circunstancia en la que nos encontremos o lugares que transitemos, y esto hace que la misma sea un poco más sencilla y que vayamos insertándonos en el, con el paso del tiempo, con mucho más éxito. Otro aspecto importante en cuanto al protocolo social, es la importancia que posee la comunicación dentro de este, es crucial establecer un buen mensaje, para que el receptor sea capaz de recibirlo adecuadamente, la comunicación es muy importante en este ámbito ya que, facilita la organización y planificación de los eventos, que sea de manera coordinada y organizada.'
      ),
      callout('intro', 'Mapa conceptual de la unidad', [
        p(
          'Capítulo 4: El protocolo social e introducción a la comunicación. Protocolo social: Definiciones, Normas de cortesías esenciales, La imagen personal y la etiqueta, Organización de un comedor, Colocación de los comensales. Introducción a la comunicación: Definición y el proceso comunicativo, ¿Qué debe saber y cómo comunicarse?, Papel fundamental que desempeña la comunicación, Comunicación interpersonal/comunicación colectiva de masas, Habilidades comunicativas y profesionales del secretariado.'
        ),
      ]),
      callout('key-points', 'Puntos clave', [
        p(
          'El protocolo social nos permite algo tan importante como es el saber comportarnos en la vida, sea cual sea la circunstancia en la que nos encontremos o lugares que transitemos, y esto hace que la misma sea un poco más sencilla y que vayamos insertándonos en el, con el paso del tiempo, con mucho más éxito.'
        ),
        p(
          'Las normas de cortesía nos permiten tener una mejor convivencia y una vida más agradable fundamentada en el respeto. El saber comportarse en la vida diaria al comunicarse con los demás es de vital importancia para lograr el desarrollo correcto de las comunidades.'
        ),
        p(
          'La comunicación es el intercambio de información de un emisor a un receptor, debe estar en condiciones de comprenderla. Proporciona la información que los individuos y grupos necesitan para tomar decisiones al transmitir la información para identificar y evaluar las opciones alternativas.'
        ),
        p(
          'La comunicación cumple con cuatro funciones: control, motivación, información y expresión emocional. La comunicación es eficaz para controlar la conducta de los miembros y fomentar la motivación.'
        ),
        p(
          'Las habilidades comunicativas se pueden llamar también competencias comunicativas; son las capacidades de comunicación efectiva que se puede ir desarrollando a lo largo de la vida.'
        ),
      ]),
    ]
  ),

  'modulo-4/4-1-protocolo-social': page(
    [{ id: 'protocolo-social', title: 'Protocolo social' }],
    [
      h2('protocolo-social', '1. Protocolo social'),
      p(
        'El protocolo social es el comportamiento que una persona debería tener en distintas situaciones; este comportamiento adecuado está determinado por ciertas normas establecidas para cada momento. El conjunto de hábitos, conductas y comportamientos que no son de obligado cumplimiento, pero son aceptados por la mayoría de la sociedad. Este conjunto de normas sociales debe conocerse y respetarse para poder comportarse de forma correcta en público.'
      ),
      p(
        'El principal objetivo del protocolo social es el establecimiento de unas reglas de conducta generales, siempre y cuando, el suceso en cuestión no se rija por otro tipo de protocolo más formal y estandarizado.'
      ),
      callout('know-more', 'Para saber más', [
        p('En el siguiente enlace, podrá ampliar más información sobre el protocolo social:'),
        p('https://www.protocolo.com/articulos/que-es-el-protocolo-social/'),
      ]),
      quiz(
        'Repase lo aprendido',
        '¿Qué es un protocolo social?',
        [
          'a. El comportamiento que una persona debería tener en distintas situaciones',
          'b. El comportamiento que una persona debería tener en la sociedad',
          'c. El comportamiento que tiene una persona ante las reglas.',
        ],
        'a. El comportamiento que una persona debería tener en distintas situaciones'
      ),
    ]
  ),

  'modulo-4/4-1-protocolo-social/4-1-1-definiciones': page(
    [{ id: 'definiciones', title: 'Definiciones' }],
    [
      h2('definiciones', '1.1 Definiciones'),
      p(
        'Estas normas, socialmente aceptadas, se enseñan a los individuos desde la infancia y junto a otras, constituyen los hábitos de una persona que trata de vivir en armonía con la sociedad.'
      ),
      h3('presentacion', 'Presentación'),
      p('Generalmente se presenta la persona de menor jerarquía a la de mayor.'),
      list([
        'Si estás con alguien y se acerca a algún conocido, lo correcto es presentar a la persona que nos acompaña para que se integre en la conversación.',
        'Si estás sentado y te presentan una persona se debe levantar en señal de respeto.',
      ]),
      h3('saludo', 'Saludo'),
      p('El tipo de saludo depende del grado de amistad, conocimiento, relación profesional o social.'),
      list([
        'Se debe guardar cierta formalidad.',
        'Mostrar modales de cortesía y buena educación, afecto y amabilidad.',
        'Expresar acercamiento de forma educada, correcta y respetuosa.',
        'El apretón de mano debe ser breve y firme, sin guantes y sombreros puestos en caso de ser un hombre. Las mujeres están dispensadas. Además, se debe mirar a los ojos y sonreír.',
        'El beso se utiliza normalmente entre familiares. De lo contrario, debe ser seco e imperceptible. Y si eres un hombre y acabas de conocer a una mujer, no trates de besarla en la mejilla. En cambio, entre dos mujeres lo correcto es besar en la mejilla.',
        'Tocar el brazo se produce entre personas que llevan tiempo sin verse o también como muestra de afecto, felicitación o pésame.',
      ]),
      h3('conversacion', 'Conversación'),
      list([
        'Saber escuchar y hablar en el momento oportuno.',
        'No interrumpir a quien esté hablando.',
        'Evitar los silencios largos y los monólogos.',
        'No abusar de los chistes, de la ironía ni del pronombre «yo».',
      ]),
      callout('remember', 'Recuerde', [
        p('Normas socialmente aceptadas: Presentación, Saludo, Conversación.'),
      ]),
    ]
  ),

  'modulo-4/4-1-protocolo-social/4-1-2-normas-de-cortesia-esenciales': page(
    [{ id: 'cortesia', title: 'Normas de cortesía esenciales' }],
    [
      h2('cortesia', '1.2 Normas de cortesías esenciales'),
      p(
        'Las normas de cortesía nos permiten tener una mejor convivencia y una vida más agradable fundamentada en el respeto. El saber comportarse en la vida diaria al comunicarse con los demás es de vital importancia para lograr el desarrollo correcto de las comunidades. Esta comunicación no solo implica palabras sino también va comprendido el lenguaje corporal.'
      ),
      p(
        'Las normas de cortesía son el conjunto de medidas y acciones de carácter social que son establecidas para regular el comportamiento de los miembros de una comunidad y corregir el actuar de algunos que puede causar incomodidad u ofender a los demás.'
      ),
      p('Entre las normas de cortesía más comunes que buscan la convivencia armónica están:'),
      list([
        'Puntualidad: llegar a tiempo y no dejar a alguien más esperándonos demuestra respeto hacia el tiempo de los demás.',
        'Ser amable: es el trato que demuestra cortesía y afección hacia los demás y sus sentimientos. Se puede demostrar a través de palabras, gesto o acciones tomando en cuenta las formas correctas de dirigirnos a los demás con respeto.',
        'Honestidad: la honestidad es rectitud, es no mentir, es no engañar a los demás. En la sociedad, la honestidad es un valor muy apreciado; una persona honesta no defrauda, es confiable, no roba, no miente, por eso se puede poner en ella toda la confianza.',
        'Saludar: esta norma de cortesía implica dar los «buenos días» o «buenas tardes» en lugares con gran cantidad de personas demostrando afecto y amabilidad. Es un gesto de cordialidad y la personalización del saludo depende del grado de amistad o tipo de relación entre las personas.',
        'Prestar atención: debemos comprender lo que la otra persona nos está diciendo. Aunque podemos participar activamente en la conversación, es importante no interrumpir constantemente. En la actualidad, no ver el teléfono es una forma de mostrar respeto ante lo que nos están diciendo.',
        'Ser respetuoso: respetar, pensar y actuar positivamente sobre los demás y sobre nosotros mismos. Autorrespeto significa preocuparse por el impacto de nuestras acciones en los demás, ser inclusivos y aceptar a los demás por lo que son, incluso cuando son diferentes. El respeto comienza con la confianza y está vinculado a la empatía, la compasión, la integridad y la honestidad.',
        'Pedir perdón: las disculpas pueden ayudar a construir y mantener buenas amistades. Al decirlo se puede reparar la confianza. Decir lo siento solo son palabras. Estás mostrando que respetas los sentimientos de otra persona. Que valoras su amistad.',
        'Pedir permiso: la forma de pedir permiso puede decir mucho sobre nosotros. La importancia de pedir permiso y cómo hacerlo de forma adecuada, es la base para tener buenas relaciones laborales y personales.',
      ]),
      quiz(
        'Repase lo aprendido',
        '¿Cuáles de las siguientes opciones pertenece a normas de cortesía esenciales?',
        ['a. Pedir permiso', 'b. Saludar', 'c. Ser ostentoso', 'd. Ser impuntual'],
        'a. Pedir permiso'
      ),
    ]
  ),

  'modulo-4/4-1-protocolo-social/4-1-3-la-imagen-personal-y-la-etiqueta': page(
    [{ id: 'imagen', title: 'La imagen personal y la etiqueta' }],
    [
      h2('imagen', '1.3 La imagen personal y la etiqueta'),
      p(
        'La imagen en muchas ocasiones es una gran herramienta de marketing que contribuye en la valoración particular positiva o negativa tanto a nivel personal como profesional. Valorar la imagen y cuidar de ella ayuda a crear una predisposición favorable.'
      ),
      p(
        'La etiqueta: cómo hay que vestirse, comportarse y presentarse ante una situación. Enseñan todo lo referente a un buen comportamiento, incluyendo saludo, hábitos al comer.'
      ),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá obtener más información sobre la imagen personal y la etiqueta:'),
        p('https://extensionuniversitariaute.files.wordpress.com/2013/08/etiqueta-protocolo-standares-apariencia-2013.pdf'),
      ]),
    ]
  ),

  'modulo-4/4-1-protocolo-social/4-1-4-organizacion-de-un-comedor': page(
    [{ id: 'comedor', title: 'Organización de un comedor' }],
    [
      h2('comedor', '1.4 Organización de un comedor'),
      p(
        'El comedor es un espacio donde los comensales se relajan y se acomodan para degustar, es un lugar donde van a pasar tiempo. Previamente debe estar diseñado para dar una buena imagen y transmitir bienestar y confort.'
      ),
      p(
        'La sala del comedor suele ser una sala grande donde se encuentran todas las mesas; todas las mesas en un amplio comedor favorecen la organización de los camareros. Las mesas pueden ser redondas, cuadradas o rectangulares; por lo general con colocar un mueble auxiliar para colocar cubiertos, platos y vasos es suficiente.'
      ),
      p(
        'La iluminación es un factor muy importante, es bueno que el comedor tenga ventanales grandes para que durante el día entre la máxima luz natural posible.'
      ),
      p('Algunas ideas de cómo puede estar distribuido un comedor:'),
      image('Imágenes de diferentes tipos de distribución de un comedor', 'Ilustraciones del PDF con distintos tipos de distribución de un comedor.'),
      activity(
        'Actividad de participación (FORO)',
        'Elabora una búsqueda más exhaustiva de los distintos tipos de organización de un comedor y comparte la información con tus compañeros/as en la actividad de foro.'
      ),
    ]
  ),

  'modulo-4/4-1-protocolo-social/4-1-5-colocacion-de-los-comensales': page(
    [{ id: 'colocacion', title: 'Colocación de los comensales' }],
    [
      h2('colocacion', '1.5 Colocación de los comensales'),
      p(
        'Los matrimonios deben sentarse separados, la señora más importante se sienta a la derecha del anfitrión y la que le sigue en la categoría a la izquierda y con el mismo sistema para colocar a los caballeros. Hay dos formas de presidir una mesa: la inglesa, que las presidencias se colocan en la cabecera, y la francesa, que las presidencias se colocan en el centro de la mesa. Con las mesas redondas se eliminan los problemas de presidencia y además facilita la conversación. La mesa debe estar compuesta entre 1 o 2 y 8 y 12 comensales como máximo.'
      ),
      image(
        'Imágenes de diferentes tipos de colocación de los comensales',
        'Esquemas del PDF: presidencia inglesa, presidencia francesa y mesas redondas.'
      ),
    ]
  ),

  'modulo-4/4-2-introduccion-a-la-comunicacion': page(
    [{ id: 'comunicacion', title: 'Introducción a la comunicación' }],
    [
      h2('comunicacion', '2. Introducción a la comunicación'),
      p(
        'La comunicación es el intercambio de información de un emisor a un receptor, debe estar en condiciones de comprenderla. Proporciona la información que los individuos y grupos necesitan para tomar decisiones al transmitir la información para identificar y evaluar las opciones alternativas. Hay que aclarar que existe diferencia entre información y comunicación. Podemos decir que comunicar es también transmitir información. La transmisión de información se realiza a través de instrumentos y medios muy variados.'
      ),
      p(
        'Se entiende muchas veces por comunicación la que se hace a través de las palabras. Sin embargo, esta comunicación es parcial y hasta engañosa. La constelación de informaciones de ida y vuelta en la que el tono, el gesto, la postura, la situación, aspectos no verbales y quienes sean los que se comuniquen intervienen de manera decisiva. Las personas, aunque hablen la misma lengua, no tienen el mismo vocabulario y no dan la misma significación a las palabras.'
      ),
      p(
        'Por información debemos entender noticia o conjunto de conocimientos nuevos, de manera que un mensaje que no comunica novedad es la persona que lo recibe, podemos decir que carece de información, aunque sea significativo.'
      ),
      callout('remember', 'Recuerde', [
        p('La comunicación es el proceso por el cual se produce un intercambio de información entre un emisor y un receptor que utilizan un código común.'),
      ]),
    ]
  ),

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-1-definicion-y-proceso-comunicativo': page(
    [
      { id: 'definicion', title: 'Definición y proceso comunicativo' },
      { id: 'que-debe-saber', title: '¿Qué debe saber y cómo comunicarse?' },
    ],
    [
      h2('definicion', '2.1. Definición y el proceso comunicativo'),
      h3('que-debe-saber', '¿Qué debe saber y cómo comunicarse?'),
      p(
        'La comunicación es la emisión y recepción de mensajes entre dos o más personas para aportar u obtener información. El proceso comunicativo es el conjunto de actividades vinculadas al intercambio de datos; este proceso tiene al menos un emisor y un receptor.'
      ),
      p(
        'El emisor envía señales: una carta, palabras, gestos para difundir un mensaje; cuantas estas señales llegan al receptor deben ser descodificadas para interpretar el mensaje; este proceso se completa con una devolución del mensaje en el que el receptor se convertirá en emisor.'
      ),
      p('Emisor — Mensaje — Receptor'),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá ampliar más información sobre la comunicación:'),
        p('https://www.mheducation.es/bcv/guide/capitulo/8448180445.pdf'),
      ]),
      quiz(
        'Repase lo aprendido',
        'La comunicación es el proceso por el cual se produce un intercambio de información entre un emisor y un receptor utilizando un_________',
        ['a. Código', 'b. Signo', 'c. Ruido'],
        'a. Código'
      ),
    ]
  ),

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-2-papel-fundamental-que-desempena-la-comunicacion': page(
    [{ id: 'papel', title: 'Papel fundamental de la comunicación' }],
    [
      h2('papel', '2.2. Papel fundamental que desempeña la comunicación'),
      p(
        'La comunicación cumple con cuatro funciones: control, motivación, información y expresión emocional. La comunicación es eficaz para controlar la conducta de los miembros y fomentar la motivación. La comunicación sirve para:'
      ),
      list([
        'Expresar las emociones: Tan importante es comer para poder vivir como saber expresar las necesidades, tratando de ser lo más asertivos posible.',
        'Informar: Comunicar datos que tengan interés y relevancia en el receptor.',
        'Formar: Educar de algún modo con respectos a alguna materia del conocimiento.',
        'Aprender y compartir diferentes puntos de vista: Intercambiar opiniones y dialogar con los demás es una de las mayores fuentes de información que podemos encontrar para enriquecernos, tanto como profesionales, pero sobre todo como personas.',
        'Mostrar afecto: Como herramienta para expresar la admiración y afecto hacia alguien. Iniciar una conversación con uno de nuestros compañeros suele ser un signo de interés hacia su persona.',
        'Motivar al equipo de trabajo: Las palabras de motivación hacia el equipo de trabajo es una de las habilidades que mejor debe desarrollar el buen líder para extraer lo mejor de cada colaborador.',
        'Entretener: Simplemente para divertir y entretener al receptor.',
        'Cooperar: La importancia de la comunicación también se refleja a la hora de solucionar problemas. Hay que dialogar para encontrar soluciones enriquecedoras, que recojan lo mejor de cada punto de vista.',
        'Regular: Dentro de un equipo, por ejemplo, podemos regular conductas de actuación.',
        'Persuadir: Al igual que la función de regular también podemos bajo un propósito definido.',
      ]),
      p('Para una buena comunicación en el trabajo hay que tener en cuenta estas técnicas de comunicación oral:'),
      list([
        'Escuchar activamente',
        'Ser paciente y tolerante',
        'Aceptar las críticas de manera constructiva',
        'Asumir respetabilidades',
        'No dar la opinión de manera generalizada.',
      ]),
      image('Imagen de adaptación de la comunicación', 'Diagrama del PDF sobre adaptación de la comunicación.'),
      callout('remember', 'Recuerde', [
        p('La comunicación cumple con 4 funciones: Control, Motivación, Información, Expresión emocional.'),
      ]),
      activity(
        'Actividad de participación (FORO)',
        'Busca información más detallada sobre el proceso de comunicación y lo importante que es para el individuo saber comunicarse adecuadamente, y comparte en el foro con tus compañeros/as.'
      ),
    ]
  ),

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-3-comunicacion-interpersonal-y-comunicacion-colectiv': page(
    [{ id: 'interpersonal', title: 'Comunicación interpersonal y colectiva' }],
    [
      h2('interpersonal', '2.3. Comunicación interpersonal / Comunicación colectiva de masas'),
      p(
        'La comunicación interpersonal es el proceso por el cual los seres humanos cambian sentimientos e información mediante mensajes verbales y no verbales. El 80% de la comunicación es no verbal. Su característica principal es espontánea, variable con contenidos únicos y dinámica. Un ejemplo de comunicación interpersonal es cuando una persona piensa algo y toma la decisión.'
      ),
      p(
        'La comunicación de masas es el nombre que recibe la interacción entre un emisor único o comunicador y un receptor masivo o audiencia: un grupo numeroso de personas que cumpla simultáneamente con tres condiciones: ser relevante o sea no reducido, ser amplio y heterogéneo, y básicamente ser anónimo.'
      ),
      image('Imagen comunicación', 'Ilustración del PDF sobre comunicación interpersonal y de masas.'),
    ]
  ),

  'modulo-4/4-2-introduccion-a-la-comunicacion/4-2-4-habilidades-comunicativas-y-profesionales-del-secr': page(
    [{ id: 'habilidades', title: 'Habilidades comunicativas del secretariado' }],
    [
      h2('habilidades', '2.4. Habilidades comunicativas y profesionales del secretariado'),
      p(
        'Las habilidades comunicativas se pueden llamar también competencias comunicativas; son las capacidades de comunicación efectiva que se puede ir desarrollando a lo largo de la vida. Las habilidades comunicativas son la escucha activa, empatía, validación emocional y lenguaje no verbal.'
      ),
      h3('profesionales', 'Profesionales del secretariado'),
      p(
        'Persona encargada de escribir correspondencia, ordenar y guardar documentos y realizar trabajos administrativos. También es una persona que por oficio está al servicio de otra persona para llevarle la agenda y redactarle la correspondencia, ordenar y guardar los documentos.'
      ),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá obtener información sobre 10 formas de mejorar las habilidades de comunicación verbal:'),
        p('https://www.indeed.com/orientacion-profesional/desarrollo-profesional/mejorar-comunicacion-verbal'),
      ]),
    ]
  ),
};

// --- MÓDULO 5 ---
const m5 = {
  'modulo-5': page(
    [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    [
      h2('intro', 'Introducción'),
      p(slice(text, B.c5intro, B.c51hub)),
      callout('intro', 'Mapa conceptual de la unidad', [
        p(
          'Capítulo 5: La comunicación en las instituciones y las empresas y comunicación habitual con los medios de comunicación. La comunicación en las instituciones y las empresas: El gabinete de comunicación, Comunicación interna/comunicación externa, Los principales escritos, El protocolo al teléfono, La comunicación a través del correo electrónico. Comunicación habitual con los medios: La nota de prensa, La convocatoria de prensa, La rueda de prensa, El reportaje, La entrevista, La comunicación según los distintos medios.'
        ),
      ]),
      callout('key-points', 'Puntos clave', [p(slice(text, B.c5pk, B.c6hub))]),
    ]
  ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa': page(
    [{ id: 'comunicacion-institucional', title: 'La comunicación en las instituciones y las empresas' }],
    [
      h2('comunicacion-institucional', '1. La comunicación en las instituciones y las empresas'),
      p(
        'La comunicación es esencial en cualquier tipo de actividad organizada, siendo uno de los factores imprescindibles para que ésta funcione y se desarrolle adecuadamente. Cualquier actividad humana se desarrolla a través de la comunicación.'
      ),
    ]
  ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-1-la-comunicacion-institucional-y-empresarial':
    page(
      [{ id: 'institucional', title: 'La comunicación institucional y empresarial' }],
      [
        h2('institucional', '5.1.1 La comunicación institucional y empresarial'),
        p(slice(text, B.c511, B.c512)),
        quiz(
          'Repase lo aprendido',
          'La correcta utilización de la comunicación en una organización, de forma _______ y _______, garantiza el buen desenvolvimiento de los procesos a los que se abocan las instituciones o empresas.',
          ['a. Interna/externa', 'b. Correcta/interna', 'c. Regulada/externa'],
          'a. Interna/externa'
        ),
      ]
    ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-2-el-gabinete-de-comunicacion': page(
    [
      { id: 'gabinete', title: 'El gabinete de comunicación' },
      { id: 'funciones', title: 'Funciones' },
      { id: 'secretaria', title: 'Papel de la secretaría' },
      { id: 'asistente', title: 'Papel del asistente de dirección' },
    ],
    [
      h2('gabinete', '5.1.2 El gabinete de comunicación'),
      p(
        'El gabinete de comunicación es aquel departamento que, dentro de una empresa privada o un organismo público, se encarga de gestionar los procesos comunicativos del mismo tanto a nivel interno como externo.'
      ),
      h3('secretaria', 'Papel de la secretaría o asistente de dirección'),
      p(
        'El secretario/a o asistente de dirección es el encargado de supervisar los asuntos de algún profesional como, por ejemplo, un director/a de una empresa, un presidente/a, monarcas o personas de cierto poder. Este rol se encargará de atender todas las cuestiones que requieran confidencialidad.'
      ),
      list([
        'Entre sus funciones está recibir y revisar documentos; debe revisar todos los documentos y asegurarse que no contengan ningún error y que estén correctamente firmados.',
        'Archivar documentos.',
      ]),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá obtener más información sobre las funciones de un asistente de dirección:'),
        p('https://universidadeuropea.com/blog/asistente-de-direccion-funciones/'),
      ]),
    ]
  ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-3-comunicacion-interna-y-comunicacion-externa':
    page(
      [
        { id: 'interna-externa', title: 'Comunicación interna y externa' },
        { id: 'interna', title: 'Comunicación interna' },
        { id: 'externa', title: 'Comunicación externa' },
      ],
      [
        h2('interna-externa', '5.1.3 Comunicación interna y comunicación externa'),
        p(
          'La comunicación se realiza desde el departamento de comunicación que es el departamento que se encarga de la comunicación de la empresa y el entorno social siendo el vehículo de transmisión de los mensajes que la empresa quiere llevar al exterior.'
        ),
        p(
          'Muchas empresas además de tener un departamento de comunicación interno tienen subcontratados gabinetes de RRHH recursos o departamentos de comunicación mixtos que son gabinetes y empresas externas que aportan experiencia y conocimientos.'
        ),
        h3('interna', 'Comunicación interna'),
        p(
          'El departamento interno tiene dos funciones: presentar la personalidad de la empresa y su filosofía de forma positiva y controlar, analizar, ejecutar y difundir todas las acciones de comunicación.'
        ),
        h3('externa', 'Comunicación externa'),
        p(
          'El departamento de comunicación externa: crear una opinión favorable para la empresa, transmitiendo notoriedad y prestigio, informar a la opinión pública con claridad y transparencia en todo momento, confirmar y verificar que la información recibida.'
        ),
        callout('remember', 'Recuerde', [
          p('Departamento de comunicación: Interno / Externo.'),
        ]),
        quiz(
          'Repase lo aprendido — Verdadero o falso',
          'El departamento de comunicación externo presenta la personalidad de la empresa y su filosofía de forma positiva y controlar, analizar, ejecutar y difundir todas las acciones de comunicación.',
          ['a. Verdadero', 'b. Falso'],
          'b. Falso'
        ),
      ]
    ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-4-los-principales-escritos': page(
    [
      { id: 'escritos', title: 'Los principales escritos' },
      { id: 'contratos', title: 'Contratos' },
      { id: 'fiscales', title: 'Documentos fiscales' },
      { id: 'escrituras', title: 'Escrituras' },
    ],
    [
      h2('escritos', '5.1.4 Los principales escritos'),
      p(
        'La organización de archivos es un paso básico para el buen funcionamiento de una oficina, dependiendo de su tamaño y funciones. Estos son los documentos que siempre deben estar en una oficina.'
      ),
      h3('contratos', 'Contratos'),
      p(
        'Contratos realizados por o para la empresa, contrato de empleados, proveedores y clientes, alquiler o compra del negocio, suministros de luz, teléfono, agua e internet, contratos bancarios. Son documentos legales de referencia que pueden ser útiles en cualquier momento, para aclarar o resolver dudas o gestionar trámites en un futuro.'
      ),
      h3('fiscales', 'Documentos fiscales'),
      p(
        'Todos los documentos que den cuenta a la transacción económica, albaranes y facturas, modelos de hacienda, documentos de alta de la seguridad social, libros contables y cuentas anuales. Existe una obligación legal de conserva.'
      ),
      h3('escrituras', 'Escrituras'),
      p(
        'Estos documentos constituyen la entidad de tu compañía, por lo que pueden ser utilizados para cualquier trámite y negocio. Escrituras sociales, estatutos, modificaciones estatutarias, libros de acta y toda la documentación relacionada con los socios.'
      ),
    ]
  ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-5-el-protocolo-al-telefono': page(
    [{ id: 'telefono', title: 'El protocolo al teléfono' }],
    [
      h2('telefono', '5.1.5 El protocolo al teléfono'),
      p(
        'La buena atención telefónica a un cliente en el punto de venta físico es muy importante. Cada vez es más frecuente que las entidades ofrezcan un servicio de customer service a través de canales no presenciales, videochat.'
      ),
      p(
        'Customer service: los representantes de atención al cliente tratan a las personas cuando interactúan con una marca. Esto incluye todas las experiencias antes y después de la compra.'
      ),
      p('Las pautas más importantes a seguir son las siguientes:'),
      list([
        'Inmediatez: Responder a la llamada con rapidez, sin dejar que el teléfono suene más de cuatro veces.',
        'Saludo: Siempre hay que identificarse cuando se coja una llamada para que el cliente sepa con quién está hablando.',
        'Buen tono y claridad: Utilizar un tono de voz claro, pausado y neutro. Que la otra persona entienda perfectamente y comprenda las explicaciones o información que solicita.',
        'Concisión: Devolución de producto, pérdida o defectos o una simple consulta de datos. Se proporcionará la información precisa y de forma directa.',
        'Paciencia: Muchas ocasiones, el cliente o no tiene razón o no se puede ayudar. Si la llamada sube de tono, nunca perder las formas y utilizar un tono conciliador y tranquilo.',
        'Desvío de llamadas: En el caso de que la situación no pueda ser reconducida, transferir la llamada a un supervisor.',
        'Datos de contacto: En el caso de que no se pueda ayudar y la persona responsable del tema no pueda atenderle, se pedirá los datos de contacto y disponibilidad del cliente para devolverle la llamada. Este proceso no debe demorarse más allá de 24-48 horas.',
        'Ficha de producto: El operador de atención al cliente siempre tendrá ante sí la ficha de producto o las especificaciones del servicio, lo más detalladas posibles, para poder resolver las dudas de los consumidores.',
        'Guiones: El equipo de customer service creará en conjunto un guion con las preguntas, comentarios, incidencias y conflictos más comunes, así como las respuestas adecuadas para cada uno de ellos.',
        'Amabilidad: Por último, siempre se despedirá amablemente del cliente, agradeciendo su llamada, esperando a que sea él quien cuelgue primero.',
      ]),
      callout('know-more', 'Para saber más', [
        p('A continuación, en el enlace hallará más información sobre el protocolo al teléfono:'),
        p('https://blog.hubspot.es/service/etiqueta-telefonica'),
      ]),
      callout('remember', 'Recuerde', [
        p('Pautas a seguir del protocolo al teléfono: Inmediatez, Saludo, Buen tono y claridad, Concisión, Paciencia, Desvíos de llamadas, Datos de contacto, Ficha de producto, Guiones, Amabilidad.'),
      ]),
      quiz(
        'Repase lo aprendido — Verdadero o falso',
        'La ficha del producto trata en que se dé el caso de que no se pueda ayudar y la persona responsable del tema no pueda atenderle, se pedirá los datos de contacto y disponibilidad del cliente para devolverle la llamada. Este proceso no debe demorarse más allá de 24-48 horas.',
        ['a. Verdadero', 'b. Falso'],
        'b. Falso'
      ),
    ]
  ),

  'modulo-5/5-1-la-comunicacion-en-las-instituciones-y-las-empresa/5-1-6-la-comunicacion-a-traves-del-correo-electronico':
    page(
      [{ id: 'email', title: 'La comunicación a través del correo electrónico' }],
      [
        h2('email', '5.1.6 La comunicación a través del correo electrónico'),
        p(
          'El correo electrónico es una forma de comunicación escrita entre personas por medio de herramientas digitales. También llamado email o e-mail por su significado en inglés electronic es uno de los medios más populares de comunicación digital y puede ser usado por cualquiera que tenga acceso a internet.'
        ),
        p(
          'Como las cartas escritas a mano, el correo electrónico es enviado a una dirección, compuesta de dos piezas de información: La primera parte identifica a la persona o grupo, y la segunda parte muestra el servicio específico que la persona usa para tener acceso a internet o a su correo electrónico. Ambas partes de la dirección están separadas por el símbolo @ arroba. Por ejemplo: una dirección de correo electrónico que dice 123@xyz.net indica que la persona escogió "123" como identificación, y el servidor de internet es la organización "xyz.net".'
        ),
        p('Para cada mensaje, se deben seguir estos cinco pasos:'),
        list([
          'Abrir el servicio de correo electrónico: Existen varias aplicaciones o softwares para gestionar el correo electrónico. También a través de los browsers puede conectarse al webmail donde existe la dirección de correo.',
          'Indicar la dirección electrónica del destinatario: Se debe indicar la dirección de correo electrónico a la que se envía el mensaje, de otra forma, no hay dirección a donde remitirlo. Aquí también se puede decidir enviar el mensaje con copia a otra persona.',
          'Escribir el asunto del mensaje: En el asunto se indica al destinatario de qué se trata el correo que recibió. Debe ser como un título: específico, apropiado, relevante y con sentido.',
          'Desarrollar el mensaje: Se debe escribir como si estuviéramos conversando con la persona a la que nos dirigimos. De tal manera, el mensaje debe tener un saludo, un cuerpo y un cierre o despedida, acorde con el asunto, el destinatario y el objetivo del mensaje.',
          'Enviar el mensaje: Antes de enviar un mensaje, debemos asegurarnos que el mensaje es comprensible y amable, fácil de leer y si realmente es necesario.',
        ]),
        p(
          'El correo electrónico tiene ventajas como la oportunidad de revisión y corrección del mensaje a enviar, el mensaje recibido se puede leer, reenviar a otra persona, imprimir y archivar y llega de segundos a minutos; esto no significa, sin embargo, que el destinatario lo vaya a leer inmediatamente que llega a su buzón de correo.'
        ),
        callout('remember', 'Recuerde', [
          p('Pasos a seguir para cada mensaje: Abrir el servicio de correo electrónico, Indicar la dirección electrónica del destinatario, Desarrollar el mensaje, Enviar el mensaje.'),
        ]),
      ]
    ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci': page(
    [{ id: 'medios', title: 'Comunicación habitual con los medios' }],
    [
      h2('medios', '2. Comunicación habitual con los medios de comunicación'),
      p(slice(text, B.c52hub, B.c521)),
      p(
        'La evolución de la comunicación en los últimos 20 años ha sido buena. Algunos de los medios de comunicación antiguos que se siguen utilizando en la actualidad son la radio, el periódico, los carteles, la televisión y el teléfono. Pero estos sistemas de comunicación han ido evolucionando con el tiempo hasta llegar a nuestros días.'
      ),
      p(
        'Los medios de comunicación más habituales son: la radio, la televisión, los carteles, los teléfonos, los dispositivos digitales y el periódico.'
      ),
      quiz(
        'Repase lo aprendido — Complete con la opción correcta',
        'Los medios de comunicación masivos deben cumplir con pautas específicas, mantener un _________, __________, _________, mientras que la comunicación interpersonal es mucho más __________.',
        [
          'a. Lenguaje respetuoso / veracidad de los hechos/ aportar fuentes complejas de análisis / informal.',
          'b. Veracidad de los hechos/ informal/ lenguaje respetuoso/ aportar fuentes complejas de análisis.',
          'c. Aportar fuentes complejas de análisis / veracidad de los hechos/ informal/ lenguaje respetuoso.',
        ],
        'a. Lenguaje respetuoso / veracidad de los hechos/ aportar fuentes complejas de análisis / informal.'
      ),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-1-la-nota-de-prensa': page(
    [{ id: 'nota-prensa', title: 'La nota de prensa' }],
    [
      h2('nota-prensa', '5.2.1 La nota de prensa'),
      p(
        'Es un documento de no tiene más de dos páginas con el que se presenta la información importante o una novedad sobre la empresa o negocio a los medios de comunicación. Se envía a periodistas para que la publiquen de forma gratuita en su periódico, radio, televisión o revista.'
      ),
      p(
        'El objetivo de una nota de prensa es conseguir que el nuevo proyecto o la nueva noticia salte a la prensa y se hable sobre él, en artículos o entrevistas. Aunque todas las notas de prensa son informativas existen varios tipos que se deben conocer y así poder elegir la adecuada en cada momento.'
      ),
      list([
        'Nota de prensa de un producto: está indicada para cuando se tiene alguna marca y se elabora un producto, también sirve para publicar libros.',
        'Nota de prensa de un evento: se utiliza para conferencias, ferias, celebraciones entrega de premios.',
        'Nota de prensa de un servicio: Se utiliza para promocionar como especialista o referente a un sector.',
        'Nota de prensa de una organización: Con ella se da a conocer el lanzamiento de un nuevo proyecto sea o no empresarial.',
      ]),
      callout('remember', 'Recuerde', [
        p('Tipos de notas de prensa: Nota de prensa de un producto, Nota de prensa de un evento, Nota de prensa de un servicio, Nota de prensa de una organización.'),
      ]),
      activity(
        'Actividad de participación (FORO)',
        'Busca información sobre los diferentes tipos de notas de prensa que existen, aparte de las ya vistas en el capítulo, y compártela en la actividad de foro con tus compañeros/as.'
      ),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-2-la-convocatoria-de-prensa': page(
    [{ id: 'convocatoria', title: 'La convocatoria de prensa' }],
    [
      h2('convocatoria', '5.2.2 La convocatoria de prensa'),
      p(
        'Hacer una convocatoria de prensa es una de las tareas más delicadas para cualquier responsable de comunicación de una empresa, agencia o institución. Si la convocatoria a los medios sale bien, vendrán muchos periodistas y serás noticia en medios de calidad.'
      ),
      p(
        'Una convocatoria de prensa es una invitación que se envía a los medios para informarles de una celebración de una rueda de prensa, una presentación o cualquier otro evento institucional o empresarial.'
      ),
      p(
        'Preparar una convocatoria de prensa es similar a redactar una nota de prensa, aunque con algunas diferencias. Principalmente, debe incluir los siguientes elementos.'
      ),
      list([
        'Encabezado con los datos de la organización convocante y datos de contacto.',
        'Título o asunto que indique claramente el motivo de la convocatoria.',
        'Cuerpo del mensaje con la información esencial: qué se va a presentar o comunicar.',
        'Lugar, fecha y hora en los que tendrá lugar el acto.',
        'Petición de confirmación de asistencia por parte de los medios convocados.',
      ]),
      callout('know-more', 'Para saber más', [
        p('Información sobre cómo redactar una convocatoria de prensa:'),
        p('https://www.redaccionmedica.com/secciones/sanidad-hoy/comunicacion-institucional-como-hacer-una-convocatoria-de-prensa-3842'),
      ]),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-3-la-rueda-de-prensa': page(
    [
      { id: 'rueda', title: 'La rueda de prensa' },
      { id: 'convocatoria', title: 'Convocatoria' },
      { id: 'dossier', title: 'Dossier' },
      { id: 'audiovisual', title: 'Audiovisual' },
      { id: 'espacio', title: 'Espacio' },
      { id: 'portavoz', title: 'Portavoz' },
      { id: 'preguntas', title: 'Preguntas' },
      { id: 'cierre', title: 'Cierre' },
    ],
    [
      h2('rueda', '5.2.3 La rueda de prensa'),
      p(
        'Una rueda de prensa es un acto en el que se convocan a diferentes medios de comunicación y agencias de noticias en un mismo espacio, para proporcionarles la misma información al mismo tiempo, sobre un tema en concreto. Luego, son ellos quienes se encargan de distribuir la información recibida a través de diferentes soportes para así llegar al siguiente eslabón de la cadena: la audiencia.'
      ),
      p(
        'De esta forma, se crea una relación cercana entre la organización y los medios en la que se aporta un servicio mutuo para ambos salir beneficiados de ella. Organizar una rueda de prensa lleva su tiempo, y mucho trabajo de trás. Para organizar una buena rueda de prensa se debe hacer falta una convocatoria, un dossier informativo, materiales audiovisuales, el espacio para realizarla, un portavoz y turno de preguntas.'
      ),
      h3('convocatoria', 'La convocatoria'),
      p(
        'Se convocan todos los medios posibles, con el principal objetivo de llegar a la mayor cantidad de público. Para asegurarlo, lo primero será elaborar un listado de medios, a los que posteriormente se enviará una convocatoria indicando motivo, día, hora y lugar en donde se realizará la rueda de prensa. La información debe ser concisa, solo debe incluir los datos donde tendrá lugar la rueda de prensa y con qué fin. No se debe adelantar ningún tipo de información mayores con el fin de crear expectativa para que acudan a la cita.'
      ),
      h3('dossier', 'El dossier informativo'),
      p(
        'El día de la rueda de prensa, según van llegando los medios, conviene entregarles un documento en donde se facilitará su labor; este documento incluirá los datos para que se difundan: las actuaciones, la programación al completo, el cartel, personas de contacto, y en general, todos los datos que se crean convenientes que los medios tengan para que puedan comunicar adecuadamente. Es incluso recomendable redactar una nota de prensa tipo con la información que gustaría que se publicara. Este dossier debe ser elaborado con bastante antelación y cuidando todos los detalles.'
      ),
      h3('audiovisual', 'Material audiovisual'),
      p(
        'Es conveniente emplear dispositivos en los que se puedan proyectar imágenes, vídeos, un tráiler o cualquier otro tipo de material gráfico que sirva como soporte al discurso: información de patrocinadores, fotos de los grupos que van a acudir, vídeos de los mismos o éxitos de otros años, por ejemplo. Este material debe estar perfectamente confeccionado antes del evento, y con un plan B por si algo falla.'
      ),
      h3('espacio', 'El espacio'),
      p(
        'La imagen que está proyectando la organización ese día es muy relevante, por lo que debe ser impecable y el lugar tiene que ser acorde a lo que se quiere reflejar. Se debe recordar que los periodistas necesitan hacer su trabajo, por lo que el lugar debe estar adecuado a ello, facilitando lugares donde puedan sentarse, tomar notas y estar cómodos. Se debe asegurar que se cuenta con los medios técnicos para proyectar el material audiovisual previamente preparado, así como micrófonos y altavoces.'
      ),
      h3('portavoz', 'Elegir portavoz'),
      p(
        'Va a ser la persona que dé la cara ante los medios de comunicación, independientemente de que haya varios presentadores durante la rueda de prensa. Es frecuente que sea alguien representativo dentro de la organización, pero es muy importante elegir a un portavoz que sepa actuar ante los medios.'
      ),
      callout('know-more', 'Para saber más', [
        p('Información sobre la rueda de prensa y su organización:'),
        p('https://comunicaciencia.unirioja.es/como_preparar_rueda_prensa'),
      ]),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-4-el-reportaje': page(
    [{ id: 'reportaje', title: 'El reportaje' }],
    [
      h2('reportaje', '5.2.4 El reportaje'),
      p(
        'Un reportaje es un trabajo documental planificado, y su propósito es informar. Por lo común el reportaje es dado por un periodista que se realiza acerca de un hecho o sobre cualquier tema el cual suele ir acompañado de imágenes y fotos, etc. Este se publica en la prensa o se emite por televisión o radio.'
      ),
      p('El reportaje debe estar compuesto por un índice, párrafo de entrada, cuerpo de reportaje y cierre.'),
      list([
        'Índice sumario o titular: esta parte conjunta la información de forma rápida.',
        'Párrafo de entrada: es en donde se capta la atención del lector. Brinda la información inmediata para situarse en el contexto de la investigación.',
        'Cuerpo del reportaje: este contiene el grueso de la información.',
        'Cierre: sacar sus propias conclusiones.',
      ]),
      p(
        'Siempre se espera que un reportaje agote todas las fuentes disponibles respecto al tema que aborda, o bien, que delimite previamente el marco informativo.'
      ),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá obtener más información sobre el reportaje:'),
        p('https://eolocomunicacion.com/que-es-un-reportaje/'),
      ]),
      quiz(
        'Repase lo aprendido',
        'Cuando se habla de que es donde se capta la atención del lector. Brinda la información inmediata para situarse en el contexto de la investigación, se hace referencia a:',
        ['a. Cuerpo del reportaje', 'b. Cierre', 'c. Párrafo de entrada'],
        'c. Párrafo de entrada'
      ),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-5-la-entrevista': page(
    [{ id: 'entrevista', title: 'La entrevista' }],
    [
      h2('entrevista', '5.2.5 La entrevista'),
      p(
        'La entrevista es una conversación que se propone con un fin determinado distinto al simple hecho de conversar. Es un instrumento técnico de gran utilidad en la investigación cualitativa, para recabar datos. La entrevista es eficaz porque obtiene información más completa y profunda, además presenta la posibilidad de aclarar dudas durante el proceso, asegurando respuestas más útiles.'
      ),
      p('Existen tres tipos de entrevistas:'),
      h3('estructuradas', 'Entrevistas estructuradas o enfocadas'),
      p(
        'Las preguntas se fijan de antemano, con un determinado orden y contiene un conjunto de categorías u opciones para que el sujeto elija. Se aplica en forma rígida a todos los sujetos del estudio. Tiene la ventaja de la sistematización, la cual facilita la clasificación y análisis, asimismo, presenta una alta objetividad y confiabilidad. Su desventaja es la falta de flexibilidad que conlleva la falta de adaptación al sujeto que se entrevista y una menor profundidad en el análisis.'
      ),
      h3('semiestructuradas', 'Entrevistas semiestructuradas'),
      p(
        'Presentan un grado mayor de flexibilidad que las estructuradas, debido a que parten de preguntas planeadas, que pueden ajustarse a los entrevistados. Su ventaja es la posibilidad de adaptarse a los sujetos con enormes posibilidades para motivar al interlocutor, aclarar términos, identificar ambigüedades y reducir formalismos.'
      ),
      h3('no-estructuradas', 'Entrevistas no estructuradas'),
      p(
        'Son más informales, más flexibles y se planean de manera tal, que pueden adaptarse a los sujetos y a las condiciones. Los sujetos tienen la libertad de ir más allá de las preguntas y pueden desviarse del plan original. Su desventaja es que puede presentar lagunas de la información necesaria en la investigación.'
      ),
      callout('know-more', 'Para saber más', [
        p('En el siguiente enlace, podrá encontrar más información sobre lo ¿Qué es una entrevista? Todo lo que debes saber al respecto:'),
        p('https://www.questionpro.com/blog/es/tecnicas-de-recoleccion-de-datos-entrevista/'),
      ]),
    ]
  ),

  'modulo-5/5-2-comunicacion-habitual-con-los-medios-de-comunicaci/5-2-6-la-comunicacion-segun-los-distintos-medios':
    page(
      [
        { id: 'medios', title: 'La comunicación según los distintos medios' },
        { id: 'prensa', title: 'Prensa escrita' },
        { id: 'audiovisuales', title: 'Medios audiovisuales' },
        { id: 'internet', title: 'Internet' },
      ],
      [
        h2('medios', '5.2.6 La comunicación según los distintos medios'),
        p(
          'La comunicación es un proceso que consiste en la transmisión e intercambio de mensajes entre un emisor y un receptor. En este proceso, además del emisor y receptor, participan diferentes elementos: el código, que es el lenguaje empleado, la retroalimentación o feedback, que supone la respuesta hacia el primer mensaje.'
        ),
        h3('prensa', 'Prensa escrita'),
        p(
          'La prensa escrita es el conjunto de publicaciones impresas a papel, destinada principalmente a difundir información o noticias, se diferencian en función de su periodicidad de salidas, tal y como define etimológicamente. La prensa escrita puede ser periódica o diaria.'
        ),
        h3('audiovisuales', 'Medios audiovisuales'),
        p(
          'Los medios audiovisuales son reconocidos como aquellos medios de comunicación social que tienen que ver directamente con la imagen, como el audio y la fotografía. Medios didácticos que con imágenes y grabaciones difunden mensajes específicos.'
        ),
        h3('internet', 'Internet'),
        p(
          'Internet es una red de conexión informática disponible a nivel global que sirve para compartir información entre personas. Internet como medio de comunicación digital tiene la utilidad de compartir información escrita, información televisiva, vídeos y audios en tiempo real. Mantener la conexión entre dos o más personas, aunque no se encuentren en el mismo país. Difundir noticias de utilidad y de último momento.'
        ),
        quiz(
          'Repase lo aprendido — Verdadero o falso',
          'Las entrevistas no estructuradas presentan un grado mayor de flexibilidad que las estructuradas, debido a que parten de preguntas planeadas, que pueden ajustarse a los entrevistados. Su ventaja es la posibilidad de adaptarse a los sujetos con enormes posibilidades para motivar al interlocutor, aclarar términos, identificar ambigüedades y reducir formalismos.',
          ['a. Verdadero', 'b. Falso'],
          'b. Falso'
        ),
      ]
    ),
};

// --- MÓDULO 6 ---
const m6 = {
  'modulo-6': page(
    [{ id: 'intro', title: 'Introducción' }, { id: 'mapa', title: 'Mapa conceptual' }, { id: 'puntos-clave', title: 'Puntos clave' }],
    [
      h2('intro', 'Introducción'),
      p(
        'Seguridad y protocolo, binomio inseparable. Las razones para ello son las siguientes, las características de las autoridades y personalidades obligan a adoptar medidas de seguridad, el interés de determinadas personas y grupos por aprovechar para hacer rei funcional o estructural del acontecimiento, que obliga a prevenir contingencias que puedan ocurrir: funcionales, urgencias y accidentes.'
      ),
      p(
        'La planificación de las acciones de protección busca la seguridad integrada. Esta se logra formulando hipótesis peligrosas, para detectar y controlar riesgos y prevenirlos. En acontecimientos con presencia masiva de invitados son muy importantes controles de acceso suficientes para evitar las filas interminables de personas, que afectan de manera importante a la estética del acto, el desarrollo secuencial y al orden, creando múltiples protestas y quejas.'
      ),
      p(
        'Durante el desarrollo del acto, todos los servicios serán activados. El documento base, que nos facilita el conocimiento de la emisión y las responsabilidades de todo el personal de apoyo, será el cronograma. El cronograma determina la secuencia cronológica de todas las acciones a desarrollar y a quien compete la responsabilidad de su correcto desarrollo. Debe quedar muy claro que la seguridad consiste en no dejar que nada dependa de la buena o la mala suerte, y por ello la coordinación y la colaboración de todos los servicios es esencial.'
      ),
      p(
        'El protocolo, como elemento rector de los actos, debe buscar la eficacia expresiva, que haga realidad, desde el punto de vista de la comunicación, el orden y la estética. Por otro lado, las nuevas tecnologías están cambiando la forma de comunicarse de muchas personas. El encuentro cara a cara, de antaño está dejando paso a la comunicación por medio de software (programas) y hardware (teléfonos, tabletas, ordenadores). La acercan a los que están más lejos, pero nos alejan de quienes nos rodean. Pero en este caso se verá cómo funciona la ciberseguridad y sus aspectos más importantes.'
      ),
      callout('intro', 'Mapa conceptual de la unidad', [
        p(
          'Capítulo 6: La seguridad y el protocolo y las nuevas tecnologías en el protocolo. La seguridad y el protocolo: La importancia del dispositivo de seguridad, Diferenciación entre prevención y emergencia, El personal cualificado para el dispositivo de seguridad, La prevención de riesgos laborales. Las nuevas tecnologías en el protocolo.'
        ),
      ]),
      callout('key-points', 'Puntos clave', [
        p(
          'Tanto la seguridad como el protocolo intentan contrarrestar cualquier inconveniente que lo perjudique. La diferencia entre seguridad y protocolo se verá más detalladamente en este capítulo.'
        ),
        p(
          'La importancia del dispositivo de seguridad: a veces, cuando se diseña un evento y se prepara la pre-producción del mismo el gestor del evento debe tener en cuenta la seguridad.'
        ),
        p(
          'Diferenciación entre prevención y emergencia: cualquier empresario debe contar con los recursos y la capacitación necesaria para hacer frente a una situación que pueda poner en riesgo a sus trabajadores. Es por esto que dentro de un Plan de Prevención de Riesgos Laborales hay que desarrollar un Plan de emergencia y evacuación para cumplir con la legislación al respecto y garantizar la salud y seguridad de los trabajadores en cada momento.'
        ),
        p(
          'Organismos especializados en el ámbito de la ciberseguridad: Agencia española de protección de datos, Centro de criptología nacional, Grupo de delitos telemáticos de la guardia civil.'
        ),
      ]),
    ]
  ),

  'modulo-6/6-1-la-seguridad-y-el-protocolo': page(
    [{ id: 'seguridad', title: 'La seguridad y el protocolo' }],
    [
      h2('seguridad', '1. La seguridad y el protocolo'),
      p(
        'Tanto la seguridad como el protocolo intentan contrarrestar cualquier inconveniente que lo perjudique. La diferencia entre seguridad y protocolo es:'
      ),
      p(
        'El Protocolo presenta solucionar problemas de normalización y formalización de tal manera que permita la realización de un acto ordenadamente, y atribuyendo a cuantas personas y organizaciones tomen parte activa en él, los honores que les corresponden, con objeto de proyectar la imagen adecuada.'
      ),
      p(
        'La Seguridad presenta solucionar riesgos y evitar vulnerabilidades contra la estabilidad y el desarrollo del acto, las personas, los recursos e infraestructuras empleadas, y la información que se genera y utiliza; permitiendo obtener un buen grado de probabilidad de que el objeto primordial de la actividad a desarrollar, se consiga a pesar de las circunstancias que puedan interferirlo.'
      ),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrarás en enlace en el cual podrás obtener más información sobre la seguridad y el protocolo:'),
        p('https://cronicaseguridad.com/2019/10/01/protocolo-y-seguridad-convergencia-o-conflicto/'),
      ]),
    ]
  ),

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-1-la-importancia-del-dispositivo-de-seguridad': page(
    [{ id: 'dispositivo', title: 'La importancia del dispositivo de seguridad' }],
    [
      h2('dispositivo', '6.1.1 La importancia del dispositivo de seguridad'),
      p(
        'A veces, cuando se diseña un evento y se prepara la pre-producción del mismo el gestor del evento debe tener en cuenta la seguridad. Aunque no se esté hablando del equipo de seguridad de grandes producciones o eventos que es, las previsiones que hay que hacer en cualquier acto salen de emergencia. Se hace referencia a otras facetas que se encomiendan a profesionales de la seguridad como acotación de espacios concretos, control de acceso en determinados actos, reserva de lugares para descenso de coches de autoridades e invitados especiales, control de circulación de vehículos dentro de un recinto privado o cerrado para ordenamiento de su estacionamiento, labores de custodia de premios u otros objetos de valor que está previsto se desarrolle con orden.'
      ),
      p(
        'En este sentido, la seguridad siempre es un factor relevante, de la misma manera que son los soportes gráficos y equipamientos audiovisuales, luminotécnicos, de ornato y decorativos, de logística y tramoya, del personal auxiliar.'
      ),
    ]
  ),

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-2-diferenciacion-entre-prevencion-y-emergencia': page(
    [
      { id: 'prevencion-emergencia', title: 'Diferenciación entre prevención y emergencia' },
      { id: 'plan-emergencia', title: 'Plan de emergencia' },
      { id: 'plan-evacuacion', title: 'Plan de evacuación' },
    ],
    [
      h2('prevencion-emergencia', '6.1.2 Diferenciación entre prevención y emergencia'),
      p(
        'Cualquier empresario debe contar con los recursos y la capacitación necesaria para hacer frente a una situación que pueda poner en riesgo a sus trabajadores. Es por esto que dentro de un Plan de Prevención de Riesgos Laborales hay que desarrollar un Plan de emergencia y evacuación para cumplir con la legislación al respecto y garantizar la salud y seguridad de los trabajadores en cada momento.'
      ),
      p(
        'Un plan de emergencia es un documento en el que se recoge el conjunto de medidas de protección y prevención ya previstas que tienen la finalidad de evitar accidentes en el entorno laboral. En él se involucran todos los directivos y empleados de la empresa, ya que debe tratarse de una serie de acciones coordinadas para reducir costes humanos o materiales antes, durante y después de una emergencia.'
      ),
      p(
        'El plan de emergencia deriva del artículo 20 de la Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales. En este artículo de Medidas Urgentes se especifica que el empresario responsable analizará las situaciones de emergencia que puedan presentarse en su entorno laboral y adoptará las medidas necesarias en respecto a la lucha contra incendios, evacuación de los trabajadores y en materia de primeros auxilios.'
      ),
      p(
        'Para ello, los trabajadores deberán contar con la formación necesaria y disponer del material adecuado para actuar de manera organizada y eficaz ante estas situaciones. Asimismo, el empresario tendrá que comprobar periódicamente el correcto funcionamiento del plan de emergencia.'
      ),
      p('Para actuar con eficacia, en cualquier plan de emergencias es conveniente concretar los siguientes apartados:'),
      list([
        'Identificar y analizar las amenazas y los tipos de situaciones graves que pueden afectar a la empresa.',
        'Analizar la probabilidad de que una amenaza específica provoque una situación de emergencia.',
        'Definir los recursos con los que debe contar la empresa para evitar y atender una emergencia.',
        'Designar a las personas encargadas de actuar y organizar planes periódicos de formación de los trabajadores.',
        'Grupos de apoyo para la coordinación de la evacuación, salvamento y rescate de personas.',
      ]),
      h3('plan-evacuacion', 'Plan de evacuación'),
      p(
        'En toda situación de emergencias se debe prever, a su vez, con un plan de evacuación, que debe pautar el procedimiento a seguir para que las personas protejan su vida ante una emergencia mediante su evacuación. Este plan también es un procedimiento que deben conocer todas las personas pertenecientes a la empresa, incluyendo a sus visitantes, quienes, mediante la adecuada señalización, deben distinguir claramente las entradas y salidas de emergencia.'
      ),
      p(
        'Prevención: Es el conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo. Se entiende como riesgo laboral la posibilidad de que un trabajador sufra un determinado daño derivado del trabajo.'
      ),
      callout('remember', 'Recuerde', [
        p('Apartados de plan de emergencia: Identificar y analizar las amenazas, Analizar probabilidad de amenazas, Definir recursos, Designar a las personas encargadas, Grupos de apoyo.'),
      ]),
      quiz(
        'Repase lo aprendido — Verdadero o falso',
        'La prevención es el conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo.',
        ['a. Verdadero', 'b. Falso'],
        'a. Verdadero'
      ),
    ]
  ),

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-3-el-personal-cualificado-para-el-dispositivo-de-seg': page(
    [
      { id: 'personal', title: 'El personal cualificado' },
      { id: 'identificacion', title: 'Identificación' },
      { id: 'autorizacion', title: 'Autorización' },
      { id: 'registro', title: 'Registro' },
      { id: 'acreditacion', title: 'Acreditación' },
    ],
    [
      h2('personal', '6.1.3 El personal cualificado para el dispositivo de seguridad'),
      p(slice(text, B.c613, B.c614)),
      callout('remember', 'Recuerde', [
        p('Funciones del vigilante de seguridad: Identificar, Autorizar, Registrar, Acreditar.'),
      ]),
    ]
  ),

  'modulo-6/6-1-la-seguridad-y-el-protocolo/6-1-4-la-prevencion-de-riesgos-laborales-para-el-persona': page(
    [
      { id: 'prl', title: 'Prevención de riesgos laborales' },
      { id: 'seguridad', title: 'Seguridad' },
      { id: 'salud', title: 'Salud laboral' },
      { id: 'ergonomia', title: 'Ergonomía' },
      { id: 'psicosociologia', title: 'Psicología / psicosociología' },
      { id: 'epi', title: 'Equipos de protección individual' },
    ],
    [
      h2('prl', '6.1.4 La prevención de riesgos laborales para el personal de protocolo, comunicación y seguridad. Nociones básicas'),
      p(
        'La prevención de riesgos en el trabajo constituye la línea de acción en un medio ambiente ocupacional adecuado, con condiciones justas, donde los trabajadores puedan desarrollar una actividad con dignidad y donde sea posible su participación para la mejora de las condiciones de seguridad y salud.'
      ),
      p(
        'La forma óptima de prevenir es usar una combinación de todas las medidas preventivas, no solo Equipos de Protección Individual (EPI). La aplicación de una combinación de medidas de control puede proporcionar un grado adicional de protección.'
      ),
      p(
        'La información sobre los EPI, elaborada con el Instituto Nacional de Seguridad y Salud en el Trabajo, se recoge en el Anexo II.'
      ),
      p('Las nociones básicas de prevención de Riesgo Laboral consta de cuatro especialidades:'),
      list([
        'Seguridad.',
        'Higiene Industrial.',
        'Ergonomía y Psicosociología.',
        'Plan de Vigilancia de la Salud.',
        'Reconocimientos Médicos Específicos según los riesgos asociados al puesto de trabajo.',
      ]),
      p(
        'Evaluación de Riesgos: Es un informe, realizado por un Técnico de Prevención en el que se evalúa la probabilidad de que se materialice un daño laboral en cada puesto de trabajo. Incluirá informes sobre riesgos Ergonómicos Pantalla Visualización de Datos, tareas repetitivas, manipulación de cargas Seguridad.'
      ),
      p('Se debe realizar una nueva evaluación de riesgos en los siguientes casos:'),
      list([
        'Cambio en las condiciones de trabajo nuevos equipos, reubicación de puesto de embarazo, periodo de lactancia, discapacitado físico, alergia.',
      ]),
      p(
        'Medidas de Emergencia: Es un Informe en el que se organiza un Plan de Evacuación de las instalaciones en caso de emergencia. Se designará a una serie de trabajadores responsables. Se realizará una simulación y te informarán de lo que tienes que hacer ante estas situaciones.'
      ),
      p(
        'Investigación de Accidentes: Los Técnicos de Prevención investigan todos los accidentes producidos con el objeto de averiguar las causas y evitar que se vuelvan a producir.'
      ),
      h3('epi', 'Equipos de Protección Individual (EPI´s)'),
      p(
        'EPI es cualquier equipo que cumpla los requisitos como tal, destinado a ser llevado por el trabajador para que le proteja de uno o varios riesgos que puedan amenazar su seguridad o su salud. Ejemplos de EPI´s: Gafas, Mascarillas, Guantes, Mandiles contra Rayos X, Botas, Cascos, Chaquetas, Etc...'
      ),
      p(
        'Como trabajador los utilizarás y cuidarás correctamente, siguiendo las instrucciones de uso del fabricante.'
      ),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrarás un enlace en el cual podrás obtener más información sobre los EPI´s:'),
        p('https://www.insst.es/materias/equipos/epi'),
      ]),
      quiz(
        'Repase lo aprendido',
        '¿Cuáles son las nociones básicas del riesgo laboral?',
        [
          'a. Psicología, seguridad, salud laboral y ergonomía.',
          'b. Ciberseguridad, conocimiento de la empresa, jerarquía de valores.',
          'c. Cronograma, hoja de registro y prevención laboral.',
        ],
        'a. Psicología, seguridad, salud laboral y ergonomía.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo': page(
    [{ id: 'tecnologias', title: 'Las nuevas tecnologías en el protocolo' }],
    [
      h2('tecnologias', '2. Las nuevas tecnologías en el protocolo'),
      p(
        'Nos encontramos a comienzos del siglo XXI, vivimos en una era tecnológica llena de innovación, oportunidades, mejoras y peligros. Es cierto que la tecnología nos abre infinidad de caminos, caminos que tenemos que descubrir a base de ensayo y error, no hay mayor aprendizaje que aprender de los errores.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-1-tecnologia-aplicada-al-protocolo': page(
    [{ id: 'tecnologia', title: 'Tecnología aplicada al protocolo' }],
    [
      h2('tecnologia', '6.2.1 Tecnología aplicada al protocolo'),
      p(
        'La tecnología forma parte de nuestras vidas. Desde el momento que nacemos y nuestros familiares mandan una foto de un bebé a través de un dispositivo ya estamos poniendo información personal a disposición del mundo.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-2-ciberseguridad-basica': page(
    [{ id: 'ciberseguridad', title: 'Ciberseguridad básica' }],
    [
      h2('ciberseguridad', '6.2.2 Ciberseguridad básica'),
      p(
        'La ciberseguridad es la práctica de defender los ordenadores, los servidores, los dispositivos móviles, los sistemas electrónicos, las redes y los datos de ataques maliciosos.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-3-proteccion-de-datos-e-informacion': page(
    [{ id: 'proteccion-datos', title: 'Protección de datos e información' }],
    [
      h2('proteccion-datos', '6.2.3 Protección de datos e información'),
      p(
        'La seguridad de la información protege la integridad y la privacidad de los datos, tanto en el almacenamiento como en el tránsito.'
      ),
      p(
        'Para evitar en la medida de lo posible la ciberdelincuencia solo es necesario seguir una serie de pautas muy básicas y sencillas pero efectivas para ponerse lo muy difícil a los ladrones de datos.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-4-riesgos-tecnologicos': page(
    [
      { id: 'riesgos', title: 'Riesgos tecnológicos' },
      { id: 'phishing', title: 'Phishing' },
      { id: 'malware', title: 'Malware' },
      { id: 'ransomware', title: 'Ransomware' },
    ],
    [
      h2('riesgos', '6.2.4 Riesgos tecnológicos'),
      p(
        'Dentro de las nuevas tecnologías se encuentra el protocolo de ciberseguridad. El aumento de los ataques se atribuye al incremento de los puntos de acceso de más riesgo y a la falta de atención a la seguridad y la protección de datos.'
      ),
      list([
        'Phishing',
        'Malware',
        'Ransomware',
      ]),
      p(
        'Phishing, malware, ransomware son nuevos conceptos con los cuales, desgraciadamente, estamos cada vez más familiarizados. Ante esta situación, se lanza un proyecto para concienciar, formar y asesorar a las pymes y personas autónomas en el mundo de la Ciberseguridad.'
      ),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-5-organismos-especializados': page(
    [
      { id: 'organismos', title: 'Organismos especializados' },
      { id: 'aepd', title: 'Agencia Española de Protección de Datos' },
      { id: 'ccn', title: 'Centro de Criptología Nacional' },
      { id: 'gdt', title: 'Grupo de Delitos Telemáticos de la Guardia Civil' },
    ],
    [
      h2('organismos', '6.2.5 Organismos especializados'),
      p('En nuestro país tenemos organismos especializados en este ámbito.'),
      list([
        'La agencia española de protección de datos.',
        'El centro de criptología nacional.',
        'El grupo de delitos telemáticos de la guardia civil.',
      ]),
    ]
  ),

  'modulo-6/6-2-las-nuevas-tecnologias-en-el-protocolo/6-2-6-protocolo-de-ciberseguridad': page(
    [
      { id: 'protocolo-ciber', title: 'Protocolo de ciberseguridad' },
      { id: 'analisis', title: 'Análisis de herramientas' },
      { id: 'diagnostico', title: 'Diagnóstico de seguridad' },
      { id: 'formacion', title: 'Formación interna' },
      { id: 'atencion', title: 'Servicio de atención continuada' },
    ],
    [
      h2('protocolo-ciber', '6.2.6 Protocolo de ciberseguridad'),
      p('En qué consiste el servicio de Protocolo de Ciberseguridad:'),
      list([
        'Visita a la empresa, análisis de las herramientas y del uso de las tecnologías susceptibles de ataques.',
        'Emisión de un informe de diagnóstico de seguridad en Internet, y propuestas con las soluciones más adecuadas.',
        'Formación de los equipos internos de la empresa. Con una exposición clara, entendedora y entretenida, nos introduciremos en el mundo de la ciberseguridad y, a partir de casos prácticos, conoceremos las vulnerabilidades a las que están sometidas las empresas y, lo que es más importante, descubriremos cómo podemos y tenemos que protegernos. Entregable final con las conclusiones y acciones sugeridas.',
        'Servicio de atención continuada para solucionar consultas.',
      ], true),
      callout('know-more', 'Para saber más', [
        p('A continuación, encontrará un enlace en el cual podrá obtener más información sobre las nuevas tecnologías en el protocolo:'),
        p('https://telademoda.com/otras/protocolo/protocolo-el-correcto-uso-de-las-nuevas-tecnologias/'),
      ]),
      callout('remember', 'Recuerde', [
        p('Organismos especializados en el ámbito de la ciberseguridad: Agencia española de protección de datos, Centro de criptología nacional, Grupo de delitos telemáticos de la guardia civil.'),
      ]),
    ]
  ),
};

writeModulo('modulo-4.ts', 'modulo4Content', m4);
writeModulo('modulo-5.ts', 'modulo5Content', m5);
writeModulo('modulo-6.ts', 'modulo6Content', m6);

console.log('Written:', Object.keys(m4).length, Object.keys(m5).length, Object.keys(m6).length, 'nodes');
