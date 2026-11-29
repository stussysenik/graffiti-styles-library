import { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import type { ArchiveSource, CategoryId, Difficulty, GraffitiStyle, StyleCategory } from '@graffiti/data';
import { color, type HoverState, layout, text } from './tokens';

interface StyleBrowserProps {
  categories: StyleCategory[];
  items: GraffitiStyle[];
  archives: ArchiveSource[];
}

type CategoryFilter = CategoryId | 'all';
type DifficultyFilter = Difficulty | 'all';

const difficulties: Difficulty[] = [1, 2, 3, 4, 5];

function filterStyles(
  styles: GraffitiStyle[],
  query: string,
  category: CategoryFilter,
  difficulty: DifficultyFilter,
): GraffitiStyle[] {
  const term = query.trim().toLowerCase();

  return styles.filter((style) => {
    if (category !== 'all' && style.category !== category) return false;
    if (difficulty !== 'all' && style.difficulty !== difficulty) return false;
    if (!term) return true;

    return [style.name, style.description, style.origin, style.era, ...style.keyTraits, ...style.anatomy]
      .join(' ')
      .toLowerCase()
      .includes(term);
  });
}

export function StyleBrowser({ categories, items, archives }: StyleBrowserProps) {
  const { width } = useWindowDimensions();
  const wide = width >= 768;
  const pad = wide ? layout.padDesktop : layout.padMobile;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<'rows' | 'grid'>('rows');

  const visible = useMemo(
    () => filterStyles(items, query, category, difficulty),
    [items, query, category, difficulty],
  );

  const filtered = query.length > 0 || category !== 'all' || difficulty !== 'all';

  const clear = () => {
    setQuery('');
    setCategory('all');
    setDifficulty('all');
  };

  return (
    <View style={[styles.browser, { paddingHorizontal: pad }]}>
      <View style={styles.toolbar}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search styles, traits, anatomy"
          placeholderTextColor={color.ink4}
          style={styles.search}
          accessibilityLabel="Search styles"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipScroll}
          contentContainerStyle={styles.chipRow}
        >
          <Chip label="All" active={category === 'all'} onPress={() => setCategory('all')} />
          {categories.map((item) => (
            <Chip
              key={item.id}
              label={item.name}
              active={category === item.id}
              onPress={() => setCategory(item.id === category ? 'all' : item.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.difficultyRow}>
          <Text style={[text.micro, styles.filterLabel]}>Difficulty</Text>
          <Chip label="All" active={difficulty === 'all'} compact onPress={() => setDifficulty('all')} />
          {difficulties.map((level) => (
            <Chip
              key={level}
              label={String(level)}
              compact
              active={difficulty === level}
              onPress={() => setDifficulty(level === difficulty ? 'all' : level)}
            />
          ))}
        </View>

        <View style={styles.countRow}>
          <Text style={[text.micro, styles.count]}>
            {visible.length} {visible.length === 1 ? 'style' : 'styles'}
          </Text>
          <View style={styles.viewToggle}>
            <Chip label="Rows" compact active={view === 'rows'} onPress={() => setView('rows')} />
            <Chip label="Grid" compact active={view === 'grid'} onPress={() => setView('grid')} />
          </View>
          {filtered && (
            <Pressable onPress={clear} style={({ hovered }: HoverState) => [styles.clear, hovered && styles.clearHover]}>
              <Text style={[text.small, styles.clearText]}>Clear</Text>
            </Pressable>
          )}
        </View>
      </View>

      {visible.length === 0 ? (
        <View style={styles.empty}>
          <Text style={text.body}>No styles match this filter.</Text>
          <Pressable onPress={clear} style={({ hovered }: HoverState) => [styles.clear, hovered && styles.clearHover]}>
            <Text style={[text.small, styles.clearText]}>Clear filters</Text>
          </Pressable>
        </View>
      ) : view === 'grid' ? (
        <View style={styles.grid}>
          {visible.map((style) => (
            <Pressable
              key={style.id}
              onPress={() => {
                setSelectedId(style.id);
                setView('rows');
              }}
              style={({ hovered }: HoverState) => [styles.gridCard, hovered && styles.gridCardHover]}
              accessibilityRole="button"
            >
              <Image source={{ uri: style.image }} style={styles.gridImage} resizeMode="cover" />
              <Text style={[text.small, styles.gridName]}>{style.name}</Text>
              <Text style={[text.micro, styles.gridMeta]}>
                {categories.find((item) => item.id === style.category)?.name}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : (
        categories.map((group) => {
          const items = visible.filter((style) => style.category === group.id);
          if (items.length === 0) return null;

          return (
            <View key={group.id} style={styles.chapter}>
              <View style={styles.chapterHead}>
                <Text style={[text.micro, styles.index]}>{String(group.index).padStart(2, '0')}</Text>
                <View style={styles.chapterHeadText}>
                  <Text style={[text.section, styles.chapterTitle]}>{group.name}</Text>
                  <Text style={[text.body, styles.tagline]}>{group.tagline}</Text>
                  <Text style={[text.body, styles.chapterDescription]}>{group.description}</Text>
                </View>
                <Text style={[text.micro, styles.count]}>{items.length}</Text>
              </View>

              <View style={styles.rows}>
                {items.map((style) => (
                  <StyleRow
                    key={style.id}
                    style={style}
                    archives={archives}
                    wide={wide}
                    selected={selectedId === style.id}
                    onPress={() => setSelectedId(selectedId === style.id ? null : style.id)}
                  />
                ))}
              </View>
            </View>
          );
        })
      )}
    </View>
  );
}

interface ChipProps {
  label: string;
  active: boolean;
  compact?: boolean;
  onPress: () => void;
}

function Chip({ label, active, compact, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ hovered }: HoverState) => [
        styles.chip,
        compact && styles.chipCompact,
        active && styles.chipActive,
        !active && hovered && styles.chipHover,
      ]}
      accessibilityRole="button"
    >
      <Text style={[compact ? text.micro : text.small, active ? styles.chipTextActive : styles.chipText]}>
        {label}
      </Text>
    </Pressable>
  );
}

interface StyleRowProps {
  style: GraffitiStyle;
  archives: ArchiveSource[];
  wide: boolean;
  selected: boolean;
  onPress: () => void;
}

function StyleRow({ style, archives, wide, selected, onPress }: StyleRowProps) {
  const cap = style.recommendedCap;
  const refs = archives.filter((archive) => style.archiveRefs.includes(archive.id));

  return (
    <Pressable
      onPress={onPress}
      style={({ hovered }: HoverState) => [
        styles.row,
        selected && styles.rowSelected,
        !selected && hovered && styles.rowHover,
      ]}
      accessibilityRole="button"
      accessibilityState={{ expanded: selected }}
    >
      <View style={styles.rowBody}>
        <Image source={{ uri: style.image }} style={[styles.thumb, !wide && styles.thumbNarrow]} resizeMode="cover" />
        <View style={styles.rowText}>
          <View style={styles.rowTop}>
            <Text style={[styles.rowName, selected && styles.rowNameSelected]}>{style.name}</Text>
            <View style={styles.rowMeta}>
              <Text style={[text.micro, styles.meta]}>{style.difficulty}/5</Text>
              {wide && <Text style={[text.micro, styles.meta]}>{cap.type} cap</Text>}
            </View>
          </View>
          <View style={styles.rowSub}>
            <Text style={[text.small, styles.rowOrigin]}>{style.origin}</Text>
            <Text style={[text.small, styles.rowDot]}>·</Text>
            <Text style={[text.small, styles.rowOrigin]}>{style.era}</Text>
          </View>
        </View>
      </View>

      {selected && (
        <View style={styles.detail}>
          <Image source={{ uri: style.image }} style={styles.detailImage} resizeMode="cover" />
          <Text style={[text.body, styles.detailDescription]}>{style.description}</Text>

          <DetailLine label="Traits" value={style.keyTraits.join(' · ')} />
          <DetailLine label="Anatomy" value={style.anatomy.join(' · ')} />
          <DetailLine
            label="Brush preset"
            value={`${cap.type} cap · radius ${cap.sprayRadius} · drip ${cap.dripFactor.toFixed(2)} · opacity ${cap.opacity.toFixed(2)}`}
          />
          <DetailLine label="Archives" value={refs.map((archive) => archive.name).join(' · ')} />

          <View style={styles.paletteLine}>
            <Text style={[text.micro, styles.detailLabel]}>Palette</Text>
            <View style={styles.swatches}>
              {style.palette.map((hex) => (
                <View key={hex} style={styles.swatchGroup}>
                  <View style={[styles.swatch, { backgroundColor: hex }]} />
                  <Text style={[text.micro, styles.hex]}>{hex}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
}

function DetailLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailLine}>
      <Text style={[text.micro, styles.detailLabel]}>{label}</Text>
      <Text style={[text.small, styles.detailValue]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  browser: { paddingTop: 56, paddingBottom: 16 },
  toolbar: { gap: 16, paddingBottom: 48 },
  search: {
    height: 44,
    borderRadius: 6,
    backgroundColor: color.wash,
    paddingHorizontal: 14,
    fontFamily: text.body.fontFamily,
    fontSize: 14,
    color: color.ink,
  },
  chipScroll: { flexGrow: 0 },
  chipRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 8 },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: color.border,
    justifyContent: 'center',
    backgroundColor: color.canvas,
  },
  chipCompact: { height: 26, paddingHorizontal: 9 },
  chipActive: { backgroundColor: color.ink, borderColor: color.ink },
  chipHover: { backgroundColor: color.hover },
  chipText: { color: color.ink2 },
  chipTextActive: { color: color.canvas },
  difficultyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  filterLabel: { color: color.ink4, marginRight: 4 },
  countRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  count: { color: color.ink4 },
  viewToggle: { flexDirection: 'row', gap: 4, marginLeft: 'auto' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  gridCard: {
    width: '23%',
    minWidth: 200,
    padding: 8,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: color.border,
    gap: 4,
  },
  gridCardHover: { backgroundColor: color.hover },
  gridImage: { width: '100%', aspectRatio: 2, borderRadius: 2, backgroundColor: color.wash },
  gridName: { color: color.ink, fontWeight: '500' },
  gridMeta: { color: color.ink4 },
  clear: { paddingHorizontal: 6, paddingVertical: 4, borderRadius: 4 },
  clearHover: { backgroundColor: color.hover },
  clearText: { color: color.ink2 },
  empty: { paddingVertical: 64, gap: 16, alignItems: 'flex-start' },
  chapter: { marginBottom: 80 },
  chapterHead: { flexDirection: 'row', gap: 20, alignItems: 'flex-start', marginBottom: 24 },
  index: { color: color.ink4, paddingTop: 5, width: 20 },
  chapterHeadText: { flex: 1, gap: 6 },
  chapterTitle: { color: color.ink },
  tagline: { color: color.ink2 },
  chapterDescription: { color: color.ink3, maxWidth: 640 },
  rows: { borderTopWidth: 1, borderTopColor: color.border },
  row: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: color.border },
  rowSelected: { backgroundColor: color.wash, paddingHorizontal: 12, marginHorizontal: -12 },
  rowHover: { backgroundColor: color.hover, paddingHorizontal: 12, marginHorizontal: -12 },
  rowBody: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  rowText: { flex: 1, minWidth: 0 },
  thumb: {
    width: 148,
    height: 74,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: color.border,
    backgroundColor: color.wash,
  },
  thumbNarrow: { width: 104, height: 52 },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  rowName: { fontFamily: text.body.fontFamily, fontSize: 15, lineHeight: 22, fontWeight: '500', color: color.ink },
  rowNameSelected: { fontWeight: '600' },
  rowMeta: { flexDirection: 'row', gap: 16 },
  meta: { color: color.ink4 },
  rowSub: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  rowOrigin: { color: color.ink3 },
  rowDot: { color: color.ink4, marginHorizontal: 6 },
  detail: { marginTop: 16, gap: 8, maxWidth: 720 },
  detailImage: {
    width: '100%',
    aspectRatio: 2,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: color.border,
    marginBottom: 8,
  },
  detailDescription: { color: color.ink2, marginBottom: 8 },
  detailLine: { flexDirection: 'row', gap: 12 },
  detailLabel: { color: color.ink4, width: 92 },
  detailValue: { color: color.ink3, flex: 1 },
  paletteLine: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  swatches: { flexDirection: 'row', gap: 16, flexWrap: 'wrap' },
  swatchGroup: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 14, height: 14, borderRadius: 2, borderWidth: 1, borderColor: color.borderStrong },
  hex: { color: color.ink3 },
});
