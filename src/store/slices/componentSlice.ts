import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ComponentState, ComponentInstanceState, AnimationConfig, CodeGenConfig } from '../../types';
import { ComponentLoader } from '../../services/lazy-loader/ComponentLoader';

interface ComponentActions {
  setComponent: (componentId: string) => Promise<void>;
  updateProp: (key: string, value: any) => void;
  updateStyle: (key: string, value: any) => void;
  updateAnimation: (config: AnimationConfig | null) => void;
  setCodeGenConfig: (config: Partial<CodeGenConfig>) => void;
  undo: () => void;
  redo: () => void;
  resetComponent: () => void;
  clearHistory: () => void;
}

type ComponentStore = ComponentState & ComponentActions;

export const useComponentStore = create<ComponentStore>()(
  persist(
    (set, get) => ({
      // Initial state
      currentComponentId: null,
      loadingState: {
        status: 'idle',
        cacheKey: '',
      },
      currentProps: {},
      currentStyle: {},
      animationConfig: null,
      codeGenConfig: {
        language: 'typescript',
        includeComments: true,
        useStyleSheet: true,
        exportFormat: 'component',
      },
      history: [],
      undoIndex: -1,
      lastUpdated: Date.now(),
      isDirty: false,

      // Actions
      setComponent: async (componentId: string) => {
        const loadingState = await ComponentLoader.loadComponent(componentId);
        
        set({
          currentComponentId: componentId,
          loadingState,
          currentProps: {},
          currentStyle: {},
          animationConfig: null,
          history: [],
          undoIndex: -1,
          isDirty: false,
          lastUpdated: Date.now(),
        });
      },

      updateProp: (key: string, value: any) => {
        const state = get();
        const newProps = { ...state.currentProps, [key]: value };
        
        // Add to history
        const historyEntry: ComponentInstanceState = {
          componentId: state.currentComponentId || '',
          props: state.currentProps,
          style: state.currentStyle,
          animationConfig: state.animationConfig,
          timestamp: Date.now(),
        };
        
        const newHistory = state.history.slice(0, state.undoIndex + 1);
        newHistory.push(historyEntry);
        
        set({
          currentProps: newProps,
          history: newHistory,
          undoIndex: newHistory.length - 1,
          isDirty: true,
          lastUpdated: Date.now(),
        });
      },

      updateStyle: (key: string, value: any) => {
        const state = get();
        const newStyle = { ...state.currentStyle, [key]: value };
        
        // Add to history
        const historyEntry: ComponentInstanceState = {
          componentId: state.currentComponentId || '',
          props: state.currentProps,
          style: state.currentStyle,
          animationConfig: state.animationConfig,
          timestamp: Date.now(),
        };
        
        const newHistory = state.history.slice(0, state.undoIndex + 1);
        newHistory.push(historyEntry);
        
        set({
          currentStyle: newStyle,
          history: newHistory,
          undoIndex: newHistory.length - 1,
          isDirty: true,
          lastUpdated: Date.now(),
        });
      },

      updateAnimation: (config: AnimationConfig | null) => {
        set({
          animationConfig: config,
          isDirty: true,
          lastUpdated: Date.now(),
        });
      },

      setCodeGenConfig: (config: Partial<CodeGenConfig>) => {
        const state = get();
        set({
          codeGenConfig: { ...state.codeGenConfig, ...config },
        });
      },

      undo: () => {
        const state = get();
        if (state.undoIndex > 0) {
          const previousState = state.history[state.undoIndex - 1];
          set({
            currentProps: previousState.props,
            currentStyle: previousState.style,
            animationConfig: previousState.animationConfig,
            undoIndex: state.undoIndex - 1,
            lastUpdated: Date.now(),
          });
        }
      },

      redo: () => {
        const state = get();
        if (state.undoIndex < state.history.length - 1) {
          const nextState = state.history[state.undoIndex + 1];
          set({
            currentProps: nextState.props,
            currentStyle: nextState.style,
            animationConfig: nextState.animationConfig,
            undoIndex: state.undoIndex + 1,
            lastUpdated: Date.now(),
          });
        }
      },

      resetComponent: () => {
        set({
          currentProps: {},
          currentStyle: {},
          animationConfig: null,
          isDirty: false,
          lastUpdated: Date.now(),
        });
      },

      clearHistory: () => {
        set({
          history: [],
          undoIndex: -1,
        });
      },
    }),
    {
      name: 'component-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        currentComponentId: state.currentComponentId,
        currentProps: state.currentProps,
        currentStyle: state.currentStyle,
        codeGenConfig: state.codeGenConfig,
      }),
      version: 1,
    }
  )
);
