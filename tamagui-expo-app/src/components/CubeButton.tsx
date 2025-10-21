import React from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Text, YStack, styled } from 'tamagui'
import { buttonTokens } from '../theme/theme'

interface CubeButtonProps {
  title: string
  onPress?: () => void
  disabled?: boolean
}

export const CubeButton: React.FC<CubeButtonProps> = ({
  title,
  onPress,
  disabled = false
}) => {
  const [isPressed, setIsPressed] = React.useState(false)
  const [isHovered, setIsHovered] = React.useState(false)

  const getGradientColors = () => {
    if (disabled) return ['#cccccc', '#999999']
    if (isPressed) return buttonTokens.gradient.press
    if (isHovered) return buttonTokens.gradient.hover
    return buttonTokens.gradient.base
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onHoverIn={() => setIsHovered(true)}
      onHoverOut={() => setIsHovered(false)}
      style={styles.container}
    >
      <LinearGradient
        colors={getGradientColors()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <YStack
          paddingHorizontal="$20"
          paddingVertical="$14"
          alignItems="center"
          justifyContent="center"
          borderRadius="$12"
        >
          <Text
            color="$white"
            fontSize="$4"
            fontWeight="600"
            letterSpacing={0.4}
          >
            {title}
          </Text>
        </YStack>
      </LinearGradient>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    borderRadius: 12,
  },
})
