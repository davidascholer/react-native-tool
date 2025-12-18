import React, { useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { getAllComponents } from '../../../registry/components';
import { ComponentCard } from '../components/ComponentCard';
import { SearchBar } from '../../../components/molecules/SearchBar';
import { RootStackParamList } from '../../../app/navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function ComponentListScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');

  const allComponents = useMemo(() => getAllComponents(), []);

  const filteredComponents = useMemo(() => {
    if (!searchQuery) return allComponents;
    
    const query = searchQuery.toLowerCase();
    return allComponents.filter(
      component =>
        component.name.toLowerCase().includes(query) ||
        component.description.toLowerCase().includes(query) ||
        component.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [allComponents, searchQuery]);

  const handleComponentPress = (componentId: string) => {
    navigation.navigate('Playground', { componentId });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#FFFFFF' ? 'dark-content' : 'light-content'}
      />
      <View style={styles.header}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search components..."
          style={{ marginHorizontal: theme.spacing.md }}
        />
      </View>
      <FlashList
        data={filteredComponents}
        renderItem={({ item }) => (
          <ComponentCard
            component={item}
            onPress={() => handleComponentPress(item.id)}
          />
        )}
        estimatedItemSize={100}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: theme.spacing.md }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: 8,
  },
});
