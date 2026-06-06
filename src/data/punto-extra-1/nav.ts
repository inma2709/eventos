import { puntoExtra1Meta, puntoExtra1Tree, type ExtraNode } from './tree';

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
  const path = parentPath ? `${parentPath}/${raw.slug}` : `${puntoExtra1Meta.basePath}/${raw.slug}`;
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

export const extra1Chapters: ExtraNavNode[] = puntoExtra1Tree.map((ch) =>
  buildNode(ch, puntoExtra1Meta.basePath, 1, Number(ch.n))
);

export const extra1Hub: ExtraNavNode = {
  id: puntoExtra1Meta.basePath,
  number: puntoExtra1Meta.number,
  title: puntoExtra1Meta.title,
  slug: 'punto-extra-1',
  path: puntoExtra1Meta.basePath,
  href: `/${puntoExtra1Meta.basePath}`,
  depth: 0,
  chapterNumber: 0,
  children: extra1Chapters,
};

export const extra1Flat: ExtraNavNode[] = [];

function flatten(nodes: ExtraNavNode[]) {
  for (const node of nodes) {
    extra1Flat.push(node);
    flatten(node.children);
  }
}

flatten([extra1Hub, ...extra1Chapters]);

export function getExtra1NodeByPath(path: string): ExtraNavNode | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  return extra1Flat.find((n) => n.path === normalized);
}

export function getExtra1Adjacent(node: ExtraNavNode): {
  prev: ExtraNavNode | null;
  next: ExtraNavNode | null;
} {
  const index = extra1Flat.findIndex((n) => n.id === node.id);
  return {
    prev: index > 0 ? extra1Flat[index - 1] : null,
    next: index < extra1Flat.length - 1 ? extra1Flat[index + 1] : null,
  };
}

export function getExtra1Breadcrumbs(node: ExtraNavNode): ExtraNavNode[] {
  const parts = node.path.split('/');
  const crumbs: ExtraNavNode[] = [];
  for (let i = 2; i <= parts.length; i++) {
    const subPath = parts.slice(0, i).join('/');
    const found = extra1Flat.find((n) => n.path === subPath);
    if (found) crumbs.push(found);
  }
  return crumbs;
}

export function isExtra1Active(currentPath: string, nodeHref: string): boolean {
  const path = currentPath.replace(/\/$/, '') || '/';
  const href = nodeHref.replace(/\/$/, '') || '/';
  if (path === href) return true;
  if (href !== '/' && path.startsWith(`${href}/`)) return true;
  return false;
}
