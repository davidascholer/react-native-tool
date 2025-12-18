import { Image as RNImage } from 'react-native';
import {
  ComponentSchema,
  ComponentCategory,
  ComponentDocumentation,
} from '../../types';
import { ALL_IMAGE_STYLE_PROPS } from '../../schemas/styleProperties';

const documentation: ComponentDocumentation = {
  overview:
    'A React component for displaying images from various sources including network, local files, and base64.',
  usageExamples: [
    '<Image source={{uri: "https://example.com/image.png"}} style={{width: 100, height: 100}} />',
    '<Image source={require("./my-icon.png")} />',
    '<Image source={{uri: "data:image/png;base64,..."}} />',
  ],
  bestPractices: [
    'Always specify width and height',
    'Use resizeMode to control image scaling',
    'Leverage FastImage for better performance',
    'Provide alt text via accessibilityLabel',
  ],
  accessibilityTips: [
    'Always add accessibilityLabel describing the image',
    'Set accessible={true} for important images',
    'Use accessibilityRole="image"',
  ],
  commonPitfalls: [
    'Not setting width/height causing layout issues',
    'Large images causing performance problems',
    'Missing error handling for failed loads',
  ],
  officialDocsUrl: 'https://reactnative.dev/docs/image',
};

export const ImageComponent: ComponentSchema = {
  id: 'Image',
  name: 'Image',
  displayName: 'Image',
  category: ComponentCategory.Media,
  componentLoader: async () => ({ default: RNImage }),
  description: 'A component for displaying images',
  documentation,
  props: {
    source: {
      type: 'object',
      label: 'Source',
      defaultValue: { uri: 'https://via.placeholder.com/150' },
      description: 'The image source (local or remote)',
      priority: 'common',
      required: true,
    },
    resizeMode: {
      type: 'enum',
      label: 'Resize Mode',
      defaultValue: 'cover',
      description: 'How to resize the image',
      options: ['cover', 'contain', 'stretch', 'repeat', 'center'],
      priority: 'common',
    },
    fadeDuration: {
      type: 'number',
      label: 'Fade Duration',
      defaultValue: 300,
      description: 'Fade in duration in milliseconds (Android only)',
      priority: 'advanced',
      min: 0,
      max: 5000,
      unit: 'ms',
    },
  },
  styleProps: ALL_IMAGE_STYLE_PROPS,
  tags: ['image', 'media', 'visual'],
  tier: 1,
  platformSupport: 'both',
  dependencies: [],
  version: '0.76.5',
};
