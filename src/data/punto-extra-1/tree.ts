/** Árbol del Punto Extra 1 — El ABC en la Organización de Eventos */

export type ExtraNode = {
  n: string;
  title: string;
  slug: string;
  children?: ExtraNode[];
};

const BASE = 'manual-complementario/punto-extra-1';

export const puntoExtra1Meta = {
  id: 'punto-extra-1',
  number: 'PE1',
  title: 'Punto Extra 1 – El ABC en la Organización de Eventos',
  subtitle: 'Manual complementario resumido',
  authors: 'Carmen Cuadrado Esclapez · Ruth Rodríguez Cuadrado',
  description:
    'Versión web didáctica y resumida del libro «El ABC en la Organización de Eventos». Conserva la estructura completa del índice con ideas fundamentales condensadas.',
  basePath: BASE,
};

export const puntoExtra1Tree: ExtraNode[] = [
  {
    n: '1',
    title: 'Capítulo 1. Fundamentos teóricos',
    slug: 'capitulo-1-fundamentos-teoricos',
    children: [
      {
        n: '1.1',
        title: 'El mercado de los eventos: conceptos básicos',
        slug: '1-1-el-mercado-de-los-eventos-conceptos-basicos',
        children: [
          { n: '1.1.1', title: 'Reunión', slug: '1-1-1-reunion' },
          {
            n: '1.1.2',
            title: 'El mercado de las reuniones y el turismo de negocios',
            slug: '1-1-2-el-mercado-de-las-reuniones-y-el-turismo-de-negocios',
          },
          { n: '1.1.3', title: 'Evento o acto. ¿Existe alguna diferencia?', slug: '1-1-3-evento-o-acto' },
          { n: '1.1.4', title: 'Otras definiciones', slug: '1-1-4-otras-definiciones' },
          { n: '1.1.5', title: 'Tipología de los eventos', slug: '1-1-5-tipologia-de-los-eventos' },
        ],
      },
      { n: '1.2', title: 'El perfil del organizador de eventos', slug: '1-2-el-perfil-del-organizador-de-eventos' },
      {
        n: '1.3',
        title: 'Organismos y empresas asociadas: agencias de viajes, OPC y convention bureau',
        slug: '1-3-organismos-y-empresas-asociadas',
      },
    ],
  },
  {
    n: '2',
    title: 'Capítulo 2. Fundamentos prácticos',
    slug: 'capitulo-2-fundamentos-practicos',
    children: [
      { n: '2.1', title: 'Organización de eventos y experiencias de marca', slug: '2-1-organizacion-de-eventos-y-experiencias-de-marca' },
      { n: '2.2', title: 'Relaciones públicas versus publicidad', slug: '2-2-relaciones-publicas-versus-publicidad' },
      { n: '2.3', title: 'Elementos clave de un evento', slug: '2-3-elementos-clave-de-un-evento' },
      {
        n: '2.4',
        title: 'Las variables que condicionan la organización de un evento',
        slug: '2-4-las-variables-que-condicionan-la-organizacion-de-un-evento',
        children: [
          { n: '2.4.1', title: 'Fechas', slug: '2-4-1-fechas' },
          { n: '2.4.2', title: 'Número de invitados', slug: '2-4-2-numero-de-invitados' },
          { n: '2.4.3', title: 'Presupuesto', slug: '2-4-3-presupuesto' },
        ],
      },
      {
        n: '2.5',
        title: 'Fases de un evento',
        slug: '2-5-fases-de-un-evento',
        children: [
          {
            n: '2.5.1',
            title: 'Fase de planificación o fase informativa',
            slug: '2-5-1-fase-de-planificacion-o-fase-informativa',
            children: [
              { n: '2.5.1.1', title: 'El proyecto', slug: '2-5-1-1-el-proyecto' },
              {
                n: '2.5.1.2',
                title: 'Datos que han de barajarse para desarrollar un proyecto',
                slug: '2-5-1-2-datos-para-desarrollar-un-proyecto',
              },
              {
                n: '2.5.1.3',
                title: 'El briefing',
                slug: '2-5-1-3-el-briefing',
                children: [
                  { n: '2.5.1.3.1', title: 'La identidad corporativa', slug: '2-5-1-3-1-la-identidad-corporativa' },
                  { n: '2.5.1.3.2', title: 'La imagen corporativa', slug: '2-5-1-3-2-la-imagen-corporativa' },
                  { n: '2.5.1.3.3', title: 'La finalidad u objetivo del evento (por qué o para qué)', slug: '2-5-1-3-3-la-finalidad-u-objetivo-del-evento' },
                  { n: '2.5.1.3.4', title: 'La fecha del evento (cuándo)', slug: '2-5-1-3-4-la-fecha-del-evento' },
                  { n: '2.5.1.3.5', title: 'La sede del evento (dónde)', slug: '2-5-1-3-5-la-sede-del-evento' },
                  { n: '2.5.1.3.6', title: 'La tipología del evento (cómo)', slug: '2-5-1-3-6-la-tipologia-del-evento' },
                  { n: '2.5.1.3.7', title: 'Target o público objetivo (quién)', slug: '2-5-1-3-7-target-o-publico-objetivo' },
                ],
              },
            ],
          },
          {
            n: '2.5.2',
            title: 'Fase de producción',
            slug: '2-5-2-fase-de-produccion',
            children: [
              { n: '2.5.2.1', title: 'Ejecución del proyecto', slug: '2-5-2-1-ejecucion-del-proyecto' },
              {
                n: '2.5.2.2',
                title: 'La función del departamento de compras',
                slug: '2-5-2-2-la-funcion-del-departamento-de-compras',
                children: [
                  { n: '2.5.2.2.1', title: 'Área jurídica', slug: '2-5-2-2-1-area-juridica' },
                  { n: '2.5.2.2.2', title: 'Área financiera', slug: '2-5-2-2-2-area-financiera' },
                  { n: '2.5.2.2.3', title: 'El coordinador técnico', slug: '2-5-2-2-3-el-coordinador-tecnico' },
                ],
              },
              { n: '2.5.2.3', title: 'Previsión de contingencias', slug: '2-5-2-3-prevision-de-contingencias' },
            ],
          },
        ],
      },
      {
        n: '2.6',
        title: 'El departamento de protocolo',
        slug: '2-6-el-departamento-de-protocolo',
        children: [
          { n: '2.6.1', title: 'Los invitados y las bases de datos', slug: '2-6-1-los-invitados-y-las-bases-de-datos' },
          { n: '2.6.2', title: 'Los regalos', slug: '2-6-2-los-regalos' },
          {
            n: '2.6.3',
            title: 'El protocolo en los actos',
            slug: '2-6-3-el-protocolo-en-los-actos',
            children: [
              { n: '2.6.3.1', title: 'La clasificación de los actos', slug: '2-6-3-1-la-clasificacion-de-los-actos' },
              { n: '2.6.3.2', title: 'Actos públicos no oficiales', slug: '2-6-3-2-actos-publicos-no-oficiales' },
              {
                n: '2.6.3.3',
                title: 'Actos públicos oficiales',
                slug: '2-6-3-3-actos-publicos-oficiales',
                children: [
                  {
                    n: '2.6.3.3.1',
                    title: 'Presidencias y precedencias en los actos públicos oficiales',
                    slug: '2-6-3-3-1-presidencias-y-precedencias',
                  },
                ],
              },
              {
                n: '2.6.3.4',
                title: 'La aplicación del protocolo oficial en el sector privado',
                slug: '2-6-3-4-protocolo-oficial-en-el-sector-privado',
              },
              {
                n: '2.6.3.5',
                title: 'Normas de carácter jurídico para la organización de actos oficiales',
                slug: '2-6-3-5-normas-juridicas-actos-oficiales',
              },
            ],
          },
        ],
      },
      {
        n: '2.7',
        title: 'Tipología de los eventos',
        slug: '2-7-tipologia-de-los-eventos',
        children: [
          {
            n: '2.7.1',
            title: 'Eventos de empresa',
            slug: '2-7-1-eventos-de-empresa',
            children: [
              { n: '2.7.1.1', title: 'Congresos', slug: '2-7-1-1-congresos' },
              { n: '2.7.1.2', title: 'Convenciones', slug: '2-7-1-2-convenciones' },
              { n: '2.7.1.3', title: 'Reuniones de trabajo', slug: '2-7-1-3-reuniones-de-trabajo' },
              { n: '2.7.1.4', title: 'Comidas de empresa', slug: '2-7-1-4-comidas-de-empresa' },
              { n: '2.7.1.5', title: 'Aniversarios de empresa', slug: '2-7-1-5-aniversarios-de-empresa' },
              { n: '2.7.1.6', title: 'Viajes de incentivos', slug: '2-7-1-6-viajes-de-incentivos' },
              { n: '2.7.1.7', title: 'Outdoortraining', slug: '2-7-1-7-outdoortraining' },
              { n: '2.7.1.8', title: 'Teambuilding', slug: '2-7-1-8-teambuilding' },
            ],
          },
          {
            n: '2.7.2',
            title: 'Nuevas técnicas de marketing relacional',
            slug: '2-7-2-nuevas-tecnicas-de-marketing-relacional',
            children: [
              { n: '2.7.2.1', title: 'Marketing de experiencias', slug: '2-7-2-1-marketing-de-experiencias' },
            ],
          },
        ],
      },
      {
        n: '2.8',
        title: 'Los actos oficiales',
        slug: '2-8-los-actos-oficiales',
        children: [
          { n: '2.8.1', title: 'La colocación de primera piedra', slug: '2-8-1-la-colocacion-de-primera-piedra' },
          { n: '2.8.2', title: 'Inauguraciones', slug: '2-8-2-inauguraciones' },
          { n: '2.8.3', title: 'Firmas de convenios', slug: '2-8-3-firmas-de-convenios' },
          { n: '2.8.4', title: 'Entregas de premios', slug: '2-8-4-entregas-de-premios' },
        ],
      },
      {
        n: '2.9',
        title: 'La seguridad del evento',
        slug: '2-9-la-seguridad-del-evento',
        children: [
          {
            n: '2.9.1',
            title: 'Coordinación con protección civil y fuerzas de seguridad del Estado',
            slug: '2-9-1-coordinacion-con-proteccion-civil',
          },
          { n: '2.9.2', title: 'Control de acreditaciones', slug: '2-9-2-control-de-acreditaciones' },
          { n: '2.9.3', title: 'Control de personal', slug: '2-9-3-control-de-personal' },
          { n: '2.9.4', title: 'Control de acceso', slug: '2-9-4-control-de-acceso' },
        ],
      },
      {
        n: '2.10',
        title: 'Previsión de contingencias',
        slug: '2-10-prevision-de-contingencias',
        children: [
          { n: '2.10.1', title: 'El ensayo', slug: '2-10-1-el-ensayo' },
          { n: '2.10.2', title: 'Los seguros', slug: '2-10-2-los-seguros' },
        ],
      },
      { n: '2.11', title: 'Desarrollo de caso práctico', slug: '2-11-desarrollo-de-caso-practico' },
      { n: 'refs', title: 'Referencias bibliográficas', slug: 'referencias-bibliograficas' },
    ],
  },
  {
    n: 'PF',
    title: 'Proyecto Final: Diseña y Organiza tu Propio Evento',
    slug: 'proyecto-final',
    children: [
      { n: 'PF.0', title: 'Plantillas y recursos', slug: 'plantillas' },
      { n: 'PF.1', title: 'Fase 1 – Definición del evento', slug: 'fase-1-definicion-del-evento' },
      { n: 'PF.2', title: 'Fase 2 – Briefing del cliente', slug: 'fase-2-briefing-del-cliente' },
      { n: 'PF.3', title: 'Fase 3 – Diseño del concepto', slug: 'fase-3-diseno-del-concepto' },
      { n: 'PF.4', title: 'Fase 4 – Planificación general', slug: 'fase-4-planificacion-general' },
      { n: 'PF.5', title: 'Fase 5 – Presupuesto', slug: 'fase-5-presupuesto' },
      { n: 'PF.6', title: 'Fase 6 – Proveedores', slug: 'fase-6-proveedores' },
      { n: 'PF.7', title: 'Fase 7 – Protocolo', slug: 'fase-7-protocolo' },
      { n: 'PF.8', title: 'Fase 8 – Comunicación del evento', slug: 'fase-8-comunicacion-del-evento' },
      { n: 'PF.9', title: 'Fase 9 – Logística y producción', slug: 'fase-9-logistica-y-produccion' },
      { n: 'PF.10', title: 'Fase 10 – Plan de contingencia', slug: 'fase-10-plan-de-contingencia' },
      { n: 'PF.11', title: 'Fase 11 – Desarrollo del evento', slug: 'fase-11-desarrollo-del-evento' },
      { n: 'PF.12', title: 'Fase 12 – Evaluación final', slug: 'fase-12-evaluacion-final' },
    ],
  },
];
