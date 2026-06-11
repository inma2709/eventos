import type { DataTable } from './libro-blanco-content';

export type ProyectoFinalActivity = {
  title: string;
  duration?: string;
  format?: string;
  steps: string[];
  canvaHint?: string;
};

export type ProyectoFinalExample = {
  title: string;
  items: string[];
};

export type ProyectoFinalTemplate = {
  name: string;
  href: string;
  description: string;
};

export type ProyectoFinalPhaseContent = {
  phaseNumber: number;
  phaseTitle: string;
  toc: { id: string; title: string }[];
  introduction: string;
  explanation: string[];
  libroBlancoRefs?: string[];
  refsSectionTitle?: string;
  examples?: ProyectoFinalExample[];
  activities: ProyectoFinalActivity[];
  deliverables: string[];
  templates?: ProyectoFinalTemplate[];
  dataTables?: DataTable[];
  remember: string[];
  summary: string[];
  evaluationCriteria?: string[];
};
