import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

// Import Next.js ESLint config - it's an array of config objects
import nextJs from 'eslint-config-next';

export default [
  // Ignores globales: artefactos de build y archivos fuera del proyecto TS.
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'pages.backup/**',
      '.git/**',
      '.nodeenv/**',
      'tailwind.config.js',
      'postcss.config.mjs',
      'eslint.config.mjs',
      'docs/rediseno/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  // Spread the Next.js config array
  ...nextJs,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        generateSourceType: 'typescript',
      },
      globals: {
        React: 'readonly',
        JSX: 'readonly',
        process: 'readonly',
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/strict-boolean-expressions': 'off',
      '@typescript-eslint/require-await': 'off',
      'no-console': 'warn',
    },
  },
];