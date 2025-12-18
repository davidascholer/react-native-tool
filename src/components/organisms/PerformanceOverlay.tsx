import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, PanResponder } from 'react-native';
import { useTheme } from '../../theme/providers/ThemeProvider';
import { usePerformanceStore } from '../../store/usePerformanceStore';

export function PerformanceOverlay() {
  const { theme } = useTheme();
  const { metrics, isEnabled, togglePerformanceMonitoring } = usePerformanceStore();
  const [expanded, setExpanded] = useState(false);
  const [position] = useState(new Animated.ValueXY({ x: 20, y: 100 }));

  useEffect(() => {
    if (!isEnabled) {
      setExpanded(false);
    }
  }, [isEnabled]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event([null, { dx: position.x, dy: position.y }], {
      useNativeDriver: false,
    }),
    onPanResponderRelease: () => {
      position.extractOffset();
    },
  });

  if (!isEnabled) {
    return null;
  }

  const getFpsColor = (fps: number) => {
    if (fps >= 55) return '#4CAF50';
    if (fps >= 45) return '#FFC107';
    return '#F44336';
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateX: position.x }, { translateY: position.y }],
        },
      ]}
      {...panResponder.panHandlers}
    >
      {!expanded ? (
        <TouchableOpacity
          onPress={() => setExpanded(true)}
          style={[styles.badge, { backgroundColor: getFpsColor(metrics.fps) }]}
          accessibilityLabel="Performance monitor badge"
        >
          <Text style={[theme.typography.caption, { color: '#FFFFFF', fontWeight: 'bold' }]}>
            {Math.round(metrics.fps)}
          </Text>
          <Text style={[theme.typography.caption, { color: '#FFFFFF', fontSize: 8 }]}>FPS</Text>
        </TouchableOpacity>
      ) : (
        <View style={[styles.panel, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
          <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
            <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>Performance</Text>
            <TouchableOpacity
              onPress={() => setExpanded(false)}
              accessibilityLabel="Minimize performance monitor"
            >
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>−</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.metrics}>
            <View style={styles.metric}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>FPS</Text>
              <Text style={[theme.typography.h3, { color: getFpsColor(metrics.fps) }]}>
                {Math.round(metrics.fps)}
              </Text>
            </View>

            <View style={styles.metric}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>Memory</Text>
              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                {Math.round(metrics.memoryUsage)}
                <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>MB</Text>
              </Text>
            </View>
          </View>

          <View style={styles.metrics}>
            <View style={styles.metric}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>JS Thread</Text>
              <Text style={[theme.typography.body, { color: theme.colors.text }]}>
                {Math.round(metrics.jsThreadUsage)}%
              </Text>
            </View>

            <View style={styles.metric}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>UI Thread</Text>
              <Text style={[theme.typography.body, { color: theme.colors.text }]}>
                {Math.round(metrics.uiThreadUsage)}%
              </Text>
            </View>
          </View>

          <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              Renders: {metrics.renderCount}
            </Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              {metrics.lastUpdateTime.toLocaleTimeString()}
            </Text>
          </View>

          {metrics.accessibilityIssues.length > 0 && (
            <View style={[styles.issues, { backgroundColor: theme.colors.errorLight }]}>
              <Text style={[theme.typography.caption, { color: theme.colors.error, fontWeight: 'bold' }]}>
                ⚠️ {metrics.accessibilityIssues.length} Accessibility Issues
              </Text>
            </View>
          )}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 9999,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  panel: {
    width: 200,
    borderRadius: 8,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  metrics: {
    flexDirection: 'row',
    padding: 12,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    borderTopWidth: 1,
  },
  issues: {
    padding: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
});
