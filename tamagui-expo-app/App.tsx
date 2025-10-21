import React, { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { TamaguiProvider, Theme, YStack, XStack, H1, H2, Text, Button, Switch } from 'tamagui'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import tamaguiConfig from './src/theme/theme'
import { CubeButton } from './src/components/CubeButton'

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const [count, setCount] = useState(0)

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig}>
        <Theme name={isDark ? 'dark' : 'light'}>
          <SafeAreaView style={{ flex: 1 }}>
            <YStack
              flex={1}
              backgroundColor="$bg"
              padding="$24"
              space="$20"
            >
              <StatusBar style={isDark ? 'light' : 'dark'} />

              {/* Header */}
              <YStack space="$8">
                <H1 color="$color" fontSize={32} fontWeight="700">
                  Tamagui Expo App
                </H1>
                <Text color="$color" opacity={0.7} fontSize={16}>
                  Beautiful UI with teal → blue gradient theme
                </Text>
              </YStack>

              {/* Theme Toggle */}
              <XStack
                space="$12"
                alignItems="center"
                padding="$16"
                borderRadius="$12"
                borderWidth={1}
                borderColor="$borderColor"
              >
                <Text color="$color" fontSize={16} fontWeight="500">
                  {isDark ? 'Dark' : 'Light'} Mode
                </Text>
                <Switch
                  checked={isDark}
                  onCheckedChange={setIsDark}
                  size="$4"
                >
                  <Switch.Thumb animation="quick" />
                </Switch>
              </XStack>

              {/* Counter Demo */}
              <YStack
                space="$16"
                padding="$24"
                borderRadius="$16"
                borderWidth={1}
                borderColor="$borderColor"
                backgroundColor="$bg"
              >
                <H2 color="$color" fontSize={24} fontWeight="600">
                  Counter Demo
                </H2>
                <Text color="$color" fontSize={48} fontWeight="700" textAlign="center">
                  {count}
                </Text>

                <XStack space="$12" justifyContent="center">
                  <CubeButton
                    title="Increment"
                    onPress={() => setCount(count + 1)}
                  />
                  <CubeButton
                    title="Decrement"
                    onPress={() => setCount(count - 1)}
                  />
                </XStack>

                <Button
                  onPress={() => setCount(0)}
                  backgroundColor="transparent"
                  borderColor="$borderColor"
                  borderWidth={1}
                  color="$color"
                  marginTop="$8"
                >
                  Reset
                </Button>
              </YStack>

              {/* Color Palette Showcase */}
              <YStack space="$12">
                <Text color="$color" fontSize={18} fontWeight="600">
                  Theme Colors
                </Text>
                <XStack space="$8" flexWrap="wrap">
                  <ColorBox color="#00B4DB" label="Primary A" />
                  <ColorBox color="#0083B0" label="Primary B" />
                  <ColorBox color="#00C6E0" label="Hover A" />
                  <ColorBox color="#0092C4" label="Hover B" />
                </XStack>
              </YStack>

              {/* Button Variants */}
              <YStack space="$12">
                <Text color="$color" fontSize={18} fontWeight="600">
                  Button Styles
                </Text>
                <YStack space="$8">
                  <CubeButton
                    title="Primary Action"
                    onPress={() => console.log('Primary clicked')}
                  />
                  <CubeButton
                    title="Disabled Button"
                    disabled
                  />
                </YStack>
              </YStack>
            </YStack>
          </SafeAreaView>
        </Theme>
      </TamaguiProvider>
    </SafeAreaProvider>
  )
}

// Helper component for color palette
const ColorBox = ({ color, label }: { color: string; label: string }) => (
  <YStack space="$4" alignItems="center">
    <YStack
      width={60}
      height={60}
      backgroundColor={color}
      borderRadius="$8"
      borderWidth={1}
      borderColor="rgba(255,255,255,0.2)"
    />
    <Text color="$color" fontSize={12} opacity={0.7}>
      {label}
    </Text>
  </YStack>
)
