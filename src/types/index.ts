import { ComponentLoadingState } from '../registry/types';

export interface CodeGenConfig {
  language: 'typescript' | 'javascript';
  includeComments: boolean;
  useStyleSheet: true;
  exportFormat: 'component' | 'full-code';
}

export interface AnimationConfig {
  apiType: 'animated' | 'reanimated';
  presetId: string;
  customParams: {
    duration: number;
    easing: string;
    delay: number;
    iterations: number;
    direction: 'normal' | 'reverse' | 'alternate' | 'alternateReverse';
  };
}

export interface ComponentInstanceState {
  componentId: string;
  props: Record<string, any>;
  style: Record<string, any>;
  animationConfig: AnimationConfig | null;
  timestamp: number;
}

export interface ComponentState {
  currentComponentId: string | null;
  loadingState: ComponentLoadingState;
  currentProps: Record<string, any>;
  currentStyle: Record<string, any>;
  animationConfig: AnimationConfig | null;
  codeGenConfig: CodeGenConfig;
  history: ComponentInstanceState[];
  undoIndex: number;
  lastUpdated: number;
  isDirty: boolean;
}

export type PresetCategory = 
  | 'Buttons'
  | 'Cards'
  | 'Headers'
  | 'Forms'
  | 'Layouts'
  | 'Animations'
  | 'Gradients'
  | 'Custom';

export interface PresetDefinition {
  id: string;
  name: string;
  description?: string;
  componentId: string;
  props: Record<string, any>;
  style: Record<string, any>;
  animationConfig?: AnimationConfig;
  tags: string[];
  category: PresetCategory;
  author?: string;
  createdAt: number;
  updatedAt: number;
  version: number;
  thumbnail?: string;
}

export interface PresetFilters {
  categories?: Set<PresetCategory>;
  tags?: Set<string>;
  componentId?: string;
  searchQuery?: string;
}

export interface PresetState {
  presets: PresetDefinition[];
  favorites: Set<string>;
  filters: PresetFilters;
  sortBy: 'date' | 'name' | 'popularity';
  sortOrder: 'asc' | 'desc';
  starterPresetsLoaded: boolean;
  isLoading: boolean;
}

export interface AccessibilityIssue {
  type: 'contrast' | 'label' | 'role';
  severity: 'error' | 'warning';
  element: string;
  message: string;
  suggestion: string;
}

export interface PerformanceState {
  enabled: boolean;
  visible: boolean;
  expanded: boolean;
  position: { x: number; y: number };
  metrics: {
    fps: number;
    jsThreadUsage: number;
    memoryUsage: number;
    renderCount: number;
    isAnimating: boolean;
  };
  accessibility: {
    contrastIssues: AccessibilityIssue[];
    missingLabels: string[];
    suggestions: string[];
  };
}

export interface ThemeState {
  mode: 'light' | 'dark' | 'system';
}
