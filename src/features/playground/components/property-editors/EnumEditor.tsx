import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';

export interface EnumEditorProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  mode?: 'segmented' | 'modal';
}

export function EnumEditor({ label, value, options, onChange, mode = 'segmented' }: EnumEditorProps) {
  const { theme } = useTheme();
  const [showModal, setShowModal] = useState(false);

  if (mode === 'modal' || options.length > 4) {
    return (
      <View style={styles.container}>
        <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
          {label}
        </Text>

        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={[
            styles.modalTrigger,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          accessibilityLabel={`Select ${label}`}
        >
          <Text style={[theme.typography.body, { color: theme.colors.text }]}>{value}</Text>
          <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>▼</Text>
        </TouchableOpacity>

        <Modal visible={showModal} transparent animationType="slide" onRequestClose={() => setShowModal(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowModal(false)}
          >
            <View style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}>
              <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: theme.spacing.md }]}>
                Select {label}
              </Text>
              <ScrollView>
                {options.map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => {
                      onChange(option);
                      setShowModal(false);
                    }}
                    style={[
                      styles.option,
                      {
                        backgroundColor: value === option ? theme.colors.primaryLight : theme.colors.surface,
                        borderColor: theme.colors.border,
                      },
                    ]}
                    accessibilityLabel={`Select ${option}`}
                  >
                    <Text
                      style={[
                        theme.typography.body,
                        { color: value === option ? theme.colors.primary : theme.colors.text },
                      ]}
                    >
                      {option}
                    </Text>
                    {value === option && (
                      <Text style={[theme.typography.body, { color: theme.colors.primary }]}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.caption, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
        {label}
      </Text>

      <View style={styles.segmented}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => onChange(option)}
            style={[
              styles.segment,
              {
                backgroundColor: value === option ? theme.colors.primary : theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
            accessibilityLabel={`Select ${option}`}
          >
            <Text
              style={[
                theme.typography.caption,
                { color: value === option ? '#FFFFFF' : theme.colors.text },
              ]}
              numberOfLines={1}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  segmented: {
    flexDirection: 'row',
  },
  segment: {
    flex: 1,
    height: 36,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
    borderRadius: 4,
  },
  modalTrigger: {
    height: 40,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    maxHeight: '70%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  option: {
    height: 48,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
