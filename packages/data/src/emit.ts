import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { library } from './index';

const target = fileURLToPath(new URL('../graffitiStyles.json', import.meta.url));
writeFileSync(target, `${JSON.stringify(library, null, 2)}\n`, 'utf8');
process.stdout.write(
  `wrote graffitiStyles.json — ${library.categories.length} categories, ${library.styles.length} styles, ${library.archives.length} archives\n`,
);
