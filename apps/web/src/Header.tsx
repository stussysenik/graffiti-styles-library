import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { color, type HoverState, text } from './tokens';
import type { DataSource } from './useLibrary';

export type Section = 'styles' | 'archives' | 'about';

interface HeaderProps {
  source: DataSource;
  active: Section;
  onNavigate: (section: Section) => void;
}

const sections: Array<{ id: Section; label: string }> = [
  { id: 'styles', label: 'Styles' },
  { id: 'archives', label: 'Archives' },
  { id: 'about', label: 'About' },
];

export function Header({ source, active, onNavigate }: HeaderProps) {
  const { width } = useWindowDimensions();
  const wide = width >= 768;

  return (
    <View style={[styles.bar, { paddingHorizontal: wide ? 56 : 24 }]}>
      <Pressable onPress={() => onNavigate('styles')} accessibilityRole="link">
        <Text style={styles.wordmark}>Graffiti Index</Text>
      </Pressable>

      <View style={[styles.right, { gap: wide ? 32 : 16 }]}>
        <View style={[styles.nav, { gap: wide ? 24 : 12 }]}>
          {sections.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => onNavigate(item.id)}
              style={({ hovered }: HoverState) => [styles.navItem, hovered && styles.navHover]}
              accessibilityRole="link"
            >
              <Text style={[text.micro, item.id === active ? styles.navActive : styles.navIdle]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {wide && (
          <View style={styles.source}>
            <View style={[styles.dot, source === 'live' ? styles.dotLive : styles.dotBundled]} />
            <Text style={text.micro}>{source === 'live' ? 'API live' : 'Bundled'}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: color.border,
    backgroundColor: color.canvas,
  },
  wordmark: {
    fontFamily: text.micro.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: color.ink,
  },
  right: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center' },
  nav: { flexDirection: 'row', alignItems: 'center' },
  navItem: { paddingHorizontal: 6, paddingVertical: 8, borderRadius: 4 },
  navHover: { backgroundColor: color.hover },
  navActive: { color: color.ink },
  navIdle: { color: color.ink2 },
  source: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 24,
    borderLeftWidth: 1,
    borderLeftColor: color.border,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotLive: { backgroundColor: color.ink },
  dotBundled: { backgroundColor: color.ink4 },
});
