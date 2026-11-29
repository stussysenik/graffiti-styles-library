import { archives } from './archives';
import { categories, styles } from './styles';
import type {
  ArchiveSource,
  CapType,
  CategoryId,
  Difficulty,
  GraffitiLibrary,
  GraffitiStyle,
} from './types';

export * from './types';
export { archives, categories, styles };

export const library: GraffitiLibrary = {
  version: '1.0.0',
  categories,
  styles,
  archives,
};

export interface StyleQuery {
  category?: CategoryId;
  difficulty?: Difficulty;
  cap?: CapType;
  q?: string;
}

export function queryStyles(query: StyleQuery = {}): GraffitiStyle[] {
  const term = query.q?.trim().toLowerCase() ?? '';

  return styles.filter((style) => {
    if (query.category && style.category !== query.category) return false;
    if (query.difficulty && style.difficulty !== query.difficulty) return false;
    if (query.cap && style.recommendedCap.type !== query.cap) return false;

    if (term) {
      const haystack = [
        style.name,
        style.description,
        style.origin,
        style.era,
        ...style.keyTraits,
        ...style.anatomy,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }

    return true;
  });
}

export function getStyle(id: string): GraffitiStyle | undefined {
  return styles.find((style) => style.id === id);
}

export function getCategory(id: CategoryId) {
  return categories.find((category) => category.id === id);
}

export function countByCategory(): Record<CategoryId, number> {
  const counts = Object.fromEntries(categories.map((category) => [category.id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const style of styles) counts[style.category] += 1;
  return counts;
}

export function archivesForStyle(style: GraffitiStyle): ArchiveSource[] {
  return archives.filter((archive) => style.archiveRefs.includes(archive.id));
}

export function stylesForArchive(id: string): GraffitiStyle[] {
  return styles.filter((style) => style.archiveRefs.includes(id));
}
