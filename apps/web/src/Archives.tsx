import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { ArchiveSource } from '@graffiti/data';
import { color, layout, text } from './tokens';

interface ArchivesProps {
  archives: ArchiveSource[];
}

const groups: Array<{ id: ArchiveSource['group']; label: string }> = [
  { id: 'archives', label: 'Archives & visual databases' },
  { id: 'taxonomies', label: 'Taxonomies & digital letter libraries' },
];

export function Archives({ archives }: ArchivesProps) {
  const { width } = useWindowDimensions();
  const wide = width >= 768;
  const pad = wide ? layout.padDesktop : layout.padMobile;

  return (
    <View style={[styles.chapter, { paddingHorizontal: pad }]}>
      <View style={styles.head}>
        <Text style={[text.micro, styles.kicker]}>Reference</Text>
        <Text style={[text.section, styles.title]}>Archives & taxonomies</Text>
        <Text style={[text.body, styles.lead]}>
          Sources for studying regional evolution, letter anatomy, and authentic style families.
        </Text>
      </View>

      <View style={[styles.grid, wide ? styles.gridWide : styles.gridNarrow]}>
        {groups.map((group) => {
          const items = archives.filter((archive) => archive.group === group.id);
          return (
            <View key={group.id} style={styles.group}>
              <Text style={[text.micro, styles.groupLabel]}>{group.label}</Text>
              <View style={styles.rows}>
                {items.map((archive) => (
                  <View key={archive.id} style={styles.row}>
                    <View style={styles.rowTop}>
                      <Text style={styles.name}>{archive.name}</Text>
                      <Text style={[text.micro, styles.kind]}>{archive.kind}</Text>
                    </View>
                    <Text style={[text.small, styles.description]}>{archive.description}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chapter: { paddingBottom: 16 },
  head: { gap: 10, marginBottom: 48 },
  kicker: { color: color.ink4 },
  title: { color: color.ink, marginTop: 4 },
  lead: { color: color.ink2, maxWidth: 620 },
  grid: { gap: 64 },
  gridWide: { flexDirection: 'row' },
  gridNarrow: { flexDirection: 'column', gap: 48 },
  group: { flex: 1 },
  groupLabel: { color: color.ink4, marginBottom: 16 },
  rows: { borderTopWidth: 1, borderTopColor: color.border },
  row: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: color.border, gap: 6 },
  rowTop: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 16 },
  name: { fontFamily: text.body.fontFamily, fontSize: 14, lineHeight: 20, fontWeight: '500', color: color.ink },
  kind: { color: color.ink4 },
  description: { color: color.ink3 },
});
