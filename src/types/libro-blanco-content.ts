export type DataTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type LibroBlancoSectionContent = {
  toc: { id: string; title: string }[];
  introduction: string;
  development: string[];
  keyData?: string[];
  trends?: string[];
  keyConcepts?: { term: string; definition: string }[];
  keyIdeas?: string[];
  practicalTips?: string[];
  warnings?: string[];
  remember: string[];
  summary: string[];
  dataTables?: DataTable[];
};
