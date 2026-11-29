export type HoverState = { pressed: boolean; hovered?: boolean; focused?: boolean };

export const color = {
  canvas: '#FFFFFF',
  ink: '#000000',
  ink2: 'rgba(0, 0, 0, 0.64)',
  ink3: 'rgba(0, 0, 0, 0.56)',
  ink4: 'rgba(0, 0, 0, 0.44)',
  border: 'rgba(0, 0, 0, 0.10)',
  borderStrong: 'rgba(0, 0, 0, 0.18)',
  hover: 'rgba(0, 0, 0, 0.05)',
  pressed: 'rgba(0, 0, 0, 0.09)',
  wash: 'rgba(0, 0, 0, 0.04)',
} as const;

export const font = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';

export const text = {
  micro: { fontFamily: font, fontSize: 11, lineHeight: 16, fontWeight: '500' as const },
  small: { fontFamily: font, fontSize: 12, lineHeight: 18, fontWeight: '400' as const },
  body: { fontFamily: font, fontSize: 14, lineHeight: 22, fontWeight: '400' as const },
  lead: { fontFamily: font, fontSize: 16, lineHeight: 26, fontWeight: '400' as const },
  section: { fontFamily: font, fontSize: 20, lineHeight: 28, fontWeight: '500' as const },
  title: { fontFamily: font, fontSize: 44, lineHeight: 48, fontWeight: '500' as const },
  titleNarrow: { fontFamily: font, fontSize: 32, lineHeight: 38, fontWeight: '500' as const },
} as const;

export const layout = {
  pageMax: 1160,
  gutter: 8,
  padMobile: 24,
  padDesktop: 56,
  chapter: 96,
  chapterMobile: 64,
} as const;
