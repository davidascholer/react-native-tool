import { Text as RNText } from 'react-native';
import {
  ComponentSchema,
  ComponentCategory,
  ComponentDocumentation,
} from '../../types';
import { ALL_TEXT_STYLE_PROPS } from '../../schemas/styleProperties';

const documentation: ComponentDocumentation = {
  overview:
    'A React component for displaying text. Text supports nesting, styling, and touch handling.',
  usageExamples: [
    '<Text>Simple text</Text>',
    '<Text style={{fontSize: 20, fontWeight: "bold"}}>Bold text</Text>',
    '<Text numberOfLines={2}>This text will be truncated after 2 lines...</Text>',
  ],
  bestPractices: [
    'Use Text for all text content',
    'Leverage text nesting for mixed styling',
    'Set numberOfLines for long content',
    'Use appropriate font sizes for readability',
  ],
  accessibilityTips: [
    'Text is automatically accessible',
    'Use accessibilityLabel to override spoken text',
    'Set accessibilityRole="header" for headings',
  ],
  commonPitfalls: [
    'Nesting non-Text components inside Text',
    'Not setting numberOfLines causing layout issues',
    'Using View instead of Text for text content',
  ],
  officialDocsUrl: 'https://reactnative.dev/docs/text',
};

export const TextComponent: ComponentSchema = {
  id: 'Text',
  name: 'Text',
  displayName: 'Text',
  category: ComponentCategory.Core,
  componentLoader: async () => ({ default: RNText }),
  description: 'A component for displaying text',
  documentation,
  props: {
    numberOfLines: {
      type: 'number',
      label: 'Number of Lines',
      defaultValue: 0,
      description: 'Truncates text after specified number of lines',
      priority: 'common',
      min: 0,
      max: 100,
    },
    ellipsizeMode: {
      type: 'enum',
      label: 'Ellipsize Mode',
      defaultValue: 'tail',
      description: 'Where to truncate text',
      options: ['head', 'middle', 'tail', 'clip'],
      priority: 'common',
    },
    selectable: {
      type: 'boolean',
      label: 'Selectable',
      defaultValue: false,
      description: 'Lets the user select text for copy and paste',
      priority: 'common',
    },
  },
  styleProps: ALL_TEXT_STYLE_PROPS,
  tags: ['text', 'typography', 'fundamental'],
  tier: 1,
  platformSupport: 'both',
  dependencies: [],
  version: '0.76.5',
};
