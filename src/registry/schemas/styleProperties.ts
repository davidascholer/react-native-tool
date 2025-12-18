import { ViewStyle, TextStyle, ImageStyle } from 'react-native';

export interface StylePropertyCategory {
  properties: readonly string[];
  documentation: string;
}

export interface StyleCategories {
  layout: StylePropertyCategory;
  dimensions: StylePropertyCategory;
  spacing: StylePropertyCategory;
  positioning: StylePropertyCategory;
  borders: StylePropertyCategory;
  background: StylePropertyCategory;
  shadows: StylePropertyCategory;
  transforms: StylePropertyCategory;
  other: StylePropertyCategory;
}

export const VIEW_STYLE_PROPS: StyleCategories = {
  layout: {
    properties: [
      'flex',
      'flexDirection',
      'justifyContent',
      'alignItems',
      'alignSelf',
      'alignContent',
      'flexWrap',
      'flexBasis',
      'flexGrow',
      'flexShrink',
    ],
    documentation: 'Flexbox layout properties for positioning child elements',
  },
  dimensions: {
    properties: [
      'width',
      'height',
      'minWidth',
      'maxWidth',
      'minHeight',
      'maxHeight',
      'aspectRatio',
    ],
    documentation: 'Size constraints for the component',
  },
  spacing: {
    properties: [
      'margin',
      'marginTop',
      'marginRight',
      'marginBottom',
      'marginLeft',
      'marginHorizontal',
      'marginVertical',
      'padding',
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
      'paddingHorizontal',
      'paddingVertical',
      'gap',
      'rowGap',
      'columnGap',
    ],
    documentation: 'Spacing between and within components',
  },
  positioning: {
    properties: ['position', 'top', 'right', 'bottom', 'left', 'zIndex', 'start', 'end'],
    documentation: 'Absolute and relative positioning',
  },
  borders: {
    properties: [
      'borderWidth',
      'borderTopWidth',
      'borderRightWidth',
      'borderBottomWidth',
      'borderLeftWidth',
      'borderColor',
      'borderTopColor',
      'borderRightColor',
      'borderBottomColor',
      'borderLeftColor',
      'borderRadius',
      'borderTopLeftRadius',
      'borderTopRightRadius',
      'borderBottomRightRadius',
      'borderBottomLeftRadius',
      'borderStyle',
      'borderCurve',
    ],
    documentation: 'Border styling and rounded corners',
  },
  background: {
    properties: ['backgroundColor', 'opacity'],
    documentation: 'Background color and transparency',
  },
  shadows: {
    properties: [
      'shadowColor',
      'shadowOffset',
      'shadowOpacity',
      'shadowRadius',
      'elevation',
    ],
    documentation: 'Shadow effects (iOS: shadow*, Android: elevation)',
  },
  transforms: {
    properties: ['transform', 'transformOrigin'],
    documentation: 'Translation, rotation, and scaling transforms',
  },
  other: {
    properties: ['overflow', 'backfaceVisibility', 'display'],
    documentation: 'Miscellaneous visual properties',
  },
};

export const TEXT_STYLE_PROPS = {
  ...VIEW_STYLE_PROPS,
  text: {
    properties: [
      'color',
      'fontFamily',
      'fontSize',
      'fontStyle',
      'fontWeight',
      'fontVariant',
      'letterSpacing',
      'lineHeight',
      'textAlign',
      'textAlignVertical',
      'textDecorationColor',
      'textDecorationLine',
      'textDecorationStyle',
      'textShadowColor',
      'textShadowOffset',
      'textShadowRadius',
      'textTransform',
      'writingDirection',
      'includeFontPadding',
    ],
    documentation: 'Text-specific styling properties',
  },
};

export const IMAGE_STYLE_PROPS = {
  ...VIEW_STYLE_PROPS,
  image: {
    properties: ['resizeMode', 'tintColor', 'overlayColor'],
    documentation: 'Image-specific styling properties',
  },
};

// Flattened arrays for easy iteration
export const ALL_VIEW_STYLE_PROPS = Object.values(VIEW_STYLE_PROPS).flatMap(
  cat => cat.properties
) as (keyof ViewStyle)[];

export const ALL_TEXT_STYLE_PROPS = [
  ...ALL_VIEW_STYLE_PROPS,
  ...TEXT_STYLE_PROPS.text.properties,
] as (keyof TextStyle)[];

export const ALL_IMAGE_STYLE_PROPS = [
  ...ALL_VIEW_STYLE_PROPS,
  ...IMAGE_STYLE_PROPS.image.properties,
] as (keyof ImageStyle)[];

// Common properties (most frequently used)
export const COMMON_STYLE_PROPS: readonly string[] = [
  'flex',
  'flexDirection',
  'justifyContent',
  'alignItems',
  'width',
  'height',
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'padding',
  'paddingTop',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'backgroundColor',
  'borderRadius',
  'borderWidth',
  'borderColor',
  'opacity',
  'color',
  'fontSize',
  'fontWeight',
];
