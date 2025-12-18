import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PerformanceSlice } from './slices/performanceSlice';
import { createPerformanceSlice } from './slices/performanceSlice';

type PerformanceStoreState = PerformanceSlice;

export const usePerformanceStore = create<PerformanceStoreState>()(
  persist(
    (...a) => ({
      ...createPerformanceSlice(...a),
    }),
    {
      name: 'performance-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        isEnabled: state.isEnabled,
      }),
    }
  )
);
