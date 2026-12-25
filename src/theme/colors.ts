export const colors = {
  // Core dark-first surfaces (charcoal & deep navy)
  background: '#0A0D14',
  backgroundSecondary: '#0E121B',
  surface: '#131826',
  surfaceElevated: '#1A2032',
  surfaceHighlight: '#222940',

  // Hairline borders
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.14)',
  borderAccent: 'rgba(124, 92, 255, 0.35)',

  // Text hierarchy
  textPrimary: '#F3F6FC',
  textSecondary: '#A3B0C8',
  textMuted: '#69758E',
  textInverse: '#0A0D14',

  // Subtle purple & blue brand accents
  purple: '#7C5CFF',
  purpleLight: '#A58DFF',
  purpleSoft: 'rgba(124, 92, 255, 0.16)',

  blue: '#4A8DFF',
  blueLight: '#7EB0FF',
  blueSoft: 'rgba(74, 141, 255, 0.16)',

  // Semantic accents
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.15)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.15)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.15)',
  cyan: '#38BDF8',
  cyanSoft: 'rgba(56, 189, 248, 0.15)',

  // Gradients
  gradients: {
    brand: ['#7C5CFF', '#4A8DFF'] as const,
    brandSubtle: ['rgba(124, 92, 255, 0.22)', 'rgba(74, 141, 255, 0.10)'] as const,
    surfaceGlow: ['#181F33', '#111624'] as const,
    heroCard: ['#1C2240', '#131826'] as const,
  },

  // Tab bar
  tabBarBackground: 'rgba(13, 17, 27, 0.96)',
  tabBarBorder: 'rgba(255, 255, 255, 0.07)',
} as const;
