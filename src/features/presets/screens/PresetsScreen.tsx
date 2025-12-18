import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { usePresetStore } from '../../../store/hooks';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../app/navigation/types';
import type { ComponentPreset } from '../../../store/slices/presetSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function PresetsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'favorites'>('all');
  
  const presets = usePresetStore(state => state.presets);
  const favorites = usePresetStore(state => state.favorites);

  const filteredPresets = presets.filter(preset => {
    const matchesSearch = preset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         preset.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         preset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFavorites = filterMode === 'all' || favorites.includes(preset.id);
    return matchesSearch && matchesFavorites;
  });

  const handlePresetPress = useCallback((preset: ComponentPreset) => {
    navigation.navigate('PresetDetail', { presetId: preset.id });
  }, [navigation]);

  const renderPreset = useCallback(({ item }: { item: ComponentPreset }) => {
    const isFavorite = favorites.includes(item.id);
    
    return (
      <TouchableOpacity
        style={[styles.presetCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        onPress={() => handlePresetPress(item)}
      >
        <View style={styles.presetHeader}>
          <Text style={[theme.typography.h4, { color: theme.colors.text, flex: 1 }]} numberOfLines={1}>
            {item.name}
          </Text>
          {isFavorite && (
            <Text style={[theme.typography.h4, { color: theme.colors.warning }]}>★</Text>
          )}
        </View>
        
        {item.description && (
          <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.xs }]} numberOfLines={2}>
            {item.description}
          </Text>
        )}
        
        <View style={styles.presetFooter}>
          <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
            {item.componentId}
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        
        {item.tags.length > 0 && (
          <View style={styles.tags}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <View key={index} style={[styles.tag, { backgroundColor: theme.colors.primaryLight }]}>
                <Text style={[theme.typography.caption, { color: theme.colors.textInverse }]}>
                  {tag}
                </Text>
              </View>
            ))}
            {item.tags.length > 3 && (
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                +{item.tags.length - 3}
              </Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  }, [theme, favorites, handlePresetPress]);

  const renderEmptyState = useCallback(() => (
    <View style={styles.emptyState}>
      <Text style={[theme.typography.h3, { color: theme.colors.textSecondary }]}>
        {filterMode === 'favorites' ? 'No Favorite Presets' : 'No Presets Found'}
      </Text>
      <Text style={[theme.typography.body, { color: theme.colors.textTertiary, marginTop: theme.spacing.sm, textAlign: 'center' }]}>
        {filterMode === 'favorites' 
          ? 'Star presets to add them to your favorites'
          : searchQuery 
            ? 'Try adjusting your search query'
            : 'Create presets in the Playground screen'}
      </Text>
    </View>
  ), [theme, filterMode, searchQuery]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
          Presets
        </Text>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.xs }]}>
          {filteredPresets.length} preset{filteredPresets.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <View style={[styles.searchBar, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <TextInput
          style={[theme.typography.body, { color: theme.colors.text, flex: 1 }]}
          placeholder="Search presets..."
          placeholderTextColor={theme.colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filters}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            { 
              backgroundColor: filterMode === 'all' ? theme.colors.primary : theme.colors.surface,
              borderColor: theme.colors.border 
            }
          ]}
          onPress={() => setFilterMode('all')}
        >
          <Text style={[
            theme.typography.body,
            { color: filterMode === 'all' ? theme.colors.textInverse : theme.colors.text }
          ]}>
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            { 
              backgroundColor: filterMode === 'favorites' ? theme.colors.primary : theme.colors.surface,
              borderColor: theme.colors.border 
            }
          ]}
          onPress={() => setFilterMode('favorites')}
        >
          <Text style={[
            theme.typography.body,
            { color: filterMode === 'favorites' ? theme.colors.textInverse : theme.colors.text }
          ]}>
            ★ Favorites
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredPresets}
        renderItem={renderPreset}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderEmptyState}
      />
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
  searchBar: {
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  list: {
    padding: 16,
    paddingTop: 8,
  },
  presetCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  presetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  presetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
});

