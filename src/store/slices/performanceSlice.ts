import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PerformanceState, AccessibilityIssue } from '../../types';

interface PerformanceActions {
  setEnabled: (enabled: boolean) => void;
  setVisible: (visible: boolean) => void;
  setExpanded: (expanded: boolean) => void;
  updatePosition: (position: { x: number; y: number }) => void;
  updateMetrics: (metrics: Partial<PerformanceState['metrics']>) => void;
  updateAccessibility: (accessibility: Partial<PerformanceState['accessibility']>) => void;
  incrementRenderCount: () => void;
  resetMetrics: () => void;
}

type PerformanceStore = PerformanceState & PerformanceActions;

export const usePerformanceStore = create<PerformanceStore>()(
  persist(
    (set, get) => ({
      // Initial state
      enabled: false,
      visible: false,
      expanded: false,
      position: { x: 20, y: 100 },
      metrics: {
        fps: 60,
        jsThreadUsage: 0,
        memoryUsage: 0,
        renderCount: 0,
        isAnimating: false,
      },
      accessibility: {
        contrastIssues: [],
        missingLabels: [],
        suggestions: [],
      },

      // Actions
      setEnabled: (enabled: boolean) => {
        set({ enabled, visible: enabled });
      },

      setVisible: (visible: boolean) => {
        set({ visible });
      },

      setExpanded: (expanded: boolean) => {
        set({ expanded });
      },

      updatePosition: (position: { x: number; y: number }) => {
        set({ position });
      },

      updateMetrics: (metrics: Partial<PerformanceState['metrics']>) => {
        const state = get();
        set({
          metrics: { ...state.metrics, ...metrics },
        });
      },

      updateAccessibility: (accessibility: Partial<PerformanceState['accessibility']>) => {
        const state = get();
        set({
          accessibility: { ...state.accessibility, ...accessibility },
        });
      },

      incrementRenderCount: () => {
        const state = get();
        set({
          metrics: {
            ...state.metrics,
            renderCount: state.metrics.renderCount + 1,
          },
        });
      },

      resetMetrics: () => {
        set({
          metrics: {
            fps: 60,
            jsThreadUsage: 0,
            memoryUsage: 0,
            renderCount: 0,
            isAnimating: false,
          },
        });
      },
    }),
    {
      name: 'performance-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        enabled: state.enabled,
        position: state.position,
      }),
      version: 1,
    }
  )
);
