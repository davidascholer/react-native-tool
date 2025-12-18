import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { MainTabNavigator } from './MainTabNavigator';
import { PlaygroundScreen } from '../../features/playground/screens/PlaygroundScreen';
import { PresetDetailScreen } from '../../features/presets/screens/PresetDetailScreen';
import { FullscreenPreviewScreen } from '../../features/playground/screens/FullscreenPreviewScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          gestureEnabled: true,
        }}>
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen name="Playground" component={PlaygroundScreen} />
        <Stack.Screen name="PresetDetail" component={PresetDetailScreen} />
        <Stack.Screen
          name="Fullscreen"
          component={FullscreenPreviewScreen}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
