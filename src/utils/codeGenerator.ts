import type { ComponentSchema } from '../registry/types';

export interface CodeGeneratorOptions {
  language: 'typescript' | 'javascript';
  includeImports: boolean;
  includeComments: boolean;
  styleMethod: 'inline' | 'stylesheet';
  componentName?: string;
}

export function generateComponentCode(
  component: ComponentSchema,
  props: Record<string, any>,
  style: Record<string, any>,
  options: CodeGeneratorOptions
): string {
  const {
    language = 'typescript',
    includeImports = true,
    includeComments = true,
    styleMethod = 'stylesheet',
    componentName = 'MyComponent',
  } = options;

  const lines: string[] = [];

  // Imports
  if (includeImports) {
    lines.push("import React from 'react';");
    const imports = new Set<string>([component.name]);
    
    if (styleMethod === 'stylesheet') {
      imports.add('StyleSheet');
    }
    
    lines.push(`import { ${Array.from(imports).join(', ')} } from 'react-native';`);
    lines.push('');
  }

  // Component comment
  if (includeComments) {
    lines.push('/**');
    lines.push(` * ${component.documentation.overview}`);
    lines.push(' */');
  }

  // Component signature
  if (language === 'typescript') {
    lines.push(`export function ${componentName}() {`);
  } else {
    lines.push(`export function ${componentName}() {`);
  }

  // Component body
  lines.push('  return (');
  lines.push(`    <${component.name}`);

  // Props
  const propEntries = Object.entries(props).filter(([_, value]) => value !== undefined);
  if (propEntries.length > 0) {
    propEntries.forEach(([key, value]) => {
      const formattedValue = formatPropValue(value);
      lines.push(`      ${key}={${formattedValue}}`);
    });
  }

  // Style
  if (Object.keys(style).length > 0) {
    if (styleMethod === 'inline') {
      const styleStr = JSON.stringify(style, null, 2)
        .split('\n')
        .map((line, i) => (i === 0 ? line : '        ' + line))
        .join('\n');
      lines.push(`      style={${styleStr}}`);
    } else {
      lines.push('      style={styles.container}');
    }
  }

  // Closing tag
  if (component.name === 'Text') {
    const text = props.children || props.text || 'Hello, World!';
    lines.push('    >');
    lines.push(`      ${text}`);
    lines.push(`    </${component.name}>`);
  } else if (component.name === 'Image') {
    lines.push('    />');
  } else {
    lines.push('    />');
  }

  lines.push('  );');
  lines.push('}');

  // StyleSheet
  if (styleMethod === 'stylesheet' && Object.keys(style).length > 0) {
    lines.push('');
    lines.push('const styles = StyleSheet.create({');
    lines.push('  container: {');
    Object.entries(style).forEach(([key, value]) => {
      const formattedValue = typeof value === 'string' ? `'${value}'` : value;
      lines.push(`    ${key}: ${formattedValue},`);
    });
    lines.push('  },');
    lines.push('});');
  }

  return lines.join('\n');
}

function formatPropValue(value: any): string {
  if (typeof value === 'string') {
    return `"${value}"`;
  }
  if (typeof value === 'boolean' || typeof value === 'number') {
    return value.toString();
  }
  if (Array.isArray(value)) {
    return `{${JSON.stringify(value)}}`;
  }
  if (typeof value === 'object') {
    return `{${JSON.stringify(value)}}`;
  }
  return String(value);
}

export function highlightCode(code: string, language: 'typescript' | 'javascript'): HighlightedToken[] {
  const tokens: HighlightedToken[] = [];
  
  const keywords = ['import', 'from', 'export', 'function', 'return', 'const', 'if', 'else', 'for', 'while'];
  const types = ['React', 'StyleSheet'];
  
  const lines = code.split('\n');
  
  lines.forEach((line, lineIndex) => {
    let currentPos = 0;
    const trimmed = line.trim();
    
    // Comments
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      tokens.push({
        text: line + '\n',
        color: '#6A9955',
        lineIndex,
      });
      return;
    }
    
    // Simple tokenization
    const words = line.split(/(\s+|[{}()[\]<>,.;:'"=])/);
    words.forEach((word) => {
      if (!word) return;
      
      let color = '#D4D4D4'; // Default
      
      if (keywords.includes(word)) {
        color = '#C586C0'; // Keyword
      } else if (types.includes(word)) {
        color = '#4EC9B0'; // Type
      } else if (word.match(/^['"].*['"]$/)) {
        color = '#CE9178'; // String
      } else if (word.match(/^\d+$/)) {
        color = '#B5CEA8'; // Number
      } else if (word.match(/^[A-Z]/)) {
        color = '#4EC9B0'; // Component name
      }
      
      tokens.push({
        text: word,
        color,
        lineIndex,
      });
    });
    
    tokens.push({
      text: '\n',
      color: '#D4D4D4',
      lineIndex,
    });
  });
  
  return tokens;
}

export interface HighlightedToken {
  text: string;
  color: string;
  lineIndex: number;
}
