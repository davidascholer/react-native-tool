import type { ComponentSchema } from '../types';
import { VIEW_STYLE_PROPS, TEXT_STYLE_PROPS } from '../schemas/styleProperties';

export const TouchableOpacityComponent: ComponentSchema = {
  id: 'core.touchableopacity',
  name: 'TouchableOpacity',
  category: 'input',
  tier: 'core',
  tags: ['touchable', 'button', 'press', 'interactive'],
  documentation: {
    overview: 'A wrapper that responds to touches with opacity feedback.',
    description: 'TouchableOpacity provides visual feedback by reducing opacity when pressed. It wraps children components and makes them interactive.',
    usageExamples: [
      'Custom buttons',
      'Interactive cards',
      'List items',
      'Image buttons',
      'Menu items',
    ],
    bestPractices: [
      'Use activeOpacity to control the fade effect (default 0.2)',
      'Ensure adequate hit area (min 44x44 points)',
      'Add accessibilityRole for screen readers',
      'Avoid nesting multiple Touchables',
    ],
    accessibilityTips: [
      'Set accessibilityRole="button" for button-like touchables',
      'Provide descriptive accessibilityLabel',
      'Use accessibilityHint for additional context',
    ],
    commonPitfalls: [
      'Wrapping another Touchable component causes conflicts',
      'Forgetting to add accessible={false} when nesting text',
      'Not handling disabled state visually',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/touchableopacity',
  },
  props: [
    {
      name: 'activeOpacity',
      type: 'number',
      defaultValue: 0.2,
      label: 'Active Opacity',
      description: 'Opacity value when touched (0-1)',
      category: 'common',
      min: 0,
      max: 1,
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: false,
      label: 'Disabled',
      description: 'If true, disable all interactions',
      category: 'common',
    },
    {
      name: 'onPress',
      type: 'function',
      label: 'On Press',
      description: 'Called when touch is released',
      category: 'common',
    },
    {
      name: 'onLongPress',
      type: 'function',
      label: 'On Long Press',
      description: 'Called when touch is held',
      category: 'advanced',
    },
    {
      name: 'delayPressIn',
      type: 'number',
      defaultValue: 0,
      label: 'Delay Press In',
      description: 'Delay in ms before onPressIn',
      category: 'advanced',
      min: 0,
      max: 1000,
    },
    {
      name: 'delayPressOut',
      type: 'number',
      defaultValue: 0,
      label: 'Delay Press Out',
      description: 'Delay in ms before onPressOut',
      category: 'advanced',
      min: 0,
      max: 1000,
    },
  ],
  styleProps: VIEW_STYLE_PROPS,
  examples: [
    {
      title: 'Basic Touchable',
      code: '<TouchableOpacity onPress={() => {}}><Text>Press Me</Text></TouchableOpacity>',
      props: { activeOpacity: 0.7 },
    },
    {
      title: 'Custom Opacity',
      code: '<TouchableOpacity activeOpacity={0.5}><View /></TouchableOpacity>',
      props: { activeOpacity: 0.5 },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { TouchableOpacity, Text } = await import('react-native');
    return (props: any) =>
      React.createElement(
        TouchableOpacity,
        { onPress: () => {}, ...props },
        React.createElement(Text, {}, 'Press Me')
      );
  },
};

export const ActivityIndicatorComponent: ComponentSchema = {
  id: 'core.activityindicator',
  name: 'ActivityIndicator',
  category: 'feedback',
  tier: 'core',
  tags: ['loading', 'spinner', 'progress', 'feedback'],
  documentation: {
    overview: 'Displays a circular loading indicator.',
    description: 'ActivityIndicator shows a platform-appropriate loading spinner. It automatically animates and can be customized with size and color.',
    usageExamples: [
      'Loading screens',
      'Async operations feedback',
      'Button loading states',
      'List loading indicators',
      'Pull-to-refresh feedback',
    ],
    bestPractices: [
      'Use size="large" for full-screen loading',
      'Match color to brand/theme',
      'Center in container for best visibility',
      'Add loading text for context',
    ],
    accessibilityTips: [
      'ActivityIndicator announces "loading" to screen readers',
      'Add accessibilityLabel for specific context',
      'Consider adding visible loading text for all users',
    ],
    commonPitfalls: [
      'Forgetting to set animating={false} to hide',
      'Not providing visual feedback for loading state',
      'Using wrong size for context',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/activityindicator',
  },
  props: [
    {
      name: 'animating',
      type: 'boolean',
      defaultValue: true,
      label: 'Animating',
      description: 'Whether to show the indicator or hide it',
      category: 'common',
    },
    {
      name: 'color',
      type: 'color',
      defaultValue: '#999999',
      label: 'Color',
      description: 'The foreground color of the spinner',
      category: 'common',
    },
    {
      name: 'size',
      type: 'enum',
      options: ['small', 'large'],
      defaultValue: 'small',
      label: 'Size',
      description: 'Size of the indicator',
      category: 'common',
    },
    {
      name: 'hidesWhenStopped',
      type: 'boolean',
      defaultValue: true,
      label: 'Hides When Stopped',
      description: 'Whether the indicator should hide when not animating (iOS only)',
      category: 'advanced',
    },
  ],
  styleProps: VIEW_STYLE_PROPS,
  examples: [
    {
      title: 'Basic Spinner',
      code: '<ActivityIndicator />',
      props: {},
    },
    {
      title: 'Large Blue Spinner',
      code: '<ActivityIndicator size="large" color="#0000ff" />',
      props: { size: 'large', color: '#0000ff' },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { ActivityIndicator } = await import('react-native');
    return (props: any) => React.createElement(ActivityIndicator, props);
  },
};

export const ModalComponent: ComponentSchema = {
  id: 'core.modal',
  name: 'Modal',
  category: 'overlay',
  tier: 'core',
  tags: ['modal', 'dialog', 'overlay', 'popup'],
  documentation: {
    overview: 'Presents content above an enclosing view.',
    description: 'Modal is a screen overlay that can be used for dialogs, alerts, or any content that needs to appear above the current screen.',
    usageExamples: [
      'Confirmation dialogs',
      'Form overlays',
      'Image viewers',
      'Picker dialogs',
      'Alert messages',
    ],
    bestPractices: [
      'Always provide a way to close the modal',
      'Use transparent={true} for custom backgrounds',
      'Consider animationType for better UX',
      'Handle hardware back button on Android',
    ],
    accessibilityTips: [
      'Focus management is automatic',
      'Ensure modal content is accessible',
      'Provide clear close affordances',
    ],
    commonPitfalls: [
      'Not handling onRequestClose causes Android back button issues',
      'Forgetting to set visible={false} leaves modal mounted',
      'Nesting modals causes navigation issues',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/modal',
  },
  props: [
    {
      name: 'visible',
      type: 'boolean',
      defaultValue: false,
      label: 'Visible',
      description: 'Controls whether modal is visible',
      category: 'common',
      required: true,
    },
    {
      name: 'animationType',
      type: 'enum',
      options: ['none', 'slide', 'fade'],
      defaultValue: 'none',
      label: 'Animation Type',
      description: 'How the modal animates in/out',
      category: 'common',
    },
    {
      name: 'transparent',
      type: 'boolean',
      defaultValue: false,
      label: 'Transparent',
      description: 'Whether modal background is transparent',
      category: 'common',
    },
    {
      name: 'onRequestClose',
      type: 'function',
      label: 'On Request Close',
      description: 'Called when user taps hardware back (Android)',
      category: 'common',
    },
    {
      name: 'presentationStyle',
      type: 'enum',
      options: ['fullScreen', 'pageSheet', 'formSheet', 'overFullScreen'],
      defaultValue: 'fullScreen',
      label: 'Presentation Style',
      description: 'Modal presentation style (iOS only)',
      category: 'advanced',
    },
  ],
  styleProps: [],
  examples: [
    {
      title: 'Basic Modal',
      code: '<Modal visible={true}><View /></Modal>',
      props: { visible: true },
    },
    {
      title: 'Fade Modal',
      code: '<Modal visible={true} animationType="fade" transparent><View /></Modal>',
      props: { visible: true, animationType: 'fade', transparent: true },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { Modal, View, Text } = await import('react-native');
    return (props: any) =>
      React.createElement(
        Modal,
        { visible: true, transparent: true, ...props },
        React.createElement(
          View,
          { style: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' } },
          React.createElement(
            View,
            { style: { backgroundColor: 'white', padding: 20, borderRadius: 10 } },
            React.createElement(Text, {}, 'Modal Content')
          )
        )
      );
  },
};

export const SwitchComponent: ComponentSchema = {
  id: 'core.switch',
  name: 'Switch',
  category: 'input',
  tier: 'core',
  tags: ['switch', 'toggle', 'checkbox', 'boolean'],
  documentation: {
    overview: 'Renders a boolean input toggle.',
    description: 'Switch is a controlled component for toggling boolean values. It renders platform-specific styles automatically.',
    usageExamples: [
      'Settings toggles',
      'Feature flags',
      'Boolean preferences',
      'Enable/disable options',
    ],
    bestPractices: [
      'Always use controlled component pattern',
      'Customize track and thumb colors to match theme',
      'Add labels for clarity',
      'Consider accessibility of color-only indicators',
    ],
    accessibilityTips: [
      'Switch state is announced to screen readers',
      'Add accessibilityLabel for context',
      'Ensure sufficient color contrast',
    ],
    commonPitfalls: [
      'Forgetting to set onValueChange handler',
      'Not setting value prop makes it uncontrolled',
      'iOS background color differs from Android',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/switch',
  },
  props: [
    {
      name: 'value',
      type: 'boolean',
      defaultValue: false,
      label: 'Value',
      description: 'The value of the switch',
      category: 'common',
      required: true,
    },
    {
      name: 'onValueChange',
      type: 'function',
      label: 'On Value Change',
      description: 'Called when value changes',
      category: 'common',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: false,
      label: 'Disabled',
      description: 'If true, user cannot toggle',
      category: 'common',
    },
    {
      name: 'thumbColor',
      type: 'color',
      defaultValue: '#FFFFFF',
      label: 'Thumb Color',
      description: 'Color of the foreground switch grip',
      category: 'common',
    },
    {
      name: 'trackColor',
      type: 'object',
      label: 'Track Color',
      description: 'Custom colors for the track (false/true states)',
      category: 'advanced',
    },
    {
      name: 'ios_backgroundColor',
      type: 'color',
      defaultValue: '#767577',
      label: 'iOS Background Color',
      description: 'Background color when switch is off (iOS)',
      category: 'advanced',
    },
  ],
  styleProps: VIEW_STYLE_PROPS,
  examples: [
    {
      title: 'Basic Switch',
      code: '<Switch value={false} onValueChange={() => {}} />',
      props: { value: false },
    },
    {
      title: 'Colored Switch',
      code: '<Switch value={true} thumbColor="#4CAF50" />',
      props: { value: true, thumbColor: '#4CAF50' },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { Switch } = await import('react-native');
    return (props: any) => React.createElement(Switch, { onValueChange: () => {}, ...props });
  },
};
