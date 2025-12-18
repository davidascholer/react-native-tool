import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';

export interface BooleanEditorProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  description?: string;
}

export function BooleanEditor({ label, value, onChange, description }: BooleanEditorProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.labelContainer}>
          <Text style={[theme.typography.caption, { color: theme.colors.text }]}>{label}</Text>
          {description && (
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, fontSize: 11 }]}>
              {description}
            </Text>
          )}
        </View>
        <Switch
          value={value}
          onValueChange={onChange}
          trackColor={{ false: theme.colors.border, true: theme.colors.primaryLight }}
          thumbColor={value ? theme.colors.primary : '#f4f3f4'}
          ios_backgroundColor={theme.colors.border}
          accessibilityLabel={`Toggle ${label}`}
        />
      </View>
    </View>
  );
}

export interface StringEditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}

export function StringEditor({ label, value, onChange, multiline, placeholder }: StringEditorProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        style={[
          styles.input,
          theme.typography.body,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            color: theme.colors.text,
            height: multiline ? 80 : 36,
            textAlignVertical: multiline ? 'top' : 'center',
          },
        ]}
        accessibilityLabel={`${label} input`}
      />
    </View>
  );
}

export interface ArrayEditorProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
}

export function ArrayEditor({ label, value, onChange }: ArrayEditorProps) {
  const { theme } = useTheme();
  const [newItem, setNewItem] = useState('');

  const addItem = () => {
    if (newItem.trim()) {
      onChange([...value, newItem.trim()]);
      setNewItem('');
    }
  };

  const removeItem = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
        {label}
      </Text>

      <View style={styles.chips}>
        {value.map((item, index) => (
          <View
            key={index}
            style={[styles.chip, { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary }]}
          >
            <Text style={[theme.typography.caption, { color: theme.colors.primary }]}>{item}</Text>
            <TouchableOpacity
              onPress={() => removeItem(index)}
              style={styles.chipRemove}
              accessibilityLabel={`Remove ${item}`}
            >
              <Text style={[theme.typography.caption, { color: theme.colors.primary }]}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.arrayInput}>
        <TextInput
          value={newItem}
          onChangeText={setNewItem}
          placeholder="Add item..."
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            styles.input,
            theme.typography.body,
            {
              flex: 1,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            },
          ]}
          onSubmitEditing={addItem}
          returnKeyType="done"
          accessibilityLabel={`Add ${label} item`}
        />
        <TouchableOpacity
          onPress={addItem}
          style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
          accessibilityLabel="Add item"
        >
          <Text style={[theme.typography.body, { color: '#FFFFFF' }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelContainer: {
    flex: 1,
  },
  input: {
    height: 36,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  chipRemove: {
    marginLeft: 4,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrayInput: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
