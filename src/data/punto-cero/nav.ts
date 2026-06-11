import { puntoCeroMeta, puntoCeroTree, type ExtraNode } from './tree';

export interface ExtraNavNode {
  id: string;
  number: string;
  title: string;
  slug: string;
  path: string;
  href: string;
  depth: number;
  chapterNumber: number;
  children: ExtraNavNode[];
}

function buildNode(raw: ExtraNode, parentPath: string, depth: number, chapterNumber: number): ExtraNavNode {
  const path = parentPath ? `${parentPath}/${raw.slug}` : `${puntoCeroMeta.basePath}/${raw.slug}`;
  const href = `/${path}`;
  const ch = depth === 1 ? Number(raw.n) : chapterNumber;

  const children = (raw.children ?? []).map((child) => buildNode(child, path, depth + 1, ch));

  return {
    id: path,
    number: raw.n,
    title: raw.title,
    slug: raw.slug,
    path,
    href,
    depth,
    chapterNumber: ch,
    children,
  };
}

export const extraCeroChapters: ExtraNavNode[] = puntoCeroTree.map((ch) =>
  buildNode(ch, puntoCeroMeta.basePath, 1, Number(ch.n))
);

export const extraCeroHub: ExtraNavNode = {
  id: puntoCeroMeta.basePath,
  number: puntoCeroMeta.number,
  title: puntoCeroMeta.title,
  slug: 'punto-cero',
  path: puntoCeroMeta.basePath,
  href: `/${puntoCeroMeta.basePath}`,
  depth: 0,
  chapterNumber: 0,
  children: extraCeroChapters,
};

export const extraCeroFlat: ExtraNavNode[] = [];

function flatten(nodes: ExtraNavNode[]) {
  for (const node of nodes) {
    extraCeroFlat.push(node);
    flatten(node.children);
  }
}

flatten([extraCeroHub, ...extraCeroChapters]);

export function getExtraCeroNodeByPath(path: string): ExtraNavNode | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  return extraCeroFlat.find((n) => n.path === normalized);
}

export function getExtraCeroAdjacent(node: ExtraNavNode): {
  prev: ExtraNavNode | null;
  next: ExtraNavNode | null;
} {
  const index = extraCeroFlat.findIndex((n) => n.id === node.id);
  return {
    prev: index > 0 ? extraCeroFlat[index - 1] : null,
    next: index < extraCeroFlat.length - 1 ? extraCeroFlat[index + 1] : null,
  };
}

export function getExtraCeroBreadcrumbs(node: ExtraNavNode): ExtraNavNode[] {
  const parts = node.path.split('/');
  const crumbs: ExtraNavNode[] = [];
  for (let i = 2; i <= parts.length; i++) {
    const subPath = parts.slice(0, i).join('/');
    const found = extraCeroFlat.find((n) => n.path === subPath);
    if (found) crumbs.push(found);
  }
  return crumbs;
}

export function isExtraCeroActive(currentPath: string, nodeHref: string): boolean {
  const path = currentPath.replace(/\/$/, '') || '/';
  const href = nodeHref.replace(/\/$/, '') || '/';
  if (path === href) return true;
  if (href !== '/' && path.startsWith(`${href}/`)) return true;
  return false;
}
