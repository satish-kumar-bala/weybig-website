import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import generate from '@babel/generator';
import { parse } from '@babel/parser';
import traverseBabel from '@babel/traverse';
import { isJSXIdentifier, isJSXMemberExpression } from '@babel/types';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const VITE_PROJECT_ROOT = path.resolve(__dirname, '../../../..');
const COMPONENT_BLACKLIST = new Set(['Helmet', 'HelmetProvider', 'Head', 'head', 'Meta', 'meta', 'Script', 'script', 'NoScript', 'noscript', 'Style', 'style', 'title', 'Title', 'link', 'Link']);
export function validateFilePath(filePath) {
  if (!filePath) {
    return {
      isValid: false,
      error: 'Missing filePath'
    };
  }
  const absoluteFilePath = path.resolve(VITE_PROJECT_ROOT, filePath);
  if (filePath.includes('..') || !absoluteFilePath.startsWith(VITE_PROJECT_ROOT) || absoluteFilePath.includes('node_modules')) {
    return {
      isValid: false,
      error: 'Invalid path'
    };
  }
  if (!fs.existsSync(absoluteFilePath)) {
    return {
      isValid: false,
      error: 'File not found'
    };
  }
  return {
    isValid: true,
    absolutePath: absoluteFilePath
  };
}
export function parseFileToAST(absoluteFilePath) {
  const content = fs.readFileSync(absoluteFilePath, 'utf-8');
  return parse(content, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript'],
    errorRecovery: true
  });
}
export function findJSXElementAtPosition(ast, line, column) {
  let targetNodePath = null;
  let closestNodePath = null;
  let closestDistance = Infinity;
  const allNodesOnLine = [];
  const visitor = {
    JSXOpeningElement(path) {
      const node = path.node;
      if (node.loc) {
        if (node.loc.start.line === line && Math.abs(node.loc.start.column - column) <= 1) {
          targetNodePath = path;
          path.stop();
          return;
        }
        if (node.loc.start.line === line) {
          allNodesOnLine.push({
            path,
            column: node.loc.start.column,
            distance: Math.abs(node.loc.start.column - column)
          });
        }
        if (node.loc.start.line === line) {
          const distance = Math.abs(node.loc.start.column - column);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestNodePath = path;
          }
        }
      }
    },
    JSXElement(path) {
      const node = path.node;
      if (!node.loc) {
        return;
      }
      if (node.loc.start.line > line || node.loc.end.line < line) {
        return;
      }
      if (!path.node.openingElement?.loc) {
        return;
      }
      const openingLine = path.node.openingElement.loc.start.line;
      const openingCol = path.node.openingElement.loc.start.column;
      if (openingLine === line) {
        const distance = Math.abs(openingCol - column);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestNodePath = path.get('openingElement');
        }
        return;
      }
      if (openingLine < line) {
        const distance = (line - openingLine) * 100;
        if (distance < closestDistance) {
          closestDistance = distance;
          closestNodePath = path.get('openingElement');
        }
      }
    }
  };
  traverseBabel.default(ast, visitor);
  const threshold = closestDistance < 100 ? 50 : 500;
  return targetNodePath || (closestDistance <= threshold ? closestNodePath : null);
}
function isBlacklistedComponent(jsxOpeningElement) {
  if (!jsxOpeningElement || !jsxOpeningElement.name) {
    return false;
  }
  if (isJSXIdentifier(jsxOpeningElement.name)) {
    return COMPONENT_BLACKLIST.has(jsxOpeningElement.name.name);
  }
  if (isJSXMemberExpression(jsxOpeningElement.name)) {
    let current = jsxOpeningElement.name;
    while (isJSXMemberExpression(current)) {
      current = current.property;
    }
    if (isJSXIdentifier(current)) {
      return COMPONENT_BLACKLIST.has(current.name);
    }
  }
  return false;
}
export function generateCode(node, options = {}) {
  const generateFunction = generate.default || generate;
  const output = generateFunction(node, options);
  return output.code;
}
export function generateSourceWithMap(ast, sourceFileName, originalCode) {
  const generateFunction = generate.default || generate;
  return generateFunction(ast, {
    sourceMaps: true,
    sourceFileName
  }, originalCode);
}
export function extractCodeBlocks(filePath, line, column, domContext) {
  try {
    const validation = validateFilePath(filePath);
    if (!validation.isValid) {
      return {
        success: false,
        error: validation.error,
        domContext
      };
    }
    const ast = parseFileToAST(validation.absolutePath);
    const targetNodePath = findJSXElementAtPosition(ast, line, column);
    if (!targetNodePath) {
      return {
        success: false,
        error: 'Target node not found at specified line/column',
        domContext
      };
    }
    const isBlacklisted = isBlacklistedComponent(targetNodePath.node);
    if (isBlacklisted) {
      return {
        success: true,
        filePath,
        specificLine: ''
      };
    }
    const specificLine = generateCode(targetNodePath.parentPath?.node || targetNodePath.node);
    return {
      success: true,
      filePath,
      specificLine
    };
  } catch (error) {
    console.error('[ast-utils] Error extracting code blocks:', error);
    return {
      success: false,
      error: 'Failed to extract code blocks',
      domContext
    };
  }
}
export { VITE_PROJECT_ROOT };
