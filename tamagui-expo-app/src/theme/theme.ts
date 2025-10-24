// theme.ts — Tamagui theme config generated from the Cube Button preview
// Uses teal → blue palette to match your logo

import { createTamagui } from 'tamagui'

// --- Color tokens (logo-inspired) ---
const colors = {
  white: '#FFFFFF',
  black: '#000000',
  // primary gradient endpoints
  primaryA: '#00B4DB', // teal
  primaryB: '#0083B0', // deep blue
  primaryHoverA: '#00C6E0',
  primaryHoverB: '#0092C4',
  primaryPressA: '#009EC7',
  primaryPressB: '#006C9E',

  // neutrals
  gray50: '#f6f8fb',
  gray900: '#101828',
  night900: '#0b1f32',
  sky50: '#e6f6ff',
}

// --- Themes ---
const themes = {
  light: {
    bg: colors.gray50,
    color: colors.gray900,
    // brand surface
    brandBg: colors.primaryA,
    brandColor: colors.white,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  dark: {
    bg: colors.night900,
    color: colors.sky50,
    brandBg: colors.primaryB,
    brandColor: colors.white,
    borderColor: 'rgba(255,255,255,0.12)',
  },
}

// --- Design tokens ---
const tokens = {
  color: colors,
  radius: { 0: 0, 4: 4, 8: 8, 12: 12, 16: 16, round: 999 },
  space: {
    0: 0, 2: 2, 4: 4, 6: 6, 8: 8, 10: 10, 12: 12, 14: 14,
    16: 16, 20: 20, 24: 24, 32: 32, 40: 40, 48: 48
  },
  size: { 1: 28, 2: 36, 3: 44, 4: 52, 5: 60 },
  zIndex: { 0: 0, 1: 1, 2: 2, 3: 3 },
}

// --- Shorthands ---
const shorthands = {
  px: 'paddingHorizontal',
  py: 'paddingVertical',
  mx: 'marginHorizontal',
  my: 'marginVertical',
} as const

// --- Fonts ---
const fonts = {
  body: {
    family: 'System',
    size: { 3: 16, 4: 18, 5: 20 },
    weight: { 4: '500', 6: '600' },
    lineHeight: { 3: 22, 4: 24, 5: 28 },
    letterSpacing: { 1: 0.4 },
  },
}

// --- Optional: semantic button colors to pair with CubeButton ---
export const buttonTokens = {
  gradient: {
    base: ['#00B4DB', '#0083B0'], // gradient colors for LinearGradient
    hover: ['#00C6E0', '#0092C4'],
    press: ['#009EC7', '#006C9E'],
  },
  text: colors.white,
}

// --- Create Tamagui config ---
export const tamaguiConfig = createTamagui({
  defaultTheme: 'dark',
  themes,
  tokens,
  shorthands,
  fonts,
})

export default tamaguiConfig

export type AppConfig = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}
