# Component Showcase

A comprehensive React Native component library explorer with live preview, code generation, and performance monitoring.

## ✨ Features

- 📱 **Interactive Playground**: Test components with live property editing
- 🎨 **Theme System**: Light/dark modes with comprehensive design tokens  
- 💾 **Preset Management**: Save and share component configurations
- 🎬 **Animation Library**: Pre-built animations and transitions
- 📊 **Performance Monitor**: Real-time performance metrics and accessibility checks
- 💻 **Code Generator**: Export components as TypeScript/JavaScript code
- 🔍 **Component Registry**: 11+ components with full documentation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- React Native environment ([setup guide](https://reactnative.dev/docs/environment-setup))
- For iOS: Xcode 14+, CocoaPods
- For Android: Android Studio, JDK 17+

### Installation & Running

```bash
# Install dependencies
npm install --legacy-peer-deps

# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android  
npx react-native run-android

# Type checking
npm run type-check
```

## 📦 Component Registry

Available components:
- **Button**: Customizable button with variants and sizes
- **Badge**: Labels and status indicators
- **Card**: Container with elevation and borders
- **Switch**: Toggle component
- **Slider**: Range input control
- **Avatar**: User profile images with fallbacks
- **Chip**: Compact elements for tags/filters
- **ProgressBar**: Linear progress indicator
- **Spinner**: Loading animation
- **Divider**: Visual separator
- **ListItem**: Flexible list row component

## 🏗️ Architecture

```
src/
├── components/          # Atomic design components
│   ├── atoms/          # Basic components (Button, Badge, etc.)
│   ├── molecules/      # Composite components (Cards, ListItems)
│   └── organisms/      # Complex components (PerformanceOverlay)
├── features/           # Feature modules
│   ├── showcase/       # Component gallery
│   ├── playground/     # Interactive testing
│   ├── presets/        # Preset management
│   └── settings/       # App settings
├── navigation/         # Navigation configuration
├── registry/           # Component metadata & definitions
├── store/             # Zustand state management
├── theme/             # Design system (colors, typography, spacing)
└── utils/             # Helpers (code generator, validators)
```

### State Management
- **Zustand**: Lightweight state with slices (component, preset, performance)

### Theme System
- Design tokens for colors, typography, spacing
- Light/dark mode support
- Platform-specific adaptations

## 🛠️ Development

### Build Configuration
- **Android**: Gradle 8.1.4, Kotlin 1.9.22, minSdk 23, targetSdk 34, Hermes enabled
- **iOS**: iOS 13.4+, CocoaPods, Flipper support
- **New Architecture**: Disabled (enable in gradle.properties)

### Key Dependencies
- `react-native` 0.76.5
- `@react-navigation/native` + stack/bottom-tabs
- `zustand`, `@shopify/flash-list`
- `react-native-reanimated`, `react-native-vector-icons`
- `@react-native-community/slider`, `react-native-view-shot`

### Troubleshooting

**Metro cache issues:**
```bash
npm start -- --reset-cache
```

**Android build fails:**
```bash
cd android && ./gradlew clean && cd ..
```

**iOS build fails:**
```bash
cd ios && pod deintegrate && pod install && cd ..
```

**Type errors:**  
~50 minor warnings remain (unused variables) - won't affect runtime.

## 📝 License

MIT

## Development

```bash
# Start Metro bundler
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

## Architecture

This project uses:
- **TypeScript** for type safety
- **Zustand** for state management
- **React Navigation** for routing
- **React Native Reanimated** for animations
- **AsyncStorage** for persistence
- **Jest** & **Testing Library** for testing

## License

MIT
