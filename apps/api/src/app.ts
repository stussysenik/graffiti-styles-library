import { Hono } from 'hono';
import { cors } from 'hono/cors';
import {
  archives,
  categories,
  countByCategory,
  getCategory,
  getStyle,
  library,
  queryStyles,
  stylesForArchive,
} from '@graffiti/data';
import type { CapType, CategoryId, Difficulty } from '@graffiti/data';

const capTypes: CapType[] = ['skinny', 'fat', 'chisel', 'soft'];
const categoryIds = categories.map((category) => category.id as string);

export const app = new Hono();

app.use('/*', cors());

app.get('/', (c) =>
  c.json({
    name: 'Graffiti Index API',
    version: library.version,
    endpoints: [
      '/health',
      '/library',
      '/styles',
      '/styles/:id',
      '/categories',
      '/categories/:id',
      '/archives',
      '/archives/:id',
    ],
  }),
);

app.get('/health', (c) => c.json({ ok: true, counts: countByCategory() }));

app.get('/library', (c) => c.json(library));

app.get('/styles', (c) => {
  const rawCategory = c.req.query('category');
  const rawDifficulty = c.req.query('difficulty');
  const rawCap = c.req.query('cap');
  const q = c.req.query('q');

  const difficulty = rawDifficulty ? (Number(rawDifficulty) as Difficulty) : undefined;
  const cap = capTypes.find((value) => value === rawCap);
  const category = categoryIds.find((value) => value === rawCategory) as CategoryId | undefined;

  return c.json({
    total: queryStyles({ category, difficulty, cap, q }).length,
    items: queryStyles({ category, difficulty, cap, q }),
  });
});

app.get('/styles/:id', (c) => {
  const style = getStyle(c.req.param('id'));
  if (!style) return c.json({ error: 'Style not found' }, 404);
  return c.json(style);
});

app.get('/categories', (c) => {
  const counts = countByCategory();
  return c.json(categories.map((category) => ({ ...category, count: counts[category.id] })));
});

app.get('/categories/:id', (c) => {
  const id = c.req.param('id') as CategoryId;
  const category = getCategory(id);
  if (!category) return c.json({ error: 'Category not found' }, 404);
  return c.json({ ...category, styles: queryStyles({ category: id }) });
});

app.get('/archives', (c) => c.json(archives));

app.get('/archives/:id', (c) => {
  const id = c.req.param('id');
  const archive = archives.find((item) => item.id === id);
  if (!archive) return c.json({ error: 'Archive not found' }, 404);
  return c.json({ ...archive, styles: stylesForArchive(id) });
});

app.notFound((c) => c.json({ error: 'Not found' }, 404));
