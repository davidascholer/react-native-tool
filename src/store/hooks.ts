import { useComponentStore } from './slices/componentSlice';
import { usePresetStore } from './slices/presetSlice';
import { usePerformanceStore } from './slices/performanceSlice';

// Component store selectors
export const useComponentId = () => useComponentStore(state => state.currentComponentId);
export const useComponentProps = () => useComponentStore(state => state.currentProps);
export const useComponentStyle = () => useComponentStore(state => state.currentStyle);
export const useAnimationConfig = () => useComponentStore(state => state.animationConfig);
export const useCodeGenConfig = () => useComponentStore(state => state.codeGenConfig);
export const useLoadingState = () => useComponentStore(state => state.loadingState);

// Preset store selectors
export const usePresets = () => usePresetStore(state => state.presets);
export const useFavorites = () => usePresetStore(state => state.favorites);
export const usePresetFilters = () => usePresetStore(state => state.filters);

// Performance store selectors
export const usePerformanceMetrics = () => usePerformanceStore((state: any) => state.metrics);
export const usePerformanceEnabled = () => usePerformanceStore((state: any) => state.enabled);

// Re-export stores
export { useComponentStore, usePresetStore, usePerformanceStore };
