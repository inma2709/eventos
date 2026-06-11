import type { LibroBlancoSectionContent } from '../../types/libro-blanco-content';
import { leccionContent } from './content-leccion';
import { puntoCeroMeta } from './tree';

const HUB_CONTENT: LibroBlancoSectionContent = {
  toc: [
    { id: 'introduccion', title: 'Presentación de la lección' },
    { id: 'objetivos', title: 'Objetivos de aprendizaje' },
    { id: 'estructura', title: 'Estructura del tema' },
    { id: 'como-estudiar', title: 'Cómo estudiar este punto' },
  ],
  introduction:
    'Bienvenidos al Punto Cero del manual de Organización de Eventos. Antes de adentrarnos en la planificación, el protocolo o la gestión operativa, necesitamos responder a una pregunta aparentemente sencilla que, en realidad, condiciona todo el trabajo profesional del sector: ¿qué es un evento? Esta lección constituye la puerta de entrada al mundo de los eventos y está diseñada para alumnado de nivel universitario o de formación profesional superior que se acerca al sector por primera vez o que desea consolidar una base conceptual sólida antes de pasar a contenidos más especializados.',
  development: [
    'Si observamos nuestra vida cotidiana con atención, descubriremos que los eventos nos rodean de forma constante. Celebramos bodas, asistimos a congresos, disfrutamos de festivales, visitamos ferias comerciales, participamos en carreras solidarias o presenciamos inauguraciones oficiales. Todos estos encuentros comparten algo más profundo que la mera coincidencia de personas en un lugar: responden a una intención, persiguen un objetivo y generan una experiencia que deja huella en quienes participan. Comprender esa lógica es el primer paso para dejar de ver los eventos como simples celebraciones aisladas y empezar a analizarlos como herramientas profesionales de comunicación, relación y transformación social.',
    'A lo largo de esta lección recorreremos diez bloques progresivos. Comenzaremos situando el evento en su contexto social y económico; después definiremos qué lo distingue de otras actividades; analizaremos sus características, tipologías y elementos constitutivos; estudiaremos sus fases de vida; aprenderemos a difundir un evento con redes sociales y herramientas digitales; y, finalmente, pondremos todo ese conocimiento en práctica mediante casos reales, una actividad guiada de observación y una investigación profesional que convertirá a cada estudiante en analista crítico de eventos existentes.',
    'El enfoque pedagógico de este Punto Cero es deliberadamente narrativo y aplicado. No se trata de memorizar definiciones aisladas, sino de desarrollar una mirada profesional capaz de identificar objetivos, públicos, recursos, riesgos y oportunidades de mejora en cualquier evento que observemos. Al finalizar, el alumnado estará preparado para abordar el resto del manual con una comprensión clara de qué es lo que organizamos, para quién lo hacemos y por qué importa hacerlo bien.',
  ],
  keyConcepts: [
    {
      term: 'Evento',
      definition:
        'Acción planificada que se desarrolla en un espacio y tiempo determinados, dirigida a un público concreto y diseñada para generar una experiencia con objetivos definidos.',
    },
    {
      term: 'Análisis profesional',
      definition:
        'Capacidad de observar un evento real e identificar sus componentes organizativos, comunicativos y estratégicos más allá de la experiencia superficial del asistente.',
    },
  ],
  keyIdeas: [
    'Los eventos son herramientas de comunicación que empresas, instituciones, asociaciones y la sociedad utilizan para relacionarse, informar, celebrar o transformar.',
    'Todo evento, independientemente de su escala o tipología, combina planificación, recursos, público objetivo y experiencia.',
    'Analizar eventos reales es la mejor forma de aprender organización: la teoría cobra sentido cuando la contrastamos con la práctica.',
    'Esta lección prepara el terreno para todo el manual: sin una definición clara de evento, el resto de los contenidos carece de fundamento.',
  ],
  practicalTips: [
    'Lee la lección en orden numérico: cada apartado construye sobre el anterior.',
    'Toma notas mientras avanzas, especialmente en los casos prácticos y la actividad guiada.',
    'Reserva tiempo suficiente para la práctica principal del apartado 10: es el ejercicio integrador del Punto Cero.',
  ],
  remember: [
    'El Punto Cero es independiente del manual principal, pero complementa y prepara su estudio.',
    'La lectura recomendada sigue la numeración del índice lateral y la navegación anterior/siguiente.',
  ],
  summary: [
    'Lección introductoria completa sobre qué es un evento, sus tipologías, características y análisis profesional.',
    'Diez apartados progresivos con casos reales, difusión digital, actividad guiada y práctica de investigación.',
    'Diseñada para nivel universitario con enfoque narrativo, riguroso y aplicado.',
  ],
};

export const puntoCeroContent: Record<string, LibroBlancoSectionContent> = {
  [puntoCeroMeta.basePath]: HUB_CONTENT,
  ...leccionContent,
};

export function getPuntoCeroContent(path: string): LibroBlancoSectionContent | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  const direct = puntoCeroContent[normalized];
  if (direct) return direct;

  const slug = normalized.split('/').pop();
  if (!slug) return undefined;

  for (const [key, value] of Object.entries(puntoCeroContent)) {
    if (key.endsWith(`/${slug}`)) return value;
  }

  return undefined;
}
