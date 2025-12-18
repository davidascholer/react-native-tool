import { TextStyle, ViewStyle } from 'react-native';

export interface Theme {
  colors: {
    primary: string;
    primaryDark: string;
    primaryLight: string;
    secondary: string;
    secondaryDark: string;
    secondaryLight: string;
    accent: string;
    background: string;
    surface: string;
    surfaceVariant: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    textInverse: string;
    border: string;
    borderLight: string;
    divider: string;
    error: string;
    errorDark: string;
    errorLight: string;
    success: string;
    successDark: string;
    warning: string;
    warningDark: string;
    info: string;
    infoDark: string;
    disabled: string;
    backdrop: string;
    overlay: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };
  typography: {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    h4: TextStyle;
    body: TextStyle;
    bodyBold: TextStyle;
    bodySmall: TextStyle;
    caption: TextStyle;
    overline: TextStyle;
    code: TextStyle;
  };
  borderRadius: {
    none: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    full: number;
  };
  shadows: {
    none: ViewStyle;
    sm: { ios: ViewStyle; android: ViewStyle };
    md: { ios: ViewStyle; android: ViewStyle };
    lg: { ios: ViewStyle; android: ViewStyle };
    xl: { ios: ViewStyle; android: ViewStyle };
  };
  elevation: {
    0: number;
    1: number;
    2: number;
    4: number;
    8: number;
    16: number;
  };
}

export type ThemeMode = 'light' | 'dark' | 'system';
