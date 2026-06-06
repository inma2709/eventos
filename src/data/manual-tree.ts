/** Árbol del manual — fuente de verdad del índice */

export type RawNode = {
  n: string;
  title: string;
  bullets?: string[];
  children?: RawNode[];
};

export const manualModules: RawNode[] = [
  {
    n: '1',
    title: 'Introducción al protocolo y claves protocolarias de un evento',
    children: [
      {
        n: '1.1',
        title: 'Introducción al protocolo',
        children: [
          { n: '1.1.1', title: 'Definiciones' },
          { n: '1.1.2', title: 'Funciones y necesidad del protocolo en la actualidad' },
          { n: '1.1.3', title: 'Clasificación de los distintos tipos de actos' },
          { n: '1.1.4', title: 'Legislación y normativa protocolaria' },
          { n: '1.1.5', title: 'Gabinete de protocolo' },
        ],
      },
      {
        n: '1.2',
        title: 'Claves protocolarias de un evento',
        children: [
          { n: '1.2.1', title: 'Objetivos y filosofía del acto' },
          {
            n: '1.2.2',
            title: 'Componentes principales',
            bullets: ['Organizador', 'Anfitrión', 'Invitado de honor', 'Patrocinador', 'Promotor'],
          },
          { n: '1.2.3', title: 'La presencia del acto: tipos' },
        ],
      },
    ],
  },
  {
    n: '2',
    title: 'Técnicas para la organización de actos y planificación de eventos',
    children: [
      {
        n: '2.1',
        title: 'Técnicas para la organización de actos',
        children: [
          { n: '2.1.1', title: 'Fases del proyecto protocolario' },
          { n: '2.1.2', title: 'Elección del escenario del evento' },
          { n: '2.1.3', title: 'Invitados' },
          { n: '2.1.4', title: 'Programa del acto: secuencias' },
          { n: '2.1.5', title: 'Preparación del evento: los medios materiales' },
        ],
      },
      {
        n: '2.2',
        title: 'Planificación del evento',
        children: [
          { n: '2.2.1', title: 'Puntos clave para el éxito en la organización de eventos' },
          { n: '2.2.2', title: 'Organización y planificación de actos' },
          { n: '2.2.3', title: 'Metodología: pasos a seguir' },
          {
            n: '2.2.4',
            title: 'Cronograma de actividades',
            bullets: ['Importancia en la organización', 'Proceso de elaboración'],
          },
          {
            n: '2.2.5',
            title: 'Timing del evento y checklist',
            bullets: ['Importancia en la organización', 'Proceso de elaboración'],
          },
          {
            n: '2.2.6',
            title: 'Presupuesto del evento',
            bullets: ['Importancia del presupuesto', 'Dimensionamiento del evento'],
          },
          { n: '2.2.7', title: 'Eventos con impacto en la responsabilidad social corporativa' },
          { n: '2.2.8', title: 'Preparación y desarrollo del evento' },
          { n: '2.2.9', title: 'Actividades a realizar antes del evento' },
          {
            n: '2.2.10',
            title: 'Actividades posteriores',
            bullets: ['Análisis de resultados', 'Elaboración del informe'],
          },
          { n: '2.2.11', title: 'Preguntas clave antes de afrontar cualquier tipo de acto' },
        ],
      },
    ],
  },
  {
    n: '3',
    title: 'Definición y desarrollo de los principales eventos de una organización e identidad gráfica de los eventos',
    children: [
      {
        n: '3.1',
        title: 'Definición y desarrollo de los principales eventos de una organización',
        children: [
          { n: '3.1.1', title: 'Desayunos, comidas y cenas de empresa' },
          {
            n: '3.1.2',
            title: 'Visitas a las instalaciones de la organización',
            bullets: ['Clientes', 'VIPs', 'Autoridades'],
          },
          { n: '3.1.3', title: 'Reuniones de alto nivel' },
          { n: '3.1.4', title: 'Inauguraciones' },
          { n: '3.1.5', title: 'Presentación a clientes' },
          { n: '3.1.6', title: 'Actos homenaje' },
          { n: '3.1.7', title: 'Aniversarios' },
          { n: '3.1.8', title: 'Juntas generales y juntas de accionistas' },
          { n: '3.1.9', title: 'Viajes de incentivo' },
          { n: '3.1.10', title: 'Convenciones internas' },
          { n: '3.1.11', title: 'Participación en ferias' },
          { n: '3.1.12', title: 'Organización y participación en congresos' },
          { n: '3.1.13', title: 'Patrocinio' },
          { n: '3.1.14', title: 'Road show' },
          { n: '3.1.15', title: 'Premios' },
          {
            n: '3.1.16',
            title: 'Otros actos relevantes',
            bullets: [
              'Actos de primera piedra',
              'Libro de honor',
              'Firmas de acuerdos y convenios',
              'Cócteles',
              'Receptores',
            ],
          },
        ],
      },
      {
        n: '3.2',
        title: 'Identidad gráfica de los eventos',
        children: [
          {
            n: '3.2.1',
            title: 'Introducción a la identidad corporativa',
            bullets: ['Cultura corporativa', 'Imagen corporativa', 'Identidad gráfica'],
          },
          {
            n: '3.2.2',
            title: 'Elementos básicos de comunicación a través de la imagen',
            bullets: ['Color', 'Forma', 'Tipología', 'Composición'],
          },
          {
            n: '3.2.3',
            title: 'Elementos básicos de la imagen de marca',
            bullets: ['Símbolo / logosímbolo', 'Logotipo', 'Marca'],
          },
          {
            n: '3.2.4',
            title: 'Manual de identidad gráfica',
            bullets: [
              'Cultura e imagen corporativa',
              'Relación con la identidad gráfica',
              'Qué queremos transmitir',
              'Elementos básicos de un manual de identidad gráfica',
            ],
          },
          { n: '3.2.5', title: 'Uso de los elementos de identidad gráfica en los distintos tipos de eventos' },
          {
            n: '3.2.6',
            title: 'Aplicaciones gráficas del evento',
            bullets: [
              'Imagen de la empresa',
              'Imagen del evento',
              'Papelería',
              'Merchandising',
              'Regalos de empresa',
              'Señalética',
              'Presentaciones',
              'Vídeos interactivos',
            ],
          },
        ],
      },
    ],
  },
  {
    n: '4',
    title: 'El protocolo social e introducción a la comunicación',
    children: [
      {
        n: '4.1',
        title: 'Protocolo social',
        children: [
          { n: '4.1.1', title: 'Definiciones' },
          { n: '4.1.2', title: 'Normas de cortesía esenciales' },
          { n: '4.1.3', title: 'La imagen personal y la etiqueta' },
          { n: '4.1.4', title: 'Organización de un comedor' },
          { n: '4.1.5', title: 'Colocación de los comensales' },
        ],
      },
      {
        n: '4.2',
        title: 'Introducción a la comunicación',
        children: [
          {
            n: '4.2.1',
            title: 'Definición y proceso comunicativo',
            bullets: ['Qué debe saber', 'Cómo comunicarse'],
          },
          { n: '4.2.2', title: 'Papel fundamental que desempeña la comunicación' },
          { n: '4.2.3', title: 'Comunicación interpersonal y comunicación colectiva de masas' },
          { n: '4.2.4', title: 'Habilidades comunicativas y profesionales del secretariado' },
        ],
      },
    ],
  },
  {
    n: '5',
    title: 'La comunicación en las instituciones y las empresas y comunicación habitual con los medios de comunicación',
    children: [
      {
        n: '5.1',
        title: 'La comunicación en las instituciones y las empresas',
        children: [
          { n: '5.1.1', title: 'La comunicación institucional y empresarial' },
          {
            n: '5.1.2',
            title: 'El gabinete de comunicación',
            bullets: ['Funciones', 'Papel de la secretaría', 'Papel del asistente de dirección'],
          },
          { n: '5.1.3', title: 'Comunicación interna y comunicación externa' },
          { n: '5.1.4', title: 'Los principales escritos' },
          { n: '5.1.5', title: 'El protocolo al teléfono' },
          { n: '5.1.6', title: 'La comunicación a través del correo electrónico' },
        ],
      },
      {
        n: '5.2',
        title: 'Comunicación habitual con los medios de comunicación',
        children: [
          { n: '5.2.1', title: 'La nota de prensa' },
          { n: '5.2.2', title: 'La convocatoria de prensa' },
          { n: '5.2.3', title: 'La rueda de prensa' },
          { n: '5.2.4', title: 'El reportaje' },
          { n: '5.2.5', title: 'La entrevista' },
          {
            n: '5.2.6',
            title: 'La comunicación según los distintos medios',
            bullets: ['Prensa escrita', 'Medios audiovisuales', 'Internet'],
          },
        ],
      },
    ],
  },
  {
    n: '6',
    title: 'La seguridad y el protocolo y las nuevas tecnologías en el protocolo',
    children: [
      {
        n: '6.1',
        title: 'La seguridad y el protocolo',
        children: [
          { n: '6.1.1', title: 'La importancia del dispositivo de seguridad' },
          { n: '6.1.2', title: 'Diferenciación entre prevención y emergencia' },
          { n: '6.1.3', title: 'El personal cualificado para el dispositivo de seguridad' },
          {
            n: '6.1.4',
            title: 'La prevención de riesgos laborales para el personal de protocolo, comunicación y seguridad',
            bullets: [
              'Nociones básicas',
              'Seguridad',
              'Salud laboral',
              'Ergonomía',
              'Psicología / psicosociología',
              'Equipos de protección individual',
            ],
          },
        ],
      },
      {
        n: '6.2',
        title: 'Las nuevas tecnologías en el protocolo',
        children: [
          { n: '6.2.1', title: 'Tecnología aplicada al protocolo' },
          { n: '6.2.2', title: 'Ciberseguridad básica' },
          { n: '6.2.3', title: 'Protección de datos e información' },
          {
            n: '6.2.4',
            title: 'Riesgos tecnológicos',
            bullets: ['Phishing', 'Malware', 'Ransomware'],
          },
          {
            n: '6.2.5',
            title: 'Organismos especializados',
            bullets: [
              'Agencia Española de Protección de Datos',
              'Centro de Criptología Nacional',
              'Grupo de Delitos Telemáticos de la Guardia Civil',
            ],
          },
          {
            n: '6.2.6',
            title: 'Protocolo de ciberseguridad',
            bullets: [
              'Análisis de herramientas',
              'Diagnóstico de seguridad',
              'Formación interna',
              'Servicio de atención continuada',
            ],
          },
        ],
      },
    ],
  },
];
