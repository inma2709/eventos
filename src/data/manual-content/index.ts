import type { ManualPageContent } from '../../types/manual-content';
import { modulo1Content } from './modulo-1';
import { modulo2Content } from './modulo-2';
import { modulo3Content } from './modulo-3';
import { modulo4Content } from './modulo-4';
import { modulo5Content } from './modulo-5';
import { modulo6Content } from './modulo-6';

const ALL_CONTENT: Record<string, ManualPageContent> = {
  ...modulo1Content,
  ...modulo2Content,
  ...modulo3Content,
  ...modulo4Content,
  ...modulo5Content,
  ...modulo6Content,
};

export function getManualContent(path: string): ManualPageContent | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  return ALL_CONTENT[normalized];
}

export function getManualContentKeys(): string[] {
  return Object.keys(ALL_CONTENT);
}

export { ALL_CONTENT };
