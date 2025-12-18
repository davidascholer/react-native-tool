import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import Slider from '@react-native-community/slider';

export interface NumberEditorProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function NumberEditor({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
}: NumberEditorProps) {
  const { theme } = useTheme();
  const [textValue, setTextValue] = useState(value.toString());

  const handleTextChange = (text: string) => {
    setTextValue(text);
    const num = parseFloat(text);
    if (!isNaN(num) && num >= min && num <= max) {
      onChange(num);
    }
  };

  const increment = () => {
    const newValue = Math.min(max, value + step);
    onChange(newValue);
    setTextValue(newValue.toString());
  };

  const decrement = () => {
    const newValue = Math.max(min, value - step);
    onChange(newValue);
    setTextValue(newValue.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
        {label}
      </Text>
      
      <View style={styles.controls}>
        <TouchableOpacity
          onPress={decrement}
          style={[styles.button, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          accessibilityLabel={`Decrease ${label}`}
        >
          <Text style={[theme.typography.body, { color: theme.colors.text }]}>−</Text>
        </TouchableOpacity>

        <TextInput
          value={textValue}
          onChangeText={handleTextChange}
          keyboardType="numeric"
          style={[
            styles.input,
            theme.typography.body,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            },
          ]}
          accessibilityLabel={`${label} value`}
        />

        <TouchableOpacity
          onPress={increment}
          style={[styles.button, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          accessibilityLabel={`Increase ${label}`}
        >
          <Text style={[theme.typography.body, { color: theme.colors.text }]}>+</Text>
        </TouchableOpacity>
      </View>

      <Slider
        value={value}
        onValueChange={onChange}
        minimumValue={min}
        maximumValue={max}
        step={step}
        minimumTrackTintColor={theme.colors.primary}
        maximumTrackTintColor={theme.colors.border}
        thumbTintColor={theme.colors.primary}
        style={styles.slider}
        accessibilityLabel={`${label} slider`}
      />

      <View style={styles.range}>
        <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>{min}</Text>
        <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>{max}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  button: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 36,
    borderWidth: 1,
    borderRadius: 4,
    marginHorizontal: 8,
    paddingHorizontal: 8,
    textAlign: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  range: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
