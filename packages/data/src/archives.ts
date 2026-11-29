import type { ArchiveSource } from './types';

export const archives: ArchiveSource[] = [
  {
    id: 'dutch-graffiti-library',
    name: 'Dutch Graffiti Library',
    group: 'archives',
    kind: 'Cultural archive',
    description:
      'Searchable global database preserving historical pieces, sketches, and regional styles.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle', 'threeD', 'hybrid'],
  },
  {
    id: 'grafflibrary',
    name: 'Grafflibrary',
    group: 'archives',
    kind: 'Print index',
    description:
      'Collaborative index of graffiti magazines and books from the 1980s onward, useful for tracing regional style evolution.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle', 'threeD', 'hybrid'],
  },
  {
    id: 'art-crimes',
    name: 'Art Crimes — The Writing on the Wall',
    group: 'archives',
    kind: 'Geographic archive',
    description:
      'One of the oldest graffiti archives online, founded in 1994 and organized by city and style.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle', 'threeD', 'hybrid'],
  },
  {
    id: 'handstyler',
    name: 'Handstyler',
    group: 'archives',
    kind: 'Handstyle archive',
    description:
      'Dedicated archive of tags, calligraphy, and marker handstyles sorted by city, tool, and letter aesthetic.',
    covers: ['tag'],
  },
  {
    id: 'graffiti-fonts-taxonomy',
    name: 'Graffiti Fonts taxonomy',
    group: 'taxonomies',
    kind: 'Style classification',
    description:
      'Classification system from graffiti type designers mapping digital typefaces to authentic style families.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle'],
  },
  {
    id: 'graffitipedia',
    name: 'Graffitipedia / GraffitiBible',
    group: 'taxonomies',
    kind: 'Encyclopedia',
    description:
      'Free encyclopedia of letter anatomy, caps, techniques, and terminology.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle', 'threeD', 'hybrid'],
  },
  {
    id: 'dafont',
    name: 'DaFont — Graffiti category',
    group: 'taxonomies',
    kind: 'Vector font source',
    description:
      'Downloadable TTF and OTF letterforms for inspecting outlines or tracing into SVG paths. Filter for OFL or free licenses before bundling.',
    covers: ['tag', 'throwup', 'straight', 'wildstyle'],
  },
];
