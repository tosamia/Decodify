
import type { Theme, ThemeName } from '@/types';

/**
 * Visual themes for the different realms of Decodify.
 */
export const THEMES: Record<ThemeName, Theme> = {
  meadow: {
    sky: 0x7dc4e8,
    hillFar: 0x9fd39a,
    hillNear: 0x6fb56a,
    cloud: 0xf6fbff,
    accent: 0x3f8f4a,
  },

  cave: {
    sky: 0x191a2b,
    hillFar: 0x2b2d46,
    hillNear: 0x3a3d5c,
    cloud: 0x4b4e73,
    accent: 0x8f7bd8,
  },

  dusk: {
    sky: 0x3b2b57,
    hillFar: 0x5b3f74,
    hillNear: 0x7c4f7e,
    cloud: 0xf0b8a8,
    accent: 0xe38f5c,
  },

  lava: {
    sky: 0x190d18,
    hillFar: 0x49202b,
    hillNear: 0x822d24,
    cloud: 0xff7545,
    accent: 0xffa126,
  },

  ice: {
    sky: 0x101d38,
    hillFar: 0x284d75,
    hillNear: 0x397da0,
    cloud: 0xc9f5ff,
    accent: 0x63e5ff,
  },
};

export function resolveTheme(name?: string): Theme {
  if (name && name in THEMES) {
    return THEMES[name as ThemeName];
  }

  return THEMES.meadow;
}
