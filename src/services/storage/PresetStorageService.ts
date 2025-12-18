import AsyncStorage from '@react-native-async-storage/async-storage';
import { Clipboard } from 'react-native';
import type { ComponentPreset } from '../store/slices/presetSlice';

const PRESETS_STORAGE_KEY = '@component_showcase:presets';
const CHUNK_SIZE = 100 * 1024; // 100KB chunks

export class PresetStorageService {
  /**
   * Load all presets from AsyncStorage
   */
  static async loadPresets(): Promise<ComponentPreset[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const presetKeys = keys.filter((key) => key.startsWith(PRESETS_STORAGE_KEY));

      if (presetKeys.length === 0) {
        return [];
      }

      // Check if data is chunked
      if (presetKeys.some((key) => key.includes(':chunk:'))) {
        return await this.loadChunkedData();
      }

      // Load single value
      const data = await AsyncStorage.getItem(PRESETS_STORAGE_KEY);
      if (!data) {
        return [];
      }

      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to load presets:', error);
      return [];
    }
  }

  /**
   * Save all presets to AsyncStorage
   */
  static async savePresets(presets: ComponentPreset[]): Promise<void> {
    try {
      const data = JSON.stringify(presets);

      // If data is large, chunk it
      if (data.length > CHUNK_SIZE) {
        await this.saveChunkedData(data);
      } else {
        await AsyncStorage.setItem(PRESETS_STORAGE_KEY, data);
      }
    } catch (error) {
      console.error('Failed to save presets:', error);
      throw error;
    }
  }

  /**
   * Save a single preset
   */
  static async savePreset(preset: ComponentPreset): Promise<void> {
    try {
      const presets = await this.loadPresets();
      const existingIndex = presets.findIndex((p) => p.id === preset.id);

      if (existingIndex >= 0) {
        presets[existingIndex] = preset;
      } else {
        presets.push(preset);
      }

      await this.savePresets(presets);
    } catch (error) {
      console.error('Failed to save preset:', error);
      throw error;
    }
  }

  /**
   * Delete a preset by ID
   */
  static async deletePreset(id: string): Promise<void> {
    try {
      const presets = await this.loadPresets();
      const filtered = presets.filter((p) => p.id !== id);
      await this.savePresets(filtered);
    } catch (error) {
      console.error('Failed to delete preset:', error);
      throw error;
    }
  }

  /**
   * Export preset to clipboard as JSON
   */
  static async exportToClipboard(preset: ComponentPreset): Promise<void> {
    try {
      const json = JSON.stringify(preset, null, 2);
      await Clipboard.setString(json);
    } catch (error) {
      console.error('Failed to export to clipboard:', error);
      throw error;
    }
  }

  /**
   * Import preset from clipboard
   */
  static async importFromClipboard(): Promise<ComponentPreset | null> {
    try {
      const text = await Clipboard.getString();
      if (!text) {
        return null;
      }

      const preset = JSON.parse(text) as ComponentPreset;

      // Validate preset structure
      if (!preset.id || !preset.name || !preset.componentId) {
        throw new Error('Invalid preset format');
      }

      return preset;
    } catch (error) {
      console.error('Failed to import from clipboard:', error);
      return null;
    }
  }

  /**
   * Export multiple presets to a shareable format
   */
  static async exportToFile(presets: ComponentPreset[]): Promise<string> {
    try {
      const exportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        presets,
      };

      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Failed to export to file:', error);
      throw error;
    }
  }

  /**
   * Import multiple presets from a file format
   */
  static async importFromFile(fileContent: string): Promise<ComponentPreset[]> {
    try {
      const importData = JSON.parse(fileContent);

      if (!importData.presets || !Array.isArray(importData.presets)) {
        throw new Error('Invalid file format');
      }

      return importData.presets;
    } catch (error) {
      console.error('Failed to import from file:', error);
      throw error;
    }
  }

  /**
   * Clear all presets
   */
  static async clearAllPresets(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const presetKeys = keys.filter((key) => key.startsWith(PRESETS_STORAGE_KEY));
      await AsyncStorage.multiRemove(presetKeys);
    } catch (error) {
      console.error('Failed to clear presets:', error);
      throw error;
    }
  }

  /**
   * Save data in chunks
   */
  private static async saveChunkedData(data: string): Promise<void> {
    // Clear existing chunks
    const keys = await AsyncStorage.getAllKeys();
    const chunkKeys = keys.filter((key) => key.startsWith(`${PRESETS_STORAGE_KEY}:chunk:`));
    await AsyncStorage.multiRemove(chunkKeys);

    // Save new chunks
    const chunks: [string, string][] = [];
    let offset = 0;
    let chunkIndex = 0;

    while (offset < data.length) {
      const chunk = data.slice(offset, offset + CHUNK_SIZE);
      chunks.push([`${PRESETS_STORAGE_KEY}:chunk:${chunkIndex}`, chunk]);
      offset += CHUNK_SIZE;
      chunkIndex++;
    }

    // Save metadata
    chunks.push([
      `${PRESETS_STORAGE_KEY}:meta`,
      JSON.stringify({ chunks: chunkIndex }),
    ]);

    await AsyncStorage.multiSet(chunks);
  }

  /**
   * Load chunked data
   */
  private static async loadChunkedData(): Promise<ComponentPreset[]> {
    const metaData = await AsyncStorage.getItem(`${PRESETS_STORAGE_KEY}:meta`);
    if (!metaData) {
      return [];
    }

    const { chunks: chunkCount } = JSON.parse(metaData);
    const chunkKeys = Array.from(
      { length: chunkCount },
      (_, i) => `${PRESETS_STORAGE_KEY}:chunk:${i}`
    );

    const chunks = await AsyncStorage.multiGet(chunkKeys);
    const data = chunks.map(([_, value]) => value).join('');

    return JSON.parse(data);
  }
}
