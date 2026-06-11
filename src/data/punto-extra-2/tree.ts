/** Árbol del Punto Extra 2 — Libro Blanco de las Bodas (Carles Torrecilla / Bodas.net) */

export type ExtraNode = {
  n: string;
  title: string;
  slug: string;
  children?: ExtraNode[];
};

const BASE = 'manual-complementario/punto-extra-2';

export const puntoExtra2Meta = {
  id: 'punto-extra-2',
  number: 'PE2',
  title: 'Punto Extra 2 – Libro Blanco de las Bodas',
  subtitle: 'Estudio 360º del sector nupcial — guía web resumida',
  authors: 'Carles Torrecilla · Bodas.net · ESADE · Google Marketing Solutions',
  description:
    'Síntesis didáctica del «Libro Imprescindible de las Bodas»: tendencias, datos, perfiles, fases de la boda y visión del sector profesional. Basado en 15.775 cuestionarios válidos.',
  basePath: BASE,
  sourceEdition: 'Segunda edición, abril 2019',
};

export const puntoExtra2Tree: ExtraNode[] = [
  {
    n: '0',
    title: 'Presentación del estudio',
    slug: 'presentacion',
    children: [
      { n: '0.1', title: 'Editorial', slug: 'editorial' },
      { n: '0.2', title: 'Introducción', slug: 'introduccion' },
      { n: '0.3', title: 'Metodología', slug: 'metodologia' },
    ],
  },
  {
    n: 'TM',
    title: 'Tendencia del mercado',
    slug: 'tendencia-del-mercado',
    children: [
      { n: 'TM.1', title: 'Tendencia', slug: 'tendencia' },
      { n: 'TM.2', title: 'Crecimiento', slug: 'crecimiento' },
      { n: 'TM.3', title: 'Dispositivos de búsqueda', slug: 'dispositivos-de-busqueda' },
    ],
  },
  {
    n: '1',
    title: 'Capítulo 1. Perfil general',
    slug: 'capitulo-1-perfil-general',
    children: [
      { n: '1.1', title: 'Edad', slug: 'edad' },
      { n: '1.2', title: 'Hijos', slug: 'hijos' },
      { n: '1.3', title: 'Años de noviazgo', slug: 'anos-de-noviazgo' },
    ],
  },
  {
    n: '2',
    title: 'Capítulo 2. Antes de la boda',
    slug: 'capitulo-2-antes-de-la-boda',
    children: [
      { n: '2.1', title: 'El compromiso', slug: 'el-compromiso' },
      { n: '2.2', title: 'Motivaciones', slug: 'motivaciones' },
      { n: '2.3', title: 'Preparación', slug: 'preparacion' },
      { n: '2.4', title: 'Contratos prematrimoniales', slug: 'contratos-prematrimoniales' },
      { n: '2.5', title: 'Búsqueda de información', slug: 'busqueda-de-informacion' },
      { n: '2.6', title: 'Búsqueda de servicios', slug: 'busqueda-de-servicios' },
      { n: '2.7', title: 'Decisiones', slug: 'decisiones' },
      { n: '2.8', title: 'Estrés preboda', slug: 'estres-preboda' },
      { n: '2.9', title: 'Wedding planner', slug: 'wedding-planner' },
      { n: '2.10', title: 'Horario', slug: 'horario' },
      { n: '2.11', title: 'Fechas', slug: 'fechas' },
      { n: '2.12', title: 'El lugar de la boda', slug: 'el-lugar-de-la-boda' },
      { n: '2.13', title: 'Descubrimiento del lugar', slug: 'descubrimiento-del-lugar' },
      { n: '2.14', title: 'Elección de la ubicación', slug: 'eleccion-de-la-ubicacion' },
      { n: '2.15', title: 'Claves del lugar', slug: 'claves-del-lugar' },
      { n: '2.16', title: 'Criterios de descarte', slug: 'criterios-de-descarte' },
      { n: '2.17', title: 'Funcionamiento del sitio', slug: 'funcionamiento-del-sitio' },
      { n: '2.18', title: 'Los invitados', slug: 'los-invitados' },
      { n: '2.19', title: 'Invitados por zonas', slug: 'invitados-por-zonas' },
      { n: '2.20', title: 'Coste por invitado', slug: 'coste-por-invitado' },
      { n: '2.21', title: 'Elección del menú', slug: 'eleccion-del-menu' },
      { n: '2.22', title: 'Banquete', slug: 'banquete' },
      { n: '2.23', title: 'Invitaciones', slug: 'invitaciones' },
      { n: '2.24', title: 'Regalos', slug: 'regalos' },
      { n: '2.25', title: 'Despedida de soltero', slug: 'despedida-de-soltero' },
    ],
  },
  {
    n: '3',
    title: 'Capítulo 3. Durante la boda',
    slug: 'capitulo-3-durante-la-boda',
    children: [
      { n: '3.1', title: 'Ceremonia', slug: 'ceremonia' },
      { n: '3.2', title: 'Alianzas', slug: 'alianzas' },
      { n: '3.3', title: 'Traje de novio', slug: 'traje-de-novio' },
      { n: '3.4', title: 'El vestido de novia', slug: 'el-vestido-de-novia' },
      { n: '3.5', title: 'Estilo del vestido', slug: 'estilo-del-vestido' },
      { n: '3.6', title: 'Joyería', slug: 'joyeria' },
      { n: '3.7', title: 'Belleza de novia', slug: 'belleza-de-novia' },
      { n: '3.8', title: 'Fotografía', slug: 'fotografia' },
      { n: '3.9', title: 'Vídeo', slug: 'video' },
      { n: '3.10', title: 'Música', slug: 'musica' },
      { n: '3.11', title: 'Espectáculos', slug: 'espectaculos' },
      { n: '3.12', title: 'Flores', slug: 'flores' },
      { n: '3.13', title: 'Detalles', slug: 'detalles' },
      { n: '3.14', title: 'Transporte', slug: 'transporte' },
      { n: '3.15', title: 'Dudas', slug: 'dudas' },
    ],
  },
  {
    n: '4',
    title: 'Capítulo 4. Después de la boda',
    slug: 'capitulo-4-despues-de-la-boda',
    children: [
      { n: '4.1', title: 'Luna de miel', slug: 'luna-de-miel' },
      { n: '4.2', title: 'Difusión en redes', slug: 'difusion-en-redes' },
      { n: '4.3', title: 'El coste de la boda', slug: 'el-coste-de-la-boda' },
      { n: '4.4', title: 'Gastos imprevistos', slug: 'gastos-imprevistos' },
      { n: '4.5', title: 'Percepción de proveedores', slug: 'percepcion-de-proveedores' },
      { n: '4.6', title: 'Vivienda', slug: 'vivienda' },
    ],
  },
  {
    n: '5',
    title: 'Capítulo 5. Las empresas responden',
    slug: 'capitulo-5-las-empresas-responden',
    children: [
      { n: '5.1', title: 'Facturación', slug: 'facturacion' },
      { n: '5.2', title: 'Calidad', slug: 'calidad' },
      { n: '5.3', title: 'Cambio de perfil', slug: 'cambio-de-perfil' },
      { n: '5.4', title: 'Satisfacción del cliente', slug: 'satisfaccion-del-cliente' },
      { n: '5.5', title: 'Posicionamiento', slug: 'posicionamiento' },
      { n: '5.6', title: 'Percepción del cliente', slug: 'percepcion-del-cliente' },
      { n: '5.7', title: 'Criterios de selección', slug: 'criterios-de-seleccion' },
      { n: '5.8', title: 'Competitividad', slug: 'competitividad' },
      { n: '5.9', title: 'Publicidad', slug: 'publicidad' },
      { n: '5.10', title: 'Opiniones sobre internet', slug: 'opiniones-sobre-internet' },
      { n: '5.11', title: 'Exclusivas', slug: 'exclusivas' },
      { n: '5.12', title: 'Especialización en bodas', slug: 'especializacion-en-bodas' },
      { n: '5.13', title: 'Precio de los servicios', slug: 'precio-de-los-servicios' },
      { n: '5.14', title: 'Fuentes de conflicto', slug: 'fuentes-de-conflicto' },
    ],
  },
  {
    n: '6',
    title: 'Capítulo 6. Conclusiones',
    slug: 'capitulo-6-conclusiones',
  },
  {
    n: 'PF',
    title: 'Proyecto Final: Diseña tu Propia Boda Profesional',
    slug: 'proyecto-final',
    children: [
      { n: 'PF.0', title: 'Plantillas y recursos', slug: 'plantillas' },
      { n: 'PF.1', title: 'Fase 1 – Definición del cliente', slug: 'fase-1-definicion-del-cliente' },
      { n: 'PF.2', title: 'Fase 2 – Concepto del evento', slug: 'fase-2-concepto-del-evento' },
      { n: 'PF.3', title: 'Fase 3 – Investigación y benchmark', slug: 'fase-3-investigacion-y-benchmark' },
      { n: 'PF.4', title: 'Fase 4 – Presupuesto', slug: 'fase-4-presupuesto' },
      { n: 'PF.5', title: 'Fase 5 – Cronograma', slug: 'fase-5-cronograma' },
      { n: 'PF.6', title: 'Fase 6 – Proveedores', slug: 'fase-6-proveedores' },
      { n: 'PF.7', title: 'Fase 7 – Papelería del evento', slug: 'fase-7-papeleria-del-evento' },
      { n: 'PF.8', title: 'Fase 8 – Experiencia del invitado', slug: 'fase-8-experiencia-del-invitado' },
      { n: 'PF.9', title: 'Fase 9 – Comunicación y redes sociales', slug: 'fase-9-comunicacion-y-redes' },
      { n: 'PF.10', title: 'Fase 10 – Plan de contingencia', slug: 'fase-10-plan-de-contingencia' },
      { n: 'PF.11', title: 'Fase 11 – Memoria final del proyecto', slug: 'fase-11-memoria-final' },
    ],
  },
];
