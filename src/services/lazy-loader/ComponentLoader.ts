import React from 'react';
import { ComponentLoadingState } from '../../registry/types';
import { getComponentSchema } from '../../registry/components';

class ComponentLoaderService {
  private cache: Map<string, ComponentLoadingState> = new Map();

  async loadComponent(componentId: string): Promise<ComponentLoadingState> {
    // Check cache first
    const cached = this.cache.get(componentId);
    if (cached && cached.status === 'loaded') {
      return cached;
    }

    const schema = getComponentSchema(componentId);
    if (!schema) {
      const error = new Error(`Component ${componentId} not found in registry`);
      const errorState: ComponentLoadingState = {
        status: 'error',
        error,
        cacheKey: componentId,
      };
      this.cache.set(componentId, errorState);
      return errorState;
    }

    // Update state to loading
    const loadingState: ComponentLoadingState = {
      status: 'loading',
      cacheKey: componentId,
    };
    this.cache.set(componentId, loadingState);

    try {
      // Load the component using the loader function
      const { default: component } = await schema.componentLoader();

      const loadedState: ComponentLoadingState = {
        status: 'loaded',
        component,
        loadedAt: Date.now(),
        cacheKey: componentId,
      };

      this.cache.set(componentId, loadedState);
      return loadedState;
    } catch (error) {
      const errorState: ComponentLoadingState = {
        status: 'error',
        error: error instanceof Error ? error : new Error('Unknown error'),
        cacheKey: componentId,
      };
      this.cache.set(componentId, errorState);
      return errorState;
    }
  }

  async preloadComponents(componentIds: string[]): Promise<void> {
    await Promise.all(componentIds.map(id => this.loadComponent(id)));
  }

  getLoadedComponent(componentId: string): React.ComponentType<any> | undefined {
    const state = this.cache.get(componentId);
    return state?.status === 'loaded' ? state.component : undefined;
  }

  clearCache(): void {
    this.cache.clear();
  }

  getCacheState(componentId: string): ComponentLoadingState | undefined {
    return this.cache.get(componentId);
  }
}

export const ComponentLoader = new ComponentLoaderService();
