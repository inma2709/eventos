import { manualModules, type RawNode } from './manual-tree';

export interface ManualNode {
  id: string;
  number: string;
  title: string;
  slug: string;
  path: string;
  href: string;
  depth: number;
  moduleNumber: number;
  bullets?: string[];
  children: ManualNode[];
}

export const manualMeta = {
  title: 'Manual online: Organización de Eventos y Protocolo',
  shortTitle: 'Organización de Eventos y Protocolo',
  shortLogo: 'OEP',
  subtitle: 'Manual formativo online',
  description:
    'Manual online sobre organización de eventos, protocolo institucional, planificación, comunicación y seguridad aplicada al sector.',
};

function slugPart(number: string, title: string): string {
  const num = number.replace(/\./g, '-');
  const text = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);
  return `${num}-${text}`;
}

function buildNode(
  raw: RawNode,
  parentPath: string,
  depth: number,
  moduleNumber: number
): ManualNode {
  const isModule = depth === 0;
  const segment = isModule ? `modulo-${raw.n}` : slugPart(raw.n, raw.title);
  const path = parentPath ? `${parentPath}/${segment}` : segment;
  const href = `/${path}`;

  const children = (raw.children ?? []).map((child) =>
    buildNode(child, path, depth + 1, moduleNumber)
  );

  return {
    id: path,
    number: raw.n,
    title: raw.title,
    slug: segment,
    path,
    href,
    depth,
    moduleNumber,
    bullets: raw.bullets,
    children,
  };
}

export const manualTree: ManualNode[] = manualModules.map((mod) =>
  buildNode(mod, '', 0, Number(mod.n))
);

/** Lista plana de todos los nodos (para rutas estáticas y navegación) */
export const manualFlat: ManualNode[] = [];

function flatten(nodes: ManualNode[]) {
  for (const node of nodes) {
    manualFlat.push(node);
    flatten(node.children);
  }
}

flatten(manualTree);

export function getNodeByPath(path: string): ManualNode | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  if (!normalized) return undefined;
  return manualFlat.find((n) => n.path === normalized);
}

export function getModuleNodes(): ManualNode[] {
  return manualTree;
}

export function getAdjacentNodes(current: ManualNode): {
  prev: ManualNode | null;
  next: ManualNode | null;
} {
  const index = manualFlat.findIndex((n) => n.id === current.id);
  return {
    prev: index > 0 ? manualFlat[index - 1] : null,
    next: index < manualFlat.length - 1 ? manualFlat[index + 1] : null,
  };
}

export function isActivePath(currentPath: string, nodeHref: string): boolean {
  const path = currentPath.replace(/\/$/, '') || '/';
  const href = nodeHref.replace(/\/$/, '') || '/';
  if (path === href) return true;
  if (href !== '/' && path.startsWith(`${href}/`)) return true;
  return false;
}

export function isExactActive(currentPath: string, nodeHref: string): boolean {
  const path = currentPath.replace(/\/$/, '') || '/';
  const href = nodeHref.replace(/\/$/, '') || '/';
  return path === href;
}

export function getBreadcrumbs(node: ManualNode): ManualNode[] {
  const parts = node.path.split('/');
  const crumbs: ManualNode[] = [];
  for (let i = 1; i <= parts.length; i++) {
    const subPath = parts.slice(0, i).join('/');
    const found = manualFlat.find((n) => n.path === subPath);
    if (found) crumbs.push(found);
  }
  return crumbs;
}

export function countSections(module: ManualNode): number {
  return module.children.length;
}
