import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { LayoutChangeEvent, ScrollViewInstance } from 'react-native';
import { Archives } from './src/Archives';
import { Footer } from './src/Footer';
import { Header } from './src/Header';
import type { Section } from './src/Header';
import { StyleBrowser } from './src/StyleBrowser';
import { color, layout, text } from './src/tokens';
import { useLibrary } from './src/useLibrary';

export default function App() {
  const { library, source } = useLibrary();
  const { width } = useWindowDimensions();
  const wide = width >= 768;
  const pad = wide ? layout.padDesktop : layout.padMobile;

  const scrollRef = useRef<ScrollViewInstance>(null);
  const offsets = useRef<Record<Section, number>>({ styles: 0, archives: 0, about: 0 });
  const [active, setActive] = useState<Section>('styles');

  const navigate = (section: Section) => {
    setActive(section);
    scrollRef.current?.scrollTo({ y: Math.max(0, offsets.current[section] - 56), animated: true });
  };

  const measure = (section: Section) => (event: LayoutChangeEvent) => {
    offsets.current[section] = event.nativeEvent.layout.y;
  };

  return (
    <View style={styles.root}>
      <Header source={source} active={active} onNavigate={navigate} />

      <ScrollView ref={scrollRef} style={styles.scroll} contentContainerStyle={styles.content}>
        <View onLayout={measure('styles')}>
          <View style={[styles.hero, { paddingHorizontal: pad }]}>
            <Text style={[text.micro, styles.kicker]}>Reference library / v1.0</Text>
            <Text style={[wide ? text.title : text.titleNarrow, styles.title]}>
              A universal index of{' '}
              <Text style={styles.titleMuted}>graffiti lettering</Text>
            </Text>
            <Text style={[text.lead, styles.lead]}>
              Six categories, twenty-two styles, and the archives behind them — one place to study
              how letters move, fill, and break.
            </Text>

            <View style={styles.stats}>
              <Stat value={String(library.categories.length)} label="Categories" />
              <Stat value={String(library.styles.length)} label="Styles" />
              <Stat value={String(library.archives.length)} label="Archives" />
            </View>
          </View>

          <StyleBrowser
            categories={library.categories}
            items={library.styles}
            archives={library.archives}
          />
        </View>

        <View onLayout={measure('archives')} style={styles.chapterSpacing}>
          <Archives archives={library.archives} />
        </View>

        <View onLayout={measure('about')} style={styles.chapterSpacing}>
          <About wide={wide} pad={pad} />
          <Footer />
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={[text.micro, styles.statLabel]}>{label}</Text>
    </View>
  );
}

const method = [
  {
    number: '01',
    title: 'Style cards',
    body: 'One record holds the narrative, key traits, letter anatomy, and brush preset for a style.',
  },
  {
    number: '02',
    title: 'Brush mapping',
    body: 'Every card carries a cap type, spray radius, drip factor, and opacity value for canvas presets.',
  },
  {
    number: '03',
    title: 'Offline-first',
    body: 'The typed dataset is bundled with the app. The Hono API serves the same library when reachable.',
  },
];

function About({ wide, pad }: { wide: boolean; pad: number }) {
  return (
    <View style={[styles.about, { paddingHorizontal: pad, paddingBottom: wide ? layout.chapter : layout.chapterMobile }]}>
      <View style={styles.head}>
        <Text style={[text.micro, styles.kicker]}>Method</Text>
        <Text style={[text.section, styles.titleSmall]}>How the index works</Text>
        <Text style={[text.body, styles.leadSmall]}>
          A style is treated as both a reference card and a functional painting preset.
        </Text>
      </View>

      <View style={[styles.methodGrid, wide ? styles.methodWide : styles.methodNarrow]}>
        {method.map((item) => (
          <View key={item.number} style={styles.methodItem}>
            <Text style={[text.micro, styles.methodNumber]}>{item.number}</Text>
            <Text style={styles.methodTitle}>{item.title}</Text>
            <Text style={[text.small, styles.methodBody]}>{item.body}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.canvas },
  scroll: { flex: 1 },
  content: { paddingBottom: 0 },
  hero: { paddingTop: 96, paddingBottom: 8 },
  kicker: { color: color.ink4 },
  title: { color: color.ink, marginTop: 20, maxWidth: 900 },
  titleMuted: { color: color.ink4 },
  lead: { color: color.ink2, marginTop: 24, maxWidth: 620 },
  stats: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: color.border, marginTop: 56, paddingTop: 20 },
  stat: { flex: 1, gap: 2 },
  statValue: { fontFamily: text.title.fontFamily, fontSize: 24, lineHeight: 30, fontWeight: '500', color: color.ink },
  statLabel: { color: color.ink4 },
  chapterSpacing: { paddingTop: 32 },
  about: { paddingTop: 16 },
  head: { gap: 8, marginBottom: 40 },
  titleSmall: { color: color.ink, marginTop: 4 },
  leadSmall: { color: color.ink2, maxWidth: 620 },
  methodGrid: { gap: 48 },
  methodWide: { flexDirection: 'row' },
  methodNarrow: { flexDirection: 'column', gap: 32 },
  methodItem: { flex: 1, gap: 6, borderTopWidth: 1, borderTopColor: color.border, paddingTop: 16 },
  methodNumber: { color: color.ink4 },
  methodTitle: { fontFamily: text.body.fontFamily, fontSize: 15, lineHeight: 22, fontWeight: '500', color: color.ink },
  methodBody: { color: color.ink3 },
});
