import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../../theme/providers/ThemeProvider';

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
  variant?: 'filled' | 'outlined';
  size?: 'sm' | 'md';
  onPress?: () => void;
  onRemove?: () => void;
  style?: ViewStyle;
}

export function Badge({
  label,
  color,
  backgroundColor,
  variant = 'filled',
  size = 'md',
  onPress,
  onRemove,
  style,
}: BadgeProps) {
  const { theme } = useTheme();

  const Container = onPress ? TouchableOpacity : View;

  const containerStyle: ViewStyle = {
    paddingHorizontal: size === 'sm' ? 6 : 8,
    paddingVertical: size === 'sm' ? 2 : 4,
    borderRadius: theme.borderRadius.sm,
    ...(variant === 'filled'
      ? {
          backgroundColor: backgroundColor || theme.colors.primaryLight,
        }
      : {
          borderWidth: 1,
          borderColor: color || theme.colors.border,
          backgroundColor: 'transparent',
        }),
    ...style,
  };

  const textStyle: TextStyle = {
    fontSize: size === 'sm' ? 11 : 13,
    fontWeight: '500',
    color:
      color ||
      (variant === 'filled' ? theme.colors.textInverse : theme.colors.text),
  };

  return (
    <Container style={containerStyle} onPress={onPress}>
      <Text style={textStyle}>{label}</Text>
    </Container>
  );
}

const styles = StyleSheet.create({});
