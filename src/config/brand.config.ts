import type { KitConfig } from './kit.config';

function generateColorScale(baseColor: string) {
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const scale: Record<number, string> = {};

  for (let i = 0; i <= 9; i++) {
    const factor = i * 0.1;
    const newR = Math.round(r + (255 - r) * factor);
    const newG = Math.round(g + (255 - g) * factor);
    const newB = Math.round(b + (255 - b) * factor);
    scale[(i + 1) * 50] = `rgb(${newR}, ${newG}, ${newB})`;
  }

  scale[500] = baseColor;

  for (let i = 1; i <= 4; i++) {
    const factor = i * 0.2;
    const newR = Math.round(r * (1 - factor));
    const newG = Math.round(g * (1 - factor));
    const newB = Math.round(b * (1 - factor));
    scale[(i + 5) * 100] = `rgb(${newR}, ${newG}, ${newB})`;
  }

  return scale;
}

export function createBrandConfig(config: KitConfig) {
  const primaryScale = generateColorScale(config.colors.primary);
  const accentScale = generateColorScale(config.colors.accent);
  const neutralScale = generateColorScale(config.colors.neutral);

  return {
    name: config.brand.name,
    tagline: config.brand.tagline,
    description: config.brand.description,
    colors: {
      primary: primaryScale,
      accent: accentScale,
      neutral: neutralScale,
      semantic: {
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        info: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      surface: {
        light: {
          background: '#ffffff',
          foreground: '#0a0a0b',
          muted: '#f4f4f5',
          mutedForeground: '#71717a',
        },
        dark: {
          background: '#0a0a0b',
          foreground: '#fafafa',
          muted: '#27272a',
          mutedForeground: '#a1a1aa',
        },
      },
    },
    typography: {
      display: config.typography.display,
      body: config.typography.body,
      mono: config.typography.mono || 'JetBrains Mono',
      scale: {
        xs: { size: '12px', lineHeight: '16px', weight: 400 },
        sm: { size: '14px', lineHeight: '20px', weight: 400 },
        base: { size: '16px', lineHeight: '24px', weight: 400 },
        lg: { size: '18px', lineHeight: '28px', weight: 500 },
        xl: { size: '20px', lineHeight: '28px', weight: 600 },
        '2xl': { size: '24px', lineHeight: '32px', weight: 600 },
        '3xl': { size: '30px', lineHeight: '36px', weight: 700 },
        '4xl': { size: '36px', lineHeight: '40px', weight: 700 },
        '5xl': { size: '48px', lineHeight: '48px', weight: 800 },
        '6xl': { size: '60px', lineHeight: '60px', weight: 800 },
      },
    },
    spacing: {
      0: '0',
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      8: '32px',
      10: '40px',
      12: '48px',
      16: '64px',
      20: '80px',
      24: '96px',
    },
    radius: {
      none: '0',
      sm: '4px',
      default: '6px',
      md: '8px',
      lg: '12px',
      xl: '16px',
      '2xl': '24px',
      full: '9999px',
    },
    shadows: {
      xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    },
    animations: {
      fast: '100ms ease-out',
      normal: '200ms ease-in-out',
      slow: '300ms ease-in-out',
      slower: '500ms ease-in-out',
    },
  };
}

export type BrandConfig = ReturnType<typeof createBrandConfig>;

