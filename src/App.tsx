import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { ThemeProvider, useTheme } from './theme/providers/ThemeProvider';

function AppContent() {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'}
      />
      <View style={styles.content}>
        <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
          Component Showcase
        </Text>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.md }]}>
          Comprehensive React Native Component Library
        </Text>
        <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: theme.spacing.lg }]}>
          Initializing...
        </Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
});
