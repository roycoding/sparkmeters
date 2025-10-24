import React, { useState } from 'react'
import { ScrollView, Alert } from 'react-native'
import {
  YStack,
  XStack,
  H1,
  H2,
  H3,
  Text,
  Button,
  Switch,
  Slider,
  Progress,
  Separator,
  Avatar,
  Circle,
} from 'tamagui'
import { StyledCard } from '../components/StyledCard'
import { StyledInput } from '../components/StyledInput'
import { GradientCard } from '../components/GradientCard'
import { CubeButton } from '../components/CubeButton'

export const DemoPage = () => {
  const [switchValue, setSwitchValue] = useState(true)
  const [sliderValue, setSliderValue] = useState([50])
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <YStack padding="$24" space="$24" paddingBottom="$48">
        {/* Header Section */}
        <YStack space="$12">
          <H1 color="$color" fontSize={36} fontWeight="800">
            UI Components
          </H1>
          <Text color="$color" opacity={0.7} fontSize={16} lineHeight={24}>
            A comprehensive showcase of beautifully styled components
          </Text>
        </YStack>

        {/* Gradient Cards Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Gradient Cards
          </H2>

          <GradientCard>
            <YStack space="$12">
              <H3 color="white" fontSize={20} fontWeight="600">
                Premium Feature
              </H3>
              <Text color="white" opacity={0.9} fontSize={14} lineHeight={20}>
                Experience the power of gradient design with smooth color transitions
              </Text>
              <XStack space="$8" marginTop="$8">
                <Circle size={8} backgroundColor="white" opacity={0.8} />
                <Circle size={8} backgroundColor="white" opacity={0.6} />
                <Circle size={8} backgroundColor="white" opacity={0.4} />
              </XStack>
            </YStack>
          </GradientCard>

          <XStack space="$12">
            <GradientCard variant="hover">
              <YStack space="$8" flex={1}>
                <Text color="white" fontSize={32} fontWeight="700">
                  2.5k
                </Text>
                <Text color="white" opacity={0.9} fontSize={14}>
                  Active Users
                </Text>
              </YStack>
            </GradientCard>

            <GradientCard variant="press">
              <YStack space="$8" flex={1}>
                <Text color="white" fontSize={32} fontWeight="700">
                  98%
                </Text>
                <Text color="white" opacity={0.9} fontSize={14}>
                  Satisfaction
                </Text>
              </YStack>
            </GradientCard>
          </XStack>
        </YStack>

        {/* Buttons Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Buttons
          </H2>

          <StyledCard>
            <YStack space="$12">
              <CubeButton
                title="Primary Action"
                onPress={() => Alert.alert('Success', 'Button pressed!')}
              />

              <XStack space="$12">
                <YStack flex={1}>
                  <CubeButton
                    title="Accept"
                    onPress={() => {}}
                  />
                </YStack>
                <YStack flex={1}>
                  <CubeButton
                    title="Decline"
                    onPress={() => {}}
                  />
                </YStack>
              </XStack>

              <Button
                backgroundColor="transparent"
                borderWidth={2}
                borderColor="$primaryA"
                color="$color"
                pressStyle={{ opacity: 0.7 }}
              >
                Outlined Button
              </Button>

              <Button
                backgroundColor="transparent"
                color="$primaryA"
                pressStyle={{ opacity: 0.7 }}
              >
                Text Button
              </Button>

              <CubeButton title="Disabled State" disabled />
            </YStack>
          </StyledCard>
        </YStack>

        {/* Form Inputs Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Form Inputs
          </H2>

          <StyledCard variant="elevated">
            <YStack space="$16">
              <StyledInput
                label="Email Address"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
              />

              <StyledInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <StyledInput
                label="Message"
                placeholder="Write your message..."
                multiline
              />

              <StyledInput
                label="Error Example"
                placeholder="This field has an error"
                error="This field is required"
              />

              <CubeButton title="Submit Form" onPress={() => {}} />
            </YStack>
          </StyledCard>
        </YStack>

        {/* Toggles & Switches Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Switches & Controls
          </H2>

          <StyledCard>
            <YStack space="$20">
              <XStack justifyContent="space-between" alignItems="center">
                <YStack space="$4" flex={1}>
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Push Notifications
                  </Text>
                  <Text color="$color" opacity={0.6} fontSize={14}>
                    Receive updates about your account
                  </Text>
                </YStack>
                <Switch
                  checked={switchValue}
                  onCheckedChange={setSwitchValue}
                  size="$4"
                >
                  <Switch.Thumb animation="quick" />
                </Switch>
              </XStack>

              <Separator borderColor="$borderColor" />

              <XStack justifyContent="space-between" alignItems="center">
                <YStack space="$4" flex={1}>
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Email Updates
                  </Text>
                  <Text color="$color" opacity={0.6} fontSize={14}>
                    Get weekly newsletter
                  </Text>
                </YStack>
                <Switch size="$4" defaultChecked={false}>
                  <Switch.Thumb animation="quick" />
                </Switch>
              </XStack>

              <Separator borderColor="$borderColor" />

              <XStack justifyContent="space-between" alignItems="center">
                <YStack space="$4" flex={1}>
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Dark Mode
                  </Text>
                  <Text color="$color" opacity={0.6} fontSize={14}>
                    Toggle appearance
                  </Text>
                </YStack>
                <Switch size="$4" defaultChecked>
                  <Switch.Thumb animation="quick" />
                </Switch>
              </XStack>
            </YStack>
          </StyledCard>
        </YStack>

        {/* Sliders & Progress Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Sliders & Progress
          </H2>

          <StyledCard>
            <YStack space="$20">
              <YStack space="$12">
                <XStack justifyContent="space-between">
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Volume
                  </Text>
                  <Text color="$primaryA" fontSize={16} fontWeight="700">
                    {sliderValue[0]}%
                  </Text>
                </XStack>
                <Slider
                  value={sliderValue}
                  onValueChange={setSliderValue}
                  min={0}
                  max={100}
                  step={1}
                >
                  <Slider.Track backgroundColor="$borderColor">
                    <Slider.TrackActive backgroundColor="$primaryA" />
                  </Slider.Track>
                  <Slider.Thumb
                    circular
                    backgroundColor="$primaryA"
                    size="$2"
                    index={0}
                  />
                </Slider>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$12">
                <XStack justifyContent="space-between">
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Upload Progress
                  </Text>
                  <Text color="$color" opacity={0.7} fontSize={14}>
                    75%
                  </Text>
                </XStack>
                <Progress value={75} backgroundColor="$borderColor">
                  <Progress.Indicator
                    animation="medium"
                    backgroundColor="$primaryA"
                  />
                </Progress>
              </YStack>

              <YStack space="$12">
                <XStack justifyContent="space-between">
                  <Text color="$color" fontSize={16} fontWeight="600">
                    Storage Used
                  </Text>
                  <Text color="$color" opacity={0.7} fontSize={14}>
                    45%
                  </Text>
                </XStack>
                <Progress value={45} backgroundColor="$borderColor">
                  <Progress.Indicator
                    animation="medium"
                    backgroundColor="$primaryB"
                  />
                </Progress>
              </YStack>
            </YStack>
          </StyledCard>
        </YStack>

        {/* Avatars & Badges Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Avatars & Badges
          </H2>

          <StyledCard>
            <YStack space="$20">
              <XStack space="$16" alignItems="center">
                <Avatar circular size="$5">
                  <Avatar.Image src="https://i.pravatar.cc/150?img=1" />
                  <Avatar.Fallback backgroundColor="$primaryA" />
                </Avatar>
                <YStack space="$4" flex={1}>
                  <Text color="$color" fontSize={16} fontWeight="600">
                    John Doe
                  </Text>
                  <Text color="$color" opacity={0.6} fontSize={14}>
                    john.doe@example.com
                  </Text>
                </YStack>
                <Circle size={12} backgroundColor="#22c55e" />
              </XStack>

              <Separator borderColor="$borderColor" />

              <XStack space="$12" flexWrap="wrap">
                <Avatar circular size="$4" backgroundColor="$primaryA">
                  <Avatar.Fallback>
                    <Text color="white" fontWeight="600">
                      JD
                    </Text>
                  </Avatar.Fallback>
                </Avatar>
                <Avatar circular size="$4" backgroundColor="$primaryB">
                  <Avatar.Fallback>
                    <Text color="white" fontWeight="600">
                      AB
                    </Text>
                  </Avatar.Fallback>
                </Avatar>
                <Avatar circular size="$4" backgroundColor="$primaryHoverA">
                  <Avatar.Fallback>
                    <Text color="white" fontWeight="600">
                      CD
                    </Text>
                  </Avatar.Fallback>
                </Avatar>
                <Avatar circular size="$4" backgroundColor="$primaryHoverB">
                  <Avatar.Fallback>
                    <Text color="white" fontWeight="600">
                      EF
                    </Text>
                  </Avatar.Fallback>
                </Avatar>
              </XStack>
            </YStack>
          </StyledCard>
        </YStack>

        {/* Cards Variants Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Card Variants
          </H2>

          <StyledCard variant="elevated">
            <YStack space="$12">
              <H3 color="$color" fontSize={18} fontWeight="600">
                Elevated Card
              </H3>
              <Text color="$color" opacity={0.7} fontSize={14} lineHeight={20}>
                This card has enhanced shadow for more depth
              </Text>
            </YStack>
          </StyledCard>

          <StyledCard variant="outlined">
            <YStack space="$12">
              <H3 color="$color" fontSize={18} fontWeight="600">
                Outlined Card
              </H3>
              <Text color="$color" opacity={0.7} fontSize={14} lineHeight={20}>
                This card uses a border instead of shadow
              </Text>
            </YStack>
          </StyledCard>

          <StyledCard>
            <YStack space="$12">
              <H3 color="$color" fontSize={18} fontWeight="600">
                Default Card
              </H3>
              <Text color="$color" opacity={0.7} fontSize={14} lineHeight={20}>
                Standard card with subtle shadow
              </Text>
            </YStack>
          </StyledCard>
        </YStack>

        {/* Stats Grid */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Statistics
          </H2>

          <XStack space="$12">
            <StyledCard flex={1} variant="elevated">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryA" fontSize={28} fontWeight="700">
                  1.2k
                </Text>
                <Text color="$color" opacity={0.7} fontSize={12} textAlign="center">
                  Downloads
                </Text>
              </YStack>
            </StyledCard>

            <StyledCard flex={1} variant="elevated">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryB" fontSize={28} fontWeight="700">
                  4.8
                </Text>
                <Text color="$color" opacity={0.7} fontSize={12} textAlign="center">
                  Rating
                </Text>
              </YStack>
            </StyledCard>
          </XStack>

          <XStack space="$12">
            <StyledCard flex={1} variant="elevated">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryHoverA" fontSize={28} fontWeight="700">
                  256
                </Text>
                <Text color="$color" opacity={0.7} fontSize={12} textAlign="center">
                  Reviews
                </Text>
              </YStack>
            </StyledCard>

            <StyledCard flex={1} variant="elevated">
              <YStack space="$8" alignItems="center">
                <Text color="$primaryHoverB" fontSize={28} fontWeight="700">
                  99%
                </Text>
                <Text color="$color" opacity={0.7} fontSize={12} textAlign="center">
                  Uptime
                </Text>
              </YStack>
            </StyledCard>
          </XStack>
        </YStack>

        {/* Typography Section */}
        <YStack space="$16">
          <H2 color="$color" fontSize={24} fontWeight="700">
            Typography
          </H2>

          <StyledCard>
            <YStack space="$16">
              <YStack space="$8">
                <H1 color="$color" fontSize={36} fontWeight="800">
                  Heading 1
                </H1>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  36px / 800 weight
                </Text>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$8">
                <H2 color="$color" fontSize={28} fontWeight="700">
                  Heading 2
                </H2>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  28px / 700 weight
                </Text>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$8">
                <H3 color="$color" fontSize={20} fontWeight="600">
                  Heading 3
                </H3>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  20px / 600 weight
                </Text>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$8">
                <Text color="$color" fontSize={16} fontWeight="500">
                  Body Text - Medium
                </Text>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  16px / 500 weight
                </Text>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$8">
                <Text color="$color" fontSize={14} opacity={0.7}>
                  Body Text - Regular
                </Text>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  14px / 400 weight
                </Text>
              </YStack>

              <Separator borderColor="$borderColor" />

              <YStack space="$8">
                <Text color="$color" fontSize={12} opacity={0.6}>
                  Caption Text
                </Text>
                <Text color="$color" opacity={0.6} fontSize={12}>
                  12px / 400 weight
                </Text>
              </YStack>
            </YStack>
          </StyledCard>
        </YStack>
      </YStack>
    </ScrollView>
  )
}
