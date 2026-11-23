import css from '@eslint/css';
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { createNodeResolver, flatConfigs as importConfigs } from 'eslint-plugin-import-x';
import { configs as lit } from 'eslint-plugin-lit';
import { configs as storybookConfigs } from 'eslint-plugin-storybook';
import { configs as wc } from 'eslint-plugin-wc';
import { configs as ymlConfigs } from 'eslint-plugin-yml';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import { configs as tsConfigs } from 'typescript-eslint';

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url));

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  ...storybookConfigs['flat/recommended'],
  {
    extends: ['css/recommended'],
    files: ['**/*.css'],
    language: 'css/css',
    plugins: { css },
    rules: { 'css/no-invalid-properties': ['error', { allowUnknownVariables: true }] },
  },
  {
    extends: [ymlConfigs.standard, ymlConfigs.prettier],
    files: ['**/*.yaml', '**/*.yml'],
  },
  {
    extends: [
      js.configs.all,
      importConfigs.recommended,
      importConfigs.typescript,
      lit['flat/recommended'],
      tsConfigs.strictTypeChecked,
      tsConfigs.stylisticTypeChecked,
      wc['flat/recommended'],
    ],
    files: ['**/*.{js,ts}'],
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: { projectService: true },
    },
    rules: {
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2] }],
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'class-methods-use-this': ['error', { ignoreOverrideMethods: true }],
      'init-declarations': 'off',
      'max-lines': ['error', { max: 130, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 32, skipBlankLines: true, skipComments: true }],
      'max-statements': ['error', { max: 35 }],
      'no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2] }],
      'no-plusplus': 'off',
      'no-ternary': 'off',
      'one-var': 'off',
      'sort-imports': 'off',
    },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver(), createNodeResolver()],
    },
  },
  {
    extends: [tsConfigs.disableTypeChecked],
    files: ['**/*.js'],
  },
  {
    files: ['**/*.stories.*'],
    rules: { 'storybook/prefer-pascal-case': 'off' },
  },
  {
    files: ['**/*.test.*', '*.config.@(js|ts)'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-magic-numbers': 'off',
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'no-magic-numbers': 'off',
      'no-undefined': 'off',
    },
  },
  prettier,
]);
