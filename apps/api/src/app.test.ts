import assert from 'node:assert/strict';
import { app } from './app';

async function json(path: string) {
  const response = await app.request(path);
  assert.equal(response.status, 200, path);
  return (await response.json()) as Record<string, unknown>;
}

const styles = await json('/styles');
assert.equal(styles.total, 22);

const categories = (await json('/categories')) as unknown as Array<{ count: number }>;
assert.equal(categories.length, 6);
assert.equal(categories.reduce((sum, category) => sum + category.count, 0), 22);

const filtered = await json('/styles?category=tag');
assert.equal(filtered.total, 4);

const searched = await json('/styles?q=wildstyle');
assert.ok(Number(searched.total) >= 2);

const one = await json('/styles/bubble-letters');
assert.equal(one.id, 'bubble-letters');

const missing = await app.request('/styles/nope');
assert.equal(missing.status, 404);

const archives = (await json('/archives')) as unknown as unknown[];
assert.equal(archives.length, 7);

process.stdout.write('api: 10 endpoint assertions passed\n');
