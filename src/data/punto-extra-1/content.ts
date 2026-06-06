import type { PuntoExtraSectionContent } from '../../types/punto-extra-content';
import { cap1Content } from './content-cap1';
import { cap2aContent } from './content-cap2a';
import { cap2bContent } from './content-cap2b';
import { puntoExtra1Meta } from './tree';

const HUB_CONTENT: PuntoExtraSectionContent = {
  toc: [
    { id: 'presentacion', title: 'Presentación' },
    { id: 'estructura', title: 'Estructura del manual' },
    { id: 'como-estudiar', title: 'Cómo estudiar este complemento' },
  ],
  introduction:
    '«El ABC en la Organización de Eventos» (Carmen Cuadrado Esclapez y Ruth Rodríguez Cuadrado) es una obra de referencia sobre fundamentos teóricos y prácticos del sector. Esta versión web resume el contenido conservando la estructura íntegra del índice y todas las ideas fundamentales.',
  development: [
    'El manual complementario está pensado para estudiar el libro sin necesidad de abrir el PDF: condensa explicaciones redundantes pero mantiene conceptos, procesos, metodologías y recomendaciones profesionales.',
    'Consta de dos capítulos: Fundamentos teóricos (mercado de eventos, perfil del organizador, organismos del sector) y Fundamentos prácticos (PCI, briefing, fases, protocolo, tipologías, actos oficiales, seguridad y caso práctico).',
    'Cada apartado incluye introducción, desarrollo resumido, conceptos clave, ideas importantes, recomendaciones prácticas, bloques «Qué debes recordar» y resumen final.',
  ],
  keyConcepts: [
    {
      term: 'Manual complementario',
      definition: 'Versión didáctica independiente del manual principal del curso, sin modificar su contenido.',
    },
    {
      term: 'Reducción inteligente',
      definition: 'Menos volumen de texto, mismo conocimiento esencial: aproximadamente el 35–50 % del libro original.',
    },
  ],
  keyIdeas: [
    'Estructura idéntica al índice del libro impreso.',
    'Enfoque de estudio: leer capítulo a capítulo siguiendo la navegación anterior/siguiente.',
    'Independiente del manual principal de Organización de Eventos y Protocolo.',
  ],
  practicalTips: [
    'Usa el índice lateral para saltar entre apartados.',
    'Revisa siempre el bloque «Qué debes recordar» antes de pasar al siguiente tema.',
    'Consulta los conceptos clave como glosario rápido de cada sección.',
  ],
  remember: [
    'Este Punto Extra 1 no sustituye al manual principal: lo complementa.',
    'El orden de lectura recomendado sigue la numeración del libro.',
  ],
  summary: [
    'Manual resumido de «El ABC en la Organización de Eventos» con 2 capítulos y todos los apartados del índice original.',
    'Diseñado para estudio autónomo con navegación web completa.',
  ],
};

export const puntoExtra1Content: Record<string, PuntoExtraSectionContent> = {
  [puntoExtra1Meta.basePath]: HUB_CONTENT,
  ...cap1Content,
  ...cap2aContent,
  ...cap2bContent,
};

/** Resuelve contenido por ruta completa del árbol o por slug final (claves planas en los datos). */
export function getPuntoExtra1Content(path: string): PuntoExtraSectionContent | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  const direct = puntoExtra1Content[normalized];
  if (direct) return direct;

  const slug = normalized.split('/').pop();
  if (!slug) return undefined;

  for (const [key, value] of Object.entries(puntoExtra1Content)) {
    if (key.endsWith(`/${slug}`)) return value;
  }

  return undefined;
}
