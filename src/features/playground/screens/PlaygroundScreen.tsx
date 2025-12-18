import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { useComponentStore } from '../../../store/hooks';
import { RootStackParamList } from '../../../app/navigation/types';
import { PreviewPanel } from '../components/PreviewPanel';
import { PropertyEditor } from '../components/PropertyEditor/PropertyEditor';
import { CodeViewer } from '../components/CodeViewer';

type PlaygroundRouteProp = RouteProp<RootStackParamList, 'Playground'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function PlaygroundScreen() {
  const { theme } = useTheme();
  const route = useRoute<PlaygroundRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { componentId, presetId } = route.params;
  
  const setComponent = useComponentStore(state => state.setComponent);

  useEffect(() => {
    setComponent(componentId);
  }, [componentId, setComponent]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: componentId,
      headerStyle: {
        backgroundColor: theme.colors.surface,
      },
      headerTintColor: theme.colors.text,
    });
  }, [navigation, componentId, theme]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'}
      />
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}>
          <PreviewPanel />
          <View style={styles.divider} />
          <PropertyEditor />
          <View style={styles.divider} />
          <CodeViewer />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
});
