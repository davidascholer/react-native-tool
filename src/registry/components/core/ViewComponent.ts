import { View } from 'react-native';
import {
  ComponentSchema,
  ComponentCategory,
  ComponentDocumentation,
} from '../../types';
import { ALL_VIEW_STYLE_PROPS } from '../../schemas/styleProperties';

const documentation: ComponentDocumentation = {
  overview:
    'The most fundamental component for building a UI. View is a container that supports layout with flexbox, style, touch handling, and accessibility controls.',
  usageExamples: [
    '<View style={{flex: 1, backgroundColor: "blue"}} />',
    '<View style={{flexDirection: "row", justifyContent: "space-between"}}><Text>Left</Text><Text>Right</Text></View>',
  ],
  bestPractices: [
    'Use View as the primary layout container',
    'Leverage flexbox for responsive layouts',
    'Apply accessibility props for screen readers',
    'Avoid deep nesting for better performance',
  ],
  accessibilityTips: [
    'Add accessibilityLabel for important containers',
    'Use accessibilityRole to identify the purpose',
    'Group related content with accessible={true}',
  ],
  commonPitfalls: [
    'Forgetting to set flex: 1 on parent containers',
    'Over-nesting views causing performance issues',
    'Not considering safe area insets',
  ],
  officialDocsUrl: 'https://reactnative.dev/docs/view',
};

export const ViewComponent: ComponentSchema = {
  id: 'View',
  name: 'View',
  displayName: 'View',
  category: ComponentCategory.Core,
  componentLoader: async () => ({ default: View }),
  description: 'The most fundamental component for building a UI',
  documentation,
  props: {
    accessible: {
      type: 'boolean',
      label: 'Accessible',
      defaultValue: false,
      description: 'When true, indicates that the view is an accessibility element',
      priority: 'advanced',
    },
    accessibilityLabel: {
      type: 'string',
      label: 'Accessibility Label',
      defaultValue: '',
      description: 'Overrides text read by screen reader',
      priority: 'advanced',
    },
    testID: {
      type: 'string',
      label: 'Test ID',
      defaultValue: '',
      description: 'Used to locate view in end-to-end tests',
      priority: 'advanced',
    },
  },
  styleProps: ALL_VIEW_STYLE_PROPS,
  tags: ['container', 'layout', 'fundamental'],
  tier: 1,
  platformSupport: 'both',
  dependencies: [],
  version: '0.76.5',
};
