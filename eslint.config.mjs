
import globals from "globals"; // Node globals
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import localRules from './eslint-rules/index.cjs';

export default defineConfig(
  eslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
    files: ["**/*.cjs"],
  },
  {
    files: ['src/**.ts'],
    plugins: {
      'typescript-eslint': tseslint.plugin,
      'local': localRules,
    },
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        requireConfigFile: false,
      },
    },
    rules: {
      'no-var': 'error',
      'eqeqeq': 'error',
      'keyword-spacing': 'error',
      // ...
      'local/no-public-constructor': 'error',
    },
  },
);