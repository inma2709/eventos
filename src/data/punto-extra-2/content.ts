import { libroBlancoContent } from './content-generated';
import { puntoExtra2Meta } from './tree';

export function getPuntoExtra2Content(path: string) {
  const normalized = path.replace(/^\/|\/$/g, '');
  const direct = libroBlancoContent[normalized];
  if (direct) return direct;

  const slug = normalized.split('/').pop();
  if (!slug) return undefined;

  for (const [key, value] of Object.entries(libroBlancoContent)) {
    if (key.endsWith(`/${slug}`)) return value;
  }

  return undefined;
}

export { libroBlancoContent };
