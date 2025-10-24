import React from 'react'
import { YStack, styled } from 'tamagui'

export const StyledCard = styled(YStack, {
  padding: '$20',
  borderRadius: '$16',
  borderWidth: 1,
  borderColor: '$borderColor',
  backgroundColor: '$bg',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 3,

  variants: {
    variant: {
      elevated: {
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
      },
      outlined: {
        borderWidth: 2,
        shadowOpacity: 0,
        elevation: 0,
      },
      gradient: {
        borderWidth: 0,
      },
    },
  } as const,
})
