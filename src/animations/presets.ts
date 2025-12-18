import { Animated, Easing } from 'react-native';

export interface AnimationPreset {
  id: string;
  name: string;
  description: string;
  category: 'entrance' | 'exit' | 'attention' | 'transform';
  duration: number;
  easing: any;
  createAnimation: (animatedValue: Animated.Value) => Animated.CompositeAnimation;
  defaultConfig: {
    from: number;
    to: number;
  };
}

export const ANIMATION_PRESETS: AnimationPreset[] = [
  // Entrance Animations
  {
    id: 'fadeIn',
    name: 'Fade In',
    description: 'Gradually appears by increasing opacity',
    category: 'entrance',
    duration: 300,
    easing: Easing.ease,
    defaultConfig: { from: 0, to: 1 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 300,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideInLeft',
    name: 'Slide In Left',
    description: 'Slides in from the left side',
    category: 'entrance',
    duration: 400,
    easing: Easing.out(Easing.cubic),
    defaultConfig: { from: -300, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideInRight',
    name: 'Slide In Right',
    description: 'Slides in from the right side',
    category: 'entrance',
    duration: 400,
    easing: Easing.out(Easing.cubic),
    defaultConfig: { from: 300, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideInUp',
    name: 'Slide In Up',
    description: 'Slides in from the bottom',
    category: 'entrance',
    duration: 400,
    easing: Easing.out(Easing.cubic),
    defaultConfig: { from: 300, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideInDown',
    name: 'Slide In Down',
    description: 'Slides in from the top',
    category: 'entrance',
    duration: 400,
    easing: Easing.out(Easing.cubic),
    defaultConfig: { from: -300, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'zoomIn',
    name: 'Zoom In',
    description: 'Scales up from small to normal size',
    category: 'entrance',
    duration: 300,
    easing: Easing.out(Easing.back(1.5)),
    defaultConfig: { from: 0, to: 1 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
  },

  // Exit Animations
  {
    id: 'fadeOut',
    name: 'Fade Out',
    description: 'Gradually disappears by decreasing opacity',
    category: 'exit',
    duration: 300,
    easing: Easing.ease,
    defaultConfig: { from: 1, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 300,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideOutLeft',
    name: 'Slide Out Left',
    description: 'Slides out to the left',
    category: 'exit',
    duration: 300,
    easing: Easing.in(Easing.cubic),
    defaultConfig: { from: 0, to: -300 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: -300,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'slideOutRight',
    name: 'Slide Out Right',
    description: 'Slides out to the right',
    category: 'exit',
    duration: 300,
    easing: Easing.in(Easing.cubic),
    defaultConfig: { from: 0, to: 300 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 300,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
  },
  {
    id: 'zoomOut',
    name: 'Zoom Out',
    description: 'Scales down to disappear',
    category: 'exit',
    duration: 300,
    easing: Easing.in(Easing.back(1.5)),
    defaultConfig: { from: 1, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.back(1.5)),
        useNativeDriver: true,
      }),
  },

  // Attention Seekers
  {
    id: 'bounce',
    name: 'Bounce',
    description: 'Bounces the element',
    category: 'attention',
    duration: 1000,
    easing: Easing.bounce,
    defaultConfig: { from: 0, to: 1 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.2,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 200,
          easing: Easing.bounce,
          useNativeDriver: true,
        }),
      ]),
  },
  {
    id: 'pulse',
    name: 'Pulse',
    description: 'Pulses the element size',
    category: 'attention',
    duration: 600,
    easing: Easing.inOut(Easing.ease),
    defaultConfig: { from: 1, to: 1.05 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.05,
          duration: 300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
  },
  {
    id: 'shake',
    name: 'Shake',
    description: 'Shakes the element horizontally',
    category: 'attention',
    duration: 600,
    easing: Easing.linear,
    defaultConfig: { from: 0, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: -10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: -10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]),
  },
  {
    id: 'swing',
    name: 'Swing',
    description: 'Swings the element like a pendulum',
    category: 'attention',
    duration: 1000,
    easing: Easing.inOut(Easing.ease),
    defaultConfig: { from: 0, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 15,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: -10,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 5,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: -5,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
  },

  // Transform Animations
  {
    id: 'rotate',
    name: 'Rotate',
    description: 'Rotates the element 360 degrees',
    category: 'transform',
    duration: 1000,
    easing: Easing.linear,
    defaultConfig: { from: 0, to: 360 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 360,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
  },
  {
    id: 'flip',
    name: 'Flip',
    description: 'Flips the element on Y axis',
    category: 'transform',
    duration: 600,
    easing: Easing.ease,
    defaultConfig: { from: 0, to: 180 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.timing(animatedValue, {
        toValue: 180,
        duration: 600,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
  },
  {
    id: 'rubberBand',
    name: 'Rubber Band',
    description: 'Stretches and compresses like a rubber band',
    category: 'transform',
    duration: 1000,
    easing: Easing.ease,
    defaultConfig: { from: 1, to: 1 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.25,
          duration: 150,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.75,
          duration: 150,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1.15,
          duration: 150,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.95,
          duration: 150,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 150,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]),
  },
  {
    id: 'heartbeat',
    name: 'Heartbeat',
    description: 'Pulses like a beating heart',
    category: 'transform',
    duration: 1300,
    easing: Easing.ease,
    defaultConfig: { from: 1, to: 1.3 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.3,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1.3,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]),
  },
  {
    id: 'jello',
    name: 'Jello',
    description: 'Jiggles like jello',
    category: 'transform',
    duration: 900,
    easing: Easing.ease,
    defaultConfig: { from: 0, to: 0 },
    createAnimation: (animatedValue: Animated.Value) =>
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: -12.5,
          duration: 111,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 6.25,
          duration: 111,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: -3.125,
          duration: 111,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1.5625,
          duration: 111,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 111,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]),
  },
];

export function getAnimationPresetById(id: string): AnimationPreset | undefined {
  return ANIMATION_PRESETS.find((preset) => preset.id === id);
}

export function getAnimationPresetsByCategory(
  category: 'entrance' | 'exit' | 'attention' | 'transform'
): AnimationPreset[] {
  return ANIMATION_PRESETS.filter((preset) => preset.category === category);
}
