import React, { useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePresetStore } from '../../../store/hooks';
import { useNavigation } from '@react-navigation/native';

type Props = NativeStackScreenProps<RootStackParamList, 'PresetDetail'>;

export function PresetDetailScreen({ route }: Props) {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { presetId } = route.params;
  
  const presets = usePresetStore(state => state.presets);
  const favorites = usePresetStore(state => state.favorites);
  const deletePreset = usePresetStore(state => state.deletePreset);
  const toggleFavorite = usePresetStore(state => state.toggleFavorite);
  
  const preset = presets.find(p => p.id === presetId);
  const isFavorite = favorites.includes(presetId);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Preset',
      'Are you sure you want to delete this preset?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deletePreset(presetId);
            navigation.goBack();
          },
        },
      ]
    );
  }, [presetId, deletePreset, navigation]);

  const handleToggleFavorite = useCallback(() => {
    toggleFavorite(presetId);
  }, [presetId, toggleFavorite]);

  const handleApply = useCallback(() => {
    // Navigate to playground with preset
    navigation.navigate('Playground' as any, { 
      componentId: preset?.componentId,
      presetId: presetId 
    });
  }, [navigation, preset, presetId]);

  if (!preset) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.content}>
          <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
            Preset Not Found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            {preset.name}
          </Text>
          {preset.description && (
            <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.sm }]}>
              {preset.description}
            </Text>
          )}
        </View>

        <View style={styles.metadata}>
          <View style={styles.metadataRow}>
            <Text style={[theme.typography.bodyBold, { color: theme.colors.textSecondary }]}>
              Component:
            </Text>
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>
              {preset.componentId}
            </Text>
          </View>
          
          {preset.tags.length > 0 && (
            <View style={styles.metadataRow}>
              <Text style={[theme.typography.bodyBold, { color: theme.colors.textSecondary }]}>
                Tags:
              </Text>
              <View style={styles.tags}>
                {preset.tags.map((tag, index) => (
                  <View 
                    key={index}
                    style={[styles.tag, { backgroundColor: theme.colors.primaryLight }]}
                  >
                    <Text style={[theme.typography.caption, { color: theme.colors.textInverse }]}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.metadataRow}>
            <Text style={[theme.typography.bodyBold, { color: theme.colors.textSecondary }]}>
              Created:
            </Text>
            <Text style={[theme.typography.body, { color: theme.colors.text }]}>
              {new Date(preset.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
            Properties
          </Text>
          <View style={[styles.codeBlock, { backgroundColor: theme.colors.surface }]}>
            <Text style={[theme.typography.code, { color: theme.colors.text }]}>
              {JSON.stringify(preset.props, null, 2)}
            </Text>
          </View>
        </View>

        {preset.style && Object.keys(preset.style).length > 0 && (
          <View style={styles.section}>
            <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
              Styles
            </Text>
            <View style={[styles.codeBlock, { backgroundColor: theme.colors.surface }]}>
              <Text style={[theme.typography.code, { color: theme.colors.text }]}>
                {JSON.stringify(preset.style, null, 2)}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.actions, { borderTopColor: theme.colors.border }]}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.surface }]}
          onPress={handleToggleFavorite}
        >
          <Text style={[theme.typography.body, { color: theme.colors.text }]}>
            {isFavorite ? '★ Unfavorite' : '☆ Favorite'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleApply}
        >
          <Text style={[theme.typography.bodyBold, { color: theme.colors.textInverse }]}>
            Apply Preset
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
          onPress={handleDelete}
        >
          <Text style={[theme.typography.body, { color: theme.colors.textInverse }]}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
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
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  metadata: {
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  section: {
    padding: 16,
  },
  codeBlock: {
    padding: 12,
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
});

