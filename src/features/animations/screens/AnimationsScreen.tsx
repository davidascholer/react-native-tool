import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';

type AnimationPreset = {
  id: string;
  name: string;
  description: string;
  category: 'entrance' | 'exit' | 'attention' | 'transform';
  duration: number;
};

const ANIMATION_PRESETS: AnimationPreset[] = [
  { id: 'fadeIn', name: 'Fade In', description: 'Gradually appear', category: 'entrance', duration: 300 },
  { id: 'fadeOut', name: 'Fade Out', description: 'Gradually disappear', category: 'exit', duration: 300 },
  { id: 'slideInLeft', name: 'Slide In Left', description: 'Enter from left', category: 'entrance', duration: 400 },
  { id: 'slideInRight', name: 'Slide In Right', description: 'Enter from right', category: 'entrance', duration: 400 },
  { id: 'slideInUp', name: 'Slide In Up', description: 'Enter from bottom', category: 'entrance', duration: 400 },
  { id: 'slideInDown', name: 'Slide In Down', description: 'Enter from top', category: 'entrance', duration: 400 },
  { id: 'bounce', name: 'Bounce', description: 'Bouncing effect', category: 'attention', duration: 600 },
  { id: 'pulse', name: 'Pulse', description: 'Scale pulsing', category: 'attention', duration: 500 },
  { id: 'shake', name: 'Shake', description: 'Horizontal shake', category: 'attention', duration: 400 },
  { id: 'rotate', name: 'Rotate', description: 'Full rotation', category: 'transform', duration: 500 },
  { id: 'scale', name: 'Scale', description: 'Grow and shrink', category: 'transform', duration: 400 },
  { id: 'flip', name: 'Flip', description: 'Flip animation', category: 'transform', duration: 600 },
];

export function AnimationsScreen() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<'all' | AnimationPreset['category']>('all');
  const animationValues = useRef(
    ANIMATION_PRESETS.reduce((acc, preset) => {
      acc[preset.id] = new Animated.Value(1);
      return acc;
    }, {} as Record<string, Animated.Value>)
  ).current;

  const filteredPresets = selectedCategory === 'all' 
    ? ANIMATION_PRESETS 
    : ANIMATION_PRESETS.filter(p => p.category === selectedCategory);

  const playAnimation = (preset: AnimationPreset) => {
    const animValue = animationValues[preset.id];
    
    switch (preset.id) {
      case 'fadeIn':
        animValue.setValue(0);
        Animated.timing(animValue, {
          toValue: 1,
          duration: preset.duration,
          useNativeDriver: true,
        }).start();
        break;
      
      case 'fadeOut':
        animValue.setValue(1);
        Animated.timing(animValue, {
          toValue: 0,
          duration: preset.duration,
          useNativeDriver: true,
        }).start(() => animValue.setValue(1));
        break;
      
      case 'bounce':
        Animated.sequence([
          Animated.timing(animValue, { toValue: 1.2, duration: preset.duration / 3, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 0.9, duration: preset.duration / 3, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 1, duration: preset.duration / 3, useNativeDriver: true }),
        ]).start();
        break;
      
      case 'pulse':
        Animated.sequence([
          Animated.timing(animValue, { toValue: 1.1, duration: preset.duration / 2, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 1, duration: preset.duration / 2, useNativeDriver: true }),
        ]).start();
        break;
      
      case 'shake':
        Animated.sequence([
          Animated.timing(animValue, { toValue: 1.05, duration: 50, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 0.95, duration: 50, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 1.05, duration: 50, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 0.95, duration: 50, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 1, duration: 50, useNativeDriver: true }),
        ]).start();
        break;
      
      case 'rotate':
        animValue.setValue(0);
        Animated.timing(animValue, {
          toValue: 1,
          duration: preset.duration,
          useNativeDriver: true,
        }).start(() => animValue.setValue(0));
        break;
      
      case 'scale':
        Animated.sequence([
          Animated.timing(animValue, { toValue: 1.3, duration: preset.duration / 2, useNativeDriver: true }),
          Animated.timing(animValue, { toValue: 1, duration: preset.duration / 2, useNativeDriver: true }),
        ]).start();
        break;
      
      default:
        // For slide animations
        animValue.setValue(0);
        Animated.spring(animValue, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }).start();
    }
  };

  const getAnimatedStyle = (preset: AnimationPreset) => {
    const animValue = animationValues[preset.id];
    
    switch (preset.id) {
      case 'fadeIn':
      case 'fadeOut':
        return { opacity: animValue };
      
      case 'slideInLeft':
        return { transform: [{ translateX: animValue.interpolate({ inputRange: [0, 1], outputRange: [-100, 0] }) }] };
      
      case 'slideInRight':
        return { transform: [{ translateX: animValue.interpolate({ inputRange: [0, 1], outputRange: [100, 0] }) }] };
      
      case 'slideInUp':
        return { transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [100, 0] }) }] };
      
      case 'slideInDown':
        return { transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [-100, 0] }) }] };
      
      case 'bounce':
      case 'pulse':
      case 'scale':
        return { transform: [{ scale: animValue }] };
      
      case 'shake':
        return { transform: [{ translateX: animValue.interpolate({ inputRange: [0.95, 1, 1.05], outputRange: [-10, 0, 10] }) }] };
      
      case 'rotate':
        return { transform: [{ rotate: animValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] };
      
      case 'flip':
        return { transform: [{ rotateY: animValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] };
      
      default:
        return {};
    }
  };

  const categories = [
    { id: 'all' as const, label: 'All' },
    { id: 'entrance' as const, label: 'Entrance' },
    { id: 'exit' as const, label: 'Exit' },
    { id: 'attention' as const, label: 'Attention' },
    { id: 'transform' as const, label: 'Transform' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
          Animations
        </Text>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: theme.spacing.xs }]}>
          {filteredPresets.length} animation{filteredPresets.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView horizontal style={styles.categories} showsHorizontalScrollIndicator={false}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              {
                backgroundColor: selectedCategory === category.id ? theme.colors.primary : theme.colors.surface,
                borderColor: theme.colors.border,
              }
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={[
              theme.typography.body,
              { color: selectedCategory === category.id ? theme.colors.textInverse : theme.colors.text }
            ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {filteredPresets.map(preset => (
          <View
            key={preset.id}
            style={[styles.animationCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          >
            <View style={styles.animationInfo}>
              <Text style={[theme.typography.h4, { color: theme.colors.text }]}>
                {preset.name}
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: 4 }]}>
                {preset.description}
              </Text>
              <View style={styles.animationMeta}>
                <View style={[styles.categoryBadge, { backgroundColor: theme.colors.primaryLight }]}>
                  <Text style={[theme.typography.caption, { color: theme.colors.textInverse }]}>
                    {preset.category}
                  </Text>
                </View>
                <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
                  {preset.duration}ms
                </Text>
              </View>
            </View>
            
            <View style={styles.animationPreview}>
              <Animated.View 
                style={[
                  styles.previewBox,
                  { backgroundColor: theme.colors.primary },
                  getAnimatedStyle(preset)
                ]}
              />
            </View>
            
            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => playAnimation(preset)}
            >
              <Text style={[theme.typography.bodyBold, { color: theme.colors.textInverse }]}>
                ▶ Play
              </Text>
            </TouchableOpacity>
          </View>
        ))}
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
  categories: {
    maxHeight: 50,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  animationCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  animationInfo: {
    marginBottom: 12,
  },
  animationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  animationPreview: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  previewBox: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  playButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});

