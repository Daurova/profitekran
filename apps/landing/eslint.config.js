import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // ── Защита слоёв FSD ──────────────────────────────
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          {
            group: ['@app', '@app/**', '@pages', '@pages/**', '@widgets', '@widgets/**', '@features', '@features/**', '@entities', '@entities/**'],
            message: 'shared не может импортировать выше по слоям',
          },
        ],
      }],
    },
  },
  {
    files: ['src/entities/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          {
            group: ['@app', '@app/**', '@pages', '@pages/**', '@widgets', '@widgets/**', '@features', '@features/**'],
            message: 'entities не может импортировать выше',
          },
        ],
      }],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          {
            group: ['@app', '@app/**', '@pages', '@pages/**', '@widgets', '@widgets/**'],
            message: 'features не может импортировать выше',
          },
        ],
      }],
    },
  },
  {
    files: ['src/widgets/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          {
            group: ['@app', '@app/**', '@pages', '@pages/**'],
            message: 'widgets не может импортировать выше',
          },
        ],
      }],
    },
  },
])
