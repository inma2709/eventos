import { puntoExtra2Meta, puntoExtra2Tree, type ExtraNode } from './tree';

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
  const path = parentPath ? `${parentPath}/${raw.slug}` : `${puntoExtra2Meta.basePath}/${raw.slug}`;
  const href = `/${path}`;
  const ch =
    depth === 1 && /^\d+$/.test(raw.n)
      ? Number(raw.n)
      : chapterNumber;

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

export const extra2Chapters: ExtraNavNode[] = puntoExtra2Tree.map((ch) =>
  buildNode(ch, puntoExtra2Meta.basePath, 1, /^\d+$/.test(ch.n) ? Number(ch.n) : 0)
);

export const extra2Hub: ExtraNavNode = {
  id: puntoExtra2Meta.basePath,
  number: puntoExtra2Meta.number,
  title: puntoExtra2Meta.title,
  slug: 'punto-extra-2',
  path: puntoExtra2Meta.basePath,
  href: `/${puntoExtra2Meta.basePath}`,
  depth: 0,
  chapterNumber: 0,
  children: extra2Chapters,
};

export const extra2Flat: ExtraNavNode[] = [];

function flatten(nodes: ExtraNavNode[]) {
  for (const node of nodes) {
    extra2Flat.push(node);
    flatten(node.children);
  }
}

flatten([extra2Hub, ...extra2Chapters]);

export function getExtra2NodeByPath(path: string): ExtraNavNode | undefined {
  const normalized = path.replace(/^\/|\/$/g, '');
  return extra2Flat.find((n) => n.path === normalized);
}

export function getExtra2Adjacent(node: ExtraNavNode): {
  prev: ExtraNavNode | null;
  next: ExtraNavNode | null;
} {
  const index = extra2Flat.findIndex((n) => n.id === node.id);
  return {
    prev: index > 0 ? extra2Flat[index - 1] : null,
    next: index < extra2Flat.length - 1 ? extra2Flat[index + 1] : null,
  };
}

export function getExtra2Breadcrumbs(node: ExtraNavNode): ExtraNavNode[] {
  const parts = node.path.split('/');
  const crumbs: ExtraNavNode[] = [];
  for (let i = 2; i <= parts.length; i++) {
    const subPath = parts.slice(0, i).join('/');
    const found = extra2Flat.find((n) => n.path === subPath);
    if (found) crumbs.push(found);
  }
  return crumbs;
}

export function isExtra2Active(currentPath: string, nodeHref: string): boolean {
  const path = currentPath.replace(/\/$/, '') || '/';
  const href = nodeHref.replace(/\/$/, '') || '/';
  if (path === href) return true;
  if (href !== '/' && path.startsWith(`${href}/`)) return true;
  return false;
}
