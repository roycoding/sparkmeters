import React, { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { TamaguiProvider, Theme, YStack, Text } from 'tamagui'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import tamaguiConfig from './src/theme/theme'
import { HomePage } from './src/screens/HomePage'
import { DemoPage } from './src/screens/DemoPage'

const Tab = createBottomTabNavigator()

export default function App() {
  const [isDark, setIsDark] = useState(true)

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig}>
        <Theme name={isDark ? 'dark' : 'light'}>
          <SafeAreaView style={{ flex: 1 }}>
            <YStack flex={1} backgroundColor="$bg">
              <StatusBar style={isDark ? 'light' : 'dark'} />

              <NavigationContainer
                theme={{
                  dark: isDark,
                  colors: {
                    primary: '#00B4DB',
                    background: isDark ? '#0b1f32' : '#f6f8fb',
                    card: isDark ? '#0b1f32' : '#ffffff',
                    text: isDark ? '#e6f6ff' : '#101828',
                    border: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
                    notification: '#00B4DB',
                  },
                }}
              >
                <Tab.Navigator
                  screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                      backgroundColor: isDark ? '#0b1f32' : '#ffffff',
                      borderTopColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
                      borderTopWidth: 1,
                      paddingBottom: 8,
                      paddingTop: 8,
                      height: 60,
                    },
                    tabBarActiveTintColor: '#00B4DB',
                    tabBarInactiveTintColor: isDark ? 'rgba(230,246,255,0.5)' : 'rgba(16,24,40,0.5)',
                    tabBarLabelStyle: {
                      fontSize: 12,
                      fontWeight: '600',
                    },
                  }}
                >
                  <Tab.Screen
                    name="Home"
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <YStack
                          width={size}
                          height={size}
                          borderRadius="$round"
                          backgroundColor={color}
                          opacity={0.2}
                        />
                      ),
                    }}
                  >
                    {() => (
                      <HomePage
                        isDark={isDark}
                        onToggleTheme={setIsDark}
                        onNavigateToDemo={() => {}}
                      />
                    )}
                  </Tab.Screen>

                  <Tab.Screen
                    name="Components"
                    component={DemoPage}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <YStack
                          width={size}
                          height={size}
                          borderRadius="$4"
                          backgroundColor={color}
                          opacity={0.2}
                        />
                      ),
                    }}
                  />
                </Tab.Navigator>
              </NavigationContainer>
            </YStack>
          </SafeAreaView>
        </Theme>
      </TamaguiProvider>
    </SafeAreaProvider>
  )
}
