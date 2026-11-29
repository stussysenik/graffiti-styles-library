import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const out = resolve(here, '../public/art');
const fontBytes = readFileSync(resolve(here, 'LiberationSans-Bold.ttf'));
const font = opentype.parse(fontBytes.buffer.slice(fontBytes.byteOffset, fontBytes.byteOffset + fontBytes.byteLength));
const data = JSON.parse(readFileSync(resolve(root, 'packages/data/graffitiStyles.json'), 'utf8'));
mkdirSync(out, { recursive: true });

const esc = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const round = (value) => Math.round(value * 10) / 10;

function hash(value) {
  let result = 2166136261;
  for (const char of value) {
    result ^= char.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function word(word, size = 170) {
  const path = font.getPath(word, 0, 0, size);
  const box = path.getBoundingBox();
  const width = box.x2 - box.x1;
  const height = box.y2 - box.y1;
  const scale = Math.min(740 / width, 230 / height);
  const x = round(480 - (width * scale) / 2 - box.x1 * scale);
  const y = round(238 + (height * scale) / 2 - box.y2 * scale);
  return {
    d: path.toPathData(2),
    place: (extra = '') => `translate(${x} ${y}) scale(${round(scale)}) ${extra}`.trim(),
  };
}

function letters(text, size = 170) {
  return [...text].map((char) => {
    const path = font.getPath(char, 0, 0, size);
    const box = path.getBoundingBox();
    return {
      d: path.toPathData(2),
      advance: font.getAdvanceWidth(char, size),
      cx: round((box.x1 + box.x2) / 2),
      cy: round((box.y1 + box.y2) / 2),
    };
  });
}

const wordByStyle = {
  'classic-handstyle': 'TAGS',
  'philly-wickets': 'PHIL',
  pixacao: 'PIX',
  'bus-flow': 'FLOW',
  'bubble-letters': 'BUB',
  hollows: 'HOLLOW',
  'stomp-block': 'STOMP',
  'one-liner': 'ONE',
  'straight-letter': 'STRAIGHT',
  blockbuster: 'BIG',
  'old-school': 'OLD',
  'semi-wildstyle': 'SEMI',
  'full-wildstyle': 'WILD',
  burner: 'BURN',
  'computer-rock': 'ROCK',
  'daim-3d': 'DAIM',
  anamorphic: 'DEPTH',
  chrome: 'CHROME',
  calligraffiti: 'CALLI',
  'anti-style': 'ANTI',
  character: 'CHAR',
  'stencil-wheatpaste': 'STENCIL',
};

function specimen(style, r) {
  const text = wordByStyle[style.id];
  const w = word(text);
  const category = style.category;

  if (category === 'tag') {
    const skew = style.id === 'one-liner' ? -4 : -11;
    return `<g transform="${w.place(`skewX(${skew}) rotate(-4 480 238)`)}"><path d="${w.d}" fill="#111"/></g><path d="M110 350 q190 30 380 0 t360 -14" fill="none" stroke="#111" stroke-width="3" opacity=".35"/>`;
  }

  if (category === 'throwup') {
    let result = `<g transform="${w.place()}"><path d="${w.d}" fill="#F5F5F3" stroke="#111" stroke-width="15" stroke-linejoin="round" paint-order="stroke"/><path d="${w.d}" fill="none" stroke="#111" stroke-width="3" opacity=".35" transform="translate(-7 -7)"/></g>`;
    if (style.id === 'stomp-block') result += `<rect x="120" y="336" width="700" height="8" fill="#111" opacity=".5"/>`;
    return result;
  }

  if (style.id === 'computer-rock') {
    let grid = '';
    for (let x = 120; x <= 840; x += 40) grid += `<path d="M${x} 110 V352"/>`;
    for (let y = 120; y <= 350; y += 40) grid += `<path d="M110 ${y} H850"/>`;
    return `<g transform="${w.place()}"><path d="${w.d}" fill="#111"/></g><g stroke="#F5F5F3" stroke-width="2" opacity=".55">${grid}</g>`;
  }

  if (category === 'wildstyle') {
    const parts = letters(text);
    const total = parts.reduce((sum, part) => sum + part.advance, 0);
    const scale = Math.min(730 / total, 220 / 170);
    let cursor = 100;
    return parts
      .map((part, index) => {
        const width = part.advance * scale;
        const cx = round(cursor + width / 2);
        const cy = round(232 + (r() - 0.5) * 64);
        const angle = round(-12 + r() * 24);
        const transform = `translate(${cx} ${cy}) rotate(${angle}) scale(${round(scale)}) translate(${-part.cx} ${-part.cy})`;
        cursor += width + 16;
        const arrow = index === parts.length - 1 ? `<path d="M${round(cx + width / 2 + 6)} ${cy} l -24 -14 v 28 Z" fill="#111"/>` : '';
        return `<g transform="${transform}"><path d="${part.d}" fill="${index % 2 ? '#111' : '#F5F5F3'}" stroke="#111" stroke-width="${index % 2 ? 0 : 7}"/></g>${arrow}`;
      })
      .join('');
  }

  if (category === 'threeD' && style.id !== 'chrome') {
    const perspective = style.id === 'anamorphic';
    let result = '';
    for (let layer = 7; layer >= 1; layer--) {
      const dx = layer * (perspective ? 28 : 22);
      const dy = layer * (perspective ? -18 : -14);
      result += `<g transform="${w.place(`translate(${dx} ${dy})`)}"><path d="${w.d}" fill="#111" opacity="${layer === 1 ? 1 : round(0.07 + (8 - layer) * 0.05)}"/></g>`;
    }
    result += `<g transform="${w.place()}"><path d="${w.d}" fill="${style.id === 'chrome' ? 'url(#silver)' : '#111'}" stroke="#111" stroke-width="2"/></g>`;
    if (perspective) {
      for (const [x, y] of [[140, 340], [820, 340], [140, 130], [820, 130]]) {
        result += `<path d="M${x} ${y} L 900 62" stroke="#111" stroke-width="1" opacity=".14"/>`;
      }
    }
    return result;
  }

  if (style.id === 'chrome') {
    return `<defs><linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111"/><stop offset=".26" stop-color="#C9C9C9"/><stop offset=".5" stop-color="#F5F5F3"/><stop offset=".74" stop-color="#8A8A8A"/><stop offset="1" stop-color="#111"/></linearGradient></defs><g transform="${w.place()}"><path d="${w.d}" fill="url(#silver)" stroke="#111" stroke-width="3"/><path d="${w.d}" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".45" transform="translate(-5 -7)"/></g>`;
  }

  if (style.id === 'calligraffiti') {
    return `<g transform="${w.place(`skewX(-8)`)}"><path d="${w.d}" fill="#111"/><path d="${w.d}" fill="#F5F5F3" opacity=".9" transform="translate(-8 -10) scale(.97)"/></g><path d="M110 350 q220 26 420 -4 t340 -10" fill="none" stroke="#111" stroke-width="4" opacity=".45"/>`;
  }

  if (style.id === 'anti-style') {
    let chops = '';
    for (let i = 0; i < 9; i++) {
      chops += `<rect x="${round(150 + r() * 620)}" y="${round(120 + r() * 220)}" width="${round(50 + r() * 120)}" height="${round(8 + r() * 22)}" fill="#F5F5F3"/>`;
    }
    return `<g transform="${w.place()}"><path d="${w.d}" fill="#111"/></g>${chops}<path d="M120 130 L840 350 M840 130 L120 350" stroke="#111" stroke-width="2" opacity=".18"/>`;
  }

  if (style.id === 'character') {
    return `<g transform="${w.place()}"><path d="${w.d}" fill="#111"/></g><circle cx="480" cy="180" r="54" fill="#F5F5F3" stroke="#111" stroke-width="5"/><circle cx="460" cy="168" r="8" fill="#111"/><circle cx="500" cy="168" r="8" fill="#111"/><path d="M458 198 q22 18 44 0" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>`;
  }

  if (style.id === 'stencil-wheatpaste') {
    return `<g transform="${w.place()}"><path d="${w.d}" fill="#111"/></g><rect x="96" y="208" width="768" height="18" fill="#F5F5F3"/><rect x="96" y="284" width="768" height="16" fill="#F5F5F3"/>`;
  }

  return `<g transform="${w.place()}"><path d="${w.d}" fill="#111"/></g>`;
}

const categoryNames = new Map(data.categories.map((item) => [item.id, item.name]));

for (const [index, style] of data.styles.entries()) {
  const random = rng(hash(style.id));
  const number = String(index + 1).padStart(2, '0');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 480" width="960" height="480" role="img" aria-label="${esc(style.name)} specimen">
<rect width="960" height="480" fill="#F5F5F3"/>
<g stroke="#111" stroke-width="1" opacity=".05">${[96, 192, 288, 384, 480, 576, 672, 768, 864].map((x) => `<path d="M${x} 0 V408"/>`).join('')}${[96, 192, 288, 384].map((y) => `<path d="M0 ${y} H960"/>`).join('')}</g>
${specimen(style, random)}
<path d="M32 408 H928" stroke="#111" stroke-width="1" opacity=".16"/>
<text x="32" y="54" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="500" letter-spacing="2" fill="#111" opacity=".45">SPECIMEN ${number} / 22</text>
<text x="32" y="452" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="500" letter-spacing="1" fill="#111">${esc(style.name.toUpperCase())}</text>
<text x="928" y="452" text-anchor="end" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="500" letter-spacing="1.5" fill="#111" opacity=".5">${esc(categoryNames.get(style.category).toUpperCase())}</text>
</svg>
`;
  writeFileSync(resolve(out, `${style.id}.svg`), svg);
}

console.log(`wrote ${data.styles.length} specimens to apps/web/public/art`);
