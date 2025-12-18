import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import Slider from '@react-native-community/slider';

export interface ColorEditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

type ColorMode = 'hex' | 'rgb' | 'hsl';

export function ColorEditor({ label, value, onChange }: ColorEditorProps) {
  const { theme } = useTheme();
  const [mode, setMode] = useState<ColorMode>('hex');
  const [showPicker, setShowPicker] = useState(false);
  const [rgb, setRgb] = useState({ r: 0, g: 0, b: 0 });

  const commonColors = [
    '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080',
    '#FFC0CB', '#A52A2A', '#808080', '#008000', '#000080',
  ];

  const handleColorSelect = (color: string) => {
    onChange(color);
    setShowPicker(false);
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
  };

  const handleRgbChange = (channel: 'r' | 'g' | 'b', val: number) => {
    const newRgb = { ...rgb, [channel]: Math.round(val) };
    setRgb(newRgb);
    onChange(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  };

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
        {label}
      </Text>

      <View style={styles.controls}>
        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          style={[styles.colorPreview, { backgroundColor: value, borderColor: theme.colors.border }]}
          accessibilityLabel={`Select ${label} color`}
        />

        <TextInput
          value={value}
          onChangeText={onChange}
          style={[
            styles.input,
            theme.typography.body,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            },
          ]}
          autoCapitalize="characters"
          accessibilityLabel={`${label} hex value`}
        />
      </View>

      <View style={styles.modes}>
        {(['hex', 'rgb', 'hsl'] as ColorMode[]).map((m) => (
          <TouchableOpacity
            key={m}
            onPress={() => setMode(m)}
            style={[
              styles.modeButton,
              {
                backgroundColor: mode === m ? theme.colors.primary : theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
            accessibilityLabel={`${m.toUpperCase()} mode`}
          >
            <Text
              style={[
                theme.typography.caption,
                { color: mode === m ? '#FFFFFF' : theme.colors.text },
              ]}
            >
              {m.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {mode === 'rgb' && (
        <View style={styles.sliders}>
          <View style={styles.sliderRow}>
            <Text style={[theme.typography.caption, { color: '#FF0000', width: 20 }]}>R</Text>
            <Slider
              value={rgb.r}
              onValueChange={(val) => handleRgbChange('r', val)}
              minimumValue={0}
              maximumValue={255}
              step={1}
              minimumTrackTintColor="#FF0000"
              maximumTrackTintColor={theme.colors.border}
              style={styles.slider}
            />
            <Text style={[theme.typography.caption, { color: theme.colors.text, width: 30 }]}>
              {rgb.r}
            </Text>
          </View>

          <View style={styles.sliderRow}>
            <Text style={[theme.typography.caption, { color: '#00FF00', width: 20 }]}>G</Text>
            <Slider
              value={rgb.g}
              onValueChange={(val) => handleRgbChange('g', val)}
              minimumValue={0}
              maximumValue={255}
              step={1}
              minimumTrackTintColor="#00FF00"
              maximumTrackTintColor={theme.colors.border}
              style={styles.slider}
            />
            <Text style={[theme.typography.caption, { color: theme.colors.text, width: 30 }]}>
              {rgb.g}
            </Text>
          </View>

          <View style={styles.sliderRow}>
            <Text style={[theme.typography.caption, { color: '#0000FF', width: 20 }]}>B</Text>
            <Slider
              value={rgb.b}
              onValueChange={(val) => handleRgbChange('b', val)}
              minimumValue={0}
              maximumValue={255}
              step={1}
              minimumTrackTintColor="#0000FF"
              maximumTrackTintColor={theme.colors.border}
              style={styles.slider}
            />
            <Text style={[theme.typography.caption, { color: theme.colors.text, width: 30 }]}>
              {rgb.b}
            </Text>
          </View>
        </View>
      )}

      <Modal visible={showPicker} transparent animationType="fade" onRequestClose={() => setShowPicker(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowPicker(false)}
        >
          <View style={[styles.pickerContainer, { backgroundColor: theme.colors.background }]}>
            <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
              Select Color
            </Text>
            <ScrollView contentContainerStyle={styles.colorGrid}>
              {commonColors.map((color) => (
                <TouchableOpacity
                  key={color}
                  onPress={() => handleColorSelect(color)}
                  style={[
                    styles.colorSwatch,
                    { backgroundColor: color, borderColor: theme.colors.border },
                  ]}
                  accessibilityLabel={`Select color ${color}`}
                />
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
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
  colorPreview: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderRadius: 4,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 36,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  modes: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  modeButton: {
    flex: 1,
    height: 32,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  sliders: {
    marginTop: 8,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  slider: {
    flex: 1,
    marginHorizontal: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContainer: {
    width: '80%',
    maxHeight: '70%',
    borderRadius: 8,
    padding: 16,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  colorSwatch: {
    width: '18%',
    aspectRatio: 1,
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 8,
  },
});
