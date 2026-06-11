/** Árbol del Punto Cero — Introducción al mundo de los eventos */

export type ExtraNode = {
  n: string;
  title: string;
  slug: string;
  children?: ExtraNode[];
};

const BASE = 'manual-complementario/punto-cero';

export const puntoCeroMeta = {
  id: 'punto-cero',
  number: 'P0',
  title: 'Punto Cero – ¿Qué es un evento? Tipologías, características y análisis profesional de eventos reales',
  subtitle: 'Introducción general al mundo de los eventos',
  authors: 'Manual de Organización de Eventos',
  description:
    'Lección introductoria de nivel universitario que define el evento desde una perspectiva profesional, presenta sus tipologías, características y elementos esenciales, y prepara al alumnado para analizar eventos reales con criterio crítico.',
  basePath: BASE,
};

export const puntoCeroTree: ExtraNode[] = [
  {
    n: '1',
    title: '¿Qué es un evento? Tipologías, características y análisis profesional de eventos reales',
    slug: 'leccion',
    children: [
      { n: '1', title: 'Introducción', slug: '1-introduccion' },
      { n: '2', title: '¿Qué es un evento?', slug: '2-que-es-un-evento' },
      { n: '3', title: 'Características fundamentales de un evento', slug: '3-caracteristicas-fundamentales' },
      { n: '4', title: 'Clasificación de los eventos', slug: '4-clasificacion-de-los-eventos' },
      { n: '5', title: 'Elementos que encontramos en cualquier evento', slug: '5-elementos-de-cualquier-evento' },
      { n: '6', title: 'Fases de un evento', slug: '6-fases-de-un-evento' },
      {
        n: '7',
        title: 'Difusión de un evento: promoción y estrategia digital desde cero',
        slug: 'difusion-de-un-evento',
      },
      {
        n: '7.1',
        title: 'Caso práctico: carrera solidaria (difusión)',
        slug: 'difusion-caso-practico-carrera-solidaria',
      },
      {
        n: '7.2',
        title: 'Actividad práctica: Diseña la campaña de promoción de tu evento',
        slug: 'difusion-actividad-practica-campana',
      },
      {
        n: '7.3',
        title: 'Proyecto final: Lanzamiento de una campaña real de difusión',
        slug: 'difusion-proyecto-final',
      },
      { n: '8', title: 'Casos prácticos comentados', slug: '7-casos-practicos-comentados' },
      { n: '9', title: 'Actividad guiada: Aprendiendo a observar eventos como un profesional', slug: '8-actividad-guiada' },
      {
        n: '10',
        title: 'Práctica principal: Investigación y análisis de eventos reales',
        slug: '9-practica-principal',
      },
    ],
  },
];
