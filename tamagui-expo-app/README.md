# Tamagui Expo App

A beautiful React Native app built with Expo and Tamagui, featuring a stunning teal → blue gradient theme and a comprehensive UI component library.

## Features

- **Tamagui UI Framework**: Fast, performant UI components with zero-runtime styling
- **Custom Theme System**: Beautiful gradient theme with teal → blue palette
- **Complete Component Library**: Buttons, inputs, cards, sliders, switches, and more
- **Tab Navigation**: Smooth navigation between Home and Components showcase
- **Dark/Light Mode**: Seamless theme switching support
- **Gradient Components**: Stunning gradient cards and buttons
- **TypeScript**: Full type safety and IntelliSense
- **Expo**: Easy development and deployment across iOS, Android, and Web
- **High-End Design**: Clean, professional UI with attention to detail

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
│   │   ├── CubeButton.tsx       # Gradient button with interactive states
│   │   ├── StyledCard.tsx       # Card component with variants
│   │   ├── StyledInput.tsx      # Form input with validation
│   │   └── GradientCard.tsx     # Gradient background card
│   ├── screens/
│   │   ├── HomePage.tsx         # Home screen with theme toggle
│   │   └── DemoPage.tsx         # Complete UI showcase
│   └── theme/
│       └── theme.ts             # Tamagui theme configuration
├── App.tsx                      # Main app with navigation
├── package.json
├── tsconfig.json
├── babel.config.js
└── app.json
```

## UI Components

### CubeButton
Interactive gradient button with hover and press states:
```tsx
<CubeButton
  title="Click Me"
  onPress={() => console.log('Pressed!')}
  disabled={false}
/>
```

### StyledCard
Versatile card component with multiple variants:
```tsx
<StyledCard variant="elevated">
  <Text>Card content</Text>
</StyledCard>
```
Variants: `default`, `elevated`, `outlined`

### GradientCard
Beautiful gradient background card:
```tsx
<GradientCard variant="base">
  <Text color="white">Gradient content</Text>
</GradientCard>
```
Variants: `base`, `hover`, `press`

### StyledInput
Form input with labels and validation:
```tsx
<StyledInput
  label="Email"
  placeholder="Enter email"
  value={email}
  onChangeText={setEmail}
  error="Invalid email"
/>
```

## Screens

### HomePage
- Interactive counter demo
- Theme toggle (dark/light mode)
- Quick stats showcase
- Feature list
- Navigation to component library

### DemoPage (Components Showcase)
A comprehensive showcase featuring:
- **Gradient Cards**: Multiple gradient card examples
- **Buttons**: Primary, outlined, text, and disabled states
- **Form Inputs**: Text, password, multiline, and validation states
- **Switches & Controls**: Toggle switches with descriptions
- **Sliders & Progress**: Interactive sliders and progress bars
- **Avatars & Badges**: User avatars and status indicators
- **Card Variants**: Different card styles and elevations
- **Statistics Grid**: Beautiful stat displays
- **Typography**: Complete type scale showcase

## Theme System

The theme is configured in `src/theme/theme.ts` and includes:
- **Color Tokens**: Complete color palette with gradient variations
- **Spacing**: Consistent spacing scale (0-48px)
- **Sizing**: Component size tokens
- **Radius**: Border radius tokens (0-999)
- **Typography**: Font families, sizes, and weights
- **Shorthands**: px, py, mx, my for faster development
- **Theme Variants**: Dark and light mode support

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
