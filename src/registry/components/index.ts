import { CORE_COMPONENTS } from './core';
import { ComponentSchema, ComponentLoadingState } from '../types';

// Community components will be added here
export const COMMUNITY_COMPONENTS: Record<string, ComponentSchema> = {
  // Will be populated with lazy-loaded community components
};

export const COMPONENT_REGISTRY: Record<string, ComponentSchema> = {
  ...CORE_COMPONENTS,
  ...COMMUNITY_COMPONENTS,
};

export function getComponentSchema(componentId: string): ComponentSchema | undefined {
  return COMPONENT_REGISTRY[componentId];
}

export function getAllComponents(): ComponentSchema[] {
  return Object.values(COMPONENT_REGISTRY);
}

export function getComponentsByCategory(category: string): ComponentSchema[] {
  return getAllComponents().filter(c => c.category === category);
}

export function getComponentsByTier(tier: 1 | 2 | 3): ComponentSchema[] {
  return getAllComponents().filter(c => c.tier === tier);
}

export * from './core';
