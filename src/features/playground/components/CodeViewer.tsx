import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Clipboard } from 'react-native';
import { useTheme } from '../../../theme/providers/ThemeProvider';
import { useComponentStore } from '../../../store/useComponentStore';
import { generateComponentCode, highlightCode } from '../../../utils/codeGenerator';
import type { CodeGeneratorOptions } from '../../../utils/codeGenerator';

export function CodeViewer() {
  const { theme } = useTheme();
  const { loadingState, currentProps, currentStyle, codeGenConfig } = useComponentStore();

  const [language, setLanguage] = useState<'typescript' | 'javascript'>('typescript');
  const [styleMethod, setStyleMethod] = useState<'inline' | 'stylesheet'>('stylesheet');
  const [expanded, setExpanded] = useState(true);

  const code = useMemo(() => {
    if (loadingState.status !== 'loaded' || !loadingState.component) {
      return '';
    }

    const options: CodeGeneratorOptions = {
      language,
      includeImports: codeGenConfig.includeImports,
      includeComments: codeGenConfig.includeComments,
      styleMethod,
      componentName: 'MyComponent',
    };

    return generateComponentCode(loadingState.component, currentProps, currentStyle, options);
  }, [loadingState, currentProps, currentStyle, language, styleMethod, codeGenConfig]);

  const highlightedTokens = useMemo(() => {
    return highlightCode(code, language);
  }, [code, language]);

  const copyToClipboard = async () => {
    await Clipboard.setString(code);
  };

  if (loadingState.status !== 'loaded') {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary, textAlign: 'center' }]}>
          Select a component to view code
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <TouchableOpacity
        onPress={() => setExpanded(!expanded)}
        style={[styles.header, { borderBottomColor: theme.colors.border }]}
        accessibilityLabel="Toggle code viewer"
      >
        <Text style={[theme.typography.h3, { color: theme.colors.text }]}>Generated Code</Text>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
          {expanded ? '−' : '+'}
        </Text>
      </TouchableOpacity>

      {expanded && (
        <>
          <View style={[styles.toolbar, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
            <View style={styles.languageToggle}>
              <TouchableOpacity
                onPress={() => setLanguage('typescript')}
                style={[
                  styles.toggleButton,
                  {
                    backgroundColor: language === 'typescript' ? theme.colors.primary : 'transparent',
                  },
                ]}
                accessibilityLabel="TypeScript"
              >
                <Text
                  style={[
                    theme.typography.caption,
                    { color: language === 'typescript' ? '#FFFFFF' : theme.colors.text },
                  ]}
                >
                  TS
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setLanguage('javascript')}
                style={[
                  styles.toggleButton,
                  {
                    backgroundColor: language === 'javascript' ? theme.colors.primary : 'transparent',
                  },
                ]}
                accessibilityLabel="JavaScript"
              >
                <Text
                  style={[
                    theme.typography.caption,
                    { color: language === 'javascript' ? '#FFFFFF' : theme.colors.text },
                  ]}
                >
                  JS
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.styleToggle}>
              <TouchableOpacity
                onPress={() => setStyleMethod('inline')}
                style={[
                  styles.toggleButton,
                  {
                    backgroundColor: styleMethod === 'inline' ? theme.colors.primary : 'transparent',
                  },
                ]}
                accessibilityLabel="Inline styles"
              >
                <Text
                  style={[
                    theme.typography.caption,
                    { color: styleMethod === 'inline' ? '#FFFFFF' : theme.colors.text },
                  ]}
                >
                  Inline
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setStyleMethod('stylesheet')}
                style={[
                  styles.toggleButton,
                  {
                    backgroundColor: styleMethod === 'stylesheet' ? theme.colors.primary : 'transparent',
                  },
                ]}
                accessibilityLabel="StyleSheet"
              >
                <Text
                  style={[
                    theme.typography.caption,
                    { color: styleMethod === 'stylesheet' ? '#FFFFFF' : theme.colors.text },
                  ]}
                >
                  StyleSheet
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={copyToClipboard}
              style={[styles.copyButton, { backgroundColor: theme.colors.primary }]}
              accessibilityLabel="Copy code"
            >
              <Text style={[theme.typography.caption, { color: '#FFFFFF' }]}>Copy</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.codeContainer}
            horizontal
            contentContainerStyle={styles.codeContent}
          >
            <ScrollView style={[styles.codeScroll, { backgroundColor: '#1E1E1E' }]}>
              <View style={styles.code}>
                {highlightedTokens.map((token, index) => (
                  <Text
                    key={index}
                    style={[theme.typography.code, { color: token.color }]}
                  >
                    {token.text}
                  </Text>
                ))}
              </View>
            </ScrollView>
          </ScrollView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderBottomWidth: 1,
  },
  languageToggle: {
    flexDirection: 'row',
    marginRight: 8,
  },
  styleToggle: {
    flexDirection: 'row',
    flex: 1,
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginRight: 4,
  },
  copyButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  codeContainer: {
    flex: 1,
  },
  codeContent: {
    minWidth: '100%',
  },
  codeScroll: {
    flex: 1,
  },
  code: {
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
