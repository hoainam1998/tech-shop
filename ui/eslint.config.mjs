import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', '**/node_modules/**']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      'react-refresh': reactRefresh,
      prettier: eslintPluginPrettier,
    },
    rules: {
      'prettier/prettier': 'error',
      'react-hooks/exhaustive-deps': 'off',
      semi: 'error',
      'max-len': [2, 120, 2],
      'no-console': 'off',
      'react/jsx-props-no-spreading': 'off',
      'prefer-promise-reject-errors': 'off',
      camelcase: 'error',
      'no-unused-vars': ['error', { args: 'none' }],
      'no-unexpected-multiline': 'error',
      'no-unreachable': 'error',
      'no-use-before-define': [
        'off',
        {
          variables: true,
        },
      ],
      'valid-typeof': 'error',
      quotes: ['error', 'single'],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  eslintConfigPrettier,
]);
