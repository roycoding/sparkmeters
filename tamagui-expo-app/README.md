# Tamagui Expo App

A beautiful React Native app built with Expo and Tamagui, featuring a stunning teal → blue gradient theme.

## Features

- **Tamagui UI Framework**: Fast, performant UI components
- **Custom Theme**: Beautiful gradient theme with teal → blue palette
- **CubeButton Component**: Interactive gradient button with hover and press states
- **Dark/Light Mode**: Theme switching support
- **TypeScript**: Full type safety
- **Expo**: Easy development and deployment

## Theme Colors

- **Primary A**: `#00B4DB` (Teal)
- **Primary B**: `#0083B0` (Deep Blue)
- **Hover States**: Lighter gradient variations
- **Press States**: Darker gradient variations

## Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Install dependencies:
```bash
cd tamagui-expo-app
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your platform:
```bash
npm run ios     # Run on iOS simulator
npm run android # Run on Android emulator
npm run web     # Run on web browser
```

## Project Structure

```
tamagui-expo-app/
├── src/
│   ├── components/
│   │   └── CubeButton.tsx    # Gradient button component
│   └── theme/
│       └── theme.ts          # Tamagui theme configuration
├── App.tsx                   # Main app entry point
├── package.json
├── tsconfig.json
├── babel.config.js
└── app.json
```

## Components

### CubeButton

A beautiful gradient button with interactive states:

```tsx
import { CubeButton } from './src/components/CubeButton'

<CubeButton
  title="Click Me"
  onPress={() => console.log('Pressed!')}
/>
```

### Theme

The theme is configured in `src/theme/theme.ts` and includes:
- Color tokens
- Spacing and sizing
- Typography
- Theme variants (light/dark)

## Customization

To customize the theme, edit `src/theme/theme.ts`:

```typescript
const colors = {
  primaryA: '#00B4DB', // Change these colors
  primaryB: '#0083B0',
  // ...
}
```

## License

MIT
