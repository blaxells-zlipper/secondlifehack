import { Platform } from 'react-native';

export const colors = {
  background: '#fbf4e7',
  surface: '#fff8ea',
  surfaceSoft: '#f4ead7',
  surfaceMint: '#d9f4d1',
  cream: '#fff3dc',
  creamDeep: '#ead9bc',
  leaf: '#19a84f',
  leafDark: '#087b35',
  mint: '#8fe3a4',
  moss: '#365f2d',
  soil: '#243225',
  clay: '#b9712d',
  amber: '#f1b64c',
  sky: '#3f7d88',
  text: '#172119',
  muted: '#687462',
  line: '#eadcc5',
  danger: '#dc2626',
};

export const font = {
  display: Platform.select({
    ios: 'AvenirNextCondensed-Heavy',
    android: 'sans-serif-condensed',
    default: 'system-ui',
  }),
  title: Platform.select({
    ios: 'AvenirNext-DemiBold',
    android: 'sans-serif-medium',
    default: 'system-ui',
  }),
  body: Platform.select({
    ios: 'Avenir Next',
    android: 'sans-serif',
    default: 'system-ui',
  }),
  accent: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }),
};

export const type = {
  hero: {
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '900' as const,
    fontFamily: font.display,
    letterSpacing: 0,
  },
  title: {
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '900' as const,
    fontFamily: font.display,
    letterSpacing: 0,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700' as const,
    fontFamily: font.title,
    letterSpacing: 0,
  },
  section: {
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '800' as const,
    fontFamily: font.title,
    letterSpacing: 0,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500' as const,
    fontFamily: font.body,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '700' as const,
    fontFamily: font.title,
    letterSpacing: 0,
  },
  accent: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700' as const,
    fontFamily: font.accent,
    letterSpacing: 0,
  },
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const shadow = {
  card: {
    shadowColor: '#3f2f18',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 5,
  },
  lift: {
    shadowColor: '#087b35',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 22,
    elevation: 8,
  },
  soft: {
    shadowColor: '#3f2f18',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 3,
  },
};
