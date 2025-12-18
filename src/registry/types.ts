import React from 'react';
import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

export type PropertyType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'color'
  | 'enum'
  | 'array'
  | 'object'
  | 'transform';

export interface PropertyDefinition<T = any> {
  name: string;
  type: PropertyType;
  label?: string;
  defaultValue: T;
  description?: string;
  documentation?: string;
  required?: boolean;
  priority?: 'common' | 'advanced';
  options?: readonly string[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  validator?: (value: T) => boolean;
  validationMessage?: string;
  category?: string;
  relatedProps?: string[];
}

export enum ComponentCategory {
  Core = 'Core',
  InputControls = 'Input Controls',
  Buttons = 'Buttons',
  Lists = 'Lists',
  Navigation = 'Navigation',
  Media = 'Media',
  Graphics = 'Graphics',
  DateTime = 'Date & Time',
  Maps = 'Maps',
  Overlays = 'Overlays',
  Feedback = 'Feedback',
  Animations = 'Animations',
  Gestures = 'Gestures',
  Forms = 'Forms',
  Specialized = 'Specialized',
}

export interface ComponentDocumentation {
  overview: string;
  usageExamples: string[];
  bestPractices: string[];
  accessibilityTips: string[];
  commonPitfalls: string[];
  officialDocsUrl: string;
}

export interface ComponentSchema {
  id: string;
  name: string;
  displayName: string;
  category: ComponentCategory;
  componentLoader: () => Promise<{ default: React.ComponentType<any> }>;
  description: string;
  documentation: ComponentDocumentation;
  props: Record<string, PropertyDefinition>;
  styleProps: readonly (keyof ViewStyle | keyof TextStyle | keyof ImageStyle)[];
  examples?: string[];
  tags: string[];
  tier: 1 | 2 | 3;
  platformSupport: 'ios' | 'android' | 'both';
  dependencies: string[];
  packageSize?: number;
  version?: string;
}

export interface ComponentLoadingState {
  status: 'idle' | 'loading' | 'loaded' | 'error';
  component?: React.ComponentType<any>;
  error?: Error;
  loadedAt?: number;
  cacheKey: string;
}

export type ComponentRegistry = Record<string, ComponentSchema>;

export type RegisteredComponentId = keyof ComponentRegistry;

export type AllStyles = ViewStyle | TextStyle | ImageStyle;
