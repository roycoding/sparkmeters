import React from 'react'
import { StyleSheet } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { YStack } from 'tamagui'
import { buttonTokens } from '../theme/theme'

interface GradientCardProps {
  children: React.ReactNode
  variant?: 'base' | 'hover' | 'press'
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  variant = 'base',
}) => {
  const colors = buttonTokens.gradient[variant]

  return (
    <YStack style={styles.container}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <YStack padding="$20" borderRadius="$16">
          {children}
        </YStack>
      </LinearGradient>
    </YStack>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  gradient: {
    borderRadius: 16,
  },
})
