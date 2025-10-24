import React from 'react'
import { Input, YStack, Text, styled } from 'tamagui'

const BaseInput = styled(Input, {
  backgroundColor: '$bg',
  borderWidth: 1,
  borderColor: '$borderColor',
  borderRadius: '$12',
  paddingHorizontal: '$16',
  paddingVertical: '$12',
  fontSize: 16,
  color: '$color',

  focusStyle: {
    borderColor: '$primaryA',
    borderWidth: 2,
  },

  variants: {
    error: {
      true: {
        borderColor: '#ef4444',
        borderWidth: 2,
      },
    },
  } as const,
})

interface StyledInputProps {
  label?: string
  placeholder?: string
  value?: string
  onChangeText?: (text: string) => void
  error?: string
  multiline?: boolean
  secureTextEntry?: boolean
}

export const StyledInput: React.FC<StyledInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  multiline = false,
  secureTextEntry = false,
}) => {
  return (
    <YStack space="$8">
      {label && (
        <Text color="$color" fontSize={14} fontWeight="600">
          {label}
        </Text>
      )}
      <BaseInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        error={!!error}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        placeholderTextColor="rgba(128,128,128,0.5)"
      />
      {error && (
        <Text color="#ef4444" fontSize={12}>
          {error}
        </Text>
      )}
    </YStack>
  )
}
