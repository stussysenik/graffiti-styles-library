import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { color, layout, text } from './tokens';

export function Footer() {
  const { width } = useWindowDimensions();
  const wide = width >= 768;
  const pad = wide ? layout.padDesktop : layout.padMobile;

  return (
    <View style={[styles.footer, { paddingHorizontal: pad }]}>
      <View style={[styles.grid, wide ? styles.gridWide : styles.gridNarrow]}>
        <View style={styles.block}>
          <Text style={[text.small, styles.label]}>Graffiti Index</Text>
          <Text style={[text.small, styles.value]}>
            A reference library for graffiti lettering, structure, and brush presets.
          </Text>
        </View>
        <View style={styles.block}>
          <Text style={[text.micro, styles.label]}>Library</Text>
          <Text style={[text.small, styles.value]}>6 categories</Text>
          <Text style={[text.small, styles.value]}>22 styles</Text>
          <Text style={[text.small, styles.value]}>7 archives</Text>
        </View>
        <View style={styles.block}>
          <Text style={[text.micro, styles.label]}>Sources</Text>
          <Text style={[text.small, styles.value]}>Archival databases</Text>
          <Text style={[text.small, styles.value]}>Font taxonomies</Text>
          <Text style={[text.small, styles.value]}>Writer terminology</Text>
        </View>
      </View>
      <Text style={[text.micro, styles.footnote]}>Descriptions are editorial summaries. No images are embedded.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderTopColor: color.border,
    paddingTop: 40,
    paddingBottom: 48,
  },
  grid: { flexDirection: 'row' },
  gridWide: { gap: 80 },
  gridNarrow: { flexDirection: 'column', gap: 24 },
  block: { flex: 1, gap: 4 },
  label: { color: color.ink, fontWeight: '500' },
  value: { color: color.ink3 },
  footnote: { color: color.ink4, marginTop: 40 },
});
