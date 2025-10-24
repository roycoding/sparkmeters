import React, { useState } from 'react'
import { ScrollView } from 'react-native'
import {
  YStack,
  XStack,
  H1,
  H2,
  Text,
  Button,
  Switch,
} from 'tamagui'
import { StyledCard } from '../components/StyledCard'
import { CubeButton } from '../components/CubeButton'
import { GradientCard } from '../components/GradientCard'

interface HomePageProps {
  isDark: boolean
  onToggleTheme: (value: boolean) => void
  onNavigateToDemo: () => void
}

export const HomePage: React.FC<HomePageProps> = ({
  isDark,
  onToggleTheme,
  onNavigateToDemo,
}) => {
  const [count, setCount] = useState(0)

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack padding="$24" space="$24" paddingBottom="$48">
        {/* Header */}
        <YStack space="$12">
          <H1 color="$color" fontSize={36} fontWeight="800">
            Tamagui Expo App
          </H1>
          <Text color="$color" opacity={0.7} fontSize={16} lineHeight={24}>
            Beautiful UI with teal → blue gradient theme
          </Text>
        </YStack>

        {/* Hero Gradient Card */}
        <GradientCard>
          <YStack space="$16">
            <H2 color="white" fontSize={24} fontWeight="700">
              Welcome to Premium Design
            </H2>
            <Text color="white" opacity={0.95} fontSize={16} lineHeight={22}>
              Experience a carefully crafted UI system with beautiful gradients,
              smooth animations, and perfect attention to detail.
            </Text>
            <Button
              backgroundColor="white"
              color="$primaryB"
              fontWeight="600"
              marginTop="$8"
              onPress={onNavigateToDemo}
            >
              View All Components →
            </Button>
          </YStack>
        </GradientCard>

        {/* Theme Toggle */}
        <StyledCard variant="elevated">
          <XStack
            space="$12"
            alignItems="center"
            justifyContent="space-between"
          >
            <YStack space="$4" flex={1}>
              <Text color="$color" fontSize={16} fontWeight="600">
                {isDark ? 'Dark' : 'Light'} Mode
              </Text>
              <Text color="$color" opacity={0.6} fontSize={14}>
                Toggle appearance theme
              </Text>
            </YStack>
            <Switch
              checked={isDark}
              onCheckedChange={onToggleTheme}
              size="$4"
            >
              <Switch.Thumb animation="quick" />
            </Switch>
          </XStack>
        </StyledCard>

        {/* Counter Demo */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Interactive Demo
          </H2>

          <StyledCard variant="elevated">
            <YStack space="$20">
              <Text
                color="$primaryA"
                fontSize={64}
                fontWeight="800"
                textAlign="center"
                letterSpacing={-2}
              >
                {count}
              </Text>

              <XStack space="$12">
                <YStack flex={1}>
                  <CubeButton
                    title="+ Add"
                    onPress={() => setCount(count + 1)}
                  />
                </YStack>
                <YStack flex={1}>
                  <CubeButton
                    title="- Minus"
                    onPress={() => setCount(count - 1)}
                  />
                </YStack>
              </XStack>

              <Button
                onPress={() => setCount(0)}
                backgroundColor="transparent"
                borderColor="$borderColor"
                borderWidth={1}
                color="$color"
                pressStyle={{ opacity: 0.7 }}
              >
                Reset Counter
              </Button>
            </YStack>
          </StyledCard>
        </YStack>

        {/* Quick Stats */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Quick Stats
          </H2>

          <XStack space="$12">
            <StyledCard flex={1} variant="outlined">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryA" fontSize={32} fontWeight="700">
                  50+
                </Text>
                <Text
                  color="$color"
                  opacity={0.7}
                  fontSize={12}
                  textAlign="center"
                >
                  Components
                </Text>
              </YStack>
            </StyledCard>

            <StyledCard flex={1} variant="outlined">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryB" fontSize={32} fontWeight="700">
                  100%
                </Text>
                <Text
                  color="$color"
                  opacity={0.7}
                  fontSize={12}
                  textAlign="center"
                >
                  Responsive
                </Text>
              </YStack>
            </StyledCard>
          </XStack>
        </YStack>

        {/* Features List */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Features
          </H2>

          <StyledCard>
            <YStack space="$16">
              <FeatureItem
                title="Custom Theme System"
                description="Fully customizable design tokens and color palette"
              />
              <FeatureItem
                title="Gradient Components"
                description="Beautiful teal to blue gradient styling"
              />
              <FeatureItem
                title="Dark & Light Modes"
                description="Seamless theme switching support"
              />
              <FeatureItem
                title="TypeScript Ready"
                description="Full type safety and IntelliSense"
              />
            </YStack>
          </StyledCard>
        </YStack>

        {/* CTA */}
        <YStack space="$12">
          <CubeButton
            title="Explore All Components"
            onPress={onNavigateToDemo}
          />
          <Text
            color="$color"
            opacity={0.5}
            fontSize={12}
            textAlign="center"
          >
            View the complete component library
          </Text>
        </YStack>
      </YStack>
    </ScrollView>
  )
}

const FeatureItem: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <XStack space="$12" alignItems="flex-start">
    <YStack
      width={6}
      height={6}
      borderRadius="$round"
      backgroundColor="$primaryA"
      marginTop="$8"
    />
    <YStack space="$4" flex={1}>
      <Text color="$color" fontSize={16} fontWeight="600">
        {title}
      </Text>
      <Text color="$color" opacity={0.7} fontSize={14} lineHeight={20}>
        {description}
      </Text>
    </YStack>
  </XStack>
)
