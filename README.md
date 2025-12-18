# Component Showcase

A comprehensive React Native application showcasing all built-in and popular community components with live property editing, code generation, and animation presets.

## Features

- **70+ Components**: All 28 core React Native components plus 45+ popular community components
- **Live Property Editor**: Edit component props and styles in real-time with specialized editors
- **Code Generation**: Generate TypeScript/JavaScript code with StyleSheet.create format
- **Animation Presets**: 20 pre-built animation presets using Animated API and Reanimated
- **Preset System**: Save, load, and export component configurations
- **Performance Monitoring**: Real-time FPS tracking and accessibility testing
- **Dark Mode**: Full theme support with light/dark/system modes

## Project Structure

```
src/
├── app/                    # App configuration
│   ├── navigation/         # Navigation setup
│   └── providers/          # Context providers
├── features/               # Feature modules
│   ├── showcase/          # Component list screen
│   ├── playground/        # Component detail/editor screen
│   ├── presets/           # Preset management
│   ├── animations/        # Animation controls
│   └── settings/          # App settings
├── registry/              # Component registry
│   ├── components/        # Component definitions
│   ├── schemas/           # Property schemas
│   └── types/             # Type definitions
├── store/                 # Zustand state management
├── services/              # Business logic services
├── theme/                 # Theming system
├── utils/                 # Utility functions
└── components/            # Reusable UI components
```

## Setup

```bash
# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..
npm run ios

# Android
npm run android
```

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
