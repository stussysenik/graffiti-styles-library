export type CategoryId =
  | 'tag'
  | 'throwup'
  | 'straight'
  | 'wildstyle'
  | 'threeD'
  | 'hybrid';

export type CapType = 'skinny' | 'fat' | 'chisel' | 'soft';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface SprayCapPreset {
  type: CapType;
  sprayRadius: number;
  dripFactor: number;
  opacity: number;
}

export interface StyleCategory {
  id: CategoryId;
  index: number;
  name: string;
  tagline: string;
  description: string;
  speed: Difficulty;
  complexity: Difficulty;
}

export interface GraffitiStyle {
  id: string;
  name: string;
  image: string;
  category: CategoryId;
  difficulty: Difficulty;
  origin: string;
  era: string;
  description: string;
  keyTraits: string[];
  anatomy: string[];
  palette: string[];
  recommendedCap: SprayCapPreset;
  archiveRefs: string[];
  sampleFontFile?: string;
}

export interface ArchiveSource {
  id: string;
  name: string;
  group: 'archives' | 'taxonomies';
  kind: string;
  description: string;
  covers: CategoryId[];
}

export interface GraffitiLibrary {
  version: string;
  categories: StyleCategory[];
  styles: GraffitiStyle[];
  archives: ArchiveSource[];
}
