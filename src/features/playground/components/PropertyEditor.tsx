import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { useComponentStore } from '../../../store/hooks';
import { NumberEditor } from './property-editors/NumberEditor';
import { ColorEditor } from './property-editors/ColorEditor';
import { EnumEditor } from './property-editors/EnumEditor';
import { BooleanEditor, StringEditor, ArrayEditor } from './property-editors/BasicEditors';
import type { PropertyDefinition } from '../../../registry/types';

interface Section {
  title: string;
  properties: PropertyDefinition[];
  expanded: boolean;
}

export function PropertyEditor() {
  const { theme } = useTheme();
  const { loadingState, currentProps, currentStyle, updateProp, updateStyle } = useComponentStore();

  const [sections, setSections] = useState<Record<string, boolean>>({
    common: true,
    componentProps: true,
    style: false,
    advanced: false,
  });

  if (loadingState.status !== 'loaded' || !loadingState.component) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, textAlign: 'center' }]}>
          Select a component to edit properties
        </Text>
      </View>
    );
  }

  const { component } = loadingState;

  const toggleSection = (key: string) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderProperty = (prop: PropertyDefinition, isStyle = false) => {
    const value = isStyle ? (currentStyle as any)[prop.name] : (currentProps as any)[prop.name];
    const onChange = (newValue: any) => {
      if (isStyle) {
        updateStyle({ [prop.name]: newValue });
      } else {
        updateProp(prop.name, newValue);
      }
    };

    switch (prop.type) {
      case 'number':
        return (
          <NumberEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value || prop.defaultValue || 0}
            onChange={onChange}
            min={prop.min}
            max={prop.max}
          />
        );

      case 'color':
        return (
          <ColorEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value || prop.defaultValue || '#000000'}
            onChange={onChange}
          />
        );

      case 'enum':
        return (
          <EnumEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value || prop.defaultValue || prop.options?.[0] || ''}
            options={prop.options || []}
            onChange={onChange}
          />
        );

      case 'boolean':
        return (
          <BooleanEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value !== undefined ? value : prop.defaultValue || false}
            onChange={onChange}
            description={prop.description}
          />
        );

      case 'string':
        return (
          <StringEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value || prop.defaultValue || ''}
            onChange={onChange}
            multiline={prop.name === 'text' || prop.name === 'children'}
          />
        );

      case 'array':
        return (
          <ArrayEditor
            key={prop.name}
            label={prop.label || prop.name}
            value={value || prop.defaultValue || []}
            onChange={onChange}
          />
        );

      default:
        return null;
    }
  };

  const componentProps = component.props?.filter((p: PropertyDefinition) => !p.isStyleProp) || [];
  const commonProps = componentProps.filter((p: PropertyDefinition) => p.category === 'common' || !p.category);
  const advancedProps = componentProps.filter((p: PropertyDefinition) => p.category === 'advanced');

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Properties</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Component-specific props */}
        {commonProps.length > 0 && (
          <View style={styles.section}>
            <TouchableOpacity
              onPress={() => toggleSection('componentProps')}
              style={[styles.sectionHeader, { backgroundColor: theme.colors.surface }]}
              accessibilityLabel="Toggle component properties"
            >
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>
                Component Properties
              </Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                {sections.componentProps ? '−' : '+'}
              </Text>
            </TouchableOpacity>

            {sections.componentProps && (
              <View style={styles.sectionContent}>
                {commonProps.map((prop: PropertyDefinition) => renderProperty(prop, false))}
              </View>
            )}
          </View>
        )}

        {/* Style properties */}
        {component.styleProps && component.styleProps.length > 0 && (
          <View style={styles.section}>
            <TouchableOpacity
              onPress={() => toggleSection('style')}
              style={[styles.sectionHeader, { backgroundColor: theme.colors.surface }]}
              accessibilityLabel="Toggle style properties"
            >
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>Style</Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                {sections.style ? '−' : '+'}
              </Text>
            </TouchableOpacity>

            {sections.style && (
              <View style={styles.sectionContent}>
                {component.styleProps.slice(0, 10).map((prop: PropertyDefinition) => renderProperty(prop, true))}
              </View>
            )}
          </View>
        )}

        {/* Advanced props */}
        {advancedProps.length > 0 && (
          <View style={styles.section}>
            <TouchableOpacity
              onPress={() => toggleSection('advanced')}
              style={[styles.sectionHeader, { backgroundColor: theme.colors.surface }]}
              accessibilityLabel="Toggle advanced properties"
            >
              <Text style={[theme.typography.bodyBold, { color: theme.colors.text }]}>Advanced</Text>
              <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                {sections.advanced ? '−' : '+'}
              </Text>
            </TouchableOpacity>

            {sections.advanced && (
              <View style={styles.sectionContent}>
                {advancedProps.map((prop: PropertyDefinition) => renderProperty(prop, false))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 4,
  },
  sectionContent: {
    marginTop: 12,
  },
});
