import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ComponentSchema } from '../../../registry/types';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { Badge } from '../../../components/atoms/Badge';

interface ComponentCardProps {
  component: ComponentSchema;
  onPress: () => void;
}

export function ComponentCard({ component, onPress }: ComponentCardProps) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          ...theme.shadows.sm[Platform.OS as 'ios' | 'android'],
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
          {component.displayName}
        </Text>
        <View style={styles.badges}>
          <Badge label={`Tier ${component.tier}`} size="sm" />
          {component.platformSupport !== 'both' && (
            <Badge
              label={component.platformSupport.toUpperCase()}
              size="sm"
              style={{ marginLeft: theme.spacing.xs }}
            />
          )}
        </View>
      </View>
      <Text
        style={[
          theme.typography.bodySmall,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
        ]}
        numberOfLines={2}>
        {component.description}
      </Text>
      <View style={[styles.tags, { marginTop: theme.spacing.sm }]}>
        {component.tags.slice(0, 3).map(tag => (
          <Badge
            key={tag}
            label={tag}
            variant="outlined"
            size="sm"
            style={{ marginRight: theme.spacing.xs }}
          />
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badges: {
    flexDirection: 'row',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
