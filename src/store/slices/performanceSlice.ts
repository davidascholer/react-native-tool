import { StateCreator } from 'zustand';

export interface PerformanceSlice {
  isEnabled: boolean;
  metrics: PerformanceMetrics;
  togglePerformanceMonitoring: () => void;
  updateMetrics: (metrics: Partial<PerformanceMetrics>) => void;
  addAccessibilityIssue: (issue: AccessibilityIssue) => void;
}

interface AccessibilityIssue {
  id: string;
  type: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
}

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  jsThreadUsage: number;
  uiThreadUsage: number;
  renderCount: number;
  lastUpdateTime: Date;
  accessibilityIssues: AccessibilityIssue[];
}

export const createPerformanceSlice: StateCreator<PerformanceSlice> = (set) => ({
  isEnabled: false,
  metrics: {
    fps: 60,
    memoryUsage: 0,
    jsThreadUsage: 0,
    uiThreadUsage: 0,
    renderCount: 0,
    lastUpdateTime: new Date(),
    accessibilityIssues: [],
  },
  togglePerformanceMonitoring: () => set((state) => ({ isEnabled: !state.isEnabled })),
  updateMetrics: (newMetrics) =>
    set((state) => ({
      metrics: { ...state.metrics, ...newMetrics, lastUpdateTime: new Date() },
    })),
  addAccessibilityIssue: (issue) =>
    set((state) => ({
      metrics: {
        ...state.metrics,
        accessibilityIssues: [...state.metrics.accessibilityIssues, issue],
      },
    })),
});
