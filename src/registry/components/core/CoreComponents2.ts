import type { ComponentSchema } from '../types';
import { VIEW_STYLE_PROPS, TEXT_STYLE_PROPS } from '../schemas/styleProperties';

export const ButtonComponent: ComponentSchema = {
  id: 'core.button',
  name: 'Button',
  category: 'input',
  tier: 'core',
  tags: ['button', 'press', 'interactive', 'action'],
  documentation: {
    overview: 'A basic button component to trigger actions.',
    description: 'Button is a simple component for handling user interactions. It renders differently on iOS and Android to match platform conventions.',
    usageExamples: [
      'Submit forms',
      'Navigate to other screens',
      'Trigger actions',
      'Confirm dialogs',
    ],
    bestPractices: [
      'Always provide a descriptive title',
      'Use disabled prop for unavailable actions',
      'Consider using TouchableOpacity for custom styled buttons',
      'Add accessibility labels for screen readers',
    ],
    accessibilityTips: [
      'Title is automatically read by screen readers',
      'Use accessibilityLabel for more context',
      'Ensure sufficient contrast with background',
    ],
    commonPitfalls: [
      'Button styling is limited - use Touchable components for custom designs',
      'Color prop only accepts specific platform colors',
      'onPress must be a function, not undefined',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/button',
  },
  props: [
    {
      name: 'title',
      type: 'string',
      required: true,
      defaultValue: 'Press Me',
      label: 'Title',
      description: 'Text to display on the button',
      category: 'common',
    },
    {
      name: 'onPress',
      type: 'function',
      required: true,
      label: 'On Press',
      description: 'Handler to be called when the user taps the button',
      category: 'common',
    },
    {
      name: 'color',
      type: 'color',
      defaultValue: '#2196F3',
      label: 'Color',
      description: 'Color of the button (iOS) or button background (Android)',
      category: 'common',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: false,
      label: 'Disabled',
      description: 'If true, disable all interactions for this component',
      category: 'common',
    },
    {
      name: 'accessibilityLabel',
      type: 'string',
      label: 'Accessibility Label',
      description: 'Text to display for screen readers',
      category: 'advanced',
    },
  ],
  styleProps: [],
  examples: [
    {
      title: 'Basic Button',
      code: '<Button title="Press Me" onPress={() => {}} />',
      props: { title: 'Press Me' },
    },
    {
      title: 'Disabled Button',
      code: '<Button title="Disabled" disabled onPress={() => {}} />',
      props: { title: 'Disabled', disabled: true },
    },
    {
      title: 'Custom Color',
      code: '<Button title="Submit" color="#4CAF50" onPress={() => {}} />',
      props: { title: 'Submit', color: '#4CAF50' },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { Button } = await import('react-native');
    return (props: any) => React.createElement(Button, { onPress: () => {}, ...props });
  },
};

export const TextInputComponent: ComponentSchema = {
  id: 'core.textinput',
  name: 'TextInput',
  category: 'input',
  tier: 'core',
  tags: ['input', 'text', 'form', 'keyboard'],
  documentation: {
    overview: 'A foundational component for inputting text into the app via keyboard.',
    description: 'TextInput is a controlled component, meaning you need to manage its value in state. It provides many configuration options for keyboard type, autocorrect, secure entry, and more.',
    usageExamples: [
      'Form inputs',
      'Search bars',
      'Password fields',
      'Multi-line text areas',
      'Numeric inputs',
    ],
    bestPractices: [
      'Always use controlled component pattern with value and onChangeText',
      'Set appropriate keyboardType for input context',
      'Use secureTextEntry for passwords',
      'Add placeholder text for empty fields',
      'Consider autoFocus carefully to avoid unwanted keyboard popups',
    ],
    accessibilityTips: [
      'Add accessibilityLabel to describe the input purpose',
      'Use accessibilityHint for usage instructions',
      'Set textContentType for autofill support',
    ],
    commonPitfalls: [
      'Forgetting to set value prop makes it uncontrolled',
      'Not dismissing keyboard can block UI',
      'Android and iOS have different default behaviors',
      'multiline prop changes sizing behavior',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/textinput',
  },
  props: [
    {
      name: 'value',
      type: 'string',
      defaultValue: '',
      label: 'Value',
      description: 'The value to show for the text input',
      category: 'common',
    },
    {
      name: 'placeholder',
      type: 'string',
      defaultValue: 'Enter text...',
      label: 'Placeholder',
      description: 'The string that will be rendered before text input has been entered',
      category: 'common',
    },
    {
      name: 'multiline',
      type: 'boolean',
      defaultValue: false,
      label: 'Multiline',
      description: 'If true, the text input can be multiple lines',
      category: 'common',
    },
    {
      name: 'editable',
      type: 'boolean',
      defaultValue: true,
      label: 'Editable',
      description: 'If false, text is not editable',
      category: 'common',
    },
    {
      name: 'keyboardType',
      type: 'enum',
      options: ['default', 'numeric', 'email-address', 'phone-pad', 'number-pad', 'decimal-pad'],
      defaultValue: 'default',
      label: 'Keyboard Type',
      description: 'Determines which keyboard to open',
      category: 'common',
    },
    {
      name: 'secureTextEntry',
      type: 'boolean',
      defaultValue: false,
      label: 'Secure Text Entry',
      description: 'If true, the text input obscures the text entered',
      category: 'common',
    },
    {
      name: 'autoFocus',
      type: 'boolean',
      defaultValue: false,
      label: 'Auto Focus',
      description: 'If true, focuses the input on componentDidMount',
      category: 'advanced',
    },
    {
      name: 'autoCapitalize',
      type: 'enum',
      options: ['none', 'sentences', 'words', 'characters'],
      defaultValue: 'sentences',
      label: 'Auto Capitalize',
      description: 'Can automatically capitalize certain characters',
      category: 'advanced',
    },
    {
      name: 'maxLength',
      type: 'number',
      label: 'Max Length',
      description: 'Limits the maximum number of characters',
      category: 'advanced',
      min: 0,
      max: 1000,
    },
  ],
  styleProps: TEXT_STYLE_PROPS,
  examples: [
    {
      title: 'Basic Input',
      code: '<TextInput value="" placeholder="Enter text..." />',
      props: { placeholder: 'Enter text...' },
    },
    {
      title: 'Password Input',
      code: '<TextInput secureTextEntry placeholder="Password" />',
      props: { placeholder: 'Password', secureTextEntry: true },
    },
    {
      title: 'Multiline Input',
      code: '<TextInput multiline numberOfLines={4} />',
      props: { multiline: true, numberOfLines: 4 },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { TextInput } = await import('react-native');
    return (props: any) => React.createElement(TextInput, props);
  },
};

export const ScrollViewComponent: ComponentSchema = {
  id: 'core.scrollview',
  name: 'ScrollView',
  category: 'layout',
  tier: 'core',
  tags: ['scroll', 'container', 'layout'],
  documentation: {
    overview: 'A scrollable container that can hold multiple components and views.',
    description: 'ScrollView is a generic scrolling container that can contain multiple components and views. It provides a simple way to make content scrollable when it exceeds the screen size.',
    usageExamples: [
      'Long content that exceeds screen height',
      'Forms with many fields',
      'Settings screens',
      'Detail views',
    ],
    bestPractices: [
      'Use FlatList or SectionList for long lists instead of ScrollView',
      'Set showsVerticalScrollIndicator={false} to hide scrollbar',
      'Use contentContainerStyle for padding inside scroll area',
      'Consider KeyboardAwareScrollView for forms',
    ],
    accessibilityTips: [
      'Content inside ScrollView is automatically scrollable with accessibility tools',
      'Use accessibilityLabel for context',
    ],
    commonPitfalls: [
      'Using ScrollView for large lists causes performance issues',
      'Nesting ScrollViews in the same direction rarely works well',
      'Forgetting to set flex: 1 on parent container',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/scrollview',
  },
  props: [
    {
      name: 'horizontal',
      type: 'boolean',
      defaultValue: false,
      label: 'Horizontal',
      description: 'When true, the scroll view scrolls horizontally',
      category: 'common',
    },
    {
      name: 'showsVerticalScrollIndicator',
      type: 'boolean',
      defaultValue: true,
      label: 'Show Vertical Scroll Indicator',
      description: 'When true, shows a vertical scroll indicator',
      category: 'common',
    },
    {
      name: 'showsHorizontalScrollIndicator',
      type: 'boolean',
      defaultValue: true,
      label: 'Show Horizontal Scroll Indicator',
      description: 'When true, shows a horizontal scroll indicator',
      category: 'common',
    },
    {
      name: 'bounces',
      type: 'boolean',
      defaultValue: true,
      label: 'Bounces',
      description: 'When true, the scroll view bounces when it reaches the end',
      category: 'advanced',
    },
    {
      name: 'scrollEnabled',
      type: 'boolean',
      defaultValue: true,
      label: 'Scroll Enabled',
      description: 'When false, the content does not scroll',
      category: 'advanced',
    },
  ],
  styleProps: VIEW_STYLE_PROPS,
  examples: [
    {
      title: 'Vertical Scroll',
      code: '<ScrollView><View style={{height: 2000}} /></ScrollView>',
      props: {},
    },
    {
      title: 'Horizontal Scroll',
      code: '<ScrollView horizontal><View style={{width: 2000}} /></ScrollView>',
      props: { horizontal: true },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { ScrollView, View } = await import('react-native');
    return (props: any) =>
      React.createElement(
        ScrollView,
        props,
        React.createElement(View, {
          style: { height: 500, justifyContent: 'center', alignItems: 'center' },
        })
      );
  },
};

export const FlatListComponent: ComponentSchema = {
  id: 'core.flatlist',
  name: 'FlatList',
  category: 'list',
  tier: 'core',
  tags: ['list', 'scroll', 'performance', 'virtualized'],
  documentation: {
    overview: 'A performant interface for rendering flat lists with support for virtualization.',
    description: 'FlatList is optimized for long lists by only rendering items visible on screen. It provides features like pull-to-refresh, scroll loading, and separator components.',
    usageExamples: [
      'Contact lists',
      'News feeds',
      'Product catalogs',
      'Message threads',
      'Search results',
    ],
    bestPractices: [
      'Always provide a unique keyExtractor',
      'Use getItemLayout for fixed height items to improve performance',
      'Implement shouldComponentUpdate in renderItem for optimization',
      'Use initialNumToRender and maxToRenderPerBatch for tuning',
      'Consider FlashList for even better performance',
    ],
    accessibilityTips: [
      'Each item should have appropriate accessibility labels',
      'Use accessibilityRole for list items',
    ],
    commonPitfalls: [
      'Not providing unique keys causes rendering issues',
      'Using index as key can cause bugs with dynamic lists',
      'Nesting FlatLists can cause performance problems',
      'Forgetting to handle empty state',
    ],
    officialDocsUrl: 'https://reactnative.dev/docs/flatlist',
  },
  props: [
    {
      name: 'horizontal',
      type: 'boolean',
      defaultValue: false,
      label: 'Horizontal',
      description: 'If true, renders items horizontally instead of vertically',
      category: 'common',
    },
    {
      name: 'numColumns',
      type: 'number',
      defaultValue: 1,
      label: 'Number of Columns',
      description: 'Multiple columns can only be rendered with horizontal={false}',
      category: 'common',
      min: 1,
      max: 10,
    },
    {
      name: 'inverted',
      type: 'boolean',
      defaultValue: false,
      label: 'Inverted',
      description: 'Reverses the direction of scroll',
      category: 'advanced',
    },
  ],
  styleProps: VIEW_STYLE_PROPS,
  examples: [
    {
      title: 'Basic List',
      code: '<FlatList data={items} renderItem={({item}) => <Text>{item}</Text>} />',
      props: {},
    },
    {
      title: 'Horizontal List',
      code: '<FlatList horizontal data={items} renderItem={({item}) => <View />} />',
      props: { horizontal: true },
    },
  ],
  componentLoader: async () => {
    const React = await import('react');
    const { FlatList, View, Text } = await import('react-native');
    const data = [1, 2, 3, 4, 5];
    return (props: any) =>
      React.createElement(FlatList, {
        ...props,
        data,
        renderItem: ({ item }: any) =>
          React.createElement(
            View,
            { style: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#e0e0e0' } },
            React.createElement(Text, {}, `Item ${item}`)
          ),
        keyExtractor: (item: any) => item.toString(),
      });
  },
};
