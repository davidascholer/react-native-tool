import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { MainTabParamList } from './types';
import { useTheme } from '../../theme/providers/ThemeProvider';
import { ComponentListScreen } from '../../features/showcase/screens/ComponentListScreen';
import { PresetsScreen } from '../../features/presets/screens/PresetsScreen';
import { AnimationsScreen } from '../../features/animations/screens/AnimationsScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Components':
              iconName = 'view-list';
              break;
            case 'Presets':
              iconName = 'bookmark';
              break;
            case 'Animations':
              iconName = 'animation';
              break;
            case 'Settings':
              iconName = 'settings';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
      })}>
      <Tab.Screen name="Components" component={ComponentListScreen} />
      <Tab.Screen name="Presets" component={PresetsScreen} />
      <Tab.Screen name="Animations" component={AnimationsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
