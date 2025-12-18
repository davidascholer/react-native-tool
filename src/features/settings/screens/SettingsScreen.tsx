import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { usePerformanceStore } from '../../../store/hooks';

export function SettingsScreen() {
  const { theme, toggleTheme, currentTheme } = useTheme();
  const performanceEnabled = usePerformanceStore(state => state.enabled);
  const togglePerformanceMonitoring = usePerformanceStore(state => state.togglePerformanceMonitoring);
  
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [showTips, setShowTips] = useState(true);

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            // Clear cache logic here
            Alert.alert('Success', 'Cache cleared successfully');
          },
        },
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'This will reset all settings to defaults. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setHapticFeedback(true);
            setAutoSave(true);
            setShowTips(true);
            Alert.alert('Success', 'Settings reset to defaults');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
          Settings
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            Appearance
          </Text>
          
          <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.settingInfo}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Dark Mode
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Use dark theme
              </Text>
            </View>
            <Switch
              value={currentTheme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </View>

        {/* Performance Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            Performance
          </Text>
          
          <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.settingInfo}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Performance Monitor
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Show FPS and memory usage
              </Text>
            </View>
            <Switch
              value={performanceEnabled}
              onValueChange={togglePerformanceMonitoring}
              trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </View>

        {/* Editor Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            Editor
          </Text>
          
          <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.settingInfo}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Auto-save Presets
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Automatically save changes
              </Text>
            </View>
            <Switch
              value={autoSave}
              onValueChange={setAutoSave}
              trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.settingInfo}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Haptic Feedback
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Vibrate on interactions
              </Text>
            </View>
            <Switch
              value={hapticFeedback}
              onValueChange={setHapticFeedback}
              trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}>
            <View style={styles.settingInfo}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Show Tips
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                Display helpful hints
              </Text>
            </View>
            <Switch
              value={showTips}
              onValueChange={setShowTips}
              trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            Data
          </Text>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            onPress={handleClearCache}
          >
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>
              Clear Cache
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.colors.error, marginTop: theme.spacing.md }]}
            onPress={handleResetSettings}
          >
            <Text style={[theme.typography.bodyBold, { color: theme.colors.textInverse }]}>
              Reset to Defaults
            </Text>
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            About
          </Text>
          
          <View style={styles.infoRow}>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>Version</Text>
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>1.0.0</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>React Native</Text>
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>0.76.5</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>Components</Text>
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>11+</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
    marginBottom: 8,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
});

