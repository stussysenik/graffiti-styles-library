import assert from 'node:assert/strict';
import { archives, categories, countByCategory, getStyle, queryStyles, styles } from './index';

assert.equal(categories.length, 6);
assert.equal(styles.length, 22);
assert.equal(archives.length, 7);
assert.equal(new Set(styles.map((style) => style.id)).size, styles.length);

const counts = countByCategory();
for (const category of categories) assert.ok(counts[category.id] > 0, category.id);

for (const style of styles) {
  assert.ok(getStyle(style.id), style.id);
  assert.ok(style.description.length > 60, style.id);
  assert.ok(style.keyTraits.length >= 3, style.id);
  assert.ok(style.palette.length >= 2, style.id);
  assert.ok(style.archiveRefs.length >= 1, style.id);
  assert.equal(style.image, `/art/${style.id}.svg`, style.id);
  assert.ok(style.recommendedCap.sprayRadius > 0, style.id);
}

assert.equal(queryStyles({ category: 'tag' }).length, 4);
assert.equal(queryStyles({ cap: 'chisel' }).length, 4);
assert.equal(queryStyles({ q: 'wildstyle' }).length >= 2, true);
assert.equal(queryStyles({ q: 'no-such-style' }).length, 0);

process.stdout.write('data: 22 styles, 6 categories, 7 archives — assertions passed\n');
