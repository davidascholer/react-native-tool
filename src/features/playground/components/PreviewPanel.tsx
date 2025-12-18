import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import ViewShot from 'react-native-view-shot';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { useComponentStore } from '../../../store/hooks';
import { ErrorBoundary } from '../../../components/organisms/ErrorBoundary';

const { width: screenWidth } = Dimensions.get('window');

export function PreviewPanel() {
  const { theme } = useTheme();
  const viewShotRef = useRef<ViewShot>(null);
  
  const loadingState = useComponentStore(state => state.loadingState);
  const currentProps = useComponentStore(state => state.currentProps);
  const currentStyle = useComponentStore(state => state.currentStyle);

  const captureScreenshot = useCallback(async (): Promise<string> => {
    if (!viewShotRef.current) return '';
    
    try {
      const uri = await viewShotRef.current.capture?.();
      return uri || '';
    } catch (error) {
      console.error('Screenshot capture failed:', error);
      return '';
    }
  }, []);

  if (loadingState.status === 'loading') {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.md }]}>
          Loading component...
        </Text>
      </View>
    );
  }

  if (loadingState.status === 'error') {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        <Text style={[theme.typography.body, { color: theme.colors.error }]}>
          Error loading component
        </Text>
        <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: theme.spacing.sm }]}>
          {loadingState.error?.message || 'Unknown error'}
        </Text>
      </View>
    );
  }

  if (loadingState.status !== 'loaded' || !loadingState.component) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
          Select a component to preview
        </Text>
      </View>
    );
  }

  const Component = loadingState.component;

  return (
    <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 0.8 }}>
      <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        <ErrorBoundary>
          <Component {...currentProps} style={currentStyle} />
        </ErrorBoundary>
      </View>
    </ViewShot>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 200,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
