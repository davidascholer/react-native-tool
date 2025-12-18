import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PresetState, PresetDefinition, PresetFilters } from '../../types';

interface PresetActions {
  loadPresets: () => Promise<void>;
  addPreset: (preset: PresetDefinition) => void;
  updatePreset: (id: string, changes: Partial<PresetDefinition>) => void;
  deletePreset: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setFilters: (filters: Partial<PresetFilters>) => void;
  setSorting: (sortBy: 'date' | 'name' | 'popularity', sortOrder: 'asc' | 'desc') => void;
  loadStarterPresets: () => Promise<boolean>;
}

type PresetStore = PresetState & PresetActions;

export const usePresetStore = create<PresetStore>()(
  persist(
    (set, get) => ({
      // Initial state
      presets: [],
      favorites: new Set<string>(),
      filters: {},
      sortBy: 'date',
      sortOrder: 'desc',
      starterPresetsLoaded: false,
      isLoading: false,

      // Actions
      loadPresets: async () => {
        set({ isLoading: true });
        // TODO: Load from PresetStorageService
        set({ isLoading: false });
      },

      addPreset: (preset: PresetDefinition) => {
        const state = get();
        set({
          presets: [...state.presets, preset],
        });
      },

      updatePreset: (id: string, changes: Partial<PresetDefinition>) => {
        const state = get();
        set({
          presets: state.presets.map(preset =>
            preset.id === id
              ? { ...preset, ...changes, updatedAt: Date.now() }
              : preset
          ),
        });
      },

      deletePreset: (id: string) => {
        const state = get();
        const newFavorites = new Set(state.favorites);
        newFavorites.delete(id);
        
        set({
          presets: state.presets.filter(preset => preset.id !== id),
          favorites: newFavorites,
        });
      },

      toggleFavorite: (id: string) => {
        const state = get();
        const newFavorites = new Set(state.favorites);
        
        if (newFavorites.has(id)) {
          newFavorites.delete(id);
        } else {
          newFavorites.add(id);
        }
        
        set({ favorites: newFavorites });
      },

      setFilters: (filters: Partial<PresetFilters>) => {
        const state = get();
        set({
          filters: { ...state.filters, ...filters },
        });
      },

      setSorting: (sortBy, sortOrder) => {
        set({ sortBy, sortOrder });
      },

      loadStarterPresets: async () => {
        try {
          // TODO: Load from assets/presets/starterPresets.json
          set({ starterPresetsLoaded: true });
          return true;
        } catch (error) {
          console.error('Failed to load starter presets:', error);
          return false;
        }
      },
    }),
    {
      name: 'preset-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        presets: state.presets,
        favorites: Array.from(state.favorites), // Convert Set to Array for serialization
        starterPresetsLoaded: state.starterPresetsLoaded,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder,
      }),
      version: 1,
      // Custom serializer to handle Set
      serialize: (state) => {
        return JSON.stringify({
          state: {
            ...state.state,
            favorites: Array.from(state.state.favorites),
          },
          version: state.version,
        });
      },
      // Custom deserializer to restore Set
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return {
          state: {
            ...parsed.state,
            favorites: new Set(parsed.state.favorites || []),
          },
          version: parsed.version,
        };
      },
    }
  )
);
